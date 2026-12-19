# Física 1 · FIIS: página educativa del curso (prototipo)

Prototipo funcional de la página del curso Física 1 de la Facultad de Ingeniería Industrial y de Sistemas.
Tres partes principales, **abiertas sin iniciar sesión**:

1. **Laboratorio virtual:** cinco experiencias con toma de datos (tabla, gráfica, ajuste lineal e incertidumbre) y
   cinco simulaciones de conceptos.
2. **Biblioteca:** teoría y apuntes, libros, presentaciones de los profesores (PowerPoint), separatas, guías y
   formularios; con visor, búsqueda dentro del texto y capítulos. Incluye material real del Drive del curso,
   enlazado (no copiado), el sílabo y los 15 PDF de la carpeta «Teoría (Temas Generales)», organizados por tema.
3. **PC y exámenes pasados:** enunciados y soluciones, vistos por evaluación o **por pregunta y tema**. Incluye
   los solucionarios de los parciales 2025-II y 2026-I del Drive.

Además: temas por unidad, banco de problemas con pistas y verificación, avisos, «Mi avance» (sin cuenta), panel
docente y administración. Solo el equipo docente inicia sesión, para publicar y editar.

**Autores de la página:** Isaías Richard Josué Ticona Espíritu, Jerome Santiago Silva Juro, Franco Stefano
Jhosmel Obregón Alvarado y Carlos Nemecio Torvisco Contreras (sección «Autores» en Ayuda y en el pie de página).

> **Contenido real y de ejemplo.** Los materiales y exámenes que vienen del Drive del curso se marcan «Google
> Drive». Lo demás (algunas PC, el EF, el libro y la presentación de muestra, varios problemas) es ilustrativo y
> lleva la marca «ejemplo». Las 10 unidades, el cronograma, los laboratorios y el sistema de evaluación siguen el **sílabo 2026-1**.

---

## 1. Cómo abrirlo

> Guía paso a paso para probarla, publicarla en internet y agregar material: **[PUESTA_EN_MARCHA.md](PUESTA_EN_MARCHA.md)**.

La página es estática (HTML, CSS y JavaScript sin compilación). Sírvela con cualquier servidor local:

```powershell
python -m http.server 8765
```

y abre `http://localhost:8765`. El visor de PDF y la lectura de PowerPoint necesitan el servidor (usan `fetch`).

El lector de PDF (pdf.js 3.11) se descarga de jsDelivr solo cuando se abre un PDF. Sin conexión, el visor
usa el lector del navegador como respaldo y la detección de capítulos no está disponible. PowerPoint y Word
se leen en el navegador sin librerías externas.

### Acceso para docentes (simulado)

Los estudiantes **no tienen cuenta**. El equipo docente entra desde el pie de página, «Acceso para docentes»,
eligiendo una cuenta de ejemplo (no hay contraseñas):

| Cuenta | Rol | Puede |
|---|---|---|
| Jorge Paredes (jefe de práctica) | Colaborador | Subir y editar materiales, evaluaciones, problemas y temas **como borrador** y pedir revisión |
| Prof. Carmen Rojas | Docente o editor | Además: publicar, archivar y eliminar; avisos; estadísticas; soluciones «solo docentes» |
| Administración del curso | Administrador | Además: cuentas del equipo, permisos por rol, categorías, configuración, exportar datos |

«Administración → Datos → Restablecer datos» vuelve al estado inicial.

---

## 2. Recorridos

**Estudiante (sin cuenta)**
- *Laboratorio:* Inicio → Laboratorio → «Caída libre» → elige la altura → «Soltar la esfera» (3 lecturas por
  altura, 5 alturas) → la tabla y la gráfica se completan solas → resultado `g = (9.80 ± 0.02) m/s²` → anota
  su valor → «Comparar con el valor de referencia» → descarga la tabla en CSV para su informe.
- *Biblioteca:* Biblioteca → filtro «Presentación» → abre las diapositivas del profesor y avanza con las flechas
  (o descarga el .pptx). En un libro, entra directo a un capítulo desde la lista lateral.
