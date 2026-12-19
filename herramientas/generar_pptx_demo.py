"""Genera una presentación PowerPoint (.pptx) de ejemplo para la biblioteca, sin dependencias.

Escribe:
  muestras/clase-leyes-newton-demo.pptx
  js/muestras-office.js   (texto de cada diapositiva, para la búsqueda sin abrir el archivo)

El archivo es un paquete Office Open XML mínimo (una plantilla, un diseño, un tema) con
título y viñetas en cada diapositiva. Uso:  python herramientas/generar_pptx_demo.py
"""
import json
import os
import zipfile
from xml.sax.saxutils import escape

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NOMBRE = "clase-leyes-newton-demo.pptx"
TITULO = "Leyes de Newton (diapositivas de ejemplo)"
AUTOR = "Equipo docente de Física 1 (documento de ejemplo)"

DIAPOS = [
    ("Leyes de Newton", ["Física 1 · Unidad 3: Dinámica", "Diapositivas de ejemplo para la biblioteca del curso"], True),
    ("Primera ley: inercia", [
        "Si la fuerza neta sobre un cuerpo es cero, su velocidad no cambia",
        "Un sistema de referencia inercial es aquel en el que vale la primera ley",
        "Ejemplo: un disco de hockey sobre hielo casi sin fricción",
    ], False),
    ("Segunda ley", [
        "ΣF = m a es una ecuación vectorial",
        "Se aplica por componentes: ΣFx = m ax y ΣFy = m ay",
        "Unidad de fuerza: 1 N = 1 kg·m/s²",
    ], False),
    ("Tercera ley: acción y reacción", [
        "Las fuerzas aparecen en pares de igual módulo y sentidos opuestos",
        "Cada fuerza del par actúa sobre un cuerpo distinto: nunca se cancelan entre sí",
        "Ejemplo: la Tierra atrae al libro y el libro atrae a la Tierra",
    ], False),
    ("Diagrama de cuerpo libre", [
        "Aísla el cuerpo y dibuja solo las fuerzas que actúan sobre él",
        "Elige un eje paralelo a la aceleración",
        "Escribe ΣF = m a en cada eje y resuelve el sistema",
    ], False),
    ("Ejemplo: plano inclinado liso", [
        "Un bloque baja por un plano de 30° sin fricción",
        "Eje paralelo al plano: m g sen θ = m a",
        "a = g sen θ = 9.81 × 0.500 = 4.91 m/s²",
    ], False),
    ("Errores comunes", [
        "Agregar «m a» al diagrama como si fuera otra fuerza",
        "Suponer que la normal siempre vale m g",
        "Sumar en un mismo diagrama las dos fuerzas de un par acción-reacción",
    ], False),
]

NS = ('xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" '
      'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" '
      'xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"')
XML = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
GUINDA, TINTA, CREMA = "7A1C2C", "2A1F1A", "F6EEDF"

GRUPO = ('<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>'
         '<p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>')


def ph_shape(id_, nombre, ph, xfrm="", cuerpo="<a:p><a:endParaRPr lang=\"es-PE\"/></a:p>", lst=""):
    sppr = f"<p:spPr>{xfrm}</p:spPr>" if xfrm else "<p:spPr/>"
    return (f'<p:sp><p:nvSpPr><p:cNvPr id="{id_}" name="{nombre}"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr>'
            f'<p:nvPr>{ph}</p:nvPr></p:nvSpPr>{sppr}<p:txBody><a:bodyPr/><a:lstStyle>{lst}</a:lstStyle>{cuerpo}</p:txBody></p:sp>')


def xfrm(x, y, cx, cy):
    return f'<a:xfrm><a:off x="{x}" y="{y}"/><a:ext cx="{cx}" cy="{cy}"/></a:xfrm>'


def run(texto, extra=""):
    return f'<a:r><a:rPr lang="es-PE" dirty="0"{extra}/><a:t>{escape(texto)}</a:t></a:r>'


