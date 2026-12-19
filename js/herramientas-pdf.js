/* Herramientas PDF: lectura con pdf.js, detección de capítulos, texto para búsqueda,
   miniaturas y visor integrado. pdf.js se carga solo cuando hace falta. */
{
  const F1 = window.F1;
  const VERSION = '3.11.174';
  const BASE = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${VERSION}/build/`;
  let carga;

  F1.pdfjs = function () {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (carga) return carga;
    carga = new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = BASE + 'pdf.min.js';
      s.onload = () => {
        if (!window.pdfjsLib) return rej(new Error('pdf.js no disponible'));
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = BASE + 'pdf.worker.min.js';
        res(window.pdfjsLib);
      };
      s.onerror = () => { carga = null; rej(new Error('No se pudo cargar el lector de PDF (¿sin conexión?).')); };
      document.head.appendChild(s);
    });
    return carga;
  };

  // Traduce los errores de pdf.js que dependen del archivo (no de la conexión) a un mensaje claro.
  F1.errorDeArchivo = function (err) {
    switch (err?.name) {
      case 'InvalidPDFException': return 'El archivo está dañado o no es un PDF.';
      case 'PasswordException': return 'El PDF está protegido con contraseña.';
      case 'MissingPDFException': return 'No se encontró el archivo.';
      case 'UnexpectedResponseException': return 'El servidor no entregó el archivo.';
      default: return '';
    }
  };

  F1.abrirPDF = async function (fuente) {
    const lib = await F1.pdfjs();
    const params = fuente instanceof ArrayBuffer || ArrayBuffer.isView(fuente) ? { data: fuente } : { url: fuente };
    return lib.getDocument(params).promise;
  };

  // Agrupa los fragmentos de texto de una página en líneas, de arriba hacia abajo.
  async function lineas(pagina) {
    const tc = await pagina.getTextContent();
    const items = tc.items.filter(i => i.str && i.str.trim());
    const filas = [];
    for (const it of items) {
      const y = it.transform[5], alto = Math.abs(it.transform[3]) || it.height || 10;
      let f = filas.find(r => Math.abs(r.y - y) < alto * 0.5);
      if (!f) { f = { y, alto, partes: [] }; filas.push(f); }
      f.partes.push({ x: it.transform[4], s: it.str });
      f.alto = Math.max(f.alto, alto);
    }
    filas.sort((a, b) => b.y - a.y);
    return filas.map(f => ({ y: f.y, alto: f.alto, texto: f.partes.sort((a, b) => a.x - b.x).map(p => p.s).join(' ').replace(/\s+/g, ' ').trim() }));
  }

  /* Analiza un PDF recién subido. No inventa datos: todo lo que devuelve sale del archivo,
     y cada capítulo indica su origen (marcador o texto) para que el editor lo revise. */
  F1.analizarPDF = async function (datos, progreso = () => {}) {
    const pdf = await F1.abrirPDF(datos);
    const n = pdf.numPages;
    const res = { paginas: n, titulo: '', autor: '', capitulos: [], numeracion: 'ninguna', texto: [], avisos: [] };
    try {
      const meta = await pdf.getMetadata();
      res.titulo = (meta.info?.Title || '').trim();
      res.autor = (meta.info?.Author || '').trim();
    } catch (e) { /* sin metadatos */ }

    // 1) Marcadores (outline)
    let candidatos = [];
    try {
      let ol = await pdf.getOutline();
      if (ol && ol.length === 1 && ol[0].items?.length) ol = ol[0].items; // raíz con el título del libro
      for (const it of ol || []) {
        let dest = it.dest;
        if (typeof dest === 'string') dest = await pdf.getDestination(dest);
        if (!Array.isArray(dest) || dest[0] == null) continue;
        const idx = typeof dest[0] === 'number' ? dest[0] : await pdf.getPageIndex(dest[0]);
        candidatos.push({ titulo: (it.title || '').trim(), inicio: idx + 1, origen: 'marcador' });
      }
    } catch (e) { res.avisos.push('No se pudieron leer los marcadores del PDF.'); }

    // 2) Texto de cada página (para búsqueda y detección por títulos)
    const limite = Math.min(n, 600);
    const patron = /^(cap[íi]tulo|chapter|unidad|tema|parte)\s+([0-9]{1,3}|[ivxlcdm]{1,7})\b\.?\s*[:.\-–—]?\s*(.*)$/i;
    const numeros = [];
    const porTexto = [];
    const indice = []; // entradas leídas de una página de contenido/índice: solo sirven para comparar
    const paginasIndice = [];
    for (let p = 1; p <= limite; p++) {
      const pag = await pdf.getPage(p);
      const ls = await lineas(pag);
      res.texto.push(ls.map(l => l.texto).join(' '));
      // Una página de contenido (índice) menciona varios capítulos: no es el inicio de ninguno.
      const coinciden = ls.filter(l => patron.test(l.texto));
      const esIndice = /^(contenido|contenidos|[íi]ndice|tabla de contenidos?|contents|table of contents)\b/i.test(ls[0]?.texto || '') || coinciden.length >= 2;
      if (esIndice) {
        paginasIndice.push(p);
        for (const l of coinciden) {
          const m = l.texto.match(patron), num = l.texto.match(/[\s.·…]+(\d{1,4})$/);
          indice.push({ clave: (m[1] + ' ' + m[2]).toLowerCase(), impreso: num ? num[1] : '', titulo: l.texto.replace(/[\s.·…]+\d{1,4}$/, '').trim() });
        }
      } else {
        for (const l of ls.slice(0, 3)) {
          const m = l.texto.match(patron);
          if (m) { porTexto.push({ titulo: l.texto, inicio: p, origen: 'texto', clave: (m[1] + ' ' + m[2]).toLowerCase() }); break; }
        }
      }
      // número impreso: una línea que solo contiene un número, al inicio o al final de la página
      for (const l of [...ls.slice(0, 2), ...ls.slice(-2)]) if (/^\d{1,4}$/.test(l.texto)) { numeros.push([p, +l.texto]); break; }
      pag.cleanup();
      if (p % 5 === 0 || p === limite) progreso(p, limite);
    }
    if (n > limite) res.avisos.push(`Solo se analizaron las primeras ${limite} páginas para la búsqueda de texto.`);
    if (!candidatos.length) {
      const vistos = new Set();
      candidatos = porTexto.filter(c => !vistos.has(c.clave) && vistos.add(c.clave));
      if (candidatos.length) res.avisos.push('No hay marcadores: los capítulos se propusieron a partir del texto. Revisa títulos y páginas.');
    }
    candidatos.sort((a, b) => a.inicio - b.inicio);
    candidatos.forEach((c, i) => { c.fin = i < candidatos.length - 1 ? Math.max(c.inicio, candidatos[i + 1].inicio - 1) : n; });

    // 3) Numeración impresa: etiquetas de página del PDF o, si no hay, un desfase constante detectado en el texto
    let etiquetas = null;
    try { etiquetas = await pdf.getPageLabels(); } catch (e) { /* sin etiquetas */ }
    if (etiquetas && etiquetas.some((l, i) => l && l !== String(i + 1))) {
      res.numeracion = 'etiquetas';
      res.etiquetas = etiquetas;
      candidatos.forEach(c => { c.impresoInicio = etiquetas[c.inicio - 1] || ''; c.impresoFin = etiquetas[c.fin - 1] || ''; });
    } else if (numeros.length >= 3) {
      const cuenta = {};
      numeros.forEach(([p, k]) => { const d = p - k; cuenta[d] = (cuenta[d] || 0) + 1; });
      const [desfase, veces] = Object.entries(cuenta).sort((a, b) => b[1] - a[1])[0];
      if (veces >= Math.max(3, numeros.length * 0.6)) {
        res.numeracion = 'texto';
        res.desfase = +desfase;
        candidatos.forEach(c => {
          const a = c.inicio - res.desfase, b = c.fin - res.desfase;
          c.impresoInicio = a >= 1 ? String(a) : ''; c.impresoFin = b >= 1 ? String(b) : '';
        });
        res.avisos.push(`La numeración impresa se estimó a partir del texto (página del archivo − ${res.desfase}). Verifícala.`);
      }
    }
    // 4) Comparación con el índice impreso, si el documento lo tiene (no se usa para inventar capítulos).
    if (paginasIndice.length) {
      res.avisos.push(`Se encontró una página de contenido (pág. ${paginasIndice.join(', ')} del archivo); se usó para comparar páginas y completar títulos cortados, no como inicio de capítulo.`);
      const origenTexto = candidatos.filter(c => c.origen === 'texto');
      for (const e of indice) {
        const c = origenTexto.find(x => x.clave === e.clave);
        if (!c && origenTexto.length) res.avisos.push(`El índice menciona «${e.clave}», pero no se encontró su título en las páginas: agrégalo a mano si corresponde.`);
        if (c && e.titulo.length > c.titulo.length && F1.norm(e.titulo).startsWith(F1.norm(c.titulo))) { c.titulo = e.titulo; c.tituloDelIndice = true; }
        if (c && e.impreso && c.impresoInicio && e.impreso !== c.impresoInicio) res.avisos.push(`El índice indica la página impresa ${e.impreso} para «${e.clave}», pero la detección dio ${c.impresoInicio}. Revísalo.`);
      }
    }
    if (res.numeracion === 'ninguna') res.avisos.push('No se pudo identificar la numeración impresa con certeza: solo se usan páginas del archivo.');
    if (!candidatos.length) res.avisos.push('No se detectó un índice ni títulos de capítulo. Agrega los capítulos manualmente indicando sus páginas.');
    res.capitulos = candidatos.map(c => ({ titulo: c.titulo, inicio: c.inicio, fin: c.fin, impresoInicio: c.impresoInicio || '', impresoFin: c.impresoFin || '', unidad: '', tema: '', origen: c.origen }));
    pdf.destroy();
    return res;
  };

  // Miniatura de la primera página (JPEG en data URL), guardada en IndexedDB.
  F1.miniatura = async function (clave, fuente) {
    const guardada = await F1.archivos.obtener('miniatura', clave).catch(() => null);
    if (guardada) return guardada;
    const pdf = await F1.abrirPDF(fuente);
    const pag = await pdf.getPage(1);
    const vp0 = pag.getViewport({ scale: 1 });
    const vp = pag.getViewport({ scale: 360 / vp0.width });
    const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height;
    await pag.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
    const url = c.toDataURL('image/jpeg', 0.82);
    pdf.destroy();
    F1.archivos.poner('miniatura', clave, url).catch(() => {});
    return url;
  };

  /* Visor integrado: renderiza una página a la vez, con navegación, zoom y capítulos.
     Funciona en celulares (los navegadores móviles no suelen mostrar PDF dentro de un iframe). */
  F1.Visor = class {
    constructor(cont, opciones = {}) {
      this.cont = cont; this.op = opciones; this.pagina = opciones.pagina || 1; this.zoom = 1; this.render = null;
    }
    async abrir(url) {
      this.url = url;
      this.cont.innerHTML = `<div class="visor-barra">
          <button class="btn peq" data-a="ant" aria-label="Página anterior">${F1.ico.flechaIzq}</button>
          <label class="oculto" for="vPag">Página del archivo</label><input id="vPag" type="number" min="1" value="${this.pagina}">
          <span class="pg" id="vInfo">Cargando…</span>
          <button class="btn peq" data-a="sig" aria-label="Página siguiente">${F1.ico.flechaDer}</button>
          <span style="flex:1"></span>
          <button class="btn peq" data-a="menos" aria-label="Reducir">${F1.ico.menos}</button>
          <button class="btn peq" data-a="mas" aria-label="Ampliar">${F1.ico.mas}</button>
        </div><div class="visor-hoja" id="vHoja"><p class="muted">Cargando documento…</p></div>`;
      this.hoja = F1.qs('#vHoja', this.cont);
      this.cont.addEventListener('click', e => {
        const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
        if (a === 'ant') this.ir(this.pagina - 1);
        if (a === 'sig') this.ir(this.pagina + 1);
        if (a === 'mas') { this.zoom = Math.min(3, this.zoom * 1.2); this.dibujar(); }
        if (a === 'menos') { this.zoom = Math.max(0.4, this.zoom / 1.2); this.dibujar(); }
      });
      F1.qs('#vPag', this.cont).addEventListener('change', e => this.ir(+e.target.value));
      try {
        this.pdf = await F1.abrirPDF(url);
        try { this.etiquetas = await this.pdf.getPageLabels(); } catch (e) { this.etiquetas = null; }
        await this.ir(this.pagina);
      } catch (err) {
        if (F1.errorDeArchivo(err)) {
          // El lector cargó, pero el archivo no es un PDF válido o está protegido.
          this.hoja.innerHTML = `<div class="alerta error" style="margin:12px"><b>No se pudo abrir este PDF.</b> ${F1.esc(F1.errorDeArchivo(err))} Si crees que es un error, usa «Reportar» para avisar al equipo docente.</div>`;
          F1.qs('#vInfo', this.cont).textContent = 'Archivo no legible';
          this.op.alFallar?.(err);
          return;
        }
        // Sin pdf.js (sin conexión o archivo local): visor del navegador como respaldo.
        this.hoja.innerHTML = `<p class="peq muted" style="margin:0 0 8px">No se pudo cargar el lector integrado (¿sin conexión?). Se usa el visor del navegador; en algunos celulares solo permite descargar el archivo.</p><iframe title="Documento PDF" src="${F1.esc(url)}#page=${this.pagina}"></iframe>`;
        F1.qs('#vInfo', this.cont).textContent = 'Visor del navegador';
        this.respaldo = true;
      }
    }
    async ir(p) {
      if (this.respaldo) { this.pagina = p; this.hoja.innerHTML = `<iframe title="Documento PDF" src="${F1.esc(this.url)}#page=${p}"></iframe>`; return; }
      if (!this.pdf) return;
      this.pagina = Math.min(this.pdf.numPages, Math.max(1, p | 0));
      await this.dibujar(true);
      this.op.alCambiar?.(this.pagina);
    }
    async dibujar(nuevaPagina) {
      if (!this.pdf) return;
      const pag = await this.pdf.getPage(this.pagina);
      const ancho = Math.max(280, this.hoja.clientWidth - 28);
      const vp0 = pag.getViewport({ scale: 1 });
      const escala = ancho / vp0.width * this.zoom;
      const vp = pag.getViewport({ scale: escala });
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const c = document.createElement('canvas');
      c.width = Math.floor(vp.width * dpr); c.height = Math.floor(vp.height * dpr);
      c.style.width = Math.floor(vp.width) + 'px'; c.style.height = Math.floor(vp.height) + 'px';
      c.setAttribute('aria-label', `Página ${this.pagina} del documento`);
      if (this.render) { try { this.render.cancel(); } catch (e) { /* nada */ } }
      this.render = pag.render({ canvasContext: c.getContext('2d'), viewport: vp, transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null });
      try { await this.render.promise; } catch (e) { return; }
      this.hoja.replaceChildren(c);
      if (nuevaPagina) this.hoja.scrollTop = 0;
      F1.qs('#vPag', this.cont).value = this.pagina;
      const et = this.etiquetas?.[this.pagina - 1] || this.op.etiqueta?.(this.pagina);
      F1.qs('#vInfo', this.cont).textContent = `de ${this.pdf.numPages}` + (et && et !== String(this.pagina) ? ` · pág. impresa ${et}` : '');
    }
    destruir() { try { this.pdf?.destroy(); } catch (e) { /* nada */ } }
  };
}