- *Evaluaciones:* PC y exámenes → «Por pregunta y tema» → filtra «Rozamiento» → abre el enunciado en la página
  exacta de la pregunta → intenta → ve la solución (pública, o tras marcar «Ya intenté esta práctica»).
- *Retomar:* «Mi avance» (arriba a la derecha) muestra lo último que abrió, favoritos, temas estudiados,
  problemas resueltos y tablas de laboratorio guardadas. En «Mis datos» puede descargarlo o borrarlo.

**Docente**
- *Subir diapositivas:* Acceso para docentes → Panel → Materiales → «Subir material» → elige el .pptx (se leen
  título, autor y el texto de cada diapositiva) → opcional: sube la versión PDF para que se vean imágenes y
  fórmulas → «Verificar y publicar» abre la vista previa y solo publica si el archivo se lee.
- *Subir una PC:* Panel → PC y exámenes → sube el PDF del enunciado → se detectan las preguntas («1.», «Pregunta 2»)
  con su página y puntaje → asigna el tema de cada una → elige la visibilidad de la solución → publica.
- *Colaborador:* prepara el material y pulsa «Guardar y pedir revisión»; el docente lo ve en un aviso de la lista
  de materiales, lo revisa y lo publica. Todo queda en «Historial de cambios» con nombre, fecha y hora.

---

## 3. Qué incluye

| Sección | Ruta | Resumen |
|---|---|---|
| El curso (sílabo) | `#/curso` | Datos generales, profesores, unidades con horas y semanas, cronograma de 17 semanas, los 6 laboratorios (con su experiencia virtual si existe), sistema de evaluación F con calculadora de promedio y bibliografía; el PDF del sílabo está en la biblioteca |
| Inicio | `#/` | Accesos a laboratorio, biblioteca y evaluaciones; buscador; «continúa donde te quedaste»; ruta de unidades; próximas fechas |
| Laboratorio | `#/laboratorio`, `#/laboratorio/<id>`, `#/simulaciones/<id>` | 5 experiencias con toma de datos y 5 simulaciones de conceptos |
| Biblioteca | `#/biblioteca`, `#/biblioteca/<id>` | «Teoría por tema» (carpeta Teoría del curso); PDF, PowerPoint y Word; filtros por tipo, unidad y año; búsqueda por título y por texto; visor; capítulos; favoritos |
| PC y exámenes | `#/evaluaciones` (`?vista=preguntas`), `#/evaluaciones/<id>/enunciado?p=` | Por evaluación o por pregunta y tema; enunciado y solución diferenciados; salto a la página de cada pregunta |
| Temas | `#/temas`, `#/temas/<id>` | 10 unidades del sílabo y 19 temas; cada unidad muestra sus semanas, horas y lo que incluye el sílabo: explicación, fórmulas con unidades, diagrama, ejemplo, errores comunes; enlaces al laboratorio, lecturas y preguntas de evaluaciones del tema |
| Problemas | `#/problemas`, `#/problemas/<id>`, `#/practica` | 25 problemas con pistas progresivas, verificación numérica y solución oculta; generador de prácticas |
| Avisos | `#/avisos` | Calendario de evaluaciones, entregas y novedades |
| Buscar | `#/buscar?q=` | Temas, problemas, experiencias, materiales (también por contenido) y preguntas de evaluaciones |
| Mi avance | `#/mi-avance` | Avance, recientes, favoritos, laboratorio, «Mis datos» (qué se guarda, descargar, cargar, borrar) |
| Panel docente | `#/panel/...` | Estadísticas, materiales, PC y exámenes, temas, problemas, avisos, reportes, historial de cambios |
| Administración | `#/admin/...` | Cuentas del equipo, permisos por rol, categorías, configuración, exportar e importar datos |

---

## 4. Laboratorio virtual

Cada experiencia tiene objetivo, fundamento, materiales, procedimiento, supuestos del modelo y preguntas para el
informe. Los instrumentos tienen **resolución** (las lecturas salen redondeadas a ella) y **error aleatorio**
(ruido gaussiano), así que dos lecturas iguales no siempre coinciden, como en el laboratorio real.

