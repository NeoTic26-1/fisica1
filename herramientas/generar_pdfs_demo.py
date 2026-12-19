"""Genera los PDF de ejemplo del prototipo (sin dependencias externas).

Crea en ../muestras/ varios documentos pequeños que sirven para probar la
biblioteca, el visor y la detección de capítulos:

  - libro-apuntes-demo.pdf   libro con marcadores (outline) y etiquetas de página
                             (i-iv para preliminares, 1-24 para el cuerpo).
  - guia-laboratorio-demo.pdf  sin marcadores: capítulos solo en el texto y
                             números de página impresos desfasados del archivo.
  - formulario-demo.pdf      hoja de fórmulas de dos páginas.
  - pc1/pc2/ep/ef-*.pdf      enunciados y soluciones de evaluaciones de ejemplo.

También escribe ../js/muestras-indice.js con el texto de cada página (para la
búsqueda dentro de los PDF) y los metadatos reales de cada archivo, de modo que
los datos de la demo coinciden siempre con los archivos generados.

Uso:  python herramientas/generar_pdfs_demo.py
"""
import json
import os
import textwrap

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(BASE, "muestras")
os.makedirs(OUT, exist_ok=True)

GUINDA = "0.478 0.110 0.173"
TINTA = "0.17 0.11 0.12"
GRIS = "0.42 0.36 0.37"


def esc(s: str) -> bytes:
    b = s.encode("cp1252")  # falla si hay un carácter no representable
    return b.replace(b"\\", b"\\\\").replace(b"(", b"\\(").replace(b")", b"\\)")


def utf16(s: str) -> bytes:
    return b"<FEFF" + s.encode("utf-16-be").hex().upper().encode() + b">"


class PDF:
    def __init__(self):
        self.objs = []

    def add(self, data: bytes) -> int:
        self.objs.append(data)
        return len(self.objs)

    def reserve(self) -> int:
        self.objs.append(None)
        return len(self.objs)

    def set(self, n: int, data: bytes):
        self.objs[n - 1] = data

    @staticmethod
    def stream(data: bytes) -> bytes:
        return b"<< /Length %d >>\nstream\n" % len(data) + data + b"\nendstream"

    def save(self, path: str, root: int, info: int):
        out = bytearray(b"%PDF-1.7\n%\xe2\xe3\xcf\xd3\n")
        offs = []
        for i, o in enumerate(self.objs, 1):
            offs.append(len(out))
            out += b"%d 0 obj\n" % i + o + b"\nendobj\n"
        x = len(out)
        out += b"xref\n0 %d\n0000000000 65535 f \n" % (len(self.objs) + 1)
        for o in offs:
            out += b"%010d 00000 n \n" % o
        out += (
            b"trailer\n<< /Size %d /Root %d 0 R /Info %d 0 R >>\nstartxref\n%d\n%%%%EOF\n"
            % (len(self.objs) + 1, root, info, x)
        )
        with open(path, "wb") as f:
            f.write(out)


STYLE = {  # fuente, tamaño, interlineado, sangría, ancho de envoltura
    "h1": ("F2", 20, 30, 0),
    "h2": ("F2", 13.5, 22, 0),
    "p": ("F1", 11, 15.5, 0),
    "eq": ("F3", 11.5, 18, 28),
    "li": ("F1", 11, 15.5, 14),
    "small": ("F1", 9.5, 13, 0),
    "big": ("F2", 26, 34, 0),
}