TEMA = (XML + '<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Física 1"><a:themeElements>'
        f'<a:clrScheme name="Física 1"><a:dk1><a:srgbClr val="{TINTA}"/></a:dk1><a:lt1><a:srgbClr val="FFFFFF"/></a:lt1>'
        f'<a:dk2><a:srgbClr val="{GUINDA}"/></a:dk2><a:lt2><a:srgbClr val="{CREMA}"/></a:lt2>'
        '<a:accent1><a:srgbClr val="7A1C2C"/></a:accent1><a:accent2><a:srgbClr val="D9A441"/></a:accent2>'
        '<a:accent3><a:srgbClr val="2F5D8A"/></a:accent3><a:accent4><a:srgbClr val="3E7D4F"/></a:accent4>'
        '<a:accent5><a:srgbClr val="8A5A2B"/></a:accent5><a:accent6><a:srgbClr val="5B4B8A"/></a:accent6>'
        '<a:hlink><a:srgbClr val="2F5D8A"/></a:hlink><a:folHlink><a:srgbClr val="5B4B8A"/></a:folHlink></a:clrScheme>'
        '<a:fontScheme name="Física 1"><a:majorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont>'
        '<a:minorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme>'
        '<a:fmtScheme name="Física 1"><a:fillStyleLst>' + '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>' * 3 + '</a:fillStyleLst>'
        '<a:lnStyleLst>' + '<a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln>' * 3 + '</a:lnStyleLst>'
        '<a:effectStyleLst>' + '<a:effectStyle><a:effectLst/></a:effectStyle>' * 3 + '</a:effectStyleLst>'
        '<a:bgFillStyleLst>' + '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>' * 3 + '</a:bgFillStyleLst></a:fmtScheme>'
        '</a:themeElements></a:theme>')

EST_TIT = f'<a:lvl1pPr><a:defRPr sz="3600" b="1"><a:solidFill><a:srgbClr val="{GUINDA}"/></a:solidFill></a:defRPr></a:lvl1pPr>'
EST_CUERPO = (f'<a:lvl1pPr marL="342900" indent="-342900"><a:buFont typeface="Arial"/><a:buChar char="•"/>'
              f'<a:defRPr sz="2400"><a:solidFill><a:srgbClr val="{TINTA}"/></a:solidFill></a:defRPr></a:lvl1pPr>')

MAESTRA = (XML + f'<p:sldMaster {NS}><p:cSld><p:bg><p:bgPr><a:solidFill><a:srgbClr val="{CREMA}"/></a:solidFill><a:effectLst/></p:bgPr></p:bg>'
           f'<p:spTree>{GRUPO}'
           + ph_shape(2, "Título", '<p:ph type="title"/>', xfrm(609600, 457200, 10972800, 1143000), lst=EST_TIT)
           + ph_shape(3, "Texto", '<p:ph type="body" idx="1"/>', xfrm(609600, 1828800, 10972800, 4343400), lst=EST_CUERPO)
           + '</p:spTree></p:cSld>'
           '<p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>'
           '<p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst></p:sldMaster>')

DISENO = (XML + f'<p:sldLayout {NS} type="obj" preserve="1"><p:cSld name="Título y objetos"><p:spTree>{GRUPO}'
          + ph_shape(2, "Título 1", '<p:ph type="title"/>')
          + ph_shape(3, "Marcador de contenido 2", '<p:ph idx="1"/>')
          + '</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>')


def diapositiva(titulo, lineas, portada):
    tit = f"<a:p>{run(titulo)}</a:p>"
    if portada:
        cuerpo = "".join(f'<a:p><a:pPr marL="0" indent="0"><a:buNone/></a:pPr>{run(l)}</a:p>' for l in lineas)
    else:
        cuerpo = "".join(f"<a:p>{run(l)}</a:p>" for l in lineas)
    return (XML + f'<p:sld {NS}><p:cSld><p:spTree>{GRUPO}'
            + ph_shape(2, "Título 1", '<p:ph type="title"/>', cuerpo=tit)
            + ph_shape(3, "Marcador de contenido 2", '<p:ph idx="1"/>', cuerpo=cuerpo)
            + '</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>')