| Experiencia | Variable que controla | Mide | Gráfica | Resultado |
|---|---|---|---|---|
| Caída libre (U2) | altura h, 0.20–1.50 m | tiempo con fotopuerta (0.1 ms), 3 lecturas | h vs t² | g = 2b |
| Segunda ley en riel de aire (U3) | masa colgada m, 10–100 g | tiempo en 0.800 m (1 ms), 3 lecturas | a vs F | masa total M = 1/b; el intercepto estima el rozamiento residual |
| Ley de Hooke (U7) | masa colgada, 0–300 g | longitud con regla (1 mm), carga y descarga | F vs L | k = b; L₀ = −a/b |
| Rozamiento estático (U3) | bloque A, B o C | ángulo crítico con transportador (0.5°) | ensayos | μs = tan θ̄ con su incertidumbre |
| Principio de Arquímedes (U9, Laboratorio N.° 4 del sílabo) | profundidad sumergida h, 0–10 cm; líquido A, B o C | peso aparente con sensor de fuerza (0.01 N), 3 lecturas | F vs h | ρ_L = −b/(gA); además el peso W = a y la densidad del cilindro |

La experiencia de Arquímedes se basa en el experimento de densidad de la guía de laboratorio que está en el Drive
(allí se usa una balanza con jinetillos; aquí, un sensor de fuerza).

**Cálculo y precisión.** Ajuste lineal por mínimos cuadrados con incertidumbre de pendiente e intercepto; en
rozamiento, promedio y desviación estándar del promedio. La incertidumbre se redondea a una cifra significativa
(dos si empieza en 1 o 2) y el valor a la misma cifra decimal: nunca se muestra más precisión de la que dan los
datos. El valor de referencia (g = 9.81, la masa de la balanza, la k y la μ ocultas del equipo) queda **oculto**
hasta que el estudiante decide verlo; luego se compara con el criterio de dos incertidumbres.

**Datos del estudiante.** La tabla se guarda en el navegador, se puede borrar fila por fila, descargar en CSV
(con tildes correctas en Excel) y, en Hooke, rozamiento y Arquímedes, «cambiar de equipo» para obtener otros
valores ocultos. Con «reducir movimiento» activado en el sistema, la medición es inmediata, sin animación.

Las simulaciones de conceptos (parabólico, gráficas del MRUV, segunda ley y fricción, energía, choques) siguen
disponibles en la misma sección. Laboratorios del sílabo sin experiencia virtual todavía: N.° 1 Medición, N.° 3 Trabajo y energía / Dinámica de
rotación (polea con masa, ver sección 10), N.° 5 Sonido y cuerdas vibrantes, N.° 6 Dilatación lineal y calor específico.

---

## 5. Biblioteca: tipos, formatos y capítulos

**Tipos de material** (editables en Administración → Categorías): Sílabo, Libro, Teoría y apuntes, Problemas
resueltos, Informe de laboratorio, Presentación, Separata, Guía, Hoja de cálculo, Formulario, Otro.

**Datos de cada material:** título, autor o profesor, año, tipo, formato, unidad, tema, descripción, número de
páginas o diapositivas, capítulos (solo PDF), portada opcional, descarga permitida o no, estado (borrador,
publicado, archivado), versión, versiones anteriores, historial de cambios y, para PowerPoint o Word, una
versión PDF opcional para ver en línea.

| Formato | Cómo se ve en la página |
|---|---|
| PDF | Completo, en el visor (páginas, zoom, capítulos) |
| PowerPoint `.pptx`, Word `.docx` | **Texto** de cada diapositiva o sección, una a la vez; si el docente sube la versión PDF, también completo |
| `.ppt`, `.doc`, `.xlsx` antiguos | No se pueden leer en el navegador: solo descarga (o la versión PDF si la suben) |
| Enlace de Google Drive (PDF, Hojas, Documentos, Presentaciones) | Vista previa de Drive dentro de la página y botón «Abrir en Google Drive»; necesita internet y que el archivo esté compartido como «Cualquier persona con el enlace» |
| `.pps` en Drive | Drive no lo muestra en vista previa: solo «Abrir en Google Drive» |