def render_page(items, header=None, footer=None):
    """Devuelve (bytes del contenido, texto plano de la página)."""
    c = []
    plain = []
    c.append(f"{GUINDA} rg 0 812 595 30 re f".encode())
    y = 770
    if header:
        c.append(b"BT /F1 9 Tf " + f"{GRIS} rg 60 795 Td (".encode() + esc(header) + b") Tj ET")
        plain.append(header)
    for kind, text in items:
        if kind == "space":
            y -= text
            continue
        if kind == "toc":
            title, num = text
            c.append(b"BT /F1 11.5 Tf " + f"{TINTA} rg 60 {y} Td (".encode() + esc(title) + b") Tj ET")
            c.append(b"BT /F1 11.5 Tf " + f"{TINTA} rg 515 {y} Td (".encode() + esc(str(num)) + b") Tj ET")
            plain.append(f"{title} {num}")
            y -= 19
            continue
        font, size, lead, indent = STYLE[kind]
        width = int((475 - indent) / (size * 0.5))
        lines = textwrap.wrap(text, width=width) or [""]
        color = GUINDA if kind in ("h1", "h2", "big") else TINTA
        if kind in ("h1", "h2"):
            y -= 4
        for ln in lines:
            c.append(
                b"BT /" + font.encode() + b" %g Tf " % size + f"{color} rg {60 + indent} {y:.1f} Td (".encode()
                + esc(ln) + b") Tj ET"
            )
            y -= lead
        plain.append(text)
        if kind in ("h1",):
            y -= 6
        if kind == "p":
            y -= 4
    if footer:
        c.append(b"BT /F1 10 Tf " + f"{GRIS} rg 290 40 Td (".encode() + esc(footer) + b") Tj ET")
        plain.append(footer)
    return b"\n".join(c), " ".join(plain)


