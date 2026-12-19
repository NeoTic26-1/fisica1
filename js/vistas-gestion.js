/* Panel docente (materiales, temas, problemas, evaluaciones, avisos, reportes, estadísticas)
   y administración (usuarios, permisos, categorías, configuración, datos). */
{
  const F1 = window.F1;
  const { esc } = F1;
  const V = F1.vistas;
  const DB = () => F1.DB;
  const lineas = s => String(s || '').split('\n').map(x => x.trim()).filter(Boolean);
  const bloques = s => String(s || '').split(/\n\s*\n/).map(x => x.trim()).filter(Boolean);
  const celdas = l => l.split('|').map(x => x.trim());
  const estadoChip = e => `<span class="estado ${e}">${({ publicado: 'Publicado', borrador: 'Borrador', archivado: 'Archivado' })[e] || esc(e)}</span>`;
  const sel = (id, lista, v, vacio, extra = '') => `<select id="${id}" ${extra}>${F1.opciones(lista, v, vacio)}</select>`;
  const unidadesOp = () => DB().d.unidades.map((u, i) => [u.id, `${i + 1}. ${u.nombre}`]);
  const temasOp = () => DB().d.temas.map(t => [t.id, t.titulo]);
  // Solo quien tiene el permiso «publicar» cambia el estado; el colaborador guarda borradores.
  const opEstado = actual => F1.sesion.puede('publicar') ? [['publicado', 'Publicado'], ['borrador', 'Borrador']]
    : actual === 'publicado' ? [['publicado', 'Publicado (solo un docente lo retira)']] : [['borrador', 'Borrador (un docente lo publica)']];
  const campo = (id, et, control, ayuda = '') => `<div class="campo"><label for="${id}">${et}</label>${control}${ayuda ? `<small>${ayuda}</small>` : ''}</div>`;

  const PESTANAS = [
    ['resumen', 'Estadísticas', 'estadisticas'], ['materiales', 'Materiales', 'materiales'], ['evaluaciones', 'PC y exámenes', 'evaluaciones'], ['temas', 'Temas y unidades', 'contenidos'],
    ['problemas', 'Problemas', 'problemas'], ['avisos', 'Avisos', 'avisos'], ['reportes', 'Reportes', 'reportes'], ['cambios', 'Historial de cambios', 'materiales'],
  ];
  const P = {};

  V.panel = ({ tab }, q) => {
    if (!F1.sesion.esEditor()) return V.sinPermiso('El panel docente es para el equipo del curso (docentes y colaboradores).');
    const disp = PESTANAS.filter(p => F1.sesion.puede(p[2]));
    const t = disp.find(p => p[0] === tab) ? tab : disp[0][0];
    const abiertos = DB().d.reportes.filter(r => r.estado === 'abierto').length;
    return F1.cabecera('Panel docente', 'Sube y organiza materiales (PDF, PowerPoint, Word), publica PC y exámenes, crea problemas y revisa los reportes de los estudiantes.') +
      `<section class="band" style="padding-top:18px"><div class="in"><nav class="pestanas" aria-label="Secciones del panel">${disp.map(p => `<a href="#/panel/${p[0]}" ${p[0] === t ? 'aria-current="page"' : ''}>${p[1]}${p[0] === 'reportes' && abiertos ? ` (${abiertos})` : ''}</a>`).join('')}</nav>
      <div id="panelCont" data-tab="${t}">${P[t].html(q)}</div></div></section>`;
  };
  V.panel.montar = (raiz, a, q) => { const el = F1.qs('#panelCont', raiz); if (el) P[el.dataset.tab].montar?.(el, q); };

  /* ================= estadísticas ================= */
  P.resumen = {
    html() {
      const d = DB().d, me = d.metricasEjemplo || {}, m = d.metricas;
      const suma = (k, c) => (me[k]?.[c] || 0) + (m[k]?.[c] || 0);
      const vistasTema = d.temas.map(t => [t.titulo, suma('vistas', 'tema:' + t.id), '#/temas/' + t.id]).sort((a, b) => b[1] - a[1]).slice(0, 8);
      const probs = d.problemas.map(p => [p, suma('intentos', p.id), suma('resueltos', p.id)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 8);
      const docs = d.documentos.map(x => [x.titulo, suma('descargas', x.id), suma('vistas', 'doc:' + x.id)]).sort((a, b) => (b[1] + b[2]) - (a[1] + a[2]));
      const barras = (filas, fmt) => { const max = Math.max(1, ...filas.map(f => f[1])); return `<div class="barras">${filas.map(f => `<div class="barra"><span>${f[2] ? `<a href="${f[2]}">${esc(f[0])}</a>` : esc(f[0])}</span><div class="pista-b"><i style="width:${100 * f[1] / max}%"></i></div><span class="v">${fmt ? fmt(f) : f[1]}</span></div>`).join('')}</div>`; };
      return `<div class="kpis">
        <div class="kpi"><b>${d.temas.filter(t => t.estado === 'publicado').length}</b><span>temas publicados</span></div>
        <div class="kpi"><b>${d.problemas.filter(p => p.estado === 'publicado').length}</b><span>problemas publicados</span></div>
        <div class="kpi"><b>${d.documentos.filter(x => x.estado === 'publicado').length}</b><span>documentos en la biblioteca</span></div>
        <div class="kpi"><b>${d.evaluaciones.filter(x => x.estado === 'publicado').length}</b><span>evaluaciones pasadas</span></div>
        <div class="kpi"><b>${d.reportes.filter(r => r.estado === 'abierto').length}</b><span>reportes abiertos</span></div>
        <div class="kpi"><b>${d.usuarios.filter(u => u.activo).length}</b><span>usuarios activos</span></div>
      </div>
      <p class="alerta">Las cifras de uso combinan datos de ejemplo (para la demostración) con la actividad registrada en este navegador. En producción se calculan con los registros del servidor.</p>
      <div class="rejilla" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))">
        <div class="tarjeta"><h3>Temas más consultados</h3><p class="peq muted">Visitas a cada página de tema.</p>${barras(vistasTema)}</div>
        <div class="tarjeta"><h3>Problemas más practicados</h3><p class="peq muted">Verificaciones de respuesta y porcentaje de esos intentos que terminó resuelto. Un porcentaje bajo sugiere revisar el enunciado o las pistas.</p>${probs.length ? `<div class="tabla-wrap"><table class="t"><thead><tr><th>Problema</th><th>Intentos</th><th>Resueltos</th></tr></thead><tbody>${probs.map(([p, i, r]) => `<tr><td><a href="#/problemas/${p.id}">${esc(p.titulo)}</a></td><td>${i}</td><td>${Math.round(100 * r / i)} %</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">Sin intentos registrados.</p>'}</div>
        <div class="tarjeta"><h3>Documentos de la biblioteca</h3><p class="peq muted">Descargas y aperturas en el visor.</p>
          <div class="tabla-wrap"><table class="t"><thead><tr><th>Documento</th><th>Descargas</th><th>Aperturas</th></tr></thead><tbody>${docs.map(x => `<tr><td>${esc(x[0])}</td><td>${x[1]}</td><td>${x[2]}</td></tr>`).join('')}</tbody></table></div></div>
      </div>`;
    }
  };

  /* ================= registro de cambios ================= */
  const ahora = () => { const d = new Date(); return `${F1.isoLocal(d)}T${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
  const quien = () => F1.sesion.usuario()?.nombre || 'Sin sesión';
  // Cada material y evaluación guarda quién hizo qué y cuándo. Lo eliminado queda en la bitácora general.
  F1.registrarCambio = (obj, accion, detalle = '') => { (obj.historial ||= []).push({ fecha: ahora(), usuario: quien(), accion, detalle }); };
  const bitacora = (accion, detalle) => { (DB().d.bitacora ||= []).push({ fecha: ahora(), usuario: quien(), accion, detalle }); };
  const fechaHora = f => `${F1.fechaCorta(String(f).slice(0, 10))}${String(f).length > 10 ? ' · ' + String(f).slice(11, 16) : ''}`;
  const historialHTML = (h, max) => { const l = [...(h || [])].reverse().slice(0, max || 999); return l.length ? `<ol class="historial">${l.map(c => `<li><b>${esc(c.accion)}</b>${c.detalle ? ` <span class="muted">· ${esc(c.detalle)}</span>` : ''}<br><small class="muted">${fechaHora(c.fecha)} · ${esc(c.usuario)}</small></li>`).join('')}</ol>` : '<p class="muted peq">Sin cambios registrados.</p>'; };
  const ACEPTA = '.pdf,.pptx,.docx,.ppt,.doc,.xlsx,application/pdf,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/vnd.openxmlformats-officedocument.wordprocessingml.document';

  P.cambios = {
    html() {
      const d = DB().d;
      const todo = [
        ...d.documentos.flatMap(x => (x.historial || []).map(c => ({ ...c, que: x.titulo, tipo: 'Material', ruta: '#/panel/materiales?editar=' + x.id }))),
        ...d.evaluaciones.flatMap(e => (e.historial || []).map(c => ({ ...c, que: `${e.codigo} ${e.ciclo}`, tipo: 'Evaluación', ruta: '#/panel/evaluaciones?editar=' + e.id }))),
        ...(d.bitacora || []).map(c => ({ ...c, que: c.detalle, detalle: '', tipo: 'Eliminado' })),
      ].sort((a, b) => String(b.fecha).localeCompare(String(a.fecha)));
      return `<h2>Historial de cambios</h2><p class="peq muted">Quién subió, actualizó, publicó, archivó o eliminó cada material o evaluación. En el prototipo se guarda en este navegador; en producción lo registra el servidor y no se puede editar.</p>
      <div class="tabla-wrap"><table class="t"><thead><tr><th>Fecha</th><th>Quién</th><th>Acción</th><th>Sobre</th></tr></thead><tbody>
      ${todo.slice(0, 200).map(c => `<tr><td><small>${fechaHora(c.fecha)}</small></td><td>${esc(c.usuario)}</td><td>${esc(c.accion)}${c.detalle ? `<br><small class="muted">${esc(c.detalle)}</small>` : ''}</td><td>${c.ruta ? `<a href="${c.ruta}">${esc(c.que)}</a>` : esc(c.que)}<br><small class="muted">${c.tipo}</small></td></tr>`).join('') || '<tr><td colspan="4" class="muted">Sin cambios registrados.</td></tr>'}
      </tbody></table></div>`;
    }
  };

  /* ================= materiales (PDF, presentaciones, documentos) ================= */
  P.materiales = {
    html(q) {
      if (q.editar || q.nuevo != null) {
        const x = q.editar ? DB().documento(q.editar) : null;
        if (q.editar && !x) return '<p class="vacio">Ese material ya no existe. <a href="#/panel/materiales">Volver a la lista</a></p>';
        return this.formulario(x);
      }
      const docs = DB().d.documentos;
      const pub = F1.sesion.puede('publicar');
      const revision = docs.filter(x => x.estado === 'borrador' && x.revision);
      return `<div class="sec-tit"><h2>Materiales de la biblioteca</h2><a class="btn pri" href="#/panel/materiales?nuevo">${F1.ico.subir} Subir material</a></div>
      <p class="peq muted">PDF, presentaciones de PowerPoint y documentos de Word. ${pub ? 'Tu rol puede publicar, archivar y eliminar.' : 'Tu rol prepara borradores: un docente los revisa y los publica.'}</p>
      ${pub && revision.length ? `<div class="alerta"><b>${F1.plural(revision.length, 'material espera', 'materiales esperan')} tu revisión:</b> ${revision.map(x => `<a href="#/panel/materiales?editar=${x.id}">${esc(x.titulo)}</a>`).join(', ')}</div>` : ''}
      ${docs.length ? `<div class="tabla-wrap"><table class="t"><thead><tr><th>Título</th><th>Tipo y formato</th><th>Clasificación</th><th>Estado</th><th>Último cambio</th><th>Acciones</th></tr></thead><tbody>
      ${docs.map(x => { const u = (x.historial || []).at(-1); const f = F1.FORMATOS[x.formato || 'pdf']; return `<tr><td><b>${esc(x.titulo)}</b><br><small class="muted">${esc(x.autor || 'Autor no indicado')} · v${x.version || 1}${x.paginas ? ` · ${x.paginas} ${x.formato === 'pptx' ? 'diap.' : 'págs.'}` : ''}${x.capitulos?.length ? ' · ' + F1.plural(x.capitulos.length, 'capítulo', 'capítulos') : ''}</small></td>
        <td>${esc(x.tipo)}<br><small class="muted">${esc(f?.nombre || x.formato)}${x.archivoVista ? ' + PDF' : ''} · ${x.descarga ? 'con descarga' : 'solo lectura'}</small></td>
        <td><small>${esc(DB().unidad(x.unidad)?.nombre || 'Todas las unidades')}${x.tema ? ' · ' + esc(DB().tema(x.tema)?.titulo || '') : ''}</small></td>
        <td>${estadoChip(x.estado)}${x.revision && x.estado === 'borrador' ? '<br><small>espera revisión</small>' : ''}</td>
        <td><small>${u ? `${esc(u.accion)}<br>${fechaHora(u.fecha)} · ${esc(u.usuario)}` : '—'}</small></td>
        <td><div class="acciones"><a class="btn peq" href="#/panel/materiales?editar=${x.id}">${F1.ico.lapiz} Editar</a><a class="btn peq" href="#/biblioteca/${x.id}">Ver</a>
        ${pub ? `<button class="btn peq" data-arch="${x.id}">${x.estado === 'archivado' ? 'Restaurar' : F1.ico.archivo + ' Archivar'}</button><button class="btn peq peligro" data-elim="${x.id}" aria-label="Eliminar ${esc(x.titulo)}" title="Eliminar">${F1.ico.basura}</button>` : ''}</div></td></tr>`; }).join('')}
      </tbody></table></div>` : `<div class="vacio"><p style="margin:0 0 8px"><b>La biblioteca está vacía.</b></p><p class="peq" style="margin:0">Sube el primer material con el botón «Subir material».</p></div>`}`;
    },
    formulario(x) {
      const d = DB().d, c = d.config;
      const pub = F1.sesion.puede('publicar');
      const fx = x ? (x.formato || 'pdf') : '';
      const fijo = x?.estado === 'publicado' && !pub;   // un colaborador no reemplaza el archivo de un material publicado
      return `<div class="sec-tit"><h2>${x ? 'Editar material' : 'Subir nuevo material'}</h2><a href="#/panel/materiales">Volver a la lista</a></div>
      <div class="pasos-flujo" id="flujo"><span class="act">1. Archivo</span><span>2. Datos</span><span>3. Capítulos</span><span>4. Vista previa y publicación</span></div>
      <form id="fMat" novalidate>
        <div class="tarjeta" style="margin-bottom:16px"><h3>1. Archivo</h3>
          ${x ? `<p class="peq">Archivo actual: <b>${esc(F1.FORMATOS[fx]?.nombre || fx)}</b>${F1.drive.es(x.archivo) ? ' · enlazado desde Google Drive' : ` · v${x.version || 1} · ${x.paginas || '?'} ${fx === 'pptx' ? 'diapositivas' : fx === 'docx' ? 'secciones' : 'páginas'}`}. Si lo reemplazas, el material conserva sus datos y queda registrada la versión anterior.</p>` : ''}
          ${fijo ? '<div class="alerta">Este material está publicado: puedes corregir sus datos, pero reemplazar el archivo requiere a un docente.</div>'
            : campo('mArch', x ? 'Reemplazar por un nuevo archivo (opcional)' : 'Selecciona el archivo', `<input id="mArch" type="file" accept="${ACEPTA}">`, 'PDF (se ve completo en la página), PowerPoint .pptx o Word .docx (se muestra su texto). Los formatos antiguos .ppt, .doc y .xlsx solo se ofrecen para descargar.')}
          ${fijo ? '' : `<div class="fila" style="margin-top:10px">${campo('mDrive', 'O pega el enlace de Google Drive', `<input id="mDrive" type="url" inputmode="url" value="${esc(x && F1.drive.es(x.archivo) ? F1.drive.urls(x.archivo).abrir : '')}" placeholder="https://drive.google.com/file/d/…/view">`, 'El archivo debe estar compartido como «Cualquier persona con el enlace». No se copia a la página: se muestra desde Drive.')}
            ${campo('mDriveFmt', 'Formato del archivo en Drive', sel('mDriveFmt', [['pdf', 'PDF'], ['pptx', 'PowerPoint'], ['ppt', 'PowerPoint 97-2003'], ['pps', 'PowerPoint 97-2003 (presentación)'], ['docx', 'Word'], ['doc', 'Word 97-2003'], ['xlsx', 'Excel']], x && /^drive:/.test(x.archivo || '') ? x.formato : 'pdf'), 'Las hojas, documentos y presentaciones de Google se reconocen solos.')}</div>`}
          <div id="analisis" aria-live="polite"></div>
          <div id="bloqueVista" ${fx && fx !== 'pdf' ? '' : 'hidden'} style="margin-top:12px">
            ${campo('mVista', 'Versión PDF para ver en línea (opcional)', `<input id="mVista" type="file" accept="application/pdf,.pdf" ${fijo ? 'disabled' : ''}>`, x?.archivoVista ? 'Ya tiene una versión PDF; sube otra solo para reemplazarla.' : 'En PowerPoint o Word: «Guardar como» › PDF. Así los estudiantes ven imágenes y fórmulas sin descargar.')}
            ${x?.archivoVista && !fijo ? '<label class="check"><input type="checkbox" id="mQuitarVista"> Quitar la versión PDF</label>' : ''}
          </div>
        </div>
        <div class="tarjeta" style="margin-bottom:16px"><h3>2. Datos del material</h3>
          <div class="fila">${campo('mTit', 'Título', `<input id="mTit" type="text" value="${esc(x?.titulo || '')}" required>`)}${campo('mAut', 'Autor o profesor', `<input id="mAut" type="text" value="${esc(x?.autor || '')}">`, 'Déjalo vacío si el archivo no lo indica.')}</div>
          ${campo('mDes', 'Descripción', `<textarea id="mDes">${esc(x?.descripcion || '')}</textarea>`)}
          <div class="fila">
            ${campo('mTipo', 'Tipo de material', sel('mTipo', d.categorias.tiposMaterial, x?.tipo || 'Libro'))}
            ${campo('mAnio', 'Año', `<input id="mAnio" type="number" min="1900" max="2100" value="${esc(x?.anio || '')}">`)}
            ${campo('mUni', 'Unidad', sel('mUni', unidadesOp(), x?.unidad, 'Todas las unidades'))}
            ${campo('mTema', 'Tema', sel('mTema', temasOp(), x?.tema, 'Ninguno en particular'))}
          </div>
          ${campo('mPort', 'Portada (imagen, opcional)', `<input id="mPort" type="file" accept="image/*">`, x?.portada ? 'Ya tiene una portada subida.' : 'Si no subes una, se usa la primera página del PDF o una portada generada con el título.')}
          <label class="check"><input type="checkbox" id="mDesc" ${(x ? x.descarga : c.descargaPorDefecto) ? 'checked' : ''}> Permitir la descarga del archivo</label>
        </div>
        <div class="tarjeta" style="margin-bottom:16px"><h3>3. Capítulos</h3>
          <div id="capsNoPDF" ${fx && fx !== 'pdf' ? '' : 'hidden'}><p class="peq muted" style="margin:0" id="capsNoPDFtxt">Las presentaciones y documentos no se dividen en capítulos: se navegan por diapositiva o sección. Relaciónalos con una unidad o tema en el paso 2.</p></div>
          <div id="capsPDF" ${fx && fx !== 'pdf' ? 'hidden' : ''}>
            <p class="peq muted">Para libros: revisa los capítulos detectados, corrige títulos y límites de página y relaciónalos con una unidad o tema. Se crean accesos directos sin modificar el archivo original. Si no se detectan, agrégalos a mano: la página nunca los inventa.</p>
            <div id="avisosCap"></div>
            <div class="tabla-wrap"><table class="t cap-tabla" id="tCaps"></table></div>
            <div class="acciones" style="margin-top:10px"><button type="button" class="btn peq" id="addCap">${F1.ico.mas} Agregar capítulo</button></div>
            <div id="previa" style="margin-top:14px"></div>
          </div>
        </div>
        <div class="tarjeta"><h3>4. Vista previa y publicación</h3>
          <p class="peq muted">Antes de publicar se abre el archivo aquí para comprobar que se lee bien. Así lo verán los estudiantes.</p>
          <div class="acciones"><button type="button" class="btn" id="verificar">${F1.ico.ojo} Abrir vista previa y verificar</button></div>
          <div id="verif" aria-live="polite" style="margin-top:10px"></div>
          <div id="previaFinal" style="margin-top:10px"></div>
          <div id="validacion" style="margin-top:10px"></div>
          ${x ? `<details class="tarjeta-sec" style="margin:12px 0"><summary>Historial de cambios (${(x.historial || []).length})</summary>${historialHTML(x.historial)}</details>` : ''}
          <div class="acciones">
            ${fijo ? '<button type="button" class="btn pri" id="gMant">Guardar cambios</button>'
              : `<button type="button" class="btn" id="gBorr">Guardar como borrador</button>${pub ? '<button type="button" class="btn pri" id="gPub">Verificar y publicar</button>' : '<button type="button" class="btn pri" id="gRev">Guardar y pedir revisión</button>'}`}
            <a class="btn" href="#/panel/materiales">Cancelar</a></div>
          ${pub || fijo ? '' : '<p class="peq muted" style="margin:8px 0 0">Tu rol no publica: el material queda como borrador hasta que un docente lo revise y lo publique.</p>'}
        </div>
      </form>`;
    },
    montar(raiz, q) {
      F1.qsa('[data-arch]', raiz).forEach(b => b.onclick = async () => {
        const x = DB().documento(b.dataset.arch);
        if (x.estado === 'archivado') { x.estado = 'borrador'; F1.registrarCambio(x, 'Restauró el material', 'Queda como borrador'); DB().guardar(); F1.toast('Restaurado como borrador.'); return F1.render(); }
        if (!await F1.confirmar('¿Archivar este material?', 'Dejará de mostrarse en la biblioteca, pero el archivo y sus datos se conservan y puedes restaurarlo.', 'Archivar')) return;
        x.estado = 'archivado'; F1.registrarCambio(x, 'Archivó el material'); DB().guardar(); F1.toast('Material archivado.'); F1.render();
      });
      F1.qsa('[data-elim]', raiz).forEach(b => b.onclick = async () => {
        const x = DB().documento(b.dataset.elim);
        if (!await F1.confirmar(`¿Eliminar «${x.titulo}»?`, `Se borran el material, sus ${F1.plural((x.versiones || []).length + 1, 'versión', 'versiones')} y sus capítulos. Los enlaces desde los temas dejarán de mostrarlo. No se puede deshacer: si solo quieres ocultarlo, usa «Archivar».`, 'Eliminar definitivamente', true)) return;
        await F1.archivos.borrarDoc(x).catch(() => {});
        DB().d.documentos = DB().d.documentos.filter(o => o.id !== x.id);
        bitacora('Eliminó el material', x.titulo);
        DB().guardar(); F1.indiceTexto.listo = false; F1.toast('Material eliminado.'); F1.render();
      });
      if (F1.qs('#fMat', raiz)) this.montarFormulario(raiz, q.editar ? DB().documento(q.editar) : null);
    },
    montarFormulario(raiz, x) {
      const pub = F1.sesion.puede('publicar');
      let caps = JSON.parse(JSON.stringify(x?.capitulos || []));
      let N = x?.paginas || 0;
      let blob = null, formato = x?.formato || '', analisis = null, office = null, urlPrevia = null, portada = x?.portada || '';
      let blobVista = null, verificado = false, visorPrev = null, visorCap = null;
      let rutaDrive = x && F1.drive.es(x.archivo) ? x.archivo : null;   // archivo enlazado desde Google Drive (no se copia)
      F1.alSalir(() => { visorPrev?.destruir(); visorCap?.destruir(); });
      const flujo = k => F1.qsa('#flujo span', raiz).forEach((s, i) => { s.className = i < k ? 'hecho' : i === k ? 'act' : ''; });
      const esPDF = () => (formato || 'pdf') === 'pdf';
      const mostrarBloques = () => {
        const dr = !!rutaDrive;
        F1.qs('#bloqueVista', raiz).hidden = dr || esPDF();
        F1.qs('#capsPDF', raiz).hidden = dr || !esPDF();
        F1.qs('#capsNoPDF', raiz).hidden = !dr && esPDF();
        F1.qs('#capsNoPDFtxt', raiz).textContent = dr ? 'Los archivos enlazados desde Google Drive no se dividen en capítulos: la página no puede leer sus páginas. Relaciónalo con una unidad o tema en el paso 2.' : 'Las presentaciones y documentos no se dividen en capítulos: se navegan por diapositiva o sección. Relaciónalos con una unidad o tema en el paso 2.';
      };
      const origenTxt = { marcador: ['marcador', 'Marcador del PDF'], texto: ['texto', 'Detectado en el texto: revisar'], manual: ['manual', 'Agregado a mano'] };
      const pintarCaps = () => {
        const t = F1.qs('#tCaps', raiz);
        t.innerHTML = `<thead><tr><th>Título del capítulo</th><th>Pág. inicial</th><th>Pág. final</th><th>Impresa inicial</th><th>Impresa final</th><th>Unidad</th><th>Tema</th><th>Origen</th><th></th></tr></thead><tbody>
          ${caps.map((c, i) => `<tr data-i="${i}">
            <td><input type="text" data-k="titulo" value="${esc(c.titulo)}" aria-label="Título del capítulo ${i + 1}"></td>
            <td><input type="number" data-k="inicio" min="1" value="${c.inicio || ''}" aria-label="Página inicial del archivo"></td>
            <td><input type="number" data-k="fin" min="1" value="${c.fin || ''}" aria-label="Página final del archivo"></td>
            <td><input type="text" data-k="impresoInicio" value="${esc(c.impresoInicio || '')}" style="width:80px" aria-label="Página impresa inicial"></td>
            <td><input type="text" data-k="impresoFin" value="${esc(c.impresoFin || '')}" style="width:80px" aria-label="Página impresa final"></td>
            <td>${sel('', unidadesOp(), c.unidad, '—', 'data-k="unidad" aria-label="Unidad"')}</td>
            <td>${sel('', temasOp(), c.tema, '—', 'data-k="tema" aria-label="Tema"')}</td>
            <td><span class="origen ${origenTxt[c.origen]?.[0] || 'manual'}">${origenTxt[c.origen]?.[1] || 'Agregado a mano'}${c.editado ? ' · editado' : ''}</span></td>
            <td><div class="acciones" style="flex-wrap:nowrap"><button type="button" class="btn peq" data-ver="${i}">Ver</button><button type="button" class="btn peq" data-del="${i}" aria-label="Quitar capítulo ${i + 1}">${F1.ico.basura}</button></div></td></tr>`).join('') || '<tr><td colspan="9" class="muted">Sin capítulos. Usa «Agregar capítulo» si el documento los tiene.</td></tr>'}</tbody>`;
        validar();
      };
      const validar = () => {
        const err = [], adv = [];
        if (!F1.qs('#mTit', raiz).value.trim()) err.push('Falta el título del material.');
        if (!x && !blob && !rutaDrive) err.push('Selecciona un archivo o pega un enlace de Google Drive.');
        const enl = F1.qs('#mDrive', raiz)?.value.trim();
        if (enl && !blob) { const r = F1.drive.desdeEnlace(enl); if (r === 'carpeta') err.push('El enlace es de una carpeta de Drive: abre el archivo y copia su enlace.'); else if (!r) err.push('No se reconoce el enlace de Google Drive.'); }
        if (esPDF() && !rutaDrive) caps.forEach((c, i) => {
          const n = i + 1;
          if (!c.titulo.trim()) err.push(`Capítulo ${n}: falta el título.`);
          if (!(c.inicio >= 1) || !(c.fin >= 1)) err.push(`Capítulo ${n}: indica las páginas inicial y final.`);
          else if (c.inicio > c.fin) err.push(`Capítulo ${n}: la página inicial es mayor que la final.`);
          else if (N && c.fin > N) err.push(`Capítulo ${n}: el archivo solo tiene ${N} páginas.`);
          if (i && caps[i - 1].fin >= c.inicio && caps[i - 1].inicio <= c.inicio) adv.push(`Los capítulos ${n - 1} y ${n} se superponen en páginas.`);
          if (c.origen === 'texto' && !c.editado) adv.push(`Capítulo ${n}: se detectó en el texto; confirma título y páginas.`);
        });
        if (!rutaDrive && F1.FORMATOS[formato]?.vista === 'ninguna' && !blobVista && !x?.archivoVista) adv.push(`Los archivos ${F1.FORMATOS[formato].nombre} no se ven en la página: los estudiantes tendrán que descargarlo. Sube una versión PDF si puedes.`);
        if (!rutaDrive && F1.FORMATOS[formato]?.vista === 'ninguna' && !F1.qs('#mDesc', raiz).checked && !blobVista && !x?.archivoVista) err.push('Sin versión PDF y sin descarga, nadie podría abrir este archivo: permite la descarga o sube una versión PDF.');
        F1.qs('#validacion', raiz).innerHTML = (err.length ? `<div class="alerta error"><b>Antes de guardar:</b><ul>${err.map(e => `<li>${esc(e)}</li>`).join('')}</ul></div>` : '') +
          (adv.length ? `<div class="alerta"><b>Revisa:</b><ul>${adv.map(e => `<li>${esc(e)}</li>`).join('')}</ul></div>` : '');
        return err;
      };
      F1.qs('#tCaps', raiz).addEventListener('input', e => {
        const k = e.target.dataset.k, i = +e.target.closest('tr')?.dataset.i; if (!k || isNaN(i)) return;
        caps[i][k] = ['inicio', 'fin'].includes(k) ? parseInt(e.target.value, 10) || '' : e.target.value;
        if (k !== 'unidad' && k !== 'tema') caps[i].editado = true;
        flujo(2); validar();
      });
      F1.qs('#tCaps', raiz).addEventListener('change', e => { if (e.target.tagName === 'SELECT') { const i = +e.target.closest('tr').dataset.i; caps[i][e.target.dataset.k] = e.target.value; } });
      F1.qs('#tCaps', raiz).addEventListener('click', async e => {
        const d = e.target.closest('[data-del]'), v = e.target.closest('[data-ver]');
        if (d) { caps.splice(+d.dataset.del, 1); pintarCaps(); }
        if (v) {
          const c = caps[+v.dataset.ver];
          const url = urlPrevia || (x ? await F1.archivos.url(x) : null);
          if (!url) return F1.toast('Primero selecciona el archivo.');
          visorCap?.destruir();
          visorCap = new F1.Visor(F1.qs('#previa', raiz), { pagina: c.inicio || 1 });
          visorCap.abrir(url);
        }
      });
      F1.qs('#addCap', raiz).onclick = () => { const ult = caps[caps.length - 1]; caps.push({ titulo: '', inicio: ult ? ult.fin + 1 : 1, fin: N || '', impresoInicio: '', impresoFin: '', unidad: '', tema: '', origen: 'manual' }); pintarCaps(); };
      F1.qs('#mTit', raiz).addEventListener('input', () => { flujo(1); validar(); });
      F1.qs('#mDesc', raiz).addEventListener('change', validar);

      const archivoIn = F1.qs('#mArch', raiz);
      if (archivoIn) archivoIn.onchange = async e => {
        const f = e.target.files[0]; if (!f) return;
        const fm = F1.formatoDe(f.name);
        const box = F1.qs('#analisis', raiz);
        if (!fm) { box.innerHTML = '<div class="alerta error">Ese tipo de archivo no se acepta. Sube un PDF, una presentación (.pptx o .ppt), un documento (.docx o .doc) o una hoja de cálculo (.xlsx).</div>'; e.target.value = ''; return; }
        blob = f; formato = fm; verificado = false; analisis = null; office = null; rutaDrive = null;
        if (F1.qs('#mDrive', raiz)) F1.qs('#mDrive', raiz).value = '';
        if (urlPrevia) URL.revokeObjectURL(urlPrevia);
        urlPrevia = URL.createObjectURL(f);
        F1.qs('#verif', raiz).innerHTML = ''; F1.qs('#previaFinal', raiz).innerHTML = '';
        mostrarBloques();
        box.innerHTML = `<p class="muted">Leyendo «${esc(f.name)}» (${(f.size / 1048576).toFixed(1)} MB)…</p>`;
        const tit = F1.qs('#mTit', raiz), aut = F1.qs('#mAut', raiz);
        const sugerir = (t, a) => { const s = []; if (t && !tit.value) { tit.value = t; s.push('título'); } if (a && !aut.value) { aut.value = a; s.push('autor'); } return s; };
        try {
          if (fm === 'pdf') {
            analisis = await F1.analizarPDF(await f.arrayBuffer(), (p, n) => { box.innerHTML = `<p class="muted">Leyendo páginas: ${p} de ${n}…</p>`; });
            N = analisis.paginas;
            const sug = sugerir(analisis.titulo, analisis.autor);
            box.innerHTML = `<div class="alerta"><b>${N} páginas leídas.</b> ${sug.length ? `Se completó el ${sug.join(' y el ')} con los metadatos del archivo: verifícalos.` : 'El archivo no trae título ni autor en sus metadatos: complétalos a mano.'}
              ${analisis.numeracion === 'etiquetas' ? ' El PDF define su numeración impresa (etiquetas de página).' : ''}</div>`;
            if (analisis.capitulos.length && (!caps.length || await F1.confirmar('¿Usar los capítulos detectados?', `Se detectaron ${analisis.capitulos.length} capítulos en el nuevo archivo. ¿Reemplazar la lista actual?`, 'Usar los detectados'))) caps = analisis.capitulos;
            F1.qs('#avisosCap', raiz).innerHTML = analisis.avisos.map(a => `<div class="alerta">${esc(a)}</div>`).join('');
            flujo(analisis.capitulos.length ? 2 : 1);
          } else if (F1.FORMATOS[fm].vista === 'texto') {
            office = await F1.leerOffice(await f.arrayBuffer(), fm);
            N = office.paginas;
            const sug = sugerir(office.titulo, office.autor);
            const sinTit = office.diapositivas.filter(s => !s.titulo).length;
            box.innerHTML = `<div class="alerta"><b>${F1.plural(N, fm === 'pptx' ? 'diapositiva leída' : 'sección leída', fm === 'pptx' ? 'diapositivas leídas' : 'secciones leídas')}.</b> ${sug.length ? `Se completó el ${sug.join(' y el ')} con los datos del archivo: verifícalos.` : 'El archivo no trae título ni autor en sus propiedades: complétalos a mano.'}
              ${sinTit ? ` ${F1.plural(sinTit, fm === 'pptx' ? 'diapositiva no tiene' : 'sección no tiene', fm === 'pptx' ? 'diapositivas no tienen' : 'secciones no tienen')} título: se mostrará como «sin título» (no se inventa).` : ''} Las imágenes y fórmulas no se leen: sube también la versión PDF para que se vean.</div>`;
            caps = [];
            flujo(1);
          } else {
            N = 0; caps = [];
            box.innerHTML = `<div class="alerta">Los archivos ${esc(F1.FORMATOS[fm].nombre)} no se pueden leer en el navegador: no se completan datos automáticamente. Escribe título y autor, y sube una versión PDF si quieres que se vea en la página.</div>`;
            flujo(1);
          }
        } catch (err) {
          analisis = null; office = null;
          box.innerHTML = `<div class="alerta error"><b>No se pudo leer el archivo automáticamente.</b> ${esc(F1.errorDeArchivo ? F1.errorDeArchivo(err) : err.message)} Si el archivo está dañado, no podrás publicarlo; revisa el archivo o sube otro.</div>`;
        }
        pintarCaps();
      };
      const driveIn = F1.qs('#mDrive', raiz), driveFmt = F1.qs('#mDriveFmt', raiz);
      const formatoDrive = r => /^gsheet:/.test(r) ? 'gsheet' : /^gdoc:/.test(r) ? 'gdoc' : /^gslides:/.test(r) ? 'gslides' : driveFmt.value;
      const cambiarDrive = () => {
        const r = F1.drive.desdeEnlace(driveIn.value);
        verificado = false; F1.qs('#verif', raiz).innerHTML = ''; F1.qs('#previaFinal', raiz).innerHTML = '';
        if (r && r !== 'carpeta') {
          const otro = r !== rutaDrive;
          rutaDrive = r; formato = formatoDrive(r); blob = null; analisis = null; office = null; caps = []; N = 0;
          if (archivoIn) archivoIn.value = '';
          if (otro || !x) F1.qs('#analisis', raiz).innerHTML = `<div class="alerta ok">${F1.ico.check} Enlace de Google Drive reconocido (${esc(F1.FORMATOS[formato]?.nombre || formato)}). La página no puede leer el título ni el autor: escríbelos tal como aparecen en el archivo.</div>`;
          flujo(1);
        } else if (!driveIn.value.trim()) {
          rutaDrive = x && F1.drive.es(x.archivo) && !blob ? x.archivo : null;
          if (!blob) formato = x?.formato || '';
          F1.qs('#analisis', raiz).innerHTML = '';
        } else rutaDrive = null;
        mostrarBloques(); pintarCaps();
      };
      if (driveIn) {
        driveIn.addEventListener('change', cambiarDrive); driveIn.addEventListener('input', F1.debounce(cambiarDrive, 300));
        driveFmt.onchange = () => { if (rutaDrive) { formato = formatoDrive(rutaDrive); verificado = false; } };
      }
      const vistaIn = F1.qs('#mVista', raiz);
      if (vistaIn) vistaIn.onchange = e => { const f = e.target.files[0]; if (!f) return; if (F1.formatoDe(f.name) !== 'pdf') { F1.toast('La versión para ver en línea debe ser un PDF.'); e.target.value = ''; return; } blobVista = f; verificado = false; validar(); };
      F1.qs('#mPort', raiz).onchange = async e => {
        const f = e.target.files[0]; if (!f) return;
        try {
          const img = new Image(); img.src = URL.createObjectURL(f); await img.decode();
          const cv = document.createElement('canvas'); const w = Math.min(360, img.width); cv.width = w; cv.height = Math.round(img.height * w / img.width);
          cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); portada = cv.toDataURL('image/jpeg', 0.82);
          F1.toast('Portada lista.');
        } catch (er) { F1.toast('No se pudo leer la imagen de portada.'); }
      };

      // Paso 4: abre el archivo tal como lo verán los estudiantes y confirma que se lee.
      const verificar = async () => {
        const box = F1.qs('#verif', raiz), prev = F1.qs('#previaFinal', raiz);
        visorPrev?.destruir(); visorPrev = null; prev.innerHTML = '';
        const fm = formato || 'pdf';
        if (rutaDrive && !blob) {
          F1.visorDrive(prev, rutaDrive, F1.qs('#mTit', raiz).value || 'Vista previa');
          box.innerHTML = `<div class="alerta">La página no puede comprobar sola un archivo de Drive. Mira la vista previa de abajo: si aparece el archivo, márcalo. Si Drive pide permiso, cambia el acceso del archivo a «Cualquier persona con el enlace».
            <label class="check" style="margin-top:8px"><input type="checkbox" id="veoDrive"> Veo el archivo correctamente</label></div>`;
          F1.qs('#veoDrive', raiz).onchange = ev => { verificado = ev.target.checked; flujo(verificado ? 3 : 2); };
          return false;
        }
        const url = blob ? urlPrevia : (x ? await F1.archivos.url(x) : null);
        if (!url) { box.innerHTML = '<div class="alerta error">Primero selecciona el archivo.</div>'; return false; }
        box.innerHTML = '<p class="muted">Abriendo el archivo…</p>';
        const partes = [];
        try {
          if (fm === 'pdf') {
            const pdf = await F1.abrirPDF(url); const n = pdf.numPages; await pdf.getPage(1); pdf.destroy?.();
            partes.push(`el PDF se abre (${n} páginas)`);
            visorPrev = new F1.Visor(prev, { pagina: 1 }); visorPrev.abrir(url);
          } else if (F1.FORMATOS[fm].vista === 'texto') {
            const nombre = (x?.archivo || '').replace(/^muestras\//, '');
            const datos = blob ? (office || await F1.leerOffice(await blob.arrayBuffer(), fm)) : (window.MUESTRAS_OFFICE?.[nombre] || await F1.leerOffice(await (await fetch(url)).arrayBuffer(), fm));
            if (!datos.diapositivas.length) throw new Error('El archivo no tiene texto legible.');
            partes.push(`se lee el texto de ${F1.plural(datos.diapositivas.length, fm === 'pptx' ? 'diapositiva' : 'sección', fm === 'pptx' ? 'diapositivas' : 'secciones')}`);
            visorPrev = new F1.VisorTexto(prev); visorPrev.abrir(datos, fm);
          } else {
            if (blob && !blob.size) throw new Error('El archivo está vacío.');
            partes.push(`el archivo ${F1.FORMATOS[fm].nombre} se ofrecerá para descargar`);
          }
          const quitarVista = F1.qs('#mQuitarVista', raiz)?.checked;
          const rutaVista = blobVista ? URL.createObjectURL(blobVista) : (!quitarVista && x?.archivoVista ? await F1.archivos.urlRuta(x.archivoVista) : null);
          if (fm !== 'pdf' && rutaVista) {
            const pdf = await F1.abrirPDF(rutaVista); partes.push(`la versión PDF se abre (${pdf.numPages} páginas)`); pdf.destroy?.();
            if (F1.FORMATOS[fm].vista === 'ninguna') { visorPrev = new F1.Visor(prev, { pagina: 1 }); visorPrev.abrir(rutaVista); }
          }
          box.innerHTML = `<div class="alerta ok">${F1.ico.check} <b>Verificado:</b> ${partes.join('; ')}. Revisa la vista previa antes de publicar.</div>`;
          verificado = true; flujo(3);
          return true;
        } catch (err) {
          verificado = false;
          box.innerHTML = `<div class="alerta error"><b>No se pudo abrir el archivo.</b> ${esc(F1.errorDeArchivo ? F1.errorDeArchivo(err) : err.message)} No se puede publicar así: sube otro archivo o guárdalo como borrador para revisarlo después.</div>`;
          return false;
        }
      };
      F1.qs('#verificar', raiz).onclick = verificar;

      const guardar = async modo => {
        if (validar().length) { F1.toast('Corrige los puntos marcados antes de guardar.'); return; }
        if (modo === 'publicado' && !pub) return;
        if (modo === 'publicado' && !verificado && rutaDrive && !blob) {
          if (!F1.qs('#veoDrive', raiz)) await verificar();
          F1.toast('Revisa la vista previa y marca «Veo el archivo correctamente» antes de publicar.'); F1.qs('#verif', raiz).scrollIntoView({ block: 'center' }); return;
        }
        if (modo === 'publicado' && !verificado && !(await verificar())) { F1.toast('No se publicó: el archivo no se pudo abrir.'); F1.qs('#verif', raiz).scrollIntoView({ block: 'center' }); return; }
        const d = DB().d;
        const nuevo = !x;
        const doc = x || { id: F1.uid('d'), version: 0, historial: [], versiones: [], creado: F1.isoLocal(F1.hoy()), origen: 'subido' };
        const firma = o => JSON.stringify([o.titulo, o.autor, o.descripcion, o.tipo, o.anio, o.unidad, o.tema, o.descarga, o.portada, (o.capitulos || []).map(c => [c.titulo, c.inicio, c.fin, c.impresoInicio, c.impresoFin, c.unidad, c.tema])]);
        const antes = x ? { estado: x.estado, firma: firma(x) } : null;
        let cambioDrive = false;
        try {
          if (blob) {
            const clave = `arch:${doc.id}:v${(doc.version || 0) + 1}`;
            await F1.archivos.poner('pdf', clave, blob);
            await F1.archivos.poner('texto', clave, analisis?.texto || office?.texto || []);
            if (office?.miniatura) await F1.archivos.poner('miniatura', 'mini:' + clave, office.miniatura);
            if (x) (doc.versiones ||= []).push({ version: doc.version || 1, fecha: F1.isoLocal(F1.hoy()), archivo: doc.archivo, formato: doc.formato || 'pdf' });
            doc.archivo = clave; doc.formato = formato; doc.origen = 'subido'; doc.version = (doc.version || 0) + 1; doc.paginas = N || '';
          }
          cambioDrive = !blob && !!rutaDrive && (rutaDrive !== doc.archivo || formato !== doc.formato);
          if (cambioDrive) {
            if (x && doc.archivo) (doc.versiones ||= []).push({ version: doc.version || 1, fecha: F1.isoLocal(F1.hoy()), archivo: doc.archivo, formato: doc.formato || 'pdf' });
            Object.assign(doc, { archivo: rutaDrive, formato, origen: 'drive', version: (doc.version || 0) + 1, paginas: '' });
            delete doc.archivoVista;
          }
          if (blobVista) { const cv = `vista:${doc.id}:${Date.now()}`; await F1.archivos.poner('pdf', cv, blobVista); doc.archivoVista = cv; }
          else if (F1.qs('#mQuitarVista', raiz)?.checked || (doc.formato || 'pdf') === 'pdf') delete doc.archivoVista;
        } catch (er) { F1.toast('No se pudo guardar el archivo en el navegador (¿espacio lleno?): ' + er.message); return; }
        const estado = modo === 'mantener' ? doc.estado : modo === 'publicado' ? 'publicado' : 'borrador';
        Object.assign(doc, {
          titulo: F1.qs('#mTit', raiz).value.trim(), autor: F1.qs('#mAut', raiz).value.trim(), descripcion: F1.qs('#mDes', raiz).value.trim(),
          tipo: F1.qs('#mTipo', raiz).value, anio: F1.qs('#mAnio', raiz).value ? +F1.qs('#mAnio', raiz).value : '', unidad: F1.qs('#mUni', raiz).value, tema: F1.qs('#mTema', raiz).value,
          descarga: F1.qs('#mDesc', raiz).checked, portada, estado, revision: modo === 'revision',
          capitulos: (doc.formato || 'pdf') === 'pdf' && !F1.drive.es(doc.archivo) ? caps.map(c => ({ titulo: c.titulo.trim(), inicio: +c.inicio, fin: +c.fin, impresoInicio: c.impresoInicio || '', impresoFin: c.impresoFin || '', unidad: c.unidad || '', tema: c.tema || '', origen: c.origen || 'manual' })) : [],
        });
        delete doc.acceso;
        if (nuevo) F1.registrarCambio(doc, F1.drive.es(doc.archivo) ? 'Enlazó el material desde Google Drive' : 'Subió el material', `${F1.FORMATOS[doc.formato || 'pdf'].nombre} · versión 1`);
        else if (cambioDrive) F1.registrarCambio(doc, 'Cambió el enlace de Google Drive', `Versión ${doc.version} (${F1.FORMATOS[doc.formato].nombre})`);
        else if (blob) F1.registrarCambio(doc, 'Reemplazó el archivo', `Versión ${doc.version} (${F1.FORMATOS[doc.formato].nombre})`);
        else if (firma(doc) !== antes.firma) F1.registrarCambio(doc, 'Actualizó los datos');
        if (blobVista) F1.registrarCambio(doc, 'Subió la versión PDF para ver en línea');
        if (estado === 'publicado' && antes?.estado !== 'publicado') F1.registrarCambio(doc, 'Publicó el material', 'Vista previa verificada');
        if (estado === 'borrador' && antes?.estado === 'publicado') F1.registrarCambio(doc, 'Retiró la publicación', 'Pasa a borrador');
        if (modo === 'revision') F1.registrarCambio(doc, 'Pidió revisión para publicar');
        if (nuevo) d.documentos.unshift(doc);
        DB().guardar();
        F1.indiceTexto.listo = false;
        F1.toast(estado === 'publicado' ? (antes?.estado === 'publicado' ? 'Cambios guardados.' : 'Material publicado en la biblioteca.') : modo === 'revision' ? 'Guardado. Un docente lo revisará para publicarlo.' : 'Guardado como borrador.');
        location.hash = '#/panel/materiales';
      };
      F1.qs('#gBorr', raiz)?.addEventListener('click', () => guardar('borrador'));
      F1.qs('#gPub', raiz)?.addEventListener('click', () => guardar('publicado'));
      F1.qs('#gRev', raiz)?.addEventListener('click', () => guardar('revision'));
      F1.qs('#gMant', raiz)?.addEventListener('click', () => guardar('mantener'));
      mostrarBloques();
      pintarCaps();
    }
  };

  /* ================= temas y unidades ================= */
  const formulasATexto = fs => (fs || []).map(f => [f.expr, f.desc, ...(f.simbolos || []).map(s => s.join(' | '))].filter(x => x != null && x !== '').join('\n')).join('\n\n');
  const textoAFormulas = s => bloques(s).map(b => {
    const ls = lineas(b); const f = { expr: ls[0], desc: '', simbolos: [] };
    ls.slice(1).forEach(l => { if (l.includes('|')) f.simbolos.push(celdas(l).slice(0, 3)); else if (!f.desc) f.desc = l; });
    return f;
  });
  P.temas = {
    html(q) {
      if (q.editar || q.nuevo != null) return this.formulario(q.editar ? DB().tema(q.editar) : null);
      const d = DB().d;
      return `<div class="sec-tit"><h2>Unidades y temas</h2><div class="acciones"><button class="btn" id="addU">${F1.ico.mas} Nueva unidad</button><a class="btn pri" href="#/panel/temas?nuevo">${F1.ico.mas} Nuevo tema</a></div></div>
        <p class="peq muted">Ordena unidades y temas para que coincidan con el sílabo oficial. Los cambios se ven de inmediato en la página de temas.</p>
        ${d.unidades.map((u, i) => `<div class="tarjeta" style="margin-bottom:14px">
          <div class="sec-tit" style="margin-bottom:10px"><div style="display:flex;gap:10px;align-items:center;flex:1"><span class="chip unidad">Unidad ${i + 1}</span>
            <label class="oculto" for="un-${u.id}">Nombre de la unidad</label><input type="text" id="un-${u.id}" data-ren="${u.id}" value="${esc(u.nombre)}" style="max-width:360px"></div>
            <div class="acciones"><button class="btn peq" data-um="${u.id}" data-d="-1" aria-label="Subir unidad" ${i ? '' : 'disabled'}>${F1.ico.subirOrden}</button><button class="btn peq" data-um="${u.id}" data-d="1" aria-label="Bajar unidad" ${i < d.unidades.length - 1 ? '' : 'disabled'}>${F1.ico.bajarOrden}</button><button class="btn peq" data-udel="${u.id}" aria-label="Eliminar unidad">${F1.ico.basura}</button></div></div>
          <div class="tabla-wrap"><table class="t"><tbody>${DB().temasDe(u.id, true).map((t, k, arr) => `<tr><td style="width:56px"><div class="acciones" style="flex-wrap:nowrap"><button class="btn peq" data-tm="${t.id}" data-d="-1" aria-label="Subir tema" ${k ? '' : 'disabled'}>${F1.ico.subirOrden}</button><button class="btn peq" data-tm="${t.id}" data-d="1" aria-label="Bajar tema" ${k < arr.length - 1 ? '' : 'disabled'}>${F1.ico.bajarOrden}</button></div></td>
            <td><b>${esc(t.titulo)}</b></td><td>${estadoChip(t.estado)}</td><td><label class="oculto" for="mv-${t.id}">Mover a unidad</label>${sel('mv-' + t.id, unidadesOp(), t.unidad, '', `data-mv="${t.id}"`)}</td>
            <td><div class="acciones"><a class="btn peq" href="#/panel/temas?editar=${t.id}">${F1.ico.lapiz} Editar</a><a class="btn peq" href="#/temas/${t.id}">Ver</a></div></td></tr>`).join('') || '<tr><td class="muted">Sin temas.</td></tr>'}</tbody></table></div></div>`).join('')}`;
    },
    formulario(t) {
      const d = DB().d;
      return `<div class="sec-tit"><h2>${t ? 'Editar tema' : 'Nuevo tema'}</h2><a href="#/panel/temas">Volver</a></div>
      <form id="fTema" class="dos-col">
        <div>
          <div class="tarjeta" style="margin-bottom:16px">
            <div class="fila">${campo('tTit', 'Título', `<input id="tTit" type="text" value="${esc(t?.titulo || '')}">`)}${campo('tUni', 'Unidad', sel('tUni', unidadesOp(), t?.unidad || d.unidades[0]?.id))}${campo('tEst', 'Estado', sel('tEst', opEstado(t?.estado), t?.estado || 'borrador'))}</div>
            ${campo('tRes', 'Explicación breve (resumen)', `<textarea id="tRes" style="min-height:70px">${esc(t?.resumen || '')}</textarea>`)}
            ${campo('tObj', 'Objetivos de aprendizaje', `<textarea id="tObj">${esc((t?.objetivos || []).join('\n'))}</textarea>`, 'Uno por línea.')}
            ${campo('tExp', 'Explicación', `<textarea id="tExp" style="min-height:180px">${esc((t?.explicacion || []).join('\n\n'))}</textarea>`, 'Separa los párrafos con una línea en blanco. Escribe las fórmulas entre $…$, por ejemplo $v_y = 0$.')}
          </div>
          <div class="tarjeta" style="margin-bottom:16px">
            ${campo('tFor', 'Conceptos y fórmulas', `<textarea id="tFor" style="min-height:200px;font-family:ui-monospace,monospace;font-size:14px">${esc(formulasATexto(t?.formulas))}</textarea>`,
              'Un bloque por fórmula, separados por una línea en blanco. Primera línea: la fórmula (v_0, t^2, \\frac{a}{b}, \\theta, \\mu…). Segunda línea opcional: descripción. Luego una línea por símbolo: símbolo | significado | unidad.')}
            <div id="vistaFor"></div>
          </div>
          <div class="tarjeta">
            <div class="fila">${campo('tDia', 'Diagrama', sel('tDia', F1.diagramasDisponibles, t?.diagrama, 'Sin diagrama'))}</div>
            <fieldset><legend>Simulaciones relacionadas</legend>${d.simulaciones.map(s => `<label class="check"><input type="checkbox" name="tSim" value="${s.id}" ${(t?.simulaciones || []).includes(s.id) ? 'checked' : ''}> ${esc(s.titulo)}</label>`).join('')}</fieldset>
            ${campo('tEjE', 'Ejemplo resuelto: enunciado', `<textarea id="tEjE" style="min-height:70px">${esc(t?.ejemplo?.enunciado || '')}</textarea>`)}
            ${campo('tEjP', 'Ejemplo resuelto: pasos', `<textarea id="tEjP">${esc((t?.ejemplo?.pasos || []).join('\n'))}</textarea>`, 'Un paso por línea. Una línea sin $ se muestra como fórmula; usa $…$ para mezclar texto y fórmulas.')}
            ${campo('tErr', 'Errores comunes', `<textarea id="tErr">${esc((t?.errores || []).join('\n'))}</textarea>`, 'Uno por línea. Las fórmulas van entre $…$.')}
          </div>
        </div>
        <aside class="lateral"><div class="tarjeta"><h3>Guardar</h3><p class="peq muted">Los PDF asociados al tema se eligen al subir cada material (campo «Tema» o en sus capítulos).</p>
          <div class="acciones"><button type="submit" class="btn pri">Guardar tema</button><a class="btn" href="#/panel/temas">Cancelar</a></div></div></aside>
      </form>`;
    },
    montar(raiz, q) {
      const d = DB().d;
      const re = () => { DB().guardar(); F1.render(); };
      const add = F1.qs('#addU', raiz);
      if (add) add.onclick = () => { d.unidades.push({ id: F1.uid('u'), nombre: 'Nueva unidad', icono: 'vectores' }); re(); };
      F1.qsa('[data-ren]', raiz).forEach(i => i.onchange = () => { const u = DB().unidad(i.dataset.ren); if (i.value.trim()) { u.nombre = i.value.trim(); DB().guardar(); F1.toast('Unidad renombrada.'); } });
      F1.qsa('[data-um]', raiz).forEach(b => b.onclick = () => { const i = d.unidades.findIndex(u => u.id === b.dataset.um), j = i + +b.dataset.d; [d.unidades[i], d.unidades[j]] = [d.unidades[j], d.unidades[i]]; re(); });
      F1.qsa('[data-udel]', raiz).forEach(b => b.onclick = async () => {
        const id = b.dataset.udel;
        if (d.temas.some(t => t.unidad === id)) return F1.toast('Mueve o elimina primero los temas de esta unidad.');
        if (await F1.confirmar('¿Eliminar la unidad?', 'La unidad no tiene temas. Esta acción no se puede deshacer.', 'Eliminar', true)) { d.unidades = d.unidades.filter(u => u.id !== id); re(); }
      });
      F1.qsa('[data-tm]', raiz).forEach(b => b.onclick = () => {
        const t = DB().tema(b.dataset.tm), hermanos = d.temas.filter(x => x.unidad === t.unidad);
        const k = hermanos.indexOf(t), otro = hermanos[k + +b.dataset.d]; if (!otro) return;
        const i = d.temas.indexOf(t), j = d.temas.indexOf(otro); [d.temas[i], d.temas[j]] = [d.temas[j], d.temas[i]]; re();
      });
      F1.qsa('[data-mv]', raiz).forEach(s => s.onchange = () => { DB().tema(s.dataset.mv).unidad = s.value; re(); });
      const f = F1.qs('#fTema', raiz);
      if (!f) return;
      const t = q.editar ? DB().tema(q.editar) : null;
      const vista = () => { F1.qs('#vistaFor', raiz).innerHTML = '<p class="peq muted" style="margin:0 0 6px">Vista previa:</p>' + textoAFormulas(F1.qs('#tFor', raiz).value).map(x => `<div class="formula"><div class="expr">${F1.fx(x.expr)}</div>${x.desc ? `<p class="desc">${esc(x.desc)}</p>` : ''}${x.simbolos.length ? `<table class="simbolos"><tbody>${x.simbolos.map(s => `<tr><td>${F1.fx(s[0])}</td><td>${esc(s[1] || '')}</td><td>${F1.u(s[2] || '')}</td></tr>`).join('')}</tbody></table>` : ''}</div>`).join(''); };
      F1.qs('#tFor', raiz).addEventListener('input', F1.debounce(vista, 250)); vista();
      f.onsubmit = e => {
        e.preventDefault();
        const tit = F1.qs('#tTit', raiz).value.trim(); if (!tit) return F1.toast('El tema necesita un título.');
        const obj = t || { id: F1.norm(tit).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || F1.uid('t') };
        if (!t && DB().tema(obj.id)) obj.id = F1.uid('t');
        Object.assign(obj, {
          titulo: tit, unidad: F1.qs('#tUni', raiz).value, estado: F1.qs('#tEst', raiz).value, resumen: F1.qs('#tRes', raiz).value.trim(),
          objetivos: lineas(F1.qs('#tObj', raiz).value), explicacion: bloques(F1.qs('#tExp', raiz).value), formulas: textoAFormulas(F1.qs('#tFor', raiz).value),
          diagrama: F1.qs('#tDia', raiz).value, simulaciones: F1.qsa('input[name=tSim]:checked', raiz).map(x => x.value),
          ejemplo: F1.qs('#tEjE', raiz).value.trim() ? { enunciado: F1.qs('#tEjE', raiz).value.trim(), pasos: lineas(F1.qs('#tEjP', raiz).value) } : null,
          errores: lineas(F1.qs('#tErr', raiz).value),
        });
        if (!t) d.temas.push(obj);
        DB().guardar(); F1.toast('Tema guardado.'); location.hash = '#/panel/temas';
      };
    }
  };

  /* ================= problemas ================= */
  P.problemas = {
    html(q) {
      if (q.editar || q.nuevo != null || q.duplicar) return this.formulario(DB().problema(q.editar || q.duplicar), !!q.duplicar);
      const d = DB().d;
      return `<div class="sec-tit"><h2>Banco de problemas</h2><a class="btn pri" href="#/panel/problemas?nuevo">${F1.ico.mas} Nuevo problema</a></div>
      <div class="tabla-wrap"><table class="t"><thead><tr><th>Problema</th><th>Tema</th><th>Nivel</th><th>Verificación</th><th>Estado</th><th>Acciones</th></tr></thead><tbody>
      ${d.problemas.map(p => `<tr><td><b>${esc(p.titulo)}</b></td><td><small>${esc(DB().tema(p.tema)?.titulo || '—')}</small></td><td>${F1.chipNivel(p.nivel)}</td><td><small>${p.respuestas?.length ? p.respuestas.length + ' valor(es)' : 'sin verificación'}</small></td><td>${estadoChip(p.estado)}</td>
        <td><div class="acciones"><a class="btn peq" href="#/panel/problemas?editar=${p.id}">${F1.ico.lapiz} Editar</a><a class="btn peq" href="#/panel/problemas?duplicar=${p.id}">Duplicar</a><button class="btn peq" data-parch="${p.id}">${p.estado === 'archivado' ? 'Restaurar' : 'Archivar'}</button></div></td></tr>`).join('')}
      </tbody></table></div>`;
    },
    formulario(p, duplicar) {
      const d = DB().d, s = p?.solucion || {};
      return `<div class="sec-tit"><h2>${p && !duplicar ? 'Editar problema' : 'Nuevo problema'}</h2><a href="#/panel/problemas">Volver</a></div>
      <form id="fProbE">
        <div class="tarjeta" style="margin-bottom:16px">
          <div class="fila">${campo('eTit', 'Título', `<input id="eTit" type="text" value="${esc((p?.titulo || '') + (duplicar ? ' (copia)' : ''))}">`)}
            ${campo('eTema', 'Tema', sel('eTema', temasOp(), p?.tema || d.temas[0]?.id))}${campo('eNiv', 'Nivel', sel('eNiv', d.categorias.niveles, p?.nivel || 'básico'))}
            ${campo('eDia', 'Diagrama', sel('eDia', F1.diagramasDisponibles, p?.diagrama, 'Sin diagrama'))}${campo('eEst', 'Estado', sel('eEst', opEstado(duplicar ? 'borrador' : p?.estado), duplicar ? 'borrador' : p?.estado || 'borrador'))}</div>
          ${campo('eEnu', 'Enunciado', `<textarea id="eEnu">${esc(p?.enunciado || '')}</textarea>`, 'Escribe las fórmulas entre $…$, por ejemplo $v_0 = 15$ m/s.')}
          ${campo('eDat', 'Datos', `<textarea id="eDat" style="font-family:ui-monospace,monospace;font-size:14px">${esc((p?.datos || []).map(r => r.join(' | ')).join('\n'))}</textarea>`, 'Una línea por dato: símbolo | valor | unidad | descripción')}
          ${campo('eRes', 'Respuestas para verificar', `<textarea id="eRes" style="font-family:ui-monospace,monospace;font-size:14px">${esc((p?.respuestas || []).map(r => [r.etiqueta, r.valor, r.unidad, r.tol ?? 2].join(' | ')).join('\n'))}</textarea>`, 'Una línea por valor: etiqueta | valor | unidad | tolerancia en %. Déjalo vacío si el problema no tiene respuesta numérica.')}
          ${campo('eEtq', 'Etiquetas', `<input id="eEtq" type="text" value="${esc((p?.etiquetas || []).join(', '))}">`, 'Separadas por comas.')}
        </div>
        <div class="tarjeta" style="margin-bottom:16px">
          ${campo('ePis', 'Pistas progresivas', `<textarea id="ePis">${esc((p?.pistas || []).join('\n'))}</textarea>`, 'Una por línea, de la más general a la más específica.')}
          ${campo('eRaz', 'Solución: razonamiento', `<textarea id="eRaz">${esc((s.razonamiento || []).join('\n'))}</textarea>`)}
          ${campo('eEcu', 'Solución: ecuaciones', `<textarea id="eEcu" style="font-family:ui-monospace,monospace;font-size:14px">${esc((s.ecuaciones || []).join('\n'))}</textarea>`, 'Una por línea.')}
          ${campo('eSus', 'Solución: sustitución de datos', `<textarea id="eSus" style="font-family:ui-monospace,monospace;font-size:14px">${esc((s.sustitucion || []).join('\n'))}</textarea>`, 'Una por línea, con unidades.')}
          ${campo('eFin', 'Respuesta final con unidades', `<input id="eFin" type="text" value="${esc(s.respuesta || '')}">`)}
        </div>
        <div class="acciones"><button type="button" class="btn" id="ePrev">${F1.ico.ojo} Vista previa</button><button type="submit" class="btn pri">Guardar problema</button><a class="btn" href="#/panel/problemas">Cancelar</a></div>
        <div id="eVista" style="margin-top:18px"></div>
      </form>`;
    },
    montar(raiz, q) {
      F1.qsa('[data-parch]', raiz).forEach(b => b.onclick = () => { const p = DB().problema(b.dataset.parch); p.estado = p.estado === 'archivado' ? 'borrador' : 'archivado'; DB().guardar(); F1.render(); });
      const f = F1.qs('#fProbE', raiz); if (!f) return;
      const orig = q.editar ? DB().problema(q.editar) : null;
      const leer = () => {
        const res = lineas(F1.qs('#eRes', raiz).value).map(celdas).map(([etiqueta, valor, unidad, tol]) => ({ etiqueta, valor: parseFloat(String(valor).replace(',', '.')), unidad: unidad || '', tol: parseFloat(tol) || 2 }));
        return {
          titulo: F1.qs('#eTit', raiz).value.trim(), tema: F1.qs('#eTema', raiz).value, nivel: F1.qs('#eNiv', raiz).value, diagrama: F1.qs('#eDia', raiz).value, estado: F1.qs('#eEst', raiz).value,
          enunciado: F1.qs('#eEnu', raiz).value.trim(), datos: lineas(F1.qs('#eDat', raiz).value).map(celdas).map(c => [c[0] || '', c[1] || '', c[2] || '', c[3] || '']),
          respuestas: res, etiquetas: F1.qs('#eEtq', raiz).value.split(',').map(x => x.trim()).filter(Boolean), pistas: lineas(F1.qs('#ePis', raiz).value),
          solucion: { razonamiento: lineas(F1.qs('#eRaz', raiz).value), ecuaciones: lineas(F1.qs('#eEcu', raiz).value), sustitucion: lineas(F1.qs('#eSus', raiz).value), respuesta: F1.qs('#eFin', raiz).value.trim() },
        };
      };
      const errores = p => {
        const e = [];
        if (!p.titulo) e.push('Falta el título.');
        if (!p.enunciado) e.push('Falta el enunciado.');
        p.respuestas.forEach((r, i) => { if (!r.etiqueta || !isFinite(r.valor)) e.push(`Respuesta ${i + 1}: escribe etiqueta | valor numérico | unidad | tolerancia.`); });
        if (!p.solucion.respuesta) e.push('Falta la respuesta final de la solución.');
        return e;
      };
      F1.qs('#ePrev', raiz).onclick = () => {
        const p = leer();
        F1.qs('#eVista', raiz).innerHTML = `<div class="tarjeta" style="margin-bottom:12px"><h3>${esc(p.titulo)}</h3>${F1.problemaUI.enunciadoHTML(p)}<div style="margin-top:12px">${F1.problemaUI.respuestaHTML(p, 'pv')}</div>
          ${p.pistas.map((h, i) => `<div class="pista" style="margin-top:8px"><b>Pista ${i + 1}.</b> ${F1.tx(h)}</div>`).join('')}</div>${F1.problemaUI.solucionHTML(p)}`;
      };
      f.onsubmit = e => {
        e.preventDefault();
        const p = leer(), err = errores(p);
        if (err.length) { F1.qs('#eVista', raiz).innerHTML = `<div class="alerta error"><ul>${err.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`; return; }
        if (orig) Object.assign(orig, p); else DB().d.problemas.push({ id: F1.uid('p'), ...p });
        DB().guardar(); F1.toast('Problema guardado.'); location.hash = '#/panel/problemas';
      };
    }
  };

  /* ================= evaluaciones ================= */
  P.evaluaciones = {
    html(q) {
      if (q.editar || q.nuevo != null) {
        const e = q.editar ? DB().evaluacion(q.editar) : null;
        if (q.editar && !e) return '<p class="vacio">Esa evaluación ya no existe. <a href="#/panel/evaluaciones">Volver a la lista</a></p>';
        return this.formulario(e);
      }
      const d = DB().d;
      const pub = F1.sesion.puede('publicar');
      return `<div class="sec-tit"><h2>PC y exámenes pasados</h2><a class="btn pri" href="#/panel/evaluaciones?nuevo">${F1.ico.subir} Subir evaluación</a></div>
      <p class="peq muted">${pub ? 'Tu rol puede publicar, archivar y eliminar.' : 'Tu rol prepara borradores: un docente los revisa y los publica.'} Las preguntas se detectan del texto del enunciado y se revisan antes de publicarse.</p>
      <div class="tabla-wrap"><table class="t"><thead><tr><th>Código</th><th>Nombre</th><th>Ciclo</th><th>Archivos</th><th>Preguntas</th><th>Solución</th><th>Estado</th><th>Acciones</th></tr></thead><tbody>
      ${d.evaluaciones.map(e => { const pr = e.preguntas || []; const pend = pr.filter(p => !p.revisado).length; return `<tr><td><b>${esc(e.codigo)}</b></td><td>${esc(e.nombre)}<br><small class="muted">${esc(e.tipo)} · ${F1.fechaCorta(e.fecha)}</small></td><td>${esc(e.ciclo)}</td>
        <td><small>${e.enunciado ? 'Enunciado' : '—'}${e.solucion ? ' + solución' : e.solucionJunta ? ' con solución' : ''}${F1.drive.es(e.enunciado) ? '<br>Google Drive' : ''}</small></td>
        <td><small>${pr.length ? F1.plural(pr.length, 'pregunta', 'preguntas') : '<span class="estado borrador">sin índice</span>'}${pend ? `<br>${pend} por revisar` : ''}</small></td>
        <td><small>${esc(F1.VISIBILIDAD.find(v => v[0] === e.visibilidad)?.[1] || '')}</small></td><td>${estadoChip(e.estado)}</td>
        <td><div class="acciones"><a class="btn peq" href="#/panel/evaluaciones?editar=${e.id}">${F1.ico.lapiz} Editar</a>${pub ? `<button class="btn peq" data-earch="${e.id}">${e.estado === 'archivado' ? 'Restaurar' : 'Archivar'}</button><button class="btn peq peligro" data-eelim="${e.id}" aria-label="Eliminar ${esc(e.codigo)} ${esc(e.ciclo)}" title="Eliminar">${F1.ico.basura}</button>` : ''}</div></td></tr>`; }).join('')}
      </tbody></table></div>`;
    },
    formulario(e) {
      const d = DB().d;
      const pub = F1.sesion.puede('publicar');
      const estados = pub ? [['publicado', 'Publicado'], ['borrador', 'Borrador']] : [['borrador', 'Borrador (un docente lo publica)']];
      return `<div class="sec-tit"><h2>${e ? 'Editar evaluación' : 'Subir evaluación'}</h2><a href="#/panel/evaluaciones">Volver</a></div>
      <form id="fEval">
        <div class="tarjeta" style="margin-bottom:16px"><h3>Datos</h3>
        <div class="fila">${campo('vCod', 'Código', `<input id="vCod" type="text" value="${esc(e?.codigo || '')}" placeholder="PC1, EP, EF…">`)}${campo('vNom', 'Nombre', `<input id="vNom" type="text" value="${esc(e?.nombre || '')}">`)}
          ${campo('vCic', 'Ciclo', sel('vCic', d.categorias.ciclos, e?.ciclo || d.config.ciclo))}${campo('vFec', 'Fecha', `<input id="vFec" type="date" value="${esc(e?.fecha || F1.isoLocal(F1.hoy()))}">`)}
          ${campo('vTip', 'Tipo', sel('vTip', d.categorias.tiposEvaluacion, e?.tipo))}${campo('vDif', 'Dificultad', sel('vDif', d.categorias.niveles, e ? e.dificultad : 'intermedio', 'Sin indicar'))}</div>
        <fieldset><legend>Temas cubiertos</legend><div class="rejilla" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr));gap:2px 12px">${d.temas.map(t => `<label class="check peq"><input type="checkbox" name="vTem" value="${t.id}" ${(e?.temas || []).includes(t.id) ? 'checked' : ''}> ${esc(t.titulo)}</label>`).join('')}</div></fieldset>
        ${campo('vEtq', 'Etiquetas', `<input id="vEtq" type="text" value="${esc((e?.etiquetas || []).join(', '))}" list="etqs"><datalist id="etqs">${d.categorias.etiquetas.map(x => `<option value="${esc(x)}">`).join('')}</datalist>`, 'Separadas por comas.')}
        </div>
        <div class="tarjeta" style="margin-bottom:16px"><h3>Archivos</h3>
        <div class="fila">
          ${campo('vEnu', 'PDF del enunciado', `<input id="vEnu" type="file" accept="application/pdf,.pdf">`, F1.drive.es(e?.enunciado) ? 'Ahora está enlazado desde Google Drive; sube un PDF solo para reemplazarlo.' : e?.enunciado ? 'Ya tiene un enunciado; sube otro solo para reemplazarlo.' : 'Obligatorio (o un enlace de Drive). Se lee su texto para detectar las preguntas.')}
          ${campo('vSol', 'PDF de la solución (opcional)', `<input id="vSol" type="file" accept="application/pdf,.pdf">`, e?.solucion ? 'Ya tiene una solución; sube otra solo para reemplazarla.' : '')}
        </div>
        ${campo('vDrive', 'O enlace de Google Drive del enunciado', `<input id="vDrive" type="url" inputmode="url" value="${esc(F1.drive.es(e?.enunciado) ? F1.drive.urls(e.enunciado).abrir : '')}" placeholder="https://drive.google.com/file/d/…/view">`, 'El archivo debe estar compartido como «Cualquier persona con el enlace». Desde Drive la página no puede leer el texto: las preguntas se agregan a mano y la página de cada una es opcional.')}
        <label class="check"><input type="checkbox" id="vJunta" ${e?.solucionJunta ? 'checked' : ''}> El archivo del enunciado ya trae las soluciones (solucionario). Antes de abrirlo se avisa que contiene las respuestas y se respeta la visibilidad elegida.</label>
        <div id="vArch" aria-live="polite"></div>
        <div class="fila">${campo('vVis', 'Visibilidad de la solución', sel('vVis', F1.VISIBILIDAD, e?.visibilidad || d.config.visibilidadPorDefecto))}${campo('vEst', 'Estado', sel('vEst', estados, pub ? (e?.estado === 'publicado' ? 'publicado' : 'borrador') : 'borrador', '', !pub && e?.estado === 'publicado' ? 'disabled' : ''))}</div>
        ${!pub && e?.estado === 'publicado' ? '<p class="peq muted">Esta evaluación está publicada; tus cambios se guardan y sigue publicada.</p>' : ''}
        ${e?.solucion ? '<label class="check"><input type="checkbox" id="vQuitarSol"> Quitar la solución publicada</label>' : ''}
        </div>
        <div class="tarjeta" style="margin-bottom:16px"><h3>Preguntas</h3>
          <p class="peq muted">Se detectan en el texto del enunciado («1.», «Pregunta 2», «Problema 3»). Revisa la página y el tema de cada una: el índice por tema que ven los estudiantes sale de aquí. Si no se detectan, agrégalas a mano; la página no inventa preguntas.</p>
          <div id="vPregAviso"></div>
          <div class="tabla-wrap"><table class="t" id="tPreg"></table></div>
          <div class="acciones" style="margin-top:10px"><button type="button" class="btn peq" id="addPreg">${F1.ico.mas} Agregar pregunta</button>${e?.enunciado && !F1.drive.es(e.enunciado) ? '<button type="button" class="btn peq" id="redetectar">Volver a detectar del enunciado</button>' : ''}</div>
        </div>
        ${e ? `<details class="tarjeta-sec" style="margin-bottom:16px"><summary>Historial de cambios (${(e.historial || []).length})</summary>${historialHTML(e.historial)}</details>` : ''}
        <div id="vMsg" aria-live="polite"></div>
        <div class="acciones" style="margin-top:12px"><button type="submit" class="btn pri">Guardar evaluación</button><a class="btn" href="#/panel/evaluaciones">Cancelar</a></div>
      </form>`;
    },
    montar(raiz, q) {
      F1.qsa('[data-earch]', raiz).forEach(b => b.onclick = () => {
        const e = DB().evaluacion(b.dataset.earch);
        e.estado = e.estado === 'archivado' ? 'borrador' : 'archivado';
        F1.registrarCambio(e, e.estado === 'archivado' ? 'Archivó la evaluación' : 'Restauró la evaluación', e.estado === 'borrador' ? 'Queda como borrador' : '');
        DB().guardar(); F1.render();
      });
      F1.qsa('[data-eelim]', raiz).forEach(b => b.onclick = async () => {
        const e = DB().evaluacion(b.dataset.eelim);
        if (!await F1.confirmar(`¿Eliminar ${e.codigo} ${e.ciclo}?`, 'Se borran el enunciado, la solución y su índice de preguntas. No se puede deshacer: si solo quieres ocultarla, usa «Archivar».', 'Eliminar definitivamente', true)) return;
        for (const c of [e.enunciado, e.solucion]) if (c && !/^muestras\//.test(c)) { await F1.archivos.borrar('pdf', c).catch(() => {}); await F1.archivos.borrar('texto', c).catch(() => {}); }
        DB().d.evaluaciones = DB().d.evaluaciones.filter(o => o.id !== e.id);
        bitacora('Eliminó la evaluación', `${e.codigo} ${e.ciclo} · ${e.nombre}`);
        DB().guardar(); F1.indiceTexto.listo = false; F1.toast('Evaluación eliminada.'); F1.render();
      });
      const f = F1.qs('#fEval', raiz); if (!f) return;
      const pub = F1.sesion.puede('publicar');
      const orig = q.editar ? DB().evaluacion(q.editar) : null;
      let preg = JSON.parse(JSON.stringify(orig?.preguntas || []));
      let textoEnu = null, archivoEnu = null, archivoSol = null;
      const temaSug = () => F1.qsa('input[name=vTem]:checked', raiz).map(x => x.value);
      const pintarPreg = () => {
        F1.qs('#tPreg', raiz).innerHTML = `<thead><tr><th>N.º</th><th>Página</th><th>Puntos</th><th>Tema</th><th>Extracto del enunciado</th><th>Origen</th><th></th></tr></thead><tbody>
          ${preg.map((p, i) => `<tr data-i="${i}">
            <td><input type="number" min="1" data-k="n" value="${p.n || ''}" style="width:64px" aria-label="Número de la pregunta"></td>
            <td><input type="number" min="1" data-k="pagina" value="${p.pagina || ''}" style="width:64px" aria-label="Página del PDF"></td>
            <td><input type="text" data-k="puntos" value="${esc(p.puntos || '')}" style="width:64px" aria-label="Puntos"></td>
            <td>${sel('', temasOp(), p.tema, '—', 'data-k="tema" aria-label="Tema de la pregunta"')}</td>
            <td><textarea data-k="extracto" rows="2" aria-label="Extracto de la pregunta ${i + 1}" style="min-width:240px">${esc(p.extracto || '')}</textarea></td>
            <td><span class="origen ${p.origen === 'texto' ? (p.revisado ? 'marcador' : 'texto') : 'manual'}">${p.origen === 'texto' ? (p.revisado ? 'Detectada · revisada' : 'Detectada: revisar') : 'Agregada a mano'}</span></td>
            <td><button type="button" class="btn peq" data-pdel="${i}" aria-label="Quitar pregunta ${i + 1}">${F1.ico.basura}</button></td></tr>`).join('') || '<tr><td colspan="7" class="muted">Sin preguntas. Sube el enunciado para detectarlas o agrégalas a mano.</td></tr>'}</tbody>`;
      };
      const tabla = F1.qs('#tPreg', raiz);
      tabla.addEventListener('input', ev => { const k = ev.target.dataset.k, i = +ev.target.closest('tr')?.dataset.i; if (!k || isNaN(i)) return; preg[i][k] = ['n', 'pagina'].includes(k) ? parseInt(ev.target.value, 10) || '' : ev.target.value; preg[i].revisado = true; });
      tabla.addEventListener('change', ev => { if (ev.target.tagName === 'SELECT') { const i = +ev.target.closest('tr').dataset.i; preg[i].tema = ev.target.value; preg[i].revisado = true; pintarPreg(); } });
      tabla.addEventListener('click', ev => { const b = ev.target.closest('[data-pdel]'); if (b) { preg.splice(+b.dataset.pdel, 1); pintarPreg(); } });
      F1.qs('#addPreg', raiz).onclick = () => { preg.push({ n: preg.length + 1, pagina: preg.at(-1)?.pagina || 1, puntos: '', tema: temaSug()[0] || '', extracto: '', origen: 'manual', revisado: true }); pintarPreg(); };
      const detectar = (paginas, avisoSi) => {
        const det = F1.detectarPreguntas(paginas || []);
        const temas = temaSug();
        const box = F1.qs('#vPregAviso', raiz);
        if (!det.length) { box.innerHTML = `<div class="alerta">${avisoSi} No se detectaron preguntas numeradas en el texto${paginas?.length ? '' : ' (el PDF no tiene texto: puede ser escaneado)'}. Agrégalas a mano si quieres que aparezcan en el índice por tema.</div>`; return; }
        preg = det.map((p, i) => ({ ...p, tema: preg[i]?.tema || temas[i] || temas[0] || '', origen: 'texto', revisado: false }));
        box.innerHTML = `<div class="alerta">${avisoSi} Se detectaron ${F1.plural(det.length, 'pregunta', 'preguntas')}. Revisa número, página y tema de cada una antes de publicar.</div>`;
        pintarPreg();
      };
      F1.qs('#vEnu', raiz).onchange = async ev => {
        const file = ev.target.files[0]; if (!file) return;
        const box = F1.qs('#vArch', raiz);
        archivoEnu = null; textoEnu = null;
        box.innerHTML = '<p class="muted">Abriendo el enunciado…</p>';
        try {
          const a = await F1.analizarPDF(await file.arrayBuffer());
          archivoEnu = file; textoEnu = a.texto;
          box.innerHTML = `<div class="alerta ok">${F1.ico.check} El enunciado se abre correctamente (${a.paginas} páginas).</div>`;
          if (!preg.length || await F1.confirmar('¿Detectar las preguntas del nuevo enunciado?', 'Se reemplaza la lista de preguntas por la detectada en el texto del archivo.', 'Detectar')) detectar(a.texto, '');
        } catch (err) {
          ev.target.value = '';
          box.innerHTML = `<div class="alerta error"><b>No se pudo abrir el enunciado.</b> ${esc(F1.errorDeArchivo(err))} Sube otro archivo.</div>`;
        }
      };
      F1.qs('#vSol', raiz).onchange = async ev => {
        const file = ev.target.files[0]; if (!file) return;
        const box = F1.qs('#vArch', raiz);
        archivoSol = null;
        try { const a = await F1.analizarPDF(await file.arrayBuffer()); archivoSol = { file, texto: a.texto }; box.insertAdjacentHTML('beforeend', `<div class="alerta ok">${F1.ico.check} La solución se abre correctamente (${a.paginas} páginas).</div>`); }
        catch (err) { ev.target.value = ''; box.insertAdjacentHTML('beforeend', `<div class="alerta error"><b>No se pudo abrir la solución.</b> ${esc(F1.errorDeArchivo(err))} Sube otro archivo.</div>`); }
      };
      F1.qs('#redetectar', raiz)?.addEventListener('click', async () => {
        if (preg.length && !await F1.confirmar('¿Volver a detectar las preguntas?', 'Se reemplaza la lista actual por la detectada en el texto del enunciado guardado.', 'Detectar')) return;
        if (!F1.indiceTexto.listo) await F1.cargarIndiceTexto();
        detectar(F1.indiceTexto.mapa.get(orig.id + ':enunciado') || [], '');
      });
      f.onsubmit = async ev => {
        ev.preventDefault();
        const err = [];
        const cod = F1.qs('#vCod', raiz).value.trim(), nom = F1.qs('#vNom', raiz).value.trim();
        if (!cod) err.push('Falta el código.'); if (!nom) err.push('Falta el nombre.');
        if (F1.qs('#vEnu', raiz).files[0] && !archivoEnu) err.push('El enunciado elegido no se pudo abrir: sube otro archivo.');
        if (F1.qs('#vSol', raiz).files[0] && !archivoSol) err.push('La solución elegida no se pudo abrir: sube otro archivo.');
        const enlace = F1.qs('#vDrive', raiz).value.trim();
        const rutaEnu = !archivoEnu && enlace ? F1.drive.desdeEnlace(enlace) : null;
        if (enlace && !archivoEnu && (!rutaEnu || rutaEnu === 'carpeta')) err.push(rutaEnu === 'carpeta' ? 'El enlace es de una carpeta de Drive: abre el archivo y copia su enlace.' : 'No se reconoce el enlace de Google Drive del enunciado.');
        if (!archivoEnu && !orig?.enunciado && !rutaEnu) err.push('Sube el PDF del enunciado o pega su enlace de Google Drive.');
        // Desde Drive no se puede leer el PDF: la página de cada pregunta es opcional.
        const enuDrive = !archivoEnu && (rutaEnu ? rutaEnu !== 'carpeta' : F1.drive.es(orig?.enunciado));
        preg.forEach((p, i) => { if (!(p.n >= 1) || (!enuDrive && !(p.pagina >= 1))) err.push(`Pregunta ${i + 1}: indica su número${enuDrive ? '' : ' y su página'}.`); });
        const estado = pub ? F1.qs('#vEst', raiz).value : (orig?.estado === 'publicado' ? 'publicado' : 'borrador');
        const sinRevisar = preg.filter(p => !p.revisado).length;
        if (estado === 'publicado' && sinRevisar && !await F1.confirmar('¿Publicar con preguntas sin revisar?', `${F1.plural(sinRevisar, 'pregunta del índice no fue revisada', 'preguntas del índice no fueron revisadas')} (número, página y tema). Al publicar se marcarán como revisadas.`, 'Publicar igual')) return;
        if (err.length) { F1.qs('#vMsg', raiz).innerHTML = `<div class="alerta error"><ul>${err.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`; return; }
        const e = orig || { id: F1.uid('e'), historial: [] };
        const antes = orig?.estado;
        F1.qs('#vMsg', raiz).innerHTML = '<p class="muted">Guardando archivos…</p>';
        try {
          const subir = async (file, texto, campoN) => {
            const clave = `pdf:${e.id}:${campoN}:${Date.now()}`;
            await F1.archivos.poner('pdf', clave, file);
            await F1.archivos.poner('texto', clave, texto || []);
            return clave;
          };
          if (archivoEnu) { e.enunciado = await subir(archivoEnu, textoEnu, 'enunciado'); if (e.origen === 'drive') delete e.origen; }
          else if (rutaEnu && rutaEnu !== e.enunciado) { e.enunciado = rutaEnu; e.origen = 'drive'; e.cambioEnlace = true; }
          if (archivoSol) e.solucion = await subir(archivoSol.file, archivoSol.texto, 'solucion');
        } catch (er) { F1.qs('#vMsg', raiz).innerHTML = `<div class="alerta error">No se pudo guardar el archivo en el navegador: ${esc(er.message)}</div>`; return; }
        const quitoSol = F1.qs('#vQuitarSol', raiz)?.checked;
        if (quitoSol) e.solucion = '';
        Object.assign(e, {
          codigo: cod, nombre: nom, ciclo: F1.qs('#vCic', raiz).value, fecha: F1.qs('#vFec', raiz).value, tipo: F1.qs('#vTip', raiz).value, dificultad: F1.qs('#vDif', raiz).value,
          temas: temaSug(), etiquetas: F1.qs('#vEtq', raiz).value.split(',').map(x => x.trim()).filter(Boolean),
          visibilidad: F1.qs('#vVis', raiz).value, estado, solucionJunta: F1.qs('#vJunta', raiz).checked,
          preguntas: preg.map(p => ({ n: +p.n, pagina: +p.pagina || null, puntos: String(p.puntos || '').trim(), tema: p.tema || '', extracto: String(p.extracto || '').trim(), origen: p.origen || 'manual', revisado: estado === 'publicado' ? true : !!p.revisado })).sort((a, b) => a.n - b.n),
        });
        const cambioEnlace = e.cambioEnlace; delete e.cambioEnlace;
        if (!orig) F1.registrarCambio(e, F1.drive.es(e.enunciado) ? 'Enlazó la evaluación desde Google Drive' : 'Subió la evaluación', archivoSol ? 'Enunciado y solución' : 'Enunciado');
        else {
          const det = [archivoEnu && 'nuevo enunciado', cambioEnlace && 'nuevo enlace de Drive', archivoSol && 'nueva solución', quitoSol && 'quitó la solución'].filter(Boolean).join(', ');
          F1.registrarCambio(e, det ? 'Reemplazó archivos' : 'Actualizó los datos', det);
        }
        if (estado === 'publicado' && antes !== 'publicado') F1.registrarCambio(e, 'Publicó la evaluación');
        if (estado !== 'publicado' && antes === 'publicado') F1.registrarCambio(e, 'Retiró la publicación', 'Pasa a borrador');
        if (!orig) DB().d.evaluaciones.unshift(e);
        DB().guardar(); F1.indiceTexto.listo = false;
        F1.toast(estado === 'publicado' ? 'Evaluación guardada y publicada.' : 'Evaluación guardada como borrador.'); location.hash = '#/panel/evaluaciones';
      };
      pintarPreg();
    }
  };

  /* ================= avisos ================= */
  P.avisos = {
    html() {
      const d = DB().d;
      return `<div class="dos-col"><div><h2>Avisos publicados</h2><div class="avisos-lista">${[...d.avisos].sort((a, b) => b.fecha.localeCompare(a.fecha)).map(a => `<div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center">${F1.avisoHTML(a)}<button class="btn peq" data-adel="${a.id}" aria-label="Eliminar aviso">${F1.ico.basura}</button></div>`).join('') || '<p class="vacio">Sin avisos.</p>'}</div></div>
        <aside><form class="tarjeta" id="fAviso"><h3>Nuevo aviso</h3>
          ${campo('aTit', 'Título', '<input id="aTit" type="text" required>')}
          <div class="fila">${campo('aFec', 'Fecha', `<input id="aFec" type="date" value="${F1.isoLocal(F1.hoy())}">`)}${campo('aTip', 'Tipo', sel('aTip', ['Aviso', 'Evaluación', 'Entrega', 'Material']))}</div>
          ${campo('aTxt', 'Texto', '<textarea id="aTxt"></textarea>')}
          <button class="btn pri" type="submit">Publicar aviso</button></form></aside></div>`;
    },
    montar(raiz) {
      const d = DB().d;
      F1.qs('#fAviso', raiz).onsubmit = e => {
        e.preventDefault();
        const t = F1.qs('#aTit', raiz).value.trim(); if (!t) return F1.toast('El aviso necesita un título.');
        d.avisos.push({ id: F1.uid('a'), titulo: t, fecha: F1.qs('#aFec', raiz).value, tipo: F1.qs('#aTip', raiz).value, texto: F1.qs('#aTxt', raiz).value.trim() });
        DB().guardar(); F1.toast('Aviso publicado.'); F1.render();
      };
      F1.qsa('[data-adel]', raiz).forEach(b => b.onclick = async () => {
        if (!await F1.confirmar('¿Eliminar este aviso?', 'Se quitará de la página de avisos y del inicio. No se puede deshacer.', 'Eliminar', true)) return;
        d.avisos = d.avisos.filter(a => a.id !== b.dataset.adel); DB().guardar(); F1.render();
      });
    }
  };

  /* ================= reportes ================= */
  P.reportes = {
    html() {
      const d = DB().d;
      const ref = r => r.tipo === 'problema' ? [DB().problema(r.ref)?.titulo, '#/panel/problemas?editar=' + r.ref] : r.tipo === 'documento' ? [DB().documento(r.ref)?.titulo, '#/panel/materiales?editar=' + r.ref] : [DB().evaluacion(r.ref)?.nombre, '#/panel/evaluaciones?editar=' + r.ref];
      return `<h2>Reportes de estudiantes</h2><p class="peq muted">Archivos que no abren, clasificaciones equivocadas o errores en problemas. Los estudiantes no tienen cuenta: los reportes llegan sin nombre.</p>
      <div class="tabla-wrap"><table class="t"><thead><tr><th>Fecha</th><th>Sobre</th><th>Motivo</th><th>Detalle</th><th>Estado</th><th>Acciones</th></tr></thead><tbody>
      ${d.reportes.map(r => { const [n, h] = ref(r); return `<tr><td>${F1.fechaCorta(r.fecha)}</td><td><a href="${h}">${esc(n || r.ref)}</a><br><small class="muted">${esc(r.tipo)} · ${esc(DB().usuario(r.usuario)?.nombre || 'anónimo')}</small></td><td>${esc(r.motivo)}</td><td><small>${esc(r.detalle)}</small></td>
        <td>${r.estado === 'abierto' ? '<span class="estado borrador">Abierto</span>' : '<span class="estado publicado">Resuelto</span>'}</td>
        <td><button class="btn peq" data-rst="${r.id}">${r.estado === 'abierto' ? 'Marcar resuelto' : 'Reabrir'}</button></td></tr>`; }).join('') || '<tr><td colspan="6" class="muted">No hay reportes.</td></tr>'}</tbody></table></div>`;
    },
    montar(raiz) {
      F1.qsa('[data-rst]', raiz).forEach(b => b.onclick = () => { const r = DB().d.reportes.find(x => x.id === b.dataset.rst); r.estado = r.estado === 'abierto' ? 'resuelto' : 'abierto'; DB().guardar(); F1.render(); });
    }
  };

  /* ================= administración ================= */
  const ADM = [['usuarios', 'Usuarios', 'usuarios'], ['permisos', 'Permisos', 'permisos'], ['categorias', 'Categorías', 'categorias'], ['configuracion', 'Configuración', 'configuracion'], ['datos', 'Datos', 'configuracion']];
  const A = {};
  V.admin = ({ tab }) => {
    if (!F1.sesion.esAdmin()) return V.sinPermiso('La administración requiere una cuenta de administrador.');
    const disp = ADM.filter(p => F1.sesion.puede(p[2]));
    const t = disp.find(p => p[0] === tab) ? tab : disp[0][0];
    return F1.cabecera('Administración', 'Gestiona usuarios, permisos, categorías y la configuración general del curso.') +
      `<section class="band" style="padding-top:18px"><div class="in"><nav class="pestanas" aria-label="Secciones de administración">${disp.map(p => `<a href="#/admin/${p[0]}" ${p[0] === t ? 'aria-current="page"' : ''}>${p[1]}</a>`).join('')}</nav>
      <div id="admCont" data-tab="${t}">${A[t].html()}</div></div></section>`;
  };
  V.admin.montar = raiz => { const el = F1.qs('#admCont', raiz); if (el) A[el.dataset.tab].montar(el); };

  A.usuarios = {
    html() {
      const d = DB().d, yo = F1.sesion.usuario();
      return `<div class="dos-col"><div class="tabla-wrap"><table class="t"><thead><tr><th>Nombre</th><th>Correo</th><th>Rol</th><th>Activo</th></tr></thead><tbody>
        ${d.usuarios.map(u => `<tr><td><b>${esc(u.nombre)}</b>${u.id === yo.id ? ' <small class="muted">(tú)</small>' : ''}</td><td><small>${esc(u.correo)}</small></td>
          <td><label class="oculto" for="rol-${u.id}">Rol de ${esc(u.nombre)}</label>${sel('rol-' + u.id, F1.ROLES, u.rol, '', `data-rol="${u.id}" ${u.id === yo.id ? 'disabled' : ''}`)}</td>
          <td><label class="check"><input type="checkbox" data-act="${u.id}" ${u.activo ? 'checked' : ''} ${u.id === yo.id ? 'disabled' : ''}><span class="oculto">Cuenta activa</span></label></td></tr>`).join('')}
      </tbody></table></div>
      <aside><form class="tarjeta" id="fUsr"><h3>Agregar usuario</h3>${campo('uNom', 'Nombre', '<input id="uNom" type="text">')}${campo('uCor', 'Correo institucional', '<input id="uCor" type="email">')}${campo('uRol', 'Rol', sel('uRol', F1.ROLES, 'colaborador'))}
        <button class="btn pri" type="submit">Agregar</button><p class="peq muted" style="margin:10px 0 0">No puedes cambiar tu propio rol ni desactivarte, para no perder el acceso a la administración.</p></form></aside></div>`;
    },
    montar(raiz) {
      const d = DB().d;
      F1.qsa('[data-rol]', raiz).forEach(s => s.onchange = () => { DB().usuario(s.dataset.rol).rol = s.value; DB().guardar(); F1.toast('Rol actualizado.'); });
      F1.qsa('[data-act]', raiz).forEach(c => c.onchange = () => { DB().usuario(c.dataset.act).activo = c.checked; DB().guardar(); F1.toast(c.checked ? 'Cuenta activada.' : 'Cuenta desactivada.'); });
      F1.qs('#fUsr', raiz).onsubmit = e => {
        e.preventDefault();
        const n = F1.qs('#uNom', raiz).value.trim(), c = F1.qs('#uCor', raiz).value.trim();
        if (!n || !/^\S+@\S+\.\S+$/.test(c)) return F1.toast('Escribe un nombre y un correo válido.');
        if (d.usuarios.some(u => u.correo.toLowerCase() === c.toLowerCase())) return F1.toast('Ya existe un usuario con ese correo.');
        d.usuarios.push({ id: F1.uid('usr'), nombre: n, correo: c, rol: F1.qs('#uRol', raiz).value, activo: true }); DB().guardar(); F1.render();
      };
    }
  };

  A.permisos = {
    bloqueados: { admin: ['usuarios', 'permisos'] },
    html() {
      const d = DB().d;
      return `<p class="peq muted">Marca qué puede hacer cada rol del equipo. Los estudiantes no tienen cuenta: ven todo lo publicado y su avance queda en su navegador. Para evitar quedarse sin acceso, el administrador conserva siempre «Gestionar usuarios» y «Gestionar permisos».</p>
      <div class="tabla-wrap"><table class="t matriz"><thead><tr><th>Permiso</th>${F1.ROLES.map(r => `<th>${r[1]}</th>`).join('')}</tr></thead><tbody>
      ${F1.CAPACIDADES.map(([c, n]) => `<tr><td>${esc(n)}</td>${F1.ROLES.map(([r]) => { const lock = this.bloqueados[r]?.includes(c); return `<td><input type="checkbox" data-perm="${r}:${c}" aria-label="${esc(n)} para ${r}" ${d.permisos[r]?.includes(c) ? 'checked' : ''} ${lock ? 'disabled' : ''} style="width:20px;height:20px;accent-color:var(--guinda-f)"></td>`; }).join('')}</tr>`).join('')}
      </tbody></table></div>`;
    },
    montar(raiz) {
      F1.qsa('[data-perm]', raiz).forEach(c => c.onchange = () => {
        const [r, cap] = c.dataset.perm.split(':'); const p = DB().d.permisos;
        p[r] = c.checked ? [...new Set([...(p[r] || []), cap])] : (p[r] || []).filter(x => x !== cap);
        DB().guardar(); F1.toast('Permisos actualizados.');
      });
    }
  };

  A.categorias = {
    listas: [['tiposMaterial', 'Tipos de material'], ['tiposEvaluacion', 'Tipos de evaluación'], ['ciclos', 'Ciclos académicos'], ['etiquetas', 'Etiquetas de evaluaciones']],
    enUso(k, v) {
      const d = DB().d;
      if (k === 'tiposMaterial') return d.documentos.filter(x => x.tipo === v).length;
      if (k === 'tiposEvaluacion') return d.evaluaciones.filter(x => x.tipo === v).length;
      if (k === 'ciclos') return d.evaluaciones.filter(x => x.ciclo === v).length;
      return d.evaluaciones.filter(x => x.etiquetas.includes(v)).length;
    },
    html() {
      const c = DB().d.categorias;
      return `<div class="rejilla" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))">${this.listas.map(([k, n]) => `<form class="tarjeta" data-cat="${k}"><h3>${n}</h3>
        <div class="chips" style="margin-bottom:12px">${c[k].map(v => `<span class="chip">${esc(v)} <button type="button" data-quitar="${esc(v)}" aria-label="Quitar ${esc(v)}" style="border:0;background:none;cursor:pointer;padding:0 0 0 4px;font-size:16px;line-height:1">×</button></span>`).join('')}</div>
        <div style="display:flex;gap:8px"><label class="oculto" for="nc-${k}">Nueva opción</label><input id="nc-${k}" type="text" placeholder="Nueva opción"><button class="btn peq" type="submit">Agregar</button></div></form>`).join('')}</div>
        <p class="peq muted" style="margin-top:14px">Los niveles de dificultad (básico, intermedio, avanzado) son fijos porque el banco de problemas y los filtros dependen de ellos.</p>`;
    },
    montar(raiz) {
      const c = DB().d.categorias;
      F1.qsa('form[data-cat]', raiz).forEach(f => {
        const k = f.dataset.cat;
        f.onsubmit = e => { e.preventDefault(); const v = f.querySelector('input').value.trim(); if (!v || c[k].includes(v)) return; c[k].push(v); DB().guardar(); F1.render(); };
        F1.qsa('[data-quitar]', f).forEach(b => b.onclick = () => {
          const v = b.dataset.quitar, n = this.enUso(k, v);
          if (n) return F1.toast(`No se puede quitar: ${n} elemento(s) usan «${v}».`);
          c[k] = c[k].filter(x => x !== v); DB().guardar(); F1.render();
        });
      });
    }
  };

  A.configuracion = {
    html() {
      const c = DB().d.config;
      return `<form class="tarjeta" id="fCfg" style="max-width:760px">
        <div class="fila">${campo('cCur', 'Nombre del curso', `<input id="cCur" type="text" value="${esc(c.curso)}">`)}${campo('cCic', 'Ciclo actual', sel('cCic', DB().d.categorias.ciclos, c.ciclo))}</div>
        ${campo('cCon', 'Contacto del curso', `<input id="cCon" type="text" value="${esc(c.contacto)}">`)}
        ${campo('cVis', 'Visibilidad por defecto de las soluciones', sel('cVis', F1.VISIBILIDAD, c.visibilidadPorDefecto))}
        <label class="check"><input type="checkbox" id="cDes" ${c.descargaPorDefecto ? 'checked' : ''}> Permitir la descarga de materiales nuevos por defecto</label>
        <label class="check"><input type="checkbox" id="cDemo" ${c.mostrarAvisoDemo ? 'checked' : ''}> Mostrar el aviso de contenido de ejemplo en la parte superior</label>
        <div class="acciones" style="margin-top:12px"><button class="btn pri" type="submit">Guardar configuración</button></div></form>`;
    },
    montar(raiz) {
      F1.qs('#fCfg', raiz).onsubmit = e => {
        e.preventDefault();
        Object.assign(DB().d.config, { curso: F1.qs('#cCur', raiz).value.trim() || 'Física 1', ciclo: F1.qs('#cCic', raiz).value, contacto: F1.qs('#cCon', raiz).value.trim(), visibilidadPorDefecto: F1.qs('#cVis', raiz).value, descargaPorDefecto: F1.qs('#cDes', raiz).checked, mostrarAvisoDemo: F1.qs('#cDemo', raiz).checked });
        DB().guardar(); F1.toast('Configuración guardada.'); F1.render();
      };
    }
  };

  A.datos = {
    html() {
      return `<div class="rejilla">
        <div class="tarjeta"><h3>Exportar contenido</h3><p class="peq">Descarga temas, problemas, evaluaciones, avisos, categorías y configuración en un archivo JSON. Sirve como respaldo y para cargar el contenido en el servidor de producción. Los PDF subidos no se incluyen.</p><button class="btn pri" id="exp">${F1.ico.descarga} Exportar JSON</button></div>
        <div class="tarjeta"><h3>Importar contenido</h3><p class="peq">Reemplaza el contenido actual por el de un JSON exportado antes. Se pedirá confirmación.</p><label class="oculto" for="imp">Archivo JSON</label><input id="imp" type="file" accept="application/json,.json"></div>
        <div class="tarjeta"><h3>Restablecer la demostración</h3><p class="peq">Vuelve al contenido de ejemplo y borra los PDF subidos en este navegador. No se puede deshacer.</p><button class="btn" id="rst">Restablecer datos</button></div>
      </div>`;
    },
    montar(raiz) {
      F1.qs('#exp', raiz).onclick = () => {
        const blob = new Blob([JSON.stringify(DB().d, null, 1)], { type: 'application/json' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `fisica1-contenido-${F1.isoLocal(F1.hoy())}.json`; a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      };
      F1.qs('#imp', raiz).onchange = async e => {
        const f = e.target.files[0]; if (!f) return;
        try {
          const d = JSON.parse(await f.text());
          if (!d.temas || !d.unidades || !d.problemas) throw new Error('El archivo no tiene el formato esperado.');
          if (!await F1.confirmar('¿Importar este contenido?', `Se reemplazará el contenido actual por el de «${f.name}».`, 'Importar', true)) return;
          d.version = F1.semilla().version; DB().d = d; DB().guardar(); F1.indiceTexto.listo = false; F1.toast('Contenido importado.'); F1.render();
        } catch (err) { F1.toast('No se pudo importar: ' + err.message); }
      };
      F1.qs('#rst', raiz).onclick = async () => {
        if (!await F1.confirmar('¿Restablecer la demostración?', 'Se perderán los cambios y los PDF subidos en este navegador. Esta acción no se puede deshacer.', 'Restablecer', true)) return;
        await F1.archivos.limpiar().catch(() => {}); DB().restablecer(); F1.indiceTexto.listo = false; F1.toast('Datos de demostración restablecidos.'); location.hash = '#/';
      };
    }
  };
}