### Material del Drive del curso

Los archivos se **enlazan**, no se copian: siguen en el Drive y la página guarda solo su identificador. Cada uno
muestra su ubicación en el Drive, su nombre original, el contenido que se leyó y una lista **«Datos por
confirmar»** con lo que no se pudo verificar (autor, año, unidad).

| Material | Unidad | Observación |
|---|---|---|
| Diapositivas «Introducción y vectores · 1ra Unidad» (H. Valdivia) | U1 | Se lee completo; incluye su bibliografía |
| Sesión 1 y Sesión 2 de cinemática | U2 | La Sesión 1 tiene la marca de agua de otra universidad (2021): confirmar si se usa |
| Sesión 4: conservación | U4 | No hay Sesión 3 en la carpeta |
| Guía de laboratorio: densidad y tensión superficial | U9 | Facultad de Ciencias, 2009 |
| Hoja de datos del Laboratorio N.° 2 (Google Sheets) | U3 | |
| Presentación de temperatura (.pps) | U10 | No se pudo leer: datos por confirmar |
| Apuntes en cuaderno (PDF de 161 MB) | — | No se leyó por su tamaño |

No se enlazó la copia del libro de Sears-Zemansky que hay en la carpeta, porque es un libro con derechos de autor.

### Carpeta «Teoría (Temas Generales)»

Los 15 PDF están copiados en `muestras/teoria/` con nombres claros y se muestran en la biblioteca en el bloque
**«Teoría por tema»** (un material con capítulos de dos temas aparece en ambos) y en «Lecturas y materiales» de cada
tema. Cada uno indica su carpeta y su nombre original. Su texto está en `js/teoria-indice.js` para la búsqueda.
Los capítulos se armaron con los encabezados del texto (págs. del archivo, comprobadas una por una) y quedan
«Detectado en el texto: revisar» en el panel.

| Tema | Material | Observación |
|---|---|---|
| Elasticidad (U7) | Lámina de preguntas teóricas de elasticidad y MAS; preguntas teóricas de elasticidad resueltas | Sin autor ni año; rótulos «17-2 V», «21-1 V»… por confirmar |
| Fluidos (U9) | Mecánica de fluidos, cap. 4 (H. Medina Guzmán) | Teoría, ejemplos y 40 problemas propuestos |
| Fluidos (U9) | Problemas resueltos de Serway y Sears-Zemansky (E. Quintero Gil, 2010), en texto y escaneado | Son colecciones distintas; la escaneada no se puede buscar por contenido |
| Fluidos (U9) | Hidrodinámica: teorema de Bernoulli; problemas de Bernoulli y continuidad | Sin autor indicado en el documento |
| MAS y ondas (U8) | Vibraciones y ondas (F. Moreno Romero, 2010) | Nivel preuniversitario; tres partes: MAS, ondas y propiedades |
| MAS (U8) | MAS: aplicaciones (P. Cañote, según los datos del PDF); MAS amortiguado (F. J. Junquera); preguntas teóricas de MAS; boletín 3 | El problema 5 de Cañote no trae solución; el boletín 3 empieza en el ejercicio 2 |
| Ondas (U8) | Boletín 4: 17 ejercicios resueltos | **Errata** en el ejercicio 1: divide entre 400 Hz en vez de 440 Hz; λ en el agua ≈ 3.18 m (dice 3,27 m) |
| MAS (U8) | Péndulo simple: informe de laboratorio (C. R. Sosa Ramírez, 2023) | Copia **sin** los datos de quien lo descargó de Studocu; resultados con más cifras de las debidas |
| Termodinámica (U10) | Primera ley: 56 problemas resueltos de Serway, cap. 20 (E. Quintero Gil, 2010) | Capítulos por sección 20.1 a 20.7 |