def build(filename, title, author, pages, outline=None, labels=None):
    """pages: lista de dicts {items, header, footer}. outline: [(título, índice_página)]."""
    pdf = PDF()
    catalog = pdf.reserve()
    pages_obj = pdf.reserve()
    f1 = pdf.add(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
    f2 = pdf.add(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>")
    f3 = pdf.add(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>")
    page_ids, texts = [], []
    for pg in pages:
        content, plain = render_page(pg["items"], pg.get("header"), pg.get("footer"))
        cid = pdf.add(PDF.stream(content))
        pid = pdf.add(
            b"<< /Type /Page /Parent %d 0 R /MediaBox [0 0 595 842] /Contents %d 0 R "
            b"/Resources << /Font << /F1 %d 0 R /F2 %d 0 R /F3 %d 0 R >> >> >>" % (pages_obj, cid, f1, f2, f3)
        )
        page_ids.append(pid)
        texts.append(plain)
    pdf.set(
        pages_obj,
        b"<< /Type /Pages /Count %d /Kids [%s] >>" % (len(page_ids), b" ".join(b"%d 0 R" % p for p in page_ids)),
    )
    extra = b""
    if outline:
        root_ol = pdf.reserve()
        ids = [pdf.reserve() for _ in outline]
        for i, (t, pidx) in enumerate(outline):
            d = b"<< /Title " + utf16(t) + b" /Parent %d 0 R /Dest [%d 0 R /XYZ null null null]" % (root_ol, page_ids[pidx])
            if i > 0:
                d += b" /Prev %d 0 R" % ids[i - 1]
            if i < len(ids) - 1:
                d += b" /Next %d 0 R" % ids[i + 1]
            pdf.set(ids[i], d + b" >>")
        pdf.set(root_ol, b"<< /Type /Outlines /First %d 0 R /Last %d 0 R /Count %d >>" % (ids[0], ids[-1], len(ids)))
        extra += b" /Outlines %d 0 R /PageMode /UseOutlines" % root_ol
    if labels:
        extra += b" /PageLabels << /Nums [" + labels.encode() + b"] >>"
    pdf.set(catalog, b"<< /Type /Catalog /Pages %d 0 R%s >>" % (pages_obj, extra))
    info = pdf.add(
        b"<< /Title " + utf16(title) + b" /Author " + utf16(author)
        + b" /Producer (generar_pdfs_demo.py) /CreationDate (D:20261217090000-05'00') >>"
    )
    pdf.save(os.path.join(OUT, filename), catalog, info)
    return texts


AUTOR = "Equipo docente de Física 1 (documento de ejemplo)"
INDICE = {}

# ---------------------------------------------------------------- libro con marcadores
CAPS = [
    ("Capítulo 1. Magnitudes y vectores", [
        [("h1", "Capítulo 1. Magnitudes y vectores"),
         ("p", "Las magnitudes físicas se expresan con un número y una unidad. En el Sistema Internacional (SI) las unidades base de la mecánica son el metro (m), el kilogramo (kg) y el segundo (s). Toda ecuación física debe ser dimensionalmente homogénea: cada término tiene las mismas dimensiones."),
         ("h2", "1.1 Magnitudes escalares y vectoriales"),
         ("p", "Una magnitud escalar queda definida por su valor y su unidad (masa, tiempo, energía). Una magnitud vectorial requiere además dirección y sentido (desplazamiento, velocidad, fuerza)."),
         ("eq", "A = Ax i + Ay j + Az k"),
         ("eq", "|A| = (Ax² + Ay² + Az²)^½")],
        [("h2", "1.2 Componentes rectangulares"),
         ("p", "Si un vector de módulo A forma un ángulo theta con el eje +x, sus componentes son:"),
         ("eq", "Ax = A·cos(theta)        Ay = A·sen(theta)"),
         ("p", "Para sumar vectores se suman componente a componente. El módulo y la dirección del resultado se obtienen con el teorema de Pitágoras y la función arcotangente, revisando siempre el cuadrante."),
         ("h2", "Ejemplo resuelto"),
         ("p", "Un vector de 12.0 m forma 30.0° con +x. Sus componentes son Ax = 12.0·cos 30.0° = 10.4 m y Ay = 12.0·sen 30.0° = 6.00 m.")],
        [("h2", "1.3 Producto escalar y producto vectorial"),
         ("eq", "A·B = AxBx + AyBy + AzBz = |A||B| cos(phi)"),
         ("eq", "A×B = (AyBz - AzBy) i + (AzBx - AxBz) j + (AxBy - AyBx) k"),
         ("eq", "|A×B| = |A||B| sen(phi)"),
         ("p", "El producto escalar mide cuánto de un vector apunta en la dirección del otro y es cero si son perpendiculares. El producto vectorial es perpendicular a ambos vectores y su módulo es el área del paralelogramo que forman.")],
        [("h2", "Ejercicios propuestos"),
         ("li", "1. Halle las componentes de un vector de 25.0 N que forma 120° con el eje +x."),
         ("li", "2. Dados A = 3i + 4j - 2k y B = -i + 2j + 5k (en m), calcule A·B y el ángulo entre ellos."),
         ("li", "3. Con los mismos vectores, calcule A×B y el área del paralelogramo que forman."),
         ("li", "4. Verifique la homogeneidad dimensional de x = x0 + v0·t + ½·a·t².")],
    ]),
    ("Capítulo 2. Cinemática", [
        [("h1", "Capítulo 2. Cinemática"),
         ("p", "La cinemática describe el movimiento sin considerar sus causas. Se definen la posición x(t), la velocidad v = dx/dt y la aceleración a = dv/dt."),
         ("h2", "2.1 Movimiento rectilíneo uniformemente variado"),
         ("eq", "v = v0 + a·t"),
         ("eq", "x = x0 + v0·t + ½·a·t²"),
         ("eq", "v² = v0² + 2·a·(x - x0)")],
        [("h2", "2.2 Interpretación gráfica"),
         ("p", "La pendiente de la gráfica x-t es la velocidad; la pendiente de la gráfica v-t es la aceleración. El área bajo la gráfica v-t entre dos instantes es el desplazamiento en ese intervalo."),
         ("h2", "2.3 Caída libre"),
         ("p", "Cerca de la superficie terrestre y sin resistencia del aire, todo cuerpo cae con aceleración constante g = 9.81 m/s² dirigida hacia abajo.")],
        [("h2", "2.4 Movimiento parabólico"),
         ("p", "El movimiento de un proyectil se descompone en un movimiento uniforme en x y un movimiento uniformemente variado en y."),
         ("eq", "x = v0·cos(theta)·t"),
         ("eq", "y = h0 + v0·sen(theta)·t - ½·g·t²"),
         ("p", "Con h0 = 0, el alcance es R = v0²·sen(2·theta)/g y es máximo para theta = 45°.")],
        [("h2", "2.5 Movimiento circular"),
         ("p", "En un movimiento circular de radio r con rapidez v, la aceleración centrípeta tiene módulo ac = v²/r y apunta hacia el centro."),
         ("h2", "Ejemplo resuelto"),
         ("p", "Se lanza un proyectil desde un acantilado de 20.0 m con 15.0 m/s a 35.0° sobre la horizontal. Resolviendo y(t) = 0 se obtiene t = 3.08 s y un alcance horizontal de 37.8 m.")],
        [("h2", "Ejercicios propuestos"),
         ("li", "1. Un auto pasa de 5.0 m/s a 25 m/s en 8.0 s. Halle su aceleración y la distancia recorrida."),
         ("li", "2. Una piedra soltada desde un puente tarda 2.40 s en llegar al agua. ¿Cuál es la altura del puente?"),
         ("li", "3. ¿Con qué rapidez mínima debe lanzarse un balón a 45° para pasar sobre un muro de 10 m de altura situado a 30 m?"),
         ("li", "4. El borde de una rueda de 0.50 m de radio se mueve a 3.0 m/s. Halle su aceleración centrípeta.")],
    ]),
    ("Capítulo 3. Dinámica de la partícula", [
        [("h1", "Capítulo 3. Dinámica de la partícula"),
         ("p", "La dinámica relaciona el movimiento con las fuerzas que lo producen. Las leyes de Newton son válidas en sistemas de referencia inerciales."),
         ("h2", "3.1 Leyes de Newton"),
         ("li", "Primera ley: si la fuerza neta es cero, la velocidad es constante."),
         ("li", "Segunda ley: la suma de fuerzas es igual a m·a."),
         ("li", "Tercera ley: las fuerzas de interacción son iguales en módulo, opuestas en sentido y actúan sobre cuerpos distintos.")],
        [("h2", "3.2 Diagrama de cuerpo libre"),
         ("p", "Antes de aplicar la segunda ley se aísla el cuerpo y se dibujan todas las fuerzas externas: peso, normal, tensiones, fricción y fuerzas aplicadas. Se elige un sistema de ejes y se escribe una ecuación por eje.")],
        [("h2", "3.3 Fricción"),
         ("eq", "fs <= µs·N          fk = µk·N"),
         ("p", "La fricción estática se ajusta hasta un valor máximo µs·N; si la fuerza aplicada lo supera, el cuerpo se mueve y actúa la fricción cinética µk·N, normalmente menor.")],
        [("h2", "3.4 Dinámica del movimiento circular"),
         ("p", "La fuerza neta hacia el centro produce la aceleración centrípeta: suma de fuerzas radiales = m·v²/r. En una curva peraltada sin fricción se cumple tan(theta) = v²/(r·g)."),
         ("h2", "Ejemplo resuelto"),
         ("p", "Un bloque desliza por un plano inclinado de 30° con µk = 0.25. Su aceleración es a = g·(sen 30° - µk·cos 30°) = 2.78 m/s².")],
        [("h2", "Ejercicios propuestos"),
         ("li", "1. Una caja de 5.0 kg es jalada con 30 N horizontalmente sobre un piso con µk = 0.20. Halle su aceleración."),
         ("li", "2. Un bloque de 4.0 kg sobre una mesa lisa está unido mediante una polea a un bloque colgante de 2.0 kg. Halle la aceleración y la tensión."),
         ("li", "3. Halle la rapidez máxima en una curva peraltada de 80 m de radio, 15° de peralte y µs = 0.40.")],
    ]),
    ("Capítulo 4. Trabajo y energía", [
        [("h1", "Capítulo 4. Trabajo y energía"),
         ("p", "El trabajo de una fuerza constante es W = F·d·cos(theta), donde theta es el ángulo entre la fuerza y el desplazamiento. Se mide en joules (1 J = 1 N·m)."),
         ("h2", "4.1 Teorema trabajo-energía"),
         ("eq", "W_neto = K_f - K_i        K = ½·m·v²")],
        [("h2", "4.2 Energía potencial"),
         ("eq", "U_g = m·g·y          U_e = ½·k·x²"),
         ("p", "Las fuerzas conservativas (peso, fuerza elástica) tienen una energía potencial asociada. Si solo ellas realizan trabajo, la energía mecánica E = K + U se conserva.")],
        [("h2", "4.3 Fuerzas no conservativas y potencia"),
         ("eq", "K_i + U_i + W_nc = K_f + U_f"),
         ("p", "La fricción convierte energía mecánica en energía térmica. La potencia es la rapidez con que se realiza trabajo, P = W/t = F·v, y se mide en watts (W).")],
        [("h2", "Ejemplo resuelto"),
         ("p", "Un bloque baja por una rampa lisa desde 2.0 m y luego recorre una superficie horizontal con µk = 0.30. Se detiene tras d = h/µk = 6.67 m, sin importar su masa."),
         ("h2", "Ejercicios propuestos"),
         ("li", "1. Calcule el trabajo de una fuerza de 50 N que forma 37° con un desplazamiento de 8.0 m."),
         ("li", "2. Un resorte (k = 400 N/m) comprimido 0.15 m lanza un bloque de 0.50 kg que cruza 0.50 m con µk = 0.20 y sube por una rampa lisa. Halle la altura máxima.")],
    ]),
    ("Capítulo 5. Cantidad de movimiento", [
        [("h1", "Capítulo 5. Cantidad de movimiento"),
         ("p", "La cantidad de movimiento lineal es p = m·v. El impulso de una fuerza durante un contacto es igual al cambio de cantidad de movimiento: J = F_prom·t = p_f - p_i."),
         ("h2", "5.1 Conservación"),
         ("p", "Si la fuerza externa neta sobre un sistema es cero, su cantidad de movimiento total se conserva.")],
        [("h2", "5.2 Choques"),
         ("p", "En todo choque aislado se conserva la cantidad de movimiento. En un choque elástico también se conserva la energía cinética; en uno perfectamente inelástico los cuerpos quedan unidos. El coeficiente de restitución vale 1 en choques elásticos y 0 en perfectamente inelásticos.")],
        [("h2", "5.3 Centro de masa"),
         ("eq", "x_cm = (m1·x1 + m2·x2 + ...)/(m1 + m2 + ...)"),
         ("h2", "Ejercicios propuestos"),
         ("li", "1. Un auto de 1200 kg a 15 m/s choca con otro de 800 kg en reposo y quedan unidos. Halle la rapidez final y la energía disipada."),
         ("li", "2. Una bala de 10 g se incrusta en un bloque de 2.0 kg que sube 0.12 m. Halle la rapidez de la bala.")],
    ]),
    ("Capítulo 6. Rotación del cuerpo rígido", [
        [("h1", "Capítulo 6. Rotación del cuerpo rígido"),
         ("p", "La rotación alrededor de un eje fijo se describe con la posición angular theta, la velocidad angular omega y la aceleración angular alfa. Con alfa constante, las ecuaciones son análogas a las del MRUV."),
         ("eq", "omega = omega0 + alfa·t       theta = theta0 + omega0·t + ½·alfa·t²"),
         ("eq", "v = omega·r          a_t = alfa·r")],
        [("h2", "6.1 Momento de inercia y torque"),
         ("eq", "I = suma de m_i·r_i²          disco sólido: I = ½·M·R²"),
         ("eq", "tau = r·F·sen(phi)          suma de torques = I·alfa"),
         ("p", "El torque mide la capacidad de una fuerza para producir rotación. Depende de la fuerza, de la distancia al eje y del ángulo entre ambos.")],
        [("h2", "6.2 Energía y momento angular"),
         ("eq", "K_rot = ½·I·omega²          L = I·omega"),
         ("h2", "Ejercicios propuestos"),
         ("li", "1. Una rueda parte del reposo con alfa = 3.0 rad/s². Halle omega y el número de vueltas tras 4.0 s."),
         ("li", "2. Un bloque de 2.0 kg cuelga de una cuerda enrollada en una polea (disco sólido de 3.0 kg y 0.10 m de radio). Halle la aceleración del bloque y la tensión.")],
    ]),
]

TITULO_LIBRO = "Apuntes de Física 1 (libro de ejemplo)"
pages, outline, chapters = [], [], []
front = [
    {"items": [("space", 120), ("big", TITULO_LIBRO), ("space", 10),
               ("p", "Documento de ejemplo para probar la biblioteca y la detección de capítulos."),
               ("space", 30), ("p", AUTOR), ("p", "Versión de prueba, 2026")]},
    {"items": [("h2", "Nota sobre este archivo"),
               ("p", "Este archivo fue generado automáticamente para demostrar la biblioteca del curso. Sus contenidos son un resumen breve y no reemplazan la bibliografía oficial del curso. Tiene marcadores (outline) y etiquetas de página: las páginas preliminares se numeran i, ii, iii, iv y el cuerpo empieza en la página 1.")],
     "footer": "ii"},
    None,  # índice: se completa luego
    {"items": [("h2", "Prefacio"),
               ("p", "Estos apuntes reúnen las ideas centrales de cada unidad del curso: definiciones, fórmulas con sus unidades, un ejemplo resuelto y ejercicios propuestos. Se recomienda leer cada capítulo junto con las simulaciones y el banco de problemas de la página del curso.")],
     "footer": "iv"},
]
printed = 1
toc = []
body = []
for cap_title, cap_pages in CAPS:
    start_printed = printed
    for k, items in enumerate(cap_pages):
        body.append({"items": items, "header": TITULO_LIBRO, "footer": str(printed)})
        printed += 1
    toc.append((cap_title, start_printed, printed - 1))
front[2] = {"items": [("h2", "Índice"), ("space", 6)] + [("toc", (t, s)) for t, s, _ in toc], "footer": "iii"}
pages = front + body
file_page = 5  # primera página del cuerpo en el archivo (1-based)
for t, s, e in toc:
    fs = s + 4
    fe = e + 4
    outline.append((t, fs - 1))
    chapters.append({"titulo": t, "inicio": fs, "fin": fe, "impresoInicio": str(s), "impresoFin": str(e)})
texts = build("libro-apuntes-demo.pdf", TITULO_LIBRO, AUTOR, pages,
              outline=[("Preliminares", 0)] + outline, labels="0 << /S /r >> 4 << /S /D /St 1 >>")
INDICE["libro-apuntes-demo.pdf"] = {"titulo": TITULO_LIBRO, "autor": AUTOR, "paginas": len(pages),
                                    "capitulos": chapters, "texto": texts}

# ------------------------------------------------- guía sin marcadores (detección por texto)
TITULO_GUIA = "Guía de laboratorio de Física 1 (ejemplo sin marcadores)"
lab = [
    {"items": [("space", 120), ("big", "Guía de laboratorio"), ("space", 6),
               ("p", "Física 1 - ejemplo sin marcadores ni etiquetas de página"), ("space", 30), ("p", AUTOR)]},
    {"items": [("h2", "Contenido"), ("space", 6),
               ("toc", ("Capítulo 1. Medición e incertidumbre", 1)),
               ("toc", ("Capítulo 2. Movimiento rectilíneo en riel de aire", 3)),
               ("toc", ("Capítulo 3. Segunda ley de Newton", 5))]},
    {"items": [("h1", "Capítulo 1. Medición e incertidumbre"),
               ("p", "Toda medición tiene una incertidumbre. Reporte el resultado como x = x_mejor ± dx con el número de cifras significativas que permita el instrumento."),
               ("eq", "incertidumbre relativa = dx / x_mejor")], "footer": "1"},
    {"items": [("h2", "Procedimiento"),
               ("li", "1. Mida cinco veces el diámetro de un cilindro con el vernier."),
               ("li", "2. Calcule el promedio y la desviación estándar."),
               ("li", "3. Exprese el volumen con su incertidumbre propagada.")], "footer": "2"},
    {"items": [("h1", "Capítulo 2. Movimiento rectilíneo en riel de aire"),
               ("p", "Con un deslizador sobre un riel de aire inclinado se registran posiciones y tiempos para obtener la aceleración a partir de la gráfica x-t."),
               ("eq", "x = x0 + v0·t + ½·a·t²")], "footer": "3"},
    {"items": [("h2", "Análisis"),
               ("p", "Ajuste una parábola a los datos x-t y compare la aceleración obtenida con g·sen(theta).")], "footer": "4"},
    {"items": [("h1", "Capítulo 3. Segunda ley de Newton"),
               ("p", "Un carrito unido a una masa colgante mediante una polea permite verificar que la aceleración es proporcional a la fuerza neta e inversamente proporcional a la masa total."),
               ("eq", "a = m2·g / (m1 + m2)")], "footer": "5"},
    {"items": [("h2", "Preguntas"),
               ("li", "1. ¿Qué supuestos del modelo no se cumplen exactamente en el laboratorio?"),
               ("li", "2. ¿Cómo afecta la masa de la polea al resultado?")], "footer": "6"},
]
texts = build("guia-laboratorio-demo.pdf", TITULO_GUIA, AUTOR, lab)
INDICE["guia-laboratorio-demo.pdf"] = {"titulo": TITULO_GUIA, "autor": AUTOR, "paginas": len(lab), "texto": texts}

# ------------------------------------------------------------------------ formulario
form = [
    {"items": [("h1", "Formulario de Física 1 (ejemplo)"),
               ("h2", "Cinemática"),
               ("eq", "v = v0 + a·t          x = x0 + v0·t + ½·a·t²          v² = v0² + 2·a·Dx"),
               ("eq", "Proyectil: x = v0·cos(theta)·t     y = h0 + v0·sen(theta)·t - ½·g·t²"),
               ("eq", "Circular: ac = v²/r"),
               ("h2", "Dinámica"),
               ("eq", "suma F = m·a          fk = µk·N          fs <= µs·N"),
               ("h2", "Constantes"),
               ("p", "g = 9.81 m/s² (valor usado en los problemas del curso)")], "footer": "1"},
    {"items": [("h2", "Trabajo y energía"),
               ("eq", "W = F·d·cos(theta)     K = ½·m·v²     U_g = m·g·y     U_e = ½·k·x²"),
               ("eq", "K_i + U_i + W_nc = K_f + U_f          P = W/t = F·v"),
               ("h2", "Cantidad de movimiento"),
               ("eq", "p = m·v          J = F_prom·t = p_f - p_i"),
               ("h2", "Rotación"),
               ("eq", "omega = omega0 + alfa·t     v = omega·r     I_disco = ½·M·R²"),
               ("eq", "suma tau = I·alfa     K_rot = ½·I·omega²     L = I·omega")], "footer": "2"},
]
texts = build("formulario-demo.pdf", "Formulario de Física 1 (ejemplo)", AUTOR, form)
INDICE["formulario-demo.pdf"] = {"titulo": "Formulario de Física 1 (ejemplo)", "autor": AUTOR, "paginas": 2, "texto": texts}

# ----------------------------------------------------------------- evaluaciones de ejemplo
EVALS = {
    "pc1": ("Práctica calificada 1 (ejemplo)", [
        "1. Un vector A de 12.0 m forma 30.0° con el eje +x. Halle sus componentes Ax y Ay. (4 puntos)",
        "2. Se lanza un proyectil desde un acantilado de 20.0 m de altura con 15.0 m/s a 35.0° sobre la horizontal. Halle el tiempo de vuelo y el alcance horizontal. (8 puntos)",
        "3. Un auto acelera uniformemente de 5.0 m/s a 25 m/s en 8.0 s. Halle su aceleración y la distancia recorrida. (8 puntos)",
    ], [
        "1. Ax = 12.0·cos 30.0° = 10.4 m ;  Ay = 12.0·sen 30.0° = 6.00 m.",
        "2. vx = 12.29 m/s ; vy0 = 8.604 m/s. De 0 = 20.0 + 8.604·t - 4.905·t² se obtiene t = 3.08 s (raíz positiva). Alcance x = 12.29·3.08 = 37.8 m.",
        "3. a = (25 - 5.0)/8.0 = 2.5 m/s² ;  d = (5.0 + 25)/2 · 8.0 = 120 m.",
    ]),
    "pc2": ("Práctica calificada 2 (ejemplo)", [
        "1. Un bloque desliza hacia abajo por un plano inclinado de 30° con µk = 0.25. Halle su aceleración. (6 puntos)",
        "2. Un bloque de 4.0 kg sobre una mesa lisa está unido por una cuerda que pasa por una polea ideal a un bloque colgante de 2.0 kg. Halle la aceleración y la tensión. (7 puntos)",
        "3. Un bloque parte del reposo a 2.0 m de altura en una rampa lisa y luego recorre un piso horizontal con µk = 0.30. ¿Qué distancia recorre en el piso hasta detenerse? (7 puntos)",
    ], [
        "1. a = g·(sen 30° - µk·cos 30°) = 9.81·(0.500 - 0.217) = 2.78 m/s².",
        "2. a = m2·g/(m1 + m2) = 2.0·9.81/6.0 = 3.27 m/s² ;  T = m1·a = 13.1 N.",
        "3. m·g·h = µk·m·g·d  =>  d = h/µk = 2.0/0.30 = 6.67 m.",
    ]),
    "ep": ("Examen parcial (ejemplo)", [
        "1. Dados A = 3i + 4j - 2k y B = -i + 2j + 5k (en m), halle A·B, el ángulo entre ellos y el área del paralelogramo que forman. (6 puntos)",
        "2. Halle la rapidez máxima con que un auto puede tomar una curva peraltada de 80 m de radio, peralte de 15° y µs = 0.40. (7 puntos)",
        "3. Un resorte (k = 400 N/m) comprimido 0.15 m lanza un bloque de 0.50 kg que cruza un tramo de 0.50 m con µk = 0.20 y luego sube por una rampa lisa. Halle la altura máxima. (7 puntos)",
    ], [
        "1. A·B = -5 m² ;  cos(phi) = -5/(5.385·5.477) => phi = 99.8° ;  |A×B| = |(24, -13, 10)| = 29.1 m².",
        "2. v² = r·g·(sen 15° + µs·cos 15°)/(cos 15° - µs·sen 15°) = 587 m²/s²  =>  v = 24.2 m/s.",
        "3. ½·k·x² = 4.50 J ; pérdida por fricción = 0.491 J ; h = 4.01 J / (0.50·9.81) = 0.817 m.",
    ]),
    "ef": ("Examen final (ejemplo)", [
        "1. Una bala de 10 g se incrusta en un bloque de 2.0 kg suspendido que sube 0.12 m. Halle la rapidez de la bala. (7 puntos)",
        "2. Un bloque de 2.0 kg cuelga de una cuerda enrollada en una polea que es un disco sólido de 3.0 kg y 0.10 m de radio. Halle la aceleración del bloque y la tensión. (7 puntos)",
        "3. Un auto de 1200 kg a 15 m/s choca con otro de 800 kg en reposo y quedan unidos. Halle la rapidez final y la energía cinética disipada. (6 puntos)",
    ], [
        "1. V = (2·9.81·0.12)^½ = 1.53 m/s ;  v = (2.010/0.010)·1.53 = 308 m/s.",
        "2. a = m·g/(m + M/2) = 19.62/3.5 = 5.61 m/s² ;  T = m·(g - a) = 8.41 N.",
        "3. v = 1200·15/2000 = 9.0 m/s ;  energía disipada = 135 kJ - 81 kJ = 54 kJ (40 %).",
    ]),
}
for code, (title, enun, sol) in EVALS.items():
    p_en = [{"items": [("h1", title), ("p", "Duración: 110 minutos. Sin apuntes. Use g = 9.81 m/s². Documento de ejemplo."), ("space", 6)]
             + [("p", e) for e in enun], "footer": "Enunciado"}]
    texts = build(f"{code}-enunciado-demo.pdf", f"{title} - enunciado", AUTOR, p_en)
    INDICE[f"{code}-enunciado-demo.pdf"] = {"titulo": f"{title} - enunciado", "autor": AUTOR, "paginas": 1, "texto": texts}
    p_so = [{"items": [("h1", f"Solución - {title}"), ("p", "Resultados redondeados a tres cifras significativas. Documento de ejemplo."), ("space", 6)]
             + [("p", s) for s in sol], "footer": "Solución"}]
    texts = build(f"{code}-solucion-demo.pdf", f"{title} - solución", AUTOR, p_so)
    INDICE[f"{code}-solucion-demo.pdf"] = {"titulo": f"{title} - solución", "autor": AUTOR, "paginas": 1, "texto": texts}

with open(os.path.join(BASE, "js", "muestras-indice.js"), "w", encoding="utf-8") as f:
    f.write("// Generado por herramientas/generar_pdfs_demo.py. No editar a mano.\n")
    f.write("window.MUESTRAS_PDF = ")
    json.dump(INDICE, f, ensure_ascii=False, indent=1)
    f.write(";\n")

print("PDF generados:", ", ".join(sorted(INDICE)))
