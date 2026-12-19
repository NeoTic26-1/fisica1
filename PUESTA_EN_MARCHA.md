# Cómo poner en funcionamiento la página de Física I

Guía paso a paso para probar la página en una computadora, publicarla en internet y mantenerla al día.
No hace falta saber programar para los pasos 1 a 3. El detalle técnico está en el `README.md`.

---

## 1. Qué necesitas

- **La carpeta de la página**, con sus subcarpetas (`css`, `js`, `muestras`, `herramientas`) y el archivo
  `index.html`. Pesa unos 17 MB, casi todo por los PDF de `muestras/teoria`.
- La carpeta `originales-no-publicar` guarda los 15 PDF originales **sin cambios**, como respaldo. **Nunca se
  sube a internet**: el original del péndulo tiene el nombre y el correo personal de quien lo descargó de Studocu.
- **Python 3** para probarla en tu computadora y para actualizar el buscador de los PDF
  ([python.org](https://www.python.org/downloads/); al instalar en Windows, marca «Add Python to PATH»).
- **Conexión a internet** mientras se usa: el visor de PDF se descarga al abrir el primer PDF, y los materiales
  enlazados de Google Drive se muestran desde Drive.

> **No abras `index.html` con doble clic.** Así el navegador bloquea la lectura de archivos y la página queda
> incompleta. Siempre ábrela desde un servidor, como en el paso 2.

---

## 2. Probarla en tu computadora

1. Abre la carpeta de la página en el Explorador de archivos.
2. Haz clic en la barra de direcciones, escribe `powershell` y pulsa Enter: se abre una consola en esa carpeta.
3. Escribe este comando y pulsa Enter:

   ```powershell
   python -m http.server 8765
   ```

4. Abre el navegador en **http://localhost:8765**.
5. Para apagarla, vuelve a la consola y pulsa `Ctrl + C`.

**Revisa que funcione:** el inicio muestra las 10 unidades; en Biblioteca aparece «Teoría por tema» con 15
materiales; un PDF se abre en el visor (la página se dibuja al llegar a él); el buscador encuentra «Torricelli» dentro de los archivos.

---

## 3. Publicarla en internet

La página es **estática**: no necesita base de datos ni programas en el servidor. Cualquier servicio que entregue
archivos sirve. Las rutas son relativas, así que también funciona dentro de una subcarpeta (por ejemplo
`…/fisica1/`). Tres opciones:

> **En las tres: sube todo menos la carpeta `originales-no-publicar`.** Lo más seguro es moverla fuera de la
> carpeta de la página antes de publicar (por ejemplo a «Documentos») y devolverla después. El archivo
> `.gitignore` la excluye si usas Git desde la consola, pero **no** cuando arrastras archivos en la web.

### Opción A. GitHub Pages (gratis, con dirección fija)

1. Crea una cuenta en [github.com](https://github.com) y un repositorio nuevo (por ejemplo `fisica1`).
2. En el repositorio: **Add file → Upload files** y arrastra **el contenido** de la carpeta (no la carpeta
   misma), con sus subcarpetas y **sin** `originales-no-publicar`. Pulsa **Commit changes**. Ningún archivo pasa
   del límite de 25 MB por archivo, y son menos de 100 archivos, el máximo por subida.
3. Ve a **Settings → Pages**, en «Branch» elige `main` y la carpeta `/ (root)`, y guarda.
4. En uno o dos minutos la página queda en `https://TU-USUARIO.github.io/fisica1/`.

> En el plan gratuito el repositorio es **público**: cualquiera puede ver y descargar todos los archivos, incluidos
> los PDF. Lee antes el paso 4.

### Opción B. Netlify Drop (la más rápida)

1. Entra a [app.netlify.com/drop](https://app.netlify.com/drop).
2. Arrastra la carpeta de la página, **ya sin** `originales-no-publicar` (o un ZIP de su contenido, con
   `index.html` en la raíz). En segundos te da una dirección.
3. Crea una cuenta gratuita para que la dirección no expire y para poder actualizarla arrastrando la carpeta otra vez.

### Opción C. Servidor de la facultad

Copia la carpeta de la página (sin `originales-no-publicar`) al directorio web que te asignen (por ejemplo `public_html/fisica1/`). Pide que el
servidor use **HTTPS** y que entregue los `.pdf` como `application/pdf` y los `.js` como `text/javascript`
(es lo normal).

---

## 4. Antes de publicar: lista de revisión

Marca cada punto antes de compartir la dirección con los estudiantes.

- [x] **Derechos de los PDF de teoría** (autorización confirmada por el equipo el 18/12/2026). Los 15 archivos de `muestras/teoria` son de otros autores (Hugo Medina
      Guzmán, Erving Quintero Gil, Felipe Moreno Romero, Francisco Javier Junquera, boletines sin autor y
      respuestas de estudiantes). Publicarlos en la página es **redistribuirlos**. Confirma con el equipo docente
      que se pueden compartir. Si no, súbelos al Drive del curso y enlázalos (como los demás materiales del
      Drive), o retíralos.
- [ ] **Contenido de ejemplo.** Lo marcado «ejemplo» es ilustrativo: PC1, PC2 y EF de muestra, el libro y la
      presentación de muestra, varios problemas y los avisos (sus fechas son inventadas). Reemplázalo por material
      real o retíralo, y ajusta el aviso «Prototipo…» de la parte superior (`index.html`, línea con `avisoDemo`).
- [ ] **«Datos por confirmar».** Muchos materiales muestran esta lista (autor, año, rótulos como «17-2 V»).
      Revisa cada uno con el docente responsable.
- [ ] **Ciclo actual.** La configuración dice ciclo `2026-II`, pero el sílabo cargado es el de 2026-1. Si hay un
      sílabo de 2026-II, cámbialo (ver paso 5).
- [x] **Informe del péndulo** (autorización confirmada el 18/12/2026). Se publica una copia sin el nombre, el correo ni el código de rastreo de quien lo
      descargó de Studocu (comprobado: no quedan en el texto ni dentro del archivo, y no se perdió ninguna otra
      línea). La carátula sí conserva el nombre y el **código del estudiante autor**: confirma con él que autoriza
      publicarlo, o pide su versión original.
- [ ] **`originales-no-publicar` fuera de lo que se sube** (ver el aviso del paso 3).
- [ ] **Acceso para docentes.** En este prototipo, «Acceso para docentes» no pide contraseña. No es un riesgo para
      los estudiantes, porque lo que se cambie ahí solo queda en el navegador de quien lo cambió (ver paso 5),
      pero conviene saberlo.

---

## 5. Cómo agregar o cambiar contenido

En este prototipo **no hay servidor**: lo que se edita en el panel docente queda guardado solo en el navegador de
quien lo edita. Para que un cambio lo vean **todos**, hay que cambiar los archivos de la página y volver a
subirlos. Así:

### Agregar un PDF a la biblioteca

1. Copia el PDF a `muestras/teoria/` con un nombre claro, sin espacios ni tildes
   (por ejemplo `rotacion-problemas-resueltos.pdf`).
2. Actualiza el buscador de los PDF. En la consola, dentro de la carpeta de la página:

   ```powershell
   pip install pymupdf
   ```

   ```powershell
   python herramientas/indexar_teoria.py
   ```

   Se regenera `js/teoria-indice.js`. Un PDF escaneado se puede ver, pero el buscador no lo encuentra.

   **Si el PDF viene de Studocu** (dice «Downloaded by …» al pie), primero guarda el original en
   `originales-no-publicar` y publica una copia sin esos datos:

   ```powershell
   python herramientas/redactar_descarga_studocu.py "originales-no-publicar/archivo.pdf" muestras/teoria/archivo-limpio.pdf
   ```

   El script avisa si queda algún dato o si se perdió texto; publica la copia solo si termina sin errores.
3. En `js/datos.js`, busca la lista `teoriaDocs`, copia una entrada parecida y cambia sus datos: `id` (único),
   título, autor y año **solo si el archivo los dice**, tipo, unidad (`u1` a `u10`), tema, ruta del archivo,
   páginas y capítulos (página de inicio y de fin **en el archivo**). Lo que no esté claro va en `porConfirmar`.
4. En `js/datos.js`, sube en 1 el número de `version` (hoy es `9`). Así los navegadores que ya visitaron la
   página cargan el contenido nuevo.
5. Prueba en tu computadora (paso 2) y vuelve a subir los archivos cambiados (paso 3).

### Enlazar un archivo de Google Drive

1. En Drive: **Compartir → Cualquier persona con el enlace → Lector**.
2. Agrega la entrada en `js/datos.js`, en la lista `driveDocs`, con `archivo: 'drive:ID_DEL_ARCHIVO'` (el ID es
   la parte del enlace entre `/d/` y `/view`). Sube `version` y publica como arriba.

### Para qué sirve hoy el panel docente

Sirve para **preparar y revisar**: subir un PDF, ver si se lee bien, detectar capítulos y preguntas, y probar
cómo lo verán los estudiantes. «Administración → Datos → Exportar JSON» guarda un respaldo de todo. Para que
el panel publique de verdad para todos hace falta un servidor (ver `README.md`, sección 10).

---

## 6. Si algo no funciona

| Qué pasa | Por qué | Qué hacer |
|---|---|---|
| La página sale en blanco o incompleta | Se abrió con doble clic (`file://`) | Ábrela con el servidor (paso 2) |
| Un PDF no se ve en el visor | Sin internet no carga el lector de PDF | Revisa la conexión; mientras tanto usa «Descargar» |
| Un material de Drive sale en blanco | El archivo no está compartido con el enlace, o el navegador bloquea Drive | Compartirlo como «Cualquier persona con el enlace»; probar «Abrir en Google Drive» |
| Los cambios no aparecen | El navegador guardó la versión anterior | Sube `version` en `js/datos.js` y recarga con `Ctrl + F5` |
| El buscador no encuentra un PDF nuevo | No se regeneró el índice, o el PDF es escaneado | Ejecuta `herramientas/indexar_teoria.py`; los escaneados necesitan OCR |
| `python` no se reconoce | Python no está instalado o no está en el PATH | Reinstálalo marcando «Add Python to PATH» |
