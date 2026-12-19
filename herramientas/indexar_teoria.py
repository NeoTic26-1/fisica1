"""Genera js/teoria-indice.js: el texto de cada página de los PDF reales de muestras/ (sílabo y carpeta teoria/),
para que la biblioteca pueda buscar dentro de ellos sin descargarlos.

Uso (desde la carpeta de la página):  python herramientas/indexar_teoria.py
Requiere PyMuPDF (pip install pymupdf). Vuelve a ejecutarlo cada vez que agregues o cambies un PDF en muestras/teoria/.
Los PDF escaneados (sin texto) quedan con páginas vacías: se ven en el visor, pero la búsqueda no los encuentra.
"""
import json, pathlib, re, unicodedata
import pymupdf

RAIZ = pathlib.Path(__file__).resolve().parent.parent
ARCHIVOS = [RAIZ / 'muestras' / 'silabo-2026-1.pdf', *sorted((RAIZ / 'muestras' / 'teoria').glob('*.pdf'))]
ACENTO = {'a': 'á', 'e': 'é', 'i': 'í', 'ı': 'í', 'o': 'ó', 'u': 'ú', 'A': 'Á', 'E': 'É', 'I': 'Í', 'O': 'Ó', 'U': 'Ú'}


def limpiar(t: str) -> str:
    t = re.sub(r'[´\u0301]\s?([aeiouıAEIOU])', lambda m: ACENTO[m.group(1)], t)  # «Soluci´on» → «Solución» (PDF de LaTeX)
    t = unicodedata.normalize('NFKC', t)                     # ligaduras (ﬁ → fi) y letras matemáticas (𝑣 → v)
    t = re.sub(r'\s+', ' ', t)
    return t.strip()


def main():
    salida = {}
    for f in ARCHIVOS:
        if not f.exists():
            continue
        doc = pymupdf.open(f)
        clave = f.relative_to(RAIZ / 'muestras').as_posix()
        salida[clave] = {'paginas': doc.page_count, 'texto': [limpiar(p.get_text()) for p in doc]}
        vacias = sum(1 for t in salida[clave]['texto'] if len(t) < 30)
        print(f'{clave}: {doc.page_count} páginas' + (f', {vacias} sin texto' if vacias else ''))
    js = ('// Generado por herramientas/indexar_teoria.py. No editar a mano.\n'
          '// Texto por página de los PDF reales de muestras/ (sílabo y teoría) para la búsqueda de la biblioteca.\n'
          'window.MUESTRAS_PDF = Object.assign(window.MUESTRAS_PDF || {}, '
          + json.dumps(salida, ensure_ascii=False, separators=(',', ':')) + ');\n')
    destino = RAIZ / 'js' / 'teoria-indice.js'
    destino.write_text(js, encoding='utf-8')
    print(f'{destino.name}: {len(js.encode("utf-8")) / 1024:.0f} KB')


if __name__ == '__main__':
    main()
