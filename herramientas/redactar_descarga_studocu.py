"""Crea una copia de un PDF descargado de Studocu sin los datos de quien lo descargó.

Studocu imprime en cada página «Downloaded by NOMBRE (correo)». Este script:
  1. busca esa línea y cualquier dirección de correo en el texto de cada página;
  2. la ELIMINA del contenido del PDF: borra ese texto (y el código de rastreo «lOMoAR…») de las secuencias de
     contenido, sin tocar lo que está debajo; si no lo encuentra así, usa redacción por área de PyMuPDF.
     En ambos casos el texto deja de existir en el archivo, no solo se tapa;
  3. quita enlaces «mailto:», anotaciones con correos y los metadatos XMP; limpia correos de los metadatos;
  4. guarda la copia y comprueba que el nombre y el correo no queden en el texto ni en ningún objeto interno,
     y que no se haya perdido ninguna otra línea de texto del documento.

Uso:  python herramientas/redactar_descarga_studocu.py ORIGINAL.pdf COPIA.pdf
El original no se modifica. El script no imprime los datos que elimina, solo cuántos encontró.
"""
import re, sys
import pymupdf

CORREO = re.compile(rb'[\w.+-]+@[\w-]+(?:\.[\w-]+)+')
CORREO_TXT = re.compile(r'[\w.+-]+@[\w-]+(?:\.[\w-]+)+')
DESCARGA = re.compile(r'downloaded by', re.I)


# Cadena literal de PDF «(Downloaded by NOMBRE (correo))», con un nivel de paréntesis anidados.
LIT_DESCARGA = re.compile(rb'\(\s*Downloaded by(?:[^()\\]|\\.|\((?:[^()\\]|\\.)*\))*\)', re.I)
LIT_CORREO = re.compile(rb'\((?:[^()\\]|\\.)*?[\w.+-]+@[\w-]+(?:\.[\w-]+)+(?:[^()\\]|\\.)*?\)')
LIT_RASTREO = re.compile(rb'\(lOMoAR[^()]*\)')   # código de rastreo de la descarga de Studocu


def redactar(origen, destino):
    """Primero quita el texto de la descarga directamente de las secuencias de contenido: así no se borra nada
    que esté debajo (en Studocu la línea se imprime encima del contenido). Si en alguna página la línea no está
    como texto literal, recurre a la redacción por área."""
    doc = pymupdf.open(origen)
    marcas = enlaces = 0
    for x in range(1, doc.xref_length()):
        if not doc.xref_is_stream(x):
            continue
        try:
            s = doc.xref_stream(x)
        except Exception:
            continue
        if not s or b'Tj' not in s and b'TJ' not in s:
            continue
        nuevo, n1 = LIT_DESCARGA.subn(b'()', s)
        nuevo, n2 = LIT_CORREO.subn(b'()', nuevo)
        nuevo, n3 = LIT_RASTREO.subn(b'()', nuevo)
        if n1 + n2 + n3:
            doc.update_stream(x, nuevo)
            marcas += n1 + n2
    return _redactar_area(doc, destino, marcas, enlaces)


def _redactar_area(doc, destino, marcas, enlaces):
    for pag in doc:
        for bloque in pag.get_text('dict')['blocks']:
            for linea in bloque.get('lines', []):
                texto = ''.join(s['text'] for s in linea['spans'])
                if DESCARGA.search(texto) or CORREO_TXT.search(texto):
                    caja = pymupdf.Rect(linea['bbox'])
                    pag.add_redact_annot(caja, text='[datos de descarga ocultos]', fontsize=6, fill=(0.93, 0.93, 0.93), text_color=(0.35, 0.35, 0.35))
                    marcas += 1
        for ln in pag.get_links():
            if 'mailto:' in (ln.get('uri') or '').lower():
                pag.delete_link(ln); enlaces += 1
        for an in list(pag.annots() or []):
            if an.type[0] != pymupdf.PDF_ANNOT_REDACT and CORREO_TXT.search((an.info or {}).get('content', '') or ''):
                pag.delete_annot(an)
        # Solo texto: las imágenes y dibujos de la página se conservan.
        pag.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE)
    meta = {k: CORREO_TXT.sub('', v) if isinstance(v, str) else v for k, v in (doc.metadata or {}).items()}
    doc.set_metadata(meta)
    doc.del_xml_metadata()
    doc.save(destino, garbage=4, deflate=True, clean=True)
    doc.close()
    return marcas, enlaces


def datos_personales(ruta):
    """Correos y nombre de la línea «Downloaded by NOMBRE (correo)» del texto del original (no se imprimen)."""
    datos = set()
    for p in pymupdf.open(ruta):
        t = p.get_text()
        datos |= set(CORREO_TXT.findall(t))
        datos |= {m.strip() for m in re.findall(r'Downloaded by\s+(.+?)\s*\(', t, re.I) if len(m.strip()) > 3}
    return datos


def apariciones(ruta, datos):
    """Cuenta en el texto de las páginas y en TODOS los objetos internos (incluidas las secuencias descomprimidas)
    cada dato buscado, como texto, en mayúsculas/minúsculas y en UTF-16 (como se guardan los metadatos)."""
    doc = pymupdf.open(ruta)
    texto = sum(p.get_text().lower().count(d.lower()) for p in doc for d in datos)
    variantes = [v for d in datos for v in {d, d.lower(), d.upper()}]
    patrones = [v.encode('latin-1', 'ignore') for v in variantes] + [v.encode('utf-16-be') for v in variantes]
    internos = 0
    for x in range(1, doc.xref_length()):
        try:
            bruto = doc.xref_object(x, compressed=False).encode('latin-1', 'ignore')
            if doc.xref_is_stream(x):
                bruto += doc.xref_stream(x) or b''
        except Exception:
            continue
        internos += sum(bruto.count(p) for p in patrones if p)
    descarga = sum(1 for p in doc if DESCARGA.search(p.get_text()))
    return texto, internos, descarga, doc.page_count


if __name__ == '__main__':
    origen, destino = sys.argv[1], sys.argv[2]
    datos = datos_personales(origen)
    antes = apariciones(origen, datos)
    marcas, enlaces = redactar(origen, destino)
    despues = apariciones(destino, datos)
    print(f'Datos personales buscados: {len(datos)} (no se muestran)')
    print(f'Original: {antes[0]} en el texto, {antes[1]} en objetos internos, {antes[2]} páginas con línea de descarga, {antes[3]} páginas')
    print(f'Redactado: {marcas} líneas eliminadas, {enlaces} enlaces mailto quitados')
    print(f'Copia:    {despues[0]} en el texto, {despues[1]} en objetos internos, {despues[2]} páginas con línea de descarga, {despues[3]} páginas')
    # Ninguna otra línea del documento debe perderse.
    o, c = pymupdf.open(origen), pymupdf.open(destino)
    perdidas = 0
    for i in range(o.page_count):
        b = {l for l in c[i].get_text().splitlines() if l.strip()}
        perdidas += sum(1 for l in o[i].get_text().splitlines() if l.strip() and not DESCARGA.search(l) and not CORREO_TXT.search(l) and not l.startswith('lOMoAR') and l not in b)
    print(f'Otras líneas de texto perdidas: {perdidas}')
    sys.exit(0 if despues[:3] == (0, 0, 0) and despues[3] == antes[3] and perdidas == 0 else 1)
