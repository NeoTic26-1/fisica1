/* Archivos de Office (PowerPoint .pptx y Word .docx) en la biblioteca.
   Los .pptx y .docx son paquetes ZIP con XML: se leen en el navegador, sin servidor, para extraer
   título, autor y el texto de cada diapositiva o párrafo. Con eso se arma una vista de texto y la
   búsqueda. El diseño original (imágenes, fórmulas, animaciones) solo se ve descargando el archivo
   o subiendo además su versión PDF. Los formatos antiguos (.ppt, .doc) no se pueden leer aquí. */
{
  const F1 = window.F1;
  const NS = {
    p: 'http://schemas.openxmlformats.org/presentationml/2006/main',
    a: 'http://schemas.openxmlformats.org/drawingml/2006/main',
    r: 'http://schemas.openxmlformats.org/officeDocument/2006/relationships',
    w: 'http://schemas.openxmlformats.org/wordprocessingml/2006/main',
    dc: 'http://purl.org/dc/elements/1.1/',
  };

  // Formato a partir del nombre del archivo.
  F1.formatoDe = nombre => {
    const ext = String(nombre || '').toLowerCase().split('.').pop();
    return F1.FORMATOS[ext] ? ext : 'otro';
  };

  /* Lector ZIP mínimo (sin ZIP64): lee el directorio central y descomprime con DecompressionStream. */
  async function leerZip(buf) {
    const u8 = new Uint8Array(buf), dv = new DataView(buf);
    let fin = -1;
    for (let i = u8.length - 22; i >= Math.max(0, u8.length - 65557); i--) if (dv.getUint32(i, true) === 0x06054b50) { fin = i; break; }
    if (fin < 0) throw new Error('El archivo no es un documento de Office válido o está dañado.');
    const total = dv.getUint16(fin + 10, true);
    let p = dv.getUint32(fin + 16, true);
    const dec = new TextDecoder();
    const entradas = new Map();
    for (let k = 0; k < total && dv.getUint32(p, true) === 0x02014b50; k++) {
      const metodo = dv.getUint16(p + 10, true), comp = dv.getUint32(p + 20, true);
      const ln = dv.getUint16(p + 28, true), le = dv.getUint16(p + 30, true), lc = dv.getUint16(p + 32, true), local = dv.getUint32(p + 42, true);
      entradas.set(dec.decode(u8.subarray(p + 46, p + 46 + ln)), { metodo, comp, local });
      p += 46 + ln + le + lc;
    }
    return {
      tiene: n => entradas.has(n),
      async bytes(n) {
        const e = entradas.get(n); if (!e) return null;
        const ini = e.local + 30 + dv.getUint16(e.local + 26, true) + dv.getUint16(e.local + 28, true);
        const datos = u8.slice(ini, ini + e.comp);
        if (e.metodo === 0) return datos;
        if (e.metodo !== 8) throw new Error('Compresión no admitida dentro del archivo.');
        if (!('DecompressionStream' in window)) throw new Error('Este navegador no puede leer archivos de Office; actualízalo o sube la versión PDF.');
        return new Uint8Array(await new Response(new Blob([datos]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
      },
      async xml(n) {
        const b = await this.bytes(n); if (!b) return null;
        const doc = new DOMParser().parseFromString(new TextDecoder().decode(b), 'application/xml');
        if (doc.getElementsByTagName('parsererror').length) throw new Error(`Parte dañada en el archivo (${n}).`);
        return doc;
      },
    };
  }
  const todos = (nodo, ns, tag) => [...nodo.getElementsByTagNameNS(NS[ns], tag)];
  const parrafos = nodo => todos(nodo, 'a', 'p').map(p => todos(p, 'a', 't').map(t => t.textContent).join('').replace(/\s+/g, ' ').trim()).filter(Boolean);

  async function metadatos(z) {
    const core = await z.xml('docProps/core.xml').catch(() => null);
    const val = tag => (core?.getElementsByTagNameNS(NS.dc, tag)[0]?.textContent || '').trim();
    let miniatura = '';
    const tb = await z.bytes('docProps/thumbnail.jpeg').catch(() => null);
    if (tb) {
      let bin = '';
      for (let i = 0; i < tb.length; i += 8192) bin += String.fromCharCode(...tb.subarray(i, i + 8192));
      miniatura = 'data:image/jpeg;base64,' + btoa(bin);
    }
    return { titulo: val('title'), autor: val('creator'), miniatura };
  }

  /* PowerPoint: diapositivas en el orden de la presentación, con su título (si el archivo lo marca
     como título) y las demás líneas de texto. No se inventan títulos: si falta, queda vacío. */
  F1.leerPPTX = async function (buf) {
    const z = await leerZip(buf);
    const pres = await z.xml('ppt/presentation.xml');
    if (!pres) throw new Error('No parece una presentación de PowerPoint (.pptx).');
    const rels = await z.xml('ppt/_rels/presentation.xml.rels');
    const destino = {};
    [...(rels?.getElementsByTagName('Relationship') || [])].forEach(r => { destino[r.getAttribute('Id')] = r.getAttribute('Target'); });
    const rutas = todos(pres, 'p', 'sldId').map(s => {
      const t = destino[s.getAttributeNS(NS.r, 'id')] || '';
      return t.startsWith('/') ? t.slice(1) : 'ppt/' + t.replace(/^\.\//, '');
    });
    const diapositivas = [];
    for (const ruta of rutas) {
      const doc = await z.xml(ruta).catch(() => null);
      if (!doc) { diapositivas.push({ titulo: '', lineas: [], error: true }); continue; }
      let titulo = '';
      const resto = [];
      for (const sp of todos(doc, 'p', 'sp')) {
        const tipo = sp.getElementsByTagNameNS(NS.p, 'ph')[0]?.getAttribute('type') || '';
        const ps = parrafos(sp);
        if (!titulo && /^(title|ctrTitle)$/.test(tipo)) titulo = ps.join(' ');
        else resto.push(...ps);
      }
      // Tablas y otros objetos con texto (fuera de las formas ya leídas).
      for (const gf of todos(doc, 'p', 'graphicFrame')) resto.push(...parrafos(gf));
      diapositivas.push({ titulo, lineas: resto });
    }
    const meta = await metadatos(z);
    return { ...meta, formato: 'pptx', paginas: diapositivas.length, diapositivas, texto: diapositivas.map(d => [d.titulo, ...d.lineas].join(' ')) };
  };

  /* Word: párrafos con su nivel de encabezado. Para la vista de texto se agrupan en «secciones»
     que empiezan en cada encabezado. */
  F1.leerDOCX = async function (buf) {
    const z = await leerZip(buf);
    const doc = await z.xml('word/document.xml');
    if (!doc) throw new Error('No parece un documento de Word (.docx).');
    const secciones = [];
    let actual = { titulo: '', lineas: [] };
    for (const p of todos(doc, 'w', 'p')) {
      const txt = todos(p, 'w', 't').map(t => t.textContent).join('').replace(/\s+/g, ' ').trim();
      if (!txt) continue;
      const estilo = p.getElementsByTagNameNS(NS.w, 'pStyle')[0]?.getAttributeNS(NS.w, 'val') || '';
      if (/^(heading|t[ií]tulo|titulo|title)/i.test(estilo)) {
        if (actual.titulo || actual.lineas.length) secciones.push(actual);
        actual = { titulo: txt, lineas: [] };
      } else actual.lineas.push(txt);
    }
    if (actual.titulo || actual.lineas.length) secciones.push(actual);
    const meta = await metadatos(z);
    return { ...meta, formato: 'docx', paginas: secciones.length, diapositivas: secciones, texto: secciones.map(s => [s.titulo, ...s.lineas].join(' ')) };
  };

  F1.leerOffice = (buf, formato) => formato === 'pptx' ? F1.leerPPTX(buf) : formato === 'docx' ? F1.leerDOCX(buf) : Promise.reject(new Error('Formato sin vista previa.'));

  /* Vista de texto de una presentación o documento: una diapositiva (o sección) a la vez. */
  F1.VisorTexto = class {
    constructor(cont, opciones = {}) { this.cont = cont; this.op = opciones; this.i = (opciones.pagina || 1) - 1; }
    async abrir(fuente, formato) {
      this.formato = formato;
      const nombre = formato === 'pptx' ? 'Diapositiva' : 'Sección';
      this.nombre = nombre;
      this.cont.innerHTML = '<p class="muted">Leyendo el archivo…</p>';
      try {
        if (fuente.diapositivas) this.datos = fuente;
        else {
          const r = await fetch(fuente);
          if (!r.ok) throw new Error('No se pudo descargar el archivo.');
          this.datos = await F1.leerOffice(await r.arrayBuffer(), formato);
        }
      } catch (e) {
        this.cont.innerHTML = `<div class="alerta error"><b>No se pudo leer este archivo.</b> ${F1.esc(e.message)} Puedes descargarlo para abrirlo en tu computadora o reportarlo al equipo docente.</div>`;
        this.op.alFallar?.(e);
        return;
      }
      const n = this.datos.diapositivas.length;
      if (!n) { this.cont.innerHTML = '<p class="vacio">El archivo no contiene texto que se pueda mostrar. Descárgalo para verlo con su diseño original.</p>'; return; }
      this.cont.innerHTML = `<div class="visor-barra">
          <button class="btn peq" data-a="ant" aria-label="${nombre} anterior">${F1.ico.flechaIzq}</button>
          <label class="oculto" for="vtPag">${nombre}</label><input id="vtPag" type="number" min="1" max="${n}" value="${this.i + 1}">
          <span class="pg">de ${n}</span>
          <button class="btn peq" data-a="sig" aria-label="${nombre} siguiente">${F1.ico.flechaDer}</button>
        </div><div class="diapo-marco"><div class="diapo" id="vtHoja" tabindex="0" aria-live="polite"></div></div>
        <p class="peq muted" style="margin:8px 2px 0">Vista de texto: muestra lo escrito en cada ${nombre.toLowerCase()}. Imágenes, fórmulas y animaciones solo se ven en el archivo original${this.op.hayPDF ? ' o en la versión PDF' : ''}.</p>`;
      this.cont.addEventListener('click', e => { const a = e.target.closest('[data-a]')?.dataset.a; if (a === 'ant') this.ir(this.i); if (a === 'sig') this.ir(this.i + 2); });
      F1.qs('#vtPag', this.cont).addEventListener('change', e => this.ir(+e.target.value));
      F1.qs('#vtHoja', this.cont).addEventListener('keydown', e => { if (e.key === 'ArrowRight') this.ir(this.i + 2); if (e.key === 'ArrowLeft') this.ir(this.i); });
      this.ir(this.i + 1);
    }
    ir(p) {
      if (!this.datos) return;
      const n = this.datos.diapositivas.length;
      this.i = Math.min(n, Math.max(1, p | 0)) - 1;
      const d = this.datos.diapositivas[this.i];
      F1.qs('#vtHoja', this.cont).innerHTML = `<small>${this.nombre} ${this.i + 1} de ${n}</small>
        ${d.titulo ? `<h3>${F1.esc(d.titulo)}</h3>` : `<h3 class="muted">(${this.nombre.toLowerCase()} sin título)</h3>`}
        ${d.lineas.length ? `<ul>${d.lineas.map(l => `<li>${F1.esc(l)}</li>`).join('')}</ul>` : '<p class="muted">Sin texto: puede contener solo imágenes.</p>'}`;
      F1.qs('#vtPag', this.cont).value = this.i + 1;
      this.op.alCambiar?.(this.i + 1);
    }
    destruir() {}
  };
}