**Informe del péndulo.** `pendulo.pdf` es una descarga de Studocu que trae en cada página el nombre y el correo
personal de quien lo descargó. La biblioteca usa una copia hecha con `herramientas/redactar_descarga_studocu.py`:
ese texto y el código de rastreo «lOMoAR…» se **borran del archivo** (no se tapan) sin tocar el contenido; se
comprobó que no quedan ni en el texto ni en los objetos internos del PDF, ni en ningún otro archivo publicable, y
que no se perdió ninguna otra línea. Los 15 originales íntegros están en `originales-no-publicar/`, que **no se
publica** (ver PUESTA_EN_MARCHA.md, paso 3). Antes de publicar en internet, confirmar que los PDF de terceros se
pueden redistribuir y que el autor del informe lo autoriza (paso 4).

**Capítulos de libros PDF.** Al subir un PDF se analizan sus **marcadores**; si no hay, los títulos en el texto
(«Capítulo 3…», «Unidad 2…»); se reconoce la página de índice y no se toma como capítulo; se calculan páginas
del archivo e impresas. El editor revisa, corrige, agrega a mano y relaciona cada capítulo con unidad o tema.

**El sistema no inventa datos.** Título y autor se proponen solo si están en las propiedades del archivo; una
diapositiva sin título se muestra «sin título»; si no hay capítulos ni preguntas detectables, se dice y se pide
ingresarlos a mano. Lo detectado aparece marcado «Detectado: revisar» hasta que el editor lo confirma.

---

## 6. PC y exámenes pasados

Cada evaluación tiene código, nombre, ciclo, fecha, tipo, dificultad, temas, etiquetas, PDF del enunciado, PDF
de la solución, visibilidad de la solución, estado, historial y **preguntas** (número, página, puntaje, tema y
extracto del enunciado).

| Visibilidad de la solución | Quién la ve |
|---|---|
| Visible para todos | Cualquiera |
| Visible después de marcar «Ya la intenté» | Quien lo marca (queda anotado solo en su navegador) |
| Oculta: solo docentes | El equipo docente con sesión |

Enunciado (borde azul, ícono de documento) y solución (fondo guinda, ícono con marca) se distinguen por color,
ícono y texto. Las preguntas se detectan del texto del enunciado y el docente revisa su página y tema; con eso se
arma la vista «por pregunta y tema» y la lista de preguntas en cada página de tema.

**Evaluaciones desde Drive.** Los parciales EP 2025-II y EP 2026-I son solucionarios: enunciado y solución en un
mismo archivo. La página muestra primero un **resumen propio** de cada problema (no copia el texto del examen) y
una compuerta: el archivo se abre después de marcar «Ya los intenté», según la visibilidad elegida. Como la página
no puede leer el texto de un archivo de Drive, la **página de cada pregunta queda «por confirmar»** hasta que un
docente la indique; mientras tanto el enlace lleva al archivo completo.

---

## 7. Gestión de materiales (panel docente)

- **Subir, editar, reemplazar** (la versión anterior se conserva), **clasificar** (tipo, unidad, tema, año),
  **archivar** (se oculta y se puede restaurar) y **eliminar** (definitivo, con confirmación).
- **Vista previa obligatoria:** «Verificar y publicar» abre el archivo tal como lo verán los estudiantes. Si el
  PDF está dañado, protegido o no tiene texto legible, explica el motivo y **no publica**.
- **Enlazar desde Google Drive:** en vez de subir el archivo se puede pegar su enlace (materiales y evaluaciones).
  Se rechazan los enlaces de carpetas. Como la página no puede revisar sola un archivo de Drive, para publicar el
  docente debe mirar la vista previa y marcar «Veo el archivo correctamente». En evaluaciones se puede indicar que
  el archivo «ya trae las soluciones», y la página de cada pregunta pasa a ser opcional.
- **Permisos:** solo quien tiene «Publicar, archivar y eliminar» publica o elimina. El colaborador guarda
  borradores y pide revisión; si edita un material ya publicado, puede corregir datos pero no cambiar el archivo.
- **Historial de cambios:** cada material y evaluación registra quién subió, actualizó, reemplazó, publicó,
  archivó, restauró o retiró, con fecha y hora. La pestaña «Historial de cambios» reúne todo, incluido lo eliminado.