def rels(lista):
    return (XML + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
            + "".join(f'<Relationship Id="{i}" Type="{t}" Target="{d}"/>' for i, t, d in lista) + "</Relationships>")


n = len(DIAPOS)
ct = (XML + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
      '<Default Extension="xml" ContentType="application/xml"/>'
      '<Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>'
      '<Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>'
      '<Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>'
      '<Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>'
      + "".join(f'<Override PartName="/ppt/slides/slide{i}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>' for i in range(1, n + 1))
      + '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>'
      '<Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>'
      '</Types>')

pres = (XML + f'<p:presentation {NS}><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst>'
        '<p:sldIdLst>' + "".join(f'<p:sldId id="{255 + i}" r:id="rId{i + 2}"/>' for i in range(1, n + 1)) + '</p:sldIdLst>'
        '<p:sldSz cx="12192000" cy="6858000"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>')

core = (XML + '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" '
        'xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" '
        'xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">'
        f'<dc:title>{escape(TITULO)}</dc:title><dc:creator>{escape(AUTOR)}</dc:creator>'
        '<dcterms:created xsi:type="dcterms:W3CDTF">2026-03-23T09:00:00Z</dcterms:created></cp:coreProperties>')
app = (XML + '<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties">'
       f'<Application>Generador de ejemplo</Application><Slides>{n}</Slides></Properties>')

ruta = os.path.join(BASE, "muestras", NOMBRE)
with zipfile.ZipFile(ruta, "w", zipfile.ZIP_DEFLATED) as z:
    z.writestr("[Content_Types].xml", ct)
    z.writestr("_rels/.rels", rels([
        ("rId1", REL + "/officeDocument", "ppt/presentation.xml"),
        ("rId2", "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties", "docProps/core.xml"),
        ("rId3", REL + "/extended-properties", "docProps/app.xml"),
    ]))
    z.writestr("docProps/core.xml", core)
    z.writestr("docProps/app.xml", app)
    z.writestr("ppt/presentation.xml", pres)
    z.writestr("ppt/_rels/presentation.xml.rels", rels(
        [("rId1", REL + "/slideMaster", "slideMasters/slideMaster1.xml"), ("rId2", REL + "/theme", "theme/theme1.xml")]
        + [(f"rId{i + 2}", REL + "/slide", f"slides/slide{i}.xml") for i in range(1, n + 1)]))
    z.writestr("ppt/theme/theme1.xml", TEMA)
    z.writestr("ppt/slideMasters/slideMaster1.xml", MAESTRA)
    z.writestr("ppt/slideMasters/_rels/slideMaster1.xml.rels", rels(
        [("rId1", REL + "/slideLayout", "../slideLayouts/slideLayout1.xml"), ("rId2", REL + "/theme", "../theme/theme1.xml")]))
    z.writestr("ppt/slideLayouts/slideLayout1.xml", DISENO)
    z.writestr("ppt/slideLayouts/_rels/slideLayout1.xml.rels", rels([("rId1", REL + "/slideMaster", "../slideMasters/slideMaster1.xml")]))
    for i, (t, ls, portada) in enumerate(DIAPOS, 1):
        z.writestr(f"ppt/slides/slide{i}.xml", diapositiva(t, ls, portada))
        z.writestr(f"ppt/slides/_rels/slide{i}.xml.rels", rels([("rId1", REL + "/slideLayout", "../slideLayouts/slideLayout1.xml")]))

indice = {NOMBRE: {
    "titulo": TITULO, "autor": AUTOR, "formato": "pptx", "paginas": n,
    "diapositivas": [{"titulo": t, "lineas": ls} for t, ls, _ in DIAPOS],
    "texto": [" ".join([t] + ls) for t, ls, _ in DIAPOS],
}}
with open(os.path.join(BASE, "js", "muestras-office.js"), "w", encoding="utf-8") as f:
    f.write("// Generado por herramientas/generar_pptx_demo.py. No editar a mano.\n")
    f.write("window.MUESTRAS_OFFICE = ")
    json.dump(indice, f, ensure_ascii=False, indent=1)
    f.write(";\n")
print("Generado:", ruta, f"({n} diapositivas)")
