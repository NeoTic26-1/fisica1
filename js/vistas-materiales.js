/* Biblioteca (PDF, presentaciones y documentos, con visor y capítulos) y prácticas y evaluaciones pasadas. */
{
  const F1 = window.F1;
  const { esc } = F1;
  const V = F1.vistas;
  const DB = () => F1.DB;

  const portadaGenerada = d => d.formato === 'pptx' || d.formato === 'ppt'
    ? `<div class="gen diapo-gen"><small>Presentación${d.autor ? ' · ' + esc(d.autor) : ''}</small><b>${esc(d.titulo)}</b><small>${d.paginas ? esc(d.paginas) + ' diapositivas' : ''}</small></div>`
    : `<div class="gen"><small>${esc(F1.DB.d.config.curso)}${d.anio ? ' · ' + esc(d.anio) : ''}</small><b>${esc(d.titulo)}</b><small>${esc(d.autor || '')}</small></div>`;
  const fmt = x => F1.FORMATOS[x.formato || 'pdf'] || F1.FORMATOS.pdf;
  const unidadPag = (x, n) => (x.formato === 'pptx' || x.formato === 'ppt') ? F1.plural(n, 'diapositiva', 'diapositivas') : x.formato === 'docx' ? F1.plural(n, 'sección', 'secciones') : n + ' págs.';
  const enLaPagina = x => (x.formato === 'pptx' || x.formato === 'ppt') ? 'la diapositiva' : x.formato === 'docx' ? 'la sección' : 'la pág.';
  F1.portadaGenerada = portadaGenerada;

  // Visor de un archivo enlazado desde Google Drive (marco con la vista previa de Drive).
  F1.visorDrive = (cont, ruta, titulo) => {
    const u = F1.drive.urls(ruta);
    if (!u) { cont.innerHTML = '<div class="alerta error">El enlace de Google Drive no es válido.</div>'; return; }
    const hoja = /^(gsheet|gdoc):/.test(ruta);
    cont.innerHTML = `<div class="tarjeta" style="padding:12px">
      <iframe class="drive-marco${hoja ? ' hoja' : ''}" src="${esc(u.vista)}" title="${esc(titulo)} (vista de Google Drive)" loading="lazy" allow="fullscreen"></iframe>
      <p class="peq muted" style="margin:10px 2px 0">El archivo está en el Drive del curso y se muestra desde Google Drive: necesitas conexión a internet. Si no carga, <a href="${esc(u.abrir)}" target="_blank" rel="noopener">ábrelo en Google Drive</a>.</p></div>`;
  };
  // Enlace a una pregunta dentro del archivo del enunciado (sin página si el editor aún no la indicó).
  const urlPregunta = (e, p) => `#/evaluaciones/${e.id}/enunciado${p.pagina ? '?p=' + p.pagina : ''}`;
  const lugarPregunta = (e, p) => p.pagina ? `Página ${p.pagina} del PDF` : F1.drive.es(e.enunciado) ? 'Archivo en Google Drive' : 'Página por confirmar';
  F1.urlPregunta = urlPregunta;

  /* ---------------- biblioteca ---------------- */
  V.biblioteca = (_, q) => {
    const d = DB().d;
    const vis = DB().docsVisibles();
    const anios = [...new Set(vis.map(x => x.anio).filter(Boolean))].sort((a, b) => b - a);
    const cuenta = t => vis.filter(x => x.tipo === t).length;
    // Carpeta «Teoría (Temas Generales)»: materiales agrupados por tema del curso (se oculta al filtrar o buscar).
    const coleccion = vis.filter(x => x.coleccion);
    // Un material aparece en su tema y en los temas de sus capítulos (p. ej., apuntes de MAS y ondas).
    const grupos = d.temas.map(t => ({ t, docs: coleccion.filter(x => x.tema === t.id || (x.capitulos || []).some(c => c.tema === t.id)) })).filter(g => g.docs.length);
    const hayFiltro = !!(q.q || q.u || q.t || q.a);
    const bloqueTeoria = grupos.length ? `<section class="tarjeta teoria-temas" id="teoTemas" aria-labelledby="teoTit"${hayFiltro ? ' hidden' : ''}>
      <div class="cab-teoria"><h2 id="teoTit">Teoría por tema</h2><span class="peq muted">Carpeta «${esc(coleccion[0].coleccion)}» del curso · ${F1.plural(coleccion.length, 'material', 'materiales')}</span></div>
      <div class="grupos">${grupos.map(({ t, docs }) => `<div><h3><a href="#/temas/${t.id}">${esc(t.titulo)}</a></h3><small class="muted">Unidad ${DB().nUnidad(t.unidad)}</small>
        <ul class="lista-simple">${docs.map(x => `<li><a href="#/biblioteca/${x.id}">${esc(x.titulo)}</a> <small class="muted">${esc(x.tipo)} · ${unidadPag(x, x.paginas)}</small></li>`).join('')}</ul></div>`).join('')}</div>
      <p class="peq muted" style="margin:12px 0 0">Son apuntes y problemas resueltos de distintas fuentes: en cada uno revisa «Datos por confirmar» antes de citarlo.</p></section>` : '';
    return F1.cabecera('Biblioteca del curso', 'Teoría y apuntes, libros, presentaciones de los profesores, separatas, guías y formularios, organizados por unidad, tema y tipo. Abiertos para todos, sin cuenta.') +
    `<section class="band"><div class="in">
      ${bloqueTeoria}
      <div class="seg tipos" role="group" aria-label="Filtrar por tipo de material" id="segTipo">
        <button type="button" data-tipo="" aria-pressed="${!q.t}">Todo <small>${vis.length}</small></button>
        ${d.categorias.tiposMaterial.filter(cuenta).map(t => `<button type="button" data-tipo="${esc(t)}" aria-pressed="${q.t === t}">${esc(t)} <small>${cuenta(t)}</small></button>`).join('')}
      </div>
      <form class="filtros" id="fBib" role="search">
        <div class="campo ancho"><label for="lq">Título, autor o texto del archivo</label><input id="lq" type="search" value="${esc(q.q || '')}" placeholder="Ej.: momento de inercia, formulario, leyes de Newton"></div>
        <div class="campo"><label for="lu">Unidad</label><select id="lu">${F1.opciones(d.unidades.map((u, i) => [u.id, `${i + 1}. ${u.nombre}`]), q.u, 'Todas')}</select></div>
        <div class="campo"><label for="lt">Tipo</label><select id="lt">${F1.opciones(d.categorias.tiposMaterial, q.t, 'Todos')}</select></div>
        <div class="campo"><label for="la">Año</label><select id="la">${F1.opciones(anios.map(String), q.a, 'Todos')}</select></div>
        <label class="check" style="flex:1 1 100%"><input type="checkbox" id="lc" ${q.c === '0' ? '' : 'checked'}> Buscar también dentro del texto de los archivos</label>
      </form>
      <div id="resBib" aria-live="polite"></div>
      ${F1.sesion.puede('materiales') ? `<p style="margin-top:22px"><a class="btn pri" href="#/panel/materiales">${F1.ico.subir} Subir material</a></p>` : ''}
    </div></section>`;
  };
  V.biblioteca.montar = async raiz => {
    const pintar = () => {
      const f = { q: F1.qs('#lq', raiz).value, u: F1.qs('#lu', raiz).value, t: F1.qs('#lt', raiz).value, a: F1.qs('#la', raiz).value, c: F1.qs('#lc', raiz).checked ? '' : '0' };
      history.replaceState(null, '', '#/biblioteca?' + new URLSearchParams(Object.entries(f).filter(([, v]) => v)).toString());
      F1.qsa('[data-tipo]', raiz).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tipo === f.t)));
      const teo = F1.qs('#teoTemas', raiz); if (teo) teo.hidden = !!(f.q.trim() || f.u || f.t || f.a);
      const terms = F1.norm(f.q).split(/\s+/).filter(w => w.length > 1);
      const lista = DB().docsVisibles().map(x => {
        if (f.u && x.unidad !== f.u && !(x.capitulos || []).some(c => c.unidad === f.u)) return null;
        if (f.t && x.tipo !== f.t) return null;
        if (f.a && String(x.anio) !== f.a) return null;
        if (!terms.length) return { x };
        const meta = F1.norm([x.titulo, x.autor, x.descripcion, x.tipo, fmt(x).nombre, x.carpeta, ...(x.contenidos || []), ...(x.capitulos || []).map(c => c.titulo)].join(' '));
        if (terms.every(w => meta.includes(w))) return { x };
        if (!f.c) {
          const pags = F1.indiceTexto.mapa.get(x.id) || [];
          for (let i = 0; i < pags.length; i++) { const n = F1.norm(pags[i]); if (terms.every(w => n.includes(w))) return { x, pagina: i + 1, texto: pags[i] }; }
        }
        return null;
      }).filter(Boolean);
      F1.qs('#resBib', raiz).innerHTML = `<p class="res-cuenta">${F1.plural(lista.length, 'material', 'materiales')}</p>` + (lista.length ? `<div class="docs">${lista.map(({ x, pagina, texto }) => `
        <a class="tarjeta doc" href="#/biblioteca/${x.id}${pagina ? '?p=' + pagina : ''}">
          <div class="portada" data-mini="${x.id}"><span class="chip tipo">${esc(x.tipo)}</span>${x.portada ? `<img src="${esc(x.portada)}" alt="">` : portadaGenerada(x)}</div>
          <div class="txt"><h3>${esc(x.titulo)}</h3><span class="meta">${esc(x.autor || 'Autor no indicado')}${x.anio ? ' · ' + esc(x.anio) : ''}</span>
          <span class="meta">${x.paginas ? unidadPag(x, x.paginas) : ''}${x.capitulos?.length ? ' · ' + F1.plural(x.capitulos.length, 'capítulo', 'capítulos') : ''}</span>
          <span class="chips"><span class="chip formato">${esc(fmt(x).nombre)}</span>${F1.drive.es(x.archivo) ? '<span class="chip">Google Drive</span>' : x.descarga ? '' : '<span class="chip lock">solo lectura en línea</span>'}${x.origen === 'muestra' ? '<span class="chip intermedio">ejemplo</span>' : ''}</span>
          ${pagina ? `<div class="coincide">Coincide en ${enLaPagina(x)} ${pagina}: ${resaltar(texto, terms)}</div>` : ''}</div></a>`).join('')}</div>`
        : `<div class="vacio"><p style="margin:0 0 8px"><b>No hay materiales con estos filtros.</b></p><p class="peq" style="margin:0">Prueba con menos palabras, quita el filtro de unidad o tipo, o busca un sinónimo (por ejemplo «rozamiento» en vez de «fricción»).</p></div>`);
      miniaturas(raiz);
    };
    F1.qsa('[data-tipo]', raiz).forEach(b => b.onclick = () => { F1.qs('#lt', raiz).value = b.dataset.tipo; pintar(); });
    F1.qs('#fBib', raiz).addEventListener('input', F1.debounce(pintar, 160));
    F1.qs('#fBib', raiz).addEventListener('change', pintar);
    F1.qs('#fBib', raiz).onsubmit = e => e.preventDefault();
    if (!F1.indiceTexto.listo) { F1.qs('#resBib', raiz).innerHTML = '<p class="muted">Preparando el índice de texto…</p>'; await F1.cargarIndiceTexto(); }
    if (raiz.isConnected) pintar();
  };
  function resaltar(texto, terms) {
    const n = F1.norm(texto); const i = Math.max(0, n.indexOf(terms[0]) - 40);
    let h = esc((i ? '…' : '') + texto.slice(i, i + 120) + '…');
    for (const w of terms) { const k = F1.norm(h).indexOf(w); if (k >= 0) h = h.slice(0, k) + '<mark>' + h.slice(k, k + w.length) + '</mark>' + h.slice(k + w.length); }
    return h;
  }
  // Vista previa de la primera página de los PDF sin portada (requiere pdf.js). Presentaciones: miniatura del archivo si la trae.
  async function miniaturas(raiz) {
    for (const el of F1.qsa('[data-mini]', raiz)) {
      const doc = DB().documento(el.dataset.mini);
      if (!doc || doc.portada || F1.drive.es(doc.archivo)) continue;
      try {
        let img = null;
        if ((doc.formato || 'pdf') === 'pdf' || doc.archivoVista) {
          const url = await F1.archivos.urlRuta(doc.formato === 'pdf' || !doc.formato ? doc.archivo : doc.archivoVista);
          if (url) img = await F1.miniatura('mini:' + (doc.archivoVista || doc.archivo), url);
        } else img = await F1.archivos.obtener('miniatura', 'mini:' + doc.archivo).catch(() => null);
        if (img && el.isConnected) { el.querySelector('.gen')?.remove(); el.insertAdjacentHTML('beforeend', `<img src="${img}" alt="">`); }
      } catch (e) { /* sin pdf.js o sin conexión: queda la portada generada */ }
    }
  }

  V.documento = ({ id }) => {
    const x = DB().documento(id);
    if (!x) return V.noEncontrado();
    const acc = F1.acceso.doc(x);
    if (!acc.ok) return V.sinPermiso(acc.motivo, false);
    const f = fmt(x);
    const un = DB().unidad(x.unidad), te = DB().tema(x.tema);
    const ult = (x.historial || []).at(-1);
    const meta = [['Tipo', x.tipo], ['Formato', f.nombre], ['Autor', x.autor || 'No indicado'], ['Año', x.anio || '—'], ['Unidad', un ? `${DB().nUnidad(un.id)}. ${un.nombre}` : 'Todas'], ['Tema', te ? te.titulo : '—'],
      [x.formato === 'pptx' || x.formato === 'ppt' ? 'Diapositivas' : x.formato === 'docx' ? 'Secciones' : 'Páginas', x.paginas || '—'], ['Versión', x.version || 1]];
    if (ult) meta.push(['Actualizado', `${F1.fechaCorta(ult.fecha.slice(0, 10))}`]);
    const enDrive = F1.drive.es(x.archivo);
    if (enDrive) meta.splice(meta.findIndex(([k]) => k === 'Versión'), 1);
    if (x.carpeta) meta.push(['Ubicación', (enDrive ? 'Drive del curso › ' : 'Carpeta del curso › ') + x.carpeta]);
    if (x.nombreArchivo) meta.push(['Archivo original', x.nombreArchivo]);
    if (x.fuenteBib) meta.push(['Fuente', x.fuenteBib]);
    const verPDF = x.archivoVista && f.vista !== 'completa';
    const urlsDrive = enDrive ? F1.drive.urls(x.archivo) : null;
    return F1.cabecera(x.titulo, esc(x.descripcion || ''), [['Biblioteca', '#/biblioteca'], [x.titulo]]) +
    `<section class="band" style="padding-top:20px"><div class="in">
      ${x.estado !== 'publicado' ? `<div class="alerta" style="margin-bottom:16px"><b>${x.estado === 'archivado' ? 'Archivado' : 'Borrador'}:</b> solo el equipo docente ve este material.</div>` : ''}
      <div class="visor">
        <aside>
          <div class="tarjeta" style="margin-bottom:14px;padding:14px">
            <div class="scroll"><table class="datos" style="margin:0"><tbody>${meta.map(([k, v]) => `<tr><th style="width:40%">${k}</th><td style="font-family:inherit;font-size:15px">${esc(v)}</td></tr>`).join('')}</tbody></table></div>
            <div class="acciones" style="margin-top:12px">
              ${urlsDrive ? `<a class="btn pri peq" href="${esc(urlsDrive.abrir)}" target="_blank" rel="noopener">${F1.ico.doc} Abrir en Google Drive</a>` : F1.acceso.descarga(x) ? `<a class="btn pri peq" id="descargar" href="#" download>${F1.ico.descarga} Descargar (${esc(f.ext.toUpperCase())})</a>` : `<span class="req">${F1.ico.candado} Solo lectura en línea (el docente no habilitó la descarga)</span>`}
              ${F1.botonFavorito('doc', id, x.titulo, '#/biblioteca/' + id)}
              <button class="btn peq" id="reportar">${F1.ico.bandera} Reportar</button>
              ${F1.sesion.puede('materiales') ? `<a class="btn peq" href="#/panel/materiales?editar=${x.id}">${F1.ico.lapiz} Editar</a>` : ''}
            </div>
          </div>
          ${x.porConfirmar?.length ? `<div class="nota" style="margin-bottom:14px"><h4>Datos por confirmar</h4><ul class="peq" style="margin:0;padding-left:18px">${x.porConfirmar.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>` : ''}
          ${x.contenidos?.length ? `<div class="tarjeta" style="margin-bottom:14px;padding:14px"><h3 style="font-size:17px;margin:0 0 8px">Contenido</h3><ul class="peq" style="margin:0;padding-left:18px">${x.contenidos.map(t => `<li>${esc(t)}</li>`).join('')}</ul><p class="peq muted" style="margin:8px 0 0">Resumen del índice del archivo; no son capítulos con páginas.</p></div>` : ''}
          ${x.bibliografia?.length ? `<div class="tarjeta" style="margin-bottom:14px;padding:14px"><h3 style="font-size:17px;margin:0 0 8px">Bibliografía que cita el archivo</h3><ul class="peq" style="margin:0;padding-left:18px">${x.bibliografia.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>` : ''}
          ${verPDF ? `<div class="tarjeta" style="margin-bottom:14px;padding:14px"><h3 style="font-size:17px;margin:0 0 8px">Cómo verlo</h3><div class="seg" role="group" aria-label="Modo de vista"><button type="button" data-modo="texto" aria-pressed="true">Texto de las diapositivas</button><button type="button" data-modo="pdf" aria-pressed="false">Versión PDF</button></div><p class="peq muted" style="margin:8px 0 0">La versión PDF la subió el docente y conserva imágenes y fórmulas.</p></div>` : ''}
          ${x.capitulos?.length ? `<div class="tarjeta" style="padding:12px"><h3 style="font-size:17px;padding:4px 6px">Capítulos</h3><ul class="capitulos">${x.capitulos.map((c, i) => `<li><button type="button" data-cap="${i}" data-p="${c.inicio}">
            <span>${esc(c.titulo)}</span><small>Archivo: págs. ${c.inicio}–${c.fin}${c.impresoInicio ? ` · Impresas: ${esc(c.impresoInicio)}–${esc(c.impresoFin)}` : ''}</small>
            ${c.unidad || c.tema ? `<small>${esc([DB().unidad(c.unidad) ? 'Unidad ' + DB().nUnidad(c.unidad) : '', DB().tema(c.tema)?.titulo || ''].filter(Boolean).join(' · '))}</small>` : ''}</button></li>`).join('')}</ul>
            <p class="peq muted" style="padding:0 6px;margin:8px 0 0">Los capítulos son accesos directos: el archivo original no se modifica.</p></div>` : ''}
        </aside>
        <div id="visor"></div>
      </div>
    </div></section>`;
  };
  V.documento.montar = async (raiz, { id }, q) => {
    const x = DB().documento(id);
    if (!x || !F1.acceso.doc(x).ok) return;
    F1.enlazarFavoritos(raiz);
    DB().contar('vistas', 'doc:' + id);
    F1.avance.reciente('#/biblioteca/' + id, x.titulo);
    const rep = F1.qs('#reportar', raiz); if (rep) rep.onclick = () => F1.reportar('documento', id);
    const f = fmt(x);
    const cont = F1.qs('#visor', raiz);
    if (F1.drive.es(x.archivo)) { F1.visorDrive(cont, x.archivo, x.titulo); return; }
    const url = await F1.archivos.url(x);
    const dl = F1.qs('#descargar', raiz);
    if (dl) {
      if (url) { dl.href = url; dl.setAttribute('download', (x.titulo || 'material').replace(/[^\wáéíóúñ\- ]+/gi, '').trim() + '.' + (x.formato || 'pdf')); dl.onclick = () => DB().contar('descargas', id); }
      else dl.remove();
    }
    if (!url) { cont.innerHTML = '<div class="alerta error"><b>No se encontró el archivo.</b> En este prototipo los archivos subidos se guardan solo en el navegador donde se subieron. Reporta el material para que el equipo docente lo vuelva a subir.</div>'; return; }
    let visor = null;
    F1.alSalir(() => visor?.destruir());
    const caps = F1.qsa('[data-cap]', raiz);
    const marcar = p => caps.forEach(b => { const c = x.capitulos[+b.dataset.cap]; b.setAttribute('aria-current', String(p >= c.inicio && p <= c.fin)); });
    const inicio = q.cap != null && x.capitulos?.[+q.cap] ? x.capitulos[+q.cap].inicio : (+q.p || 1);
    // Si el PDF no trae etiquetas de página, la página impresa se deduce de los capítulos revisados por el editor.
    const etiqueta = p => { const c = (x.capitulos || []).find(c => p >= c.inicio && p <= c.fin && /^\d+$/.test(c.impresoInicio || '')); return c ? String(+c.impresoInicio + p - c.inicio) : null; };
    const sinVista = msg => { cont.innerHTML = `<div class="tarjeta"><div class="portada" style="max-width:300px;border-radius:12px;margin-bottom:14px">${portadaGenerada(x)}</div><p style="margin:0">${msg}</p></div>`; };
    const abrirPDF = async ruta => {
      visor?.destruir();
      const u = ruta === x.archivo ? url : await F1.archivos.urlRuta(ruta);
      if (!u) { cont.innerHTML = '<div class="alerta error">No se encontró la versión PDF en este navegador.</div>'; return; }
      visor = new F1.Visor(cont, { pagina: inicio, alCambiar: marcar, etiqueta });
      visor.abrir(u);
    };
    const abrirTexto = () => {
      visor?.destruir();
      const nombre = (x.archivo || '').replace(/^muestras\//, '');
      visor = new F1.VisorTexto(cont, { pagina: inicio, hayPDF: !!x.archivoVista });
      visor.abrir(window.MUESTRAS_OFFICE?.[nombre] || url, x.formato);
    };
    if (f.vista === 'completa') abrirPDF(x.archivo);
    else if (f.vista === 'texto') abrirTexto();
    else if (x.archivoVista) abrirPDF(x.archivoVista);
    else sinVista(`Los archivos ${esc(f.nombre)} no se pueden mostrar en el navegador. ${F1.acceso.descarga(x) ? 'Descárgalo para abrirlo en tu computadora.' : 'Pide al docente que suba una versión PDF.'}`);
    F1.qsa('[data-modo]', raiz).forEach(b => b.onclick = () => {
      F1.qsa('[data-modo]', raiz).forEach(o => o.setAttribute('aria-pressed', String(o === b)));
      b.dataset.modo === 'pdf' ? abrirPDF(x.archivoVista) : abrirTexto();
    });
    const verVisor = () => { const r = cont.getBoundingClientRect(); if (r.top < 60 || r.top > innerHeight * 0.5) cont.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); };
    caps.forEach(b => b.onclick = () => { visor?.ir(+b.dataset.p); verVisor(); });
  };

  /* ---------------- prácticas y evaluaciones pasadas ---------------- */
  V.evaluaciones = (_, q) => {
    const d = DB().d;
    const porPreg = q.vista === 'preguntas';
    return F1.cabecera('PC y exámenes pasados', 'Enunciados y soluciones de ciclos anteriores, abiertos para todos. Puedes verlos por evaluación o por pregunta, ordenados por tema.') +
    `<section class="band"><div class="in">
      <div class="seg" role="group" aria-label="Cómo ver las evaluaciones" style="margin-bottom:16px">
        <button type="button" data-vista="" aria-pressed="${!porPreg}">${F1.ico.eval} Por evaluación</button>
        <button type="button" data-vista="preguntas" aria-pressed="${porPreg}">${F1.ico.tabla} Por pregunta y tema</button>
      </div>
      <form class="filtros" id="fEv">
        <div class="campo ancho"><label for="eq">Buscar</label><input id="eq" type="search" value="${esc(q.q || '')}" placeholder="${porPreg ? 'Palabras del enunciado: polea, choque, plano inclinado' : 'Código, etiqueta o tema'}"></div>
        <div class="campo"><label for="ec">Ciclo</label><select id="ec">${F1.opciones(d.categorias.ciclos, q.ciclo, 'Todos')}</select></div>
        <div class="campo"><label for="et">Tipo</label><select id="et">${F1.opciones(d.categorias.tiposEvaluacion, q.tipo, 'Todos')}</select></div>
        <div class="campo"><label for="em">Tema</label><select id="em"><option value="">Todos</option>${d.temas.map(t => `<option value="${t.id}"${q.tema === t.id ? ' selected' : ''}>${esc(t.titulo)}</option>`).join('')}</select></div>
        ${porPreg ? '' : `<div class="campo"><label for="ed">Desde</label><input id="ed" type="date" value="${esc(q.desde || '')}"></div>
        <div class="campo"><label for="eh">Hasta</label><input id="eh" type="date" value="${esc(q.hasta || '')}"></div>`}
        <div class="campo"><label for="en">Dificultad</label><select id="en">${F1.opciones(d.categorias.niveles, q.nivel, 'Todas')}</select></div>
      </form>
      <div class="chips" style="margin-bottom:14px"><span class="chip leyenda-enun">${F1.ico.doc} Enunciado</span><span class="chip leyenda-sol">${F1.ico.docSol} Solución</span><span class="chip lock">${F1.ico.candado} Solución aún no disponible</span></div>
      <div id="resEv" aria-live="polite"></div>
    </div></section>`;
  };
  const VIS_TXT = { publica: 'Solución publicada', 'tras-intento': 'Disponible porque ya la intentaste', docentes: 'Solo docentes' };
  const solHTML = (e, s) => e.solucionJunta
    ? `<div class="arch sol${s.ok ? '' : ' cerrada'}">${s.ok ? F1.ico.docSol : F1.ico.candado}<span>Solución<small>En el mismo archivo${s.ok ? '' : ' · ' + esc(s.motivo)}</small></span></div>
       ${s.intento ? `<button class="btn peq" data-intento="${e.id}">Ya intenté esta evaluación</button>` : ''}`
    : !e.solucion ? '<span class="arch sol cerrada">Sin solución publicada</span>'
    : s.ok ? `<a class="arch sol" href="#/evaluaciones/${e.id}/solucion">${F1.ico.docSol}<span>Solución<small>${esc(VIS_TXT[e.visibilidad] || '')}</small></span></a>`
    : `<div class="arch sol cerrada">${F1.ico.candado}<span>Solución<small>${esc(s.motivo)}</small></span></div>
       ${s.intento ? `<button class="btn peq" data-intento="${e.id}">Ya intenté esta práctica</button>` : ''}`;
  V.evaluaciones.montar = (raiz, _, q) => {
    const porPreg = q.vista === 'preguntas';
    const val = s => F1.qs(s, raiz)?.value || '';
    F1.qsa('[data-vista]', raiz).forEach(b => b.onclick = () => {
      const p = new URLSearchParams(); ['q', 'ciclo', 'tipo', 'tema', 'nivel'].forEach((k, i) => { const v = val(['#eq', '#ec', '#et', '#em', '#en'][i]); if (v) p.set(k, v); });
      if (b.dataset.vista) p.set('vista', b.dataset.vista);
      location.hash = '#/evaluaciones' + (p.toString() ? '?' + p : '');
    });
    const pintar = () => {
      const f = { q: val('#eq'), ciclo: val('#ec'), tipo: val('#et'), tema: val('#em'), desde: val('#ed'), hasta: val('#eh'), nivel: val('#en') };
      const params = new URLSearchParams(Object.entries(f).filter(([, v]) => v)); if (q.id) params.set('id', q.id); if (porPreg) params.set('vista', 'preguntas');
      history.replaceState(null, '', '#/evaluaciones?' + params.toString());
      const terms = F1.norm(f.q).split(/\s+/).filter(Boolean);
      const base = DB().evalsVisibles().filter(e => {
        if (f.ciclo && e.ciclo !== f.ciclo) return false;
        if (f.tipo && e.tipo !== f.tipo) return false;
        if (f.desde && e.fecha < f.desde) return false;
        if (f.hasta && e.fecha > f.hasta) return false;
        if (f.nivel && e.dificultad !== f.nivel) return false;
        return true;
      });
      const res = F1.qs('#resEv', raiz);
      if (porPreg) {
        const items = [];
        base.forEach(e => (e.preguntas || []).forEach(p => {
          if (f.tema && p.tema !== f.tema) return;
          const txt = F1.norm([p.extracto, e.codigo, e.ciclo, DB().tema(p.tema)?.titulo || ''].join(' '));
          if (terms.every(w => txt.includes(w))) items.push({ e, p });
        }));
        const sinIndice = base.filter(e => !(e.preguntas || []).length).length;
        const orden = t => { const i = DB().d.temas.findIndex(x => x.id === t); return i < 0 ? 999 : i; };
        const grupos = [...new Set(items.map(it => it.p.tema))].sort((a, b) => orden(a) - orden(b));
        res.innerHTML = `<p class="res-cuenta">${F1.plural(items.length, 'pregunta', 'preguntas')}${grupos.length ? ' en ' + F1.plural(grupos.length, 'tema', 'temas') : ''}</p>` +
          (items.length ? grupos.map(t => {
            const tm = DB().tema(t);
            return `<div class="preg-grupo"><h2>${tm ? `<a href="#/temas/${tm.id}">${esc(tm.titulo)}</a>` : 'Sin tema asignado'}</h2><ol class="preguntas">${items.filter(it => it.p.tema === t).sort((a, b) => b.e.fecha.localeCompare(a.e.fecha)).map(({ e, p }) => {
              const s = F1.acceso.solucion(e);
              return `<li class="tarjeta preg"><div><span class="chips" style="margin-bottom:6px"><span class="chip unidad">${esc(e.codigo)} · ${esc(e.ciclo)}</span><span class="chip">Pregunta ${p.n}</span>${p.puntos ? `<span class="chip">${esc(p.puntos)} puntos</span>` : ''}${F1.chipNivel(e.dificultad)}</span>
                <p>${esc(p.extracto || '')}${(p.extracto || '').length >= 218 ? '…' : ''}</p></div>
                <div class="archivos"><a class="arch enun" href="${urlPregunta(e, p)}">${F1.ico.doc}<span>${e.solucionJunta ? 'Ver el archivo' : 'Ver enunciado'}<small>${esc(lugarPregunta(e, p))}</small></span></a>${e.solucionJunta ? '' : solHTML(e, s)}</div></li>`;
            }).join('')}</ol></div>`;
          }).join('') : `<div class="vacio"><p style="margin:0 0 6px"><b>No hay preguntas con estos filtros.</b></p><p class="peq" style="margin:0">Prueba con otra palabra o quita el filtro de tema.</p></div>`) +
          (sinIndice ? `<p class="peq muted" style="margin-top:16px">${F1.plural(sinIndice, 'evaluación aún no tiene', 'evaluaciones aún no tienen')} sus preguntas indexadas: el equipo docente debe revisarlas. Puedes verlas en la vista «Por evaluación».</p>` : '');
      } else {
        const lista = base.filter(e => {
          if (f.tema && !e.temas.includes(f.tema) && !(e.preguntas || []).some(p => p.tema === f.tema)) return false;
          const txt = F1.norm([e.codigo, e.nombre, e.ciclo, e.tipo, ...e.etiquetas, ...e.temas.map(t => DB().tema(t)?.titulo)].join(' '));
          return terms.every(w => txt.includes(w));
        }).sort((a, b) => b.fecha.localeCompare(a.fecha));
        res.innerHTML = `<p class="res-cuenta">${F1.plural(lista.length, 'evaluación', 'evaluaciones')}</p>` + (lista.length ? `<div class="lista">${lista.map(e => {
          const s = F1.acceso.solucion(e);
          const pr = e.preguntas || [];
          return `<article class="tarjeta eval" id="ev-${e.id}" ${q.id === e.id ? 'style="outline:3px solid var(--oro)"' : ''}>
            <div><span class="cod">${esc(e.codigo)}</span><h3>${esc(e.nombre)}</h3>
              <div class="meta"><span>Ciclo ${esc(e.ciclo)}</span><span>${F1.fechaCorta(e.fecha)}</span><span>${esc(e.tipo)}</span>${e.curso ? `<span>${esc(e.curso)}</span>` : ''}${F1.chipNivel(e.dificultad)}${e.origen === 'muestra' ? '<span class="chip intermedio">ejemplo</span>' : ''}</div>
              ${e.docentes ? `<p class="peq muted" style="margin:6px 0 0">Docentes: ${esc(e.docentes)}</p>` : ''}
              <div class="chips" style="margin-top:10px">${e.temas.map(t => DB().tema(t)).filter(Boolean).map(t => `<a class="chip unidad" href="#/temas/${t.id}">${esc(t.titulo)}</a>`).join('')}${e.etiquetas.map(t => `<span class="chip">${esc(t)}</span>`).join('')}</div>
              ${pr.length ? `<details class="preg-lista"><summary>Ver las ${pr.length} preguntas</summary><ol>${pr.map(p => `<li><a href="${urlPregunta(e, p)}">Pregunta ${p.n}${p.puntos ? ` (${esc(p.puntos)} puntos)` : ''}${DB().tema(p.tema) ? ` · ${esc(DB().tema(p.tema).titulo)}` : ''}</a><br><small class="muted">${esc((p.extracto || '').slice(0, 120))}${(p.extracto || '').length > 120 ? '…' : ''}</small></li>`).join('')}</ol></details>` : ''}
              <div class="acciones" style="margin-top:12px">${F1.botonFavorito('eval', e.id, `${e.codigo} ${e.ciclo} · ${e.nombre}`, '#/evaluaciones?id=' + e.id)}<button class="btn peq" data-rep="${e.id}">${F1.ico.bandera} Reportar archivo o clasificación</button></div>
            </div>
            <div class="archivos">
              ${e.enunciado ? `<a class="arch enun" href="#/evaluaciones/${e.id}/enunciado">${F1.ico.doc}<span>${e.solucionJunta ? 'Enunciado y solución' : 'Enunciado'}<small>${F1.drive.es(e.enunciado) ? 'Google Drive' : 'PDF'} · ${esc(e.codigo)}</small></span></a>` : '<span class="muted peq">Sin enunciado</span>'}
              ${solHTML(e, s)}
            </div></article>`;
        }).join('')}</div>` : `<div class="vacio"><p style="margin:0 0 6px"><b>No hay evaluaciones con estos filtros.</b></p><p class="peq" style="margin:0">Quita algún filtro o cambia el rango de fechas.</p></div>`);
      }
      F1.qsa('[data-intento]', raiz).forEach(b => b.onclick = async () => {
        const ok = await F1.confirmar('¿Ya intentaste esta práctica?', 'La solución se muestra cuando confirmas que resolviste la práctica por tu cuenta. Queda anotado solo en este navegador.', 'Sí, ya la intenté');
        if (!ok) return;
        F1.avance.marcarIntentoEval(b.dataset.intento); F1.toast('Solución habilitada.'); pintar();
      });
      F1.qsa('[data-rep]', raiz).forEach(b => b.onclick = () => F1.reportar('evaluacion', b.dataset.rep));
      F1.enlazarFavoritos(raiz);
    };
    F1.qs('#fEv', raiz).addEventListener('input', F1.debounce(pintar, 150));
    F1.qs('#fEv', raiz).addEventListener('change', pintar);
    pintar();
    if (q.id) setTimeout(() => F1.qs('#ev-' + q.id, raiz)?.scrollIntoView({ block: 'center' }), 50);
  };

  V.evaluacionArchivo = ({ id, archivo }) => {
    const e = DB().evaluacion(id);
    if (!e || !['enunciado', 'solucion'].includes(archivo) || (e.estado !== 'publicado' && !F1.sesion.puede('evaluaciones'))) return V.noEncontrado();
    const esSol = archivo === 'solucion';
    if (esSol) { const s = F1.acceso.solucion(e); if (!s.ok) return V.sinPermiso(s.motivo + '.', false); }
    const pr = esSol ? [] : (e.preguntas || []).filter(p => p.pagina);
    const cab = F1.cabecera(`${e.codigo} · ${e.nombre}`, `${esc(e.tipo)} · ciclo ${esc(e.ciclo)} · ${F1.fechaCorta(e.fecha)}`, [['Evaluaciones', '#/evaluaciones'], [e.codigo, '#/evaluaciones?id=' + e.id], [esSol ? 'Solución' : e.solucionJunta ? 'Enunciado y solución' : 'Enunciado']]);
    if (F1.drive.es(e[archivo])) {
      // Archivo en Google Drive. Si trae las soluciones junto a los enunciados, primero se muestra el resumen de los problemas.
      const s = F1.acceso.solucion(e);
      const urls = F1.drive.urls(e[archivo]);
      const datos = [['Curso', e.curso], ['Secciones', e.secciones], ['Duración', e.duracion], ['Docentes', e.docentes], ['Ubicación', e.carpeta ? 'Drive del curso › ' + e.carpeta : ''], ['Archivo', e.nombreArchivo]].filter(([, v]) => v);
      const lista = e.preguntas || [];
      return cab + `<section class="band" style="padding-top:20px"><div class="in dos-col">
        <div>
          ${lista.length ? `<div class="tarjeta" style="margin-bottom:18px"><h2>Problemas del examen</h2>
            <p class="peq muted" style="margin:-4px 0 12px">Resumen de cada problema escrito para esta página, no el texto del examen. Léelo, intenta resolverlo y después compara con el archivo.</p>
            <ol class="lista-links">${lista.map(p => `<li><span><b>Pregunta ${p.n}</b>${p.puntos ? ` · ${esc(p.puntos)} puntos` : ''}${DB().tema(p.tema) ? ` · <a href="#/temas/${p.tema}">${esc(DB().tema(p.tema).titulo)}</a>` : ''}<br><span class="peq">${esc(p.extracto || '')}</span></span></li>`).join('')}</ol></div>` : ''}
          <div id="visor">${e.solucionJunta && !s.ok && !s.intento
            ? `<div class="compuerta">${F1.ico.candado}<h3>Archivo con soluciones</h3><p>${esc(s.motivo)}. Este archivo incluye la resolución de cada problema.</p></div>`
            : e.solucionJunta ? `<div class="compuerta">${F1.ico.docSol}<h3>Este archivo es el solucionario</h3><p>Cada problema viene con su resolución, así que al abrirlo verás las respuestas. Intenta primero los problemas con el resumen de arriba.</p>
                <button class="btn pri" type="button" id="abrirDrive">${s.ok ? 'Abrir el solucionario' : 'Ya los intenté: abrir el solucionario'}</button></div>`
            : ''}</div>
        </div>
        <aside class="lateral">
          <div class="tarjeta"><h3>Datos de la evaluación</h3><div class="scroll"><table class="datos" style="margin:0"><tbody>${datos.map(([k, v]) => `<tr><th style="width:38%">${k}</th><td style="font-family:inherit;font-size:15px">${esc(v)}</td></tr>`).join('')}</tbody></table></div>
            <p class="acciones" style="margin-top:12px">${!e.solucionJunta || s.ok ? `<a class="btn peq" href="${esc(urls.abrir)}" target="_blank" rel="noopener">Abrir en Google Drive</a>` : ''}<button class="btn peq" type="button" id="repEv">${F1.ico.bandera} Reportar</button></p></div>
          ${lista.some(p => !p.pagina) ? '<div class="nota"><h4>Por revisar</h4><p class="peq" style="margin:0">Las páginas de cada pregunta dentro del archivo aún no están indicadas. El equipo docente puede agregarlas desde el panel.</p></div>' : ''}
        </aside>
      </div></section>`;
    }
    return cab +
    `<section class="band" style="padding-top:20px"><div class="in">
      ${pr.length ? `<div class="acciones" style="margin-bottom:12px" role="group" aria-label="Ir a una pregunta"><span class="muted peq">Ir a:</span>${pr.map(p => `<button type="button" class="btn peq" data-irp="${p.pagina || 1}" title="${esc((p.extracto || '').slice(0, 90))}">Pregunta ${p.n}</button>`).join('')}</div>` : ''}
      <div class="${esSol ? 'solucion' : 'enunciado'}">
        <header>
          <span>${esSol ? F1.ico.docSol.replace('<svg', '<svg width="20" height="20" style="vertical-align:-4px"') + ' Solución' : F1.ico.doc.replace('<svg', '<svg width="20" height="20" style="vertical-align:-4px"') + ' Enunciado'}</span>
          <span class="acciones"><a class="btn peq" id="dl" href="#" download style="min-height:32px">${F1.ico.descarga} Descargar</a>
          ${esSol ? '' : (e.solucion ? `<a class="btn peq" style="min-height:32px" href="#/evaluaciones?id=${e.id}">Ver opciones de solución</a>` : '')}</span>
        </header>
        <div id="visor" style="padding:12px"></div>
      </div>
    </div></section>`;
  };
  V.evaluacionArchivo.montar = async (raiz, { id, archivo }, q) => {
    const e = DB().evaluacion(id);
    if (!e) return;
    if (F1.drive.es(e[archivo])) {
      const rep = F1.qs('#repEv', raiz); if (rep) rep.onclick = () => F1.reportar('evaluacion', id);
      const visor = F1.qs('#visor', raiz);
      const abrir = () => {
        DB().contar('vistas', `eval:${id}:${archivo}`);
        F1.avance.reciente(`#/evaluaciones/${id}/${archivo}`, `${e.codigo} ${e.ciclo} · ${e.solucionJunta ? 'Enunciado y solución' : 'Enunciado'}`);
        F1.visorDrive(visor, e[archivo], `${e.codigo} ${e.ciclo}`);
      };
      const b = F1.qs('#abrirDrive', raiz);
      // «Ya los intenté» queda anotado en este navegador, como en las demás evaluaciones.
      if (b) b.onclick = () => { if (!F1.acceso.solucion(e).ok) F1.avance.marcarIntentoEval(id); abrir(); };
      if (!e.solucionJunta) abrir();
      return;
    }
    const url = await F1.archivos.urlRuta(e[archivo]);
    const dl = F1.qs('#dl', raiz);
    if (!url) { dl?.remove(); F1.qs('#visor', raiz).innerHTML = '<div class="alerta error"><b>Archivo no disponible.</b> En este prototipo los archivos subidos se guardan solo en el navegador donde se subieron. Usa «Reportar» en la lista de evaluaciones para avisar al equipo docente.</div>'; return; }
    DB().contar('vistas', `eval:${id}:${archivo}`);
    F1.avance.reciente(`#/evaluaciones/${id}/${archivo}`, `${e.codigo} ${e.ciclo} · ${archivo === 'solucion' ? 'Solución' : 'Enunciado'}`);
    const v = new F1.Visor(F1.qs('#visor', raiz), { pagina: +q.p || 1 }); F1.alSalir(() => v.destruir()); v.abrir(url);
    F1.qsa('[data-irp]', raiz).forEach(b => b.onclick = () => v.ir(+b.dataset.irp));
    dl.href = url; dl.download = `${e.codigo}-${e.ciclo}-${archivo}.pdf`;
  };
}