- **Reportes:** los estudiantes reportan archivos que no abren, clasificaciones equivocadas o errores, sin nombre.

---

## 8. Avance sin cuenta: qué se guarda

Todo queda en el `localStorage` del navegador del estudiante y **no se envía a ningún servidor**:

- estado de cada tema (sin empezar, en curso, estudiado);
- por problema: intentos, pistas usadas, si vio la solución, si lo resolvió o lo guardó;
- favoritos (temas, experiencias, simulaciones, materiales, evaluaciones) y las 6 últimas páginas abiertas;
- evaluaciones marcadas como «Ya la intenté»;
- tablas del laboratorio virtual.

En «Mi avance → Mis datos» se explica esto y se puede **descargar** (JSON), **cargar** en otro navegador o
**borrar** todo con confirmación. Los reportes de errores sí llegan al equipo docente, sin nombre. Las
estadísticas de uso se cuentan sin identificar a nadie.

---

## 9. Estructura de archivos

```
index.html                       Estructura general (cabecera, menú, pie)
css/estilos.css                  Diseño guinda y crema, modo claro y oscuro, móvil
js/util.js                       Fórmulas, cifras e incertidumbre, detección de preguntas, íconos, diálogos
js/datos.js                      Contenido inicial, formatos, roles y permisos
js/problemas.js                  Banco de problemas inicial
js/almacen.js                    Datos, sesión del equipo, avance local, archivos (localStorage + IndexedDB), reglas de acceso
js/diagramas.js                  Diagramas en SVG
js/simulaciones.js               Simulaciones de conceptos (canvas) y utilidades de dibujo
js/laboratorio.js                Laboratorio virtual: experiencias, toma de datos, ajuste, resultado
js/herramientas-pdf.js           Lectura de PDF, capítulos, miniaturas, visor, mensajes de error
js/herramientas-office.js        Lectura de PowerPoint y Word (ZIP + XML) y visor de diapositivas
js/vistas-*.js                   Páginas: públicas, práctica, materiales, gestión (panel y administración)
js/app.js                        Enrutador y cabecera
js/muestras-indice.js            Texto precalculado de los PDF de muestra
js/muestras-office.js            Texto precalculado de la presentación de muestra
js/teoria-indice.js              Texto por página del sílabo y de los PDF de teoría (generado)
muestras/                        PDF y .pptx de ejemplo y el sílabo
muestras/teoria/                 Los 15 PDF de la carpeta «Teoría (Temas Generales)» (el del péndulo, sin datos de descarga)
originales-no-publicar/          Los 15 PDF originales sin cambios: respaldo local, NO se publica
herramientas/generar_pdfs_demo.py    Genera los PDF de muestra y su índice
herramientas/generar_pptx_demo.py    Genera la presentación de muestra y su índice
herramientas/indexar_teoria.py       Regenera js/teoria-indice.js (requiere PyMuPDF)
herramientas/redactar_descarga_studocu.py  Copia de un PDF de Studocu sin los datos de quien lo descargó
```

### Escritura de fórmulas

| Escribe | Se ve |
|---|---|
| `v_0`, `v_{prom}` / `t^2` | subíndices / superíndices |
| `\frac{a}{b}`, `\sqrt{x}`, `\vec{F}` | fracción, raíz, vector |
| `\theta \mu \Delta \omega` / `\sin \cos \tan` | letras griegas / funciones |
| `\cdot \times \approx \le \ge \pm` | símbolos |
| `2.5 m/s^2`, `13.1 N` | unidades rectas después de un número |

En textos, las fórmulas van entre `$…$`.

---

## 10. Qué funciona ya y qué requiere servidor

| Aspecto | Prototipo (funciona hoy) | Producción |
|---|---|---|
| Acceso de estudiantes | Sin cuenta | Igual |
| Acceso del equipo docente | Elegir una cuenta de ejemplo | Correo institucional con SSO (OAuth/OpenID Connect), sin contraseñas en la página |
| Permisos | Revisados en el navegador | **Verificados en el servidor** en cada solicitud |
| Contenido del curso | `localStorage` del navegador que lo editó | Base de datos compartida |
| Archivos subidos | IndexedDB del navegador que los subió | Almacenamiento de archivos con URLs firmadas |
| Archivos enlazados de Drive | Vista previa de Drive; dependen de que el dueño mantenga el enlace público | Igual, o copiarlos al almacenamiento propio si el equipo docente tiene los derechos |
| «Sin descarga» y soluciones ocultas | Se oculta el botón | El servidor no entrega el archivo; hoy la solución viaja al navegador aunque no se muestre |
| Historial de cambios | En el navegador, editable | Registro en el servidor, no editable |
| PowerPoint con imágenes y fórmulas | Texto + versión PDF que sube el docente | Conversión automática a PDF en el servidor (LibreOffice) |
| PDF escaneados | Sin texto: sin capítulos ni preguntas detectadas | OCR en el servidor |
| Búsqueda dentro de archivos | Índice en memoria | Índice de texto completo |
| Reportes y estadísticas | Locales + datos de ejemplo | Eventos anónimos en el servidor |
| Avance del estudiante | Local, con descargar y borrar | Igual (no requiere servidor) |

`js/almacen.js` (`F1.DB`, `F1.sesion`, `F1.archivos`, `F1.acceso`) está separado para reemplazarlo por una API.

**Especificación pendiente: polea con masa (U6, Laboratorio N.° 3).** Bloque m colgado de una polea (disco o aro) de masa M y radio R;
a = m g / (m + I/R²), T = m (g − a); controles m, M, R, forma y altura; muestra a, α, T, v y ω y barras de energía.

---

## 11. Para confirmar con el equipo docente

- **Sílabo 2026-1 incorporado.** Unidades, semanas, laboratorios y evaluación salen de él. Las fechas de cada
  ciclo no están en el sílabo (solo semanas): se publican en Avisos. En la bibliografía, el segundo autor de Serway
  aparece ilegible en el sílabo y se dejó así. Los enlaces a solucionarios de internet que trae el sílabo no se
  copiaron a la página.
- **Temas que el sílabo incluye y la página aún no desarrolla:** fuerza gravitatoria y fuerzas ficticias (U3), centro
  de masa como tema propio (U5), rodadura (U6), oscilaciones amortiguadas y forzadas (U8), cambios de fase y
  propagación del calor (U10). Cada unidad los muestra en «Lo que incluye el sílabo».
- **Carpetas sin acceso:** varias subcarpetas del Drive (PC1–PC5, Unidad 1–5, Semana N, Termodinámica, M.A.S,
  Péndulo, Fluidos, Elasticidad, entre otras) no se pudieron abrir. Cuando estén compartidas, se pueden enlazar
  desde el panel.
- **Páginas de las preguntas** de los parciales del Drive: indicarlas en Panel → PC y exámenes.
- Autor, año y unidad de cada material del Drive y de la carpeta Teoría: revisar la lista «Datos por confirmar» de cada uno.
- **Derechos de los PDF de teoría** copiados a la página, y permiso del autor del informe del péndulo (su carátula
  conserva su nombre y su código de estudiante).
- **Ciclo en la configuración:** dice 2026-II, pero el sílabo cargado es el de 2026-1.
- Experiencias del laboratorio: confirmar que corresponden a las prácticas presenciales del curso y sus rangos.
- Tipos de material y visibilidad por defecto de las soluciones.
- Quiénes del equipo serán colaboradores y quiénes docentes con permiso de publicar.

## 12. Diseño y accesibilidad

- Guinda `#7a1c2c` y crema `#f6eedf`; tipografías Archivo, Source Sans 3 y STIX Two (fórmulas).
- Modo claro y oscuro; desde 375 px; respeta «reducir movimiento».
- Controles de 44 px en pantallas táctiles, navegación por teclado (también en el visor de diapositivas),
  etiquetas en todos los campos, estados con texto e ícono además del color, mensajes útiles cuando no hay
  resultados o un archivo no abre, y respuestas y referencias ocultas hasta que se piden.
