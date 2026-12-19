/* Banco de problemas, práctica generada y avance del estudiante. */
{
  const F1 = window.F1;
  const { esc } = F1;
  const V = F1.vistas;
  const DB = () => F1.DB;

  const opcionesTemas = (sel, vacio = 'Todos los temas') => `<option value="">${vacio}</option>` + DB().d.unidades.map((u, i) =>
    `<optgroup label="${i + 1}. ${esc(u.nombre)}">${DB().temasDe(u.id).map(t => `<option value="${t.id}"${t.id === sel ? ' selected' : ''}>${esc(t.titulo)}</option>`).join('')}</optgroup>`).join('');

  /* ---------------- lista de problemas ---------------- */
  V.problemas = (_, q) => {
    const d = DB().d;
    return F1.cabecera('Problemas y ejercicios', 'Intenta cada problema antes de ver la solución. Pide pistas una a una y verifica tu respuesta numérica.') +
    `<section class="band"><div class="in dos-col">
      <div>
        <form class="filtros" id="fProb">
          <div class="campo ancho"><label for="pq">Buscar</label><input id="pq" type="search" value="${esc(q.q || '')}" placeholder="Ej.: polea, resorte, peralte"></div>
          <div class="campo"><label for="pt">Tema</label><select id="pt">${opcionesTemas(q.tema)}</select></div>
          <div class="campo"><label for="pn">Dificultad</label><select id="pn">${F1.opciones(d.categorias.niveles, q.nivel, 'Todas')}</select></div>
          <div class="campo"><label for="pe">Mis problemas</label><select id="pe">${F1.opciones([['guardados', 'Guardados para repasar'], ['resueltos', 'Resueltos'], ['pendientes', 'Sin resolver']], q.estado, 'Todos')}</select></div>
        </form>
        <div id="listaProb"></div>
      </div>
      <aside class="lateral">
        <form class="tarjeta" id="fPractica">
          <h3>Generar una práctica</h3>
          <p class="peq muted">Elige temas y dificultad. Las respuestas y soluciones quedan ocultas hasta que decidas verlas.</p>
          <fieldset><legend>Temas</legend>${d.unidades.map((un, i) => `<div style="margin-bottom:6px"><b class="peq">${i + 1}. ${esc(un.nombre)}</b>${DB().temasDe(un.id).map(t => `<label class="check peq"><input type="checkbox" name="tema" value="${t.id}"> ${esc(t.titulo)}</label>`).join('')}</div>`).join('')}</fieldset>
          <div class="fila">
            <div class="campo"><label for="gn">Dificultad</label><select id="gn">${F1.opciones(d.categorias.niveles, '', 'Mezclada')}</select></div>
            <div class="campo"><label for="gc">Cantidad</label><select id="gc">${F1.opciones(['3', '4', '5', '6', '8', '10'], '5')}</select></div>
          </div>
          <button class="btn pri" type="submit" style="width:100%">Generar práctica</button>
        </form>
      </aside>
    </div></section>`;
  };
  V.problemas.montar = (raiz) => {
    const pintar = () => {
      const f = { q: F1.qs('#pq', raiz).value, tema: F1.qs('#pt', raiz).value, nivel: F1.qs('#pn', raiz).value, estado: F1.qs('#pe', raiz).value };
      history.replaceState(null, '', '#/problemas?' + new URLSearchParams(Object.entries(f).filter(([, v]) => v)).toString());
      const av = F1.avance.leer();
      const terms = F1.norm(f.q).split(/\s+/).filter(Boolean);
      const lista = DB().problemasPub().filter(p => {
        if (f.tema && p.tema !== f.tema) return false;
        if (f.nivel && p.nivel !== f.nivel) return false;
        const e = av.problemas[p.id] || {};
        if (f.estado === 'guardados' && !e.guardado) return false;
        if (f.estado === 'resueltos' && !e.resuelto) return false;
        if (f.estado === 'pendientes' && e.resuelto) return false;
        const txt = F1.norm(p.titulo + ' ' + p.enunciado + ' ' + (DB().tema(p.tema)?.titulo || '') + ' ' + (p.etiquetas || []).join(' '));
        return terms.every(w => txt.includes(w));
      });
      const orden = { 'básico': 0, intermedio: 1, avanzado: 2 };
      lista.sort((a, b) => DB().d.temas.findIndex(t => t.id === a.tema) - DB().d.temas.findIndex(t => t.id === b.tema) || orden[a.nivel] - orden[b.nivel]);
      F1.qs('#listaProb', raiz).innerHTML = `<p class="res-cuenta">${lista.length} problema${lista.length === 1 ? '' : 's'}</p>` + (lista.length ? `<div class="lista">${lista.map(p => {
        const e = av.problemas[p.id] || {};
        return `<a class="tarjeta prob-item" href="#/problemas/${p.id}"><span><span class="chips" style="margin-bottom:6px">${F1.chipNivel(p.nivel)}<span class="chip">${esc(DB().tema(p.tema)?.titulo || '')}</span></span>
          <h3>${esc(p.titulo)}</h3><p>${esc(p.enunciado.replace(/\$/g, '').replace(/\\vec\{(\w)\}/g, '$1').replace(/\\cdot/g, '·'))}</p></span>
          <span class="marcas">${e.resuelto ? `<span class="chip ok" title="Resuelto">${F1.ico.check} resuelto</span>` : ''}${e.guardado ? `<span class="chip intermedio" title="Guardado para repasar">${F1.ico.estrellaLlena} guardado</span>` : ''}</span></a>`;
      }).join('')}</div>` : `<p class="vacio">${f.estado === 'guardados' ? 'Aún no guardaste problemas. Usa «Guardar para repasar» dentro de cualquier problema.' : f.estado === 'resueltos' ? 'Aún no hay problemas resueltos. Cuando verifiques una respuesta correcta, aparecerá aquí.' : 'No hay problemas con estos filtros. Prueba quitando alguno.'}</p>`);
    };
    F1.qs('#fProb', raiz).addEventListener('input', F1.debounce(pintar, 150));
    F1.qs('#fProb', raiz).addEventListener('change', pintar);
    F1.qs('#fProb', raiz).onsubmit = e => e.preventDefault();
    F1.qs('#fPractica', raiz).onsubmit = e => {
      e.preventDefault();
      const temas = F1.qsa('input[name=tema]:checked', raiz).map(x => x.value);
      const p = new URLSearchParams({ n: F1.qs('#gc', raiz).value });
      if (temas.length) p.set('temas', temas.join(','));
      if (F1.qs('#gn', raiz).value) p.set('nivel', F1.qs('#gn', raiz).value);
      location.hash = '#/practica?' + p.toString();
    };
    pintar();
  };

  /* ---------------- piezas comunes ---------------- */
  function enunciadoHTML(p, conDiagrama = true) {
    return `<p class="enunciado">${F1.tx(p.enunciado)}</p>
      ${p.datos?.length ? `<div class="scroll"><table class="datos"><thead><tr><th>Dato</th><th>Valor</th><th>Unidad</th><th>Descripción</th></tr></thead><tbody>${p.datos.map(r => `<tr><td>${F1.fx(r[0])}</td><td>${esc(r[1])}</td><td>${F1.u(r[2])}</td><td>${esc(r[3] || '')}</td></tr>`).join('')}</tbody></table></div>` : ''}
      ${conDiagrama && p.diagrama ? `<figure class="diagrama" style="margin:14px 0 0;max-width:460px">${F1.diagrama(p.diagrama)}</figure>` : ''}`;
  }
  function respuestaHTML(p, pre) {
    if (!p.respuestas?.length) return '<p class="muted">Este problema no tiene verificación numérica: compara tu desarrollo con la solución.</p>';
    return `<div class="respuesta">${p.respuestas.map((r, i) => `<div class="resp-fila">
      <label for="${pre}-r${i}">${F1.m(r.etiqueta)} =</label>
      <input id="${pre}-r${i}" type="text" inputmode="decimal" autocomplete="off" placeholder="Tu resultado">
      <span class="u">${F1.u(r.unidad)}</span></div><div id="${pre}-v${i}" aria-live="polite"></div>`).join('')}</div>`;
  }
  function solucionHTML(p) {
    const s = p.solucion;
    return `<section class="solucion" aria-label="Solución desarrollada"><header><span>Solución desarrollada</span><span class="peq">${esc(p.titulo)}</span></header><div>
      <h4>Razonamiento</h4>${s.razonamiento.map(r => `<p>${F1.tx(r)}</p>`).join('')}
      <h4>Ecuaciones</h4><div class="eqs">${s.ecuaciones.map(e => `<div>${F1.mx(e)}</div>`).join('')}</div>
      <h4>Sustitución de datos</h4><div class="eqs">${s.sustitucion.map(e => `<div>${F1.mx(e)}</div>`).join('')}</div>
      <p class="final">Respuesta: ${F1.tx(s.respuesta)}</p></div></section>`;
  }
  // Verifica todas las respuestas de un problema y pinta el resultado. Devuelve true si todas son correctas.
  function verificar(raiz, p, pre) {
    let todas = true, alguna = false;
    p.respuestas.forEach((r, i) => {
      const inp = F1.qs(`#${pre}-r${i}`, raiz), out = F1.qs(`#${pre}-v${i}`, raiz);
      if (!inp.value.trim()) { out.innerHTML = ''; todas = false; return; }
      alguna = true;
      const v = F1.verificar(inp.value, r);
      out.innerHTML = `<div class="veredicto ${v.estado === 'bien' ? 'bien' : v.estado === 'cerca' ? 'cerca' : 'mal'}">${esc(v.msg)}</div>`;
      if (v.estado !== 'bien') todas = false;
    });
    return { todas, alguna };
  }
  F1.problemaUI = { enunciadoHTML, respuestaHTML, solucionHTML, verificar };

  /* ---------------- detalle de problema ---------------- */
  V.problema = ({ id }) => {
    const p = DB().problema(id);
    if (!p || (p.estado !== 'publicado' && !F1.sesion.puede('problemas'))) return V.noEncontrado();
    F1.avance.reciente('#/problemas/' + id, p.titulo);
    const e = F1.avance.prob(id);
    const t = DB().tema(p.tema);
    const hermanos = DB().problemasPub().filter(x => x.tema === p.tema);
    const k = hermanos.findIndex(x => x.id === id);
    return F1.cabecera(p.titulo, '', [['Problemas', '#/problemas'], [t?.titulo || '', '#/problemas?tema=' + p.tema], [p.titulo]]) +
    `<section class="band" style="padding-top:20px"><div class="in dos-col">
      <div>
        <div class="chips" style="margin-bottom:14px">${F1.chipNivel(p.nivel)}${F1.chipUnidad(t?.unidad)}<a class="chip" href="#/temas/${p.tema}">Tema: ${esc(t?.titulo || '')}</a>${p.estado !== 'publicado' ? '<span class="estado borrador">Borrador</span>' : ''}</div>
        <div class="tarjeta" style="margin-bottom:18px"><h2 style="font-size:20px">Enunciado</h2>${enunciadoHTML(p)}</div>
        <div class="tarjeta" style="margin-bottom:18px"><h2 style="font-size:20px">Tu respuesta</h2>
          ${respuestaHTML(p, 'pp')}
          <div class="acciones" style="margin-top:14px">${p.respuestas?.length ? '<button class="btn pri" id="verificar">Verificar respuesta</button>' : ''}
            <button class="btn" id="pista">${F1.ico.bombilla} <span>Pedir una pista</span></button>
            <button class="btn" id="verSol">${F1.ico.ojo} Ver solución completa</button></div>
          <p class="peq muted" style="margin:10px 0 0">Escribe el valor en la unidad indicada. Se acepta una diferencia de hasta ${p.respuestas?.[0]?.tol ?? 2} % por redondeo.</p>
        </div>
        <div id="pistas"></div>
        <div id="solucion"></div>
      </div>
      <aside class="lateral">
        <div class="tarjeta"><h3>Tu registro</h3>
          <div class="acciones">
            <button class="btn marcador" id="guardar" aria-pressed="${!!e.guardado}">${e.guardado ? F1.ico.estrellaLlena : F1.ico.estrella} Guardar para repasar</button>
            <button class="btn marcador" id="resuelto" aria-pressed="${!!e.resuelto}">${F1.ico.check} Marcar como resuelto</button></div>
          <p class="peq muted" style="margin:10px 0 0" id="regInfo">Intentos: ${e.intentos} · Pistas usadas: ${e.pistas}${e.vioSolucion ? ' · Viste la solución' : ''}</p>
          <p class="peq muted" style="margin:6px 0 0">Se guarda en este navegador, sin cuenta.</p>
        </div>
        <div class="tarjeta"><h3>Más del mismo tema</h3>
          <div class="acciones">${k > 0 ? `<a class="btn peq" href="#/problemas/${hermanos[k - 1].id}">${F1.ico.flechaIzq} Anterior</a>` : ''}${k < hermanos.length - 1 ? `<a class="btn peq" href="#/problemas/${hermanos[k + 1].id}">Siguiente ${F1.ico.flechaDer}</a>` : ''}</div>
          <p style="margin:12px 0 0"><a href="#/temas/${p.tema}">Repasar la teoría del tema</a></p>
          ${(t?.simulaciones || []).map(s => `<p style="margin:6px 0 0"><a href="#/simulaciones/${s}">Abrir la simulación relacionada</a></p>`).join('')}
        </div>
        <button class="btn peq" id="reportar">${F1.ico.bandera} Reportar un error en este problema</button>
      </aside>
    </div></section>`;
  };
  V.problema.montar = (raiz, { id }) => {
    const p = DB().problema(id);
    const reg = () => { const e = F1.avance.prob(id); const el = F1.qs('#regInfo', raiz); if (el) el.textContent = `Intentos: ${e.intentos} · Pistas usadas: ${e.pistas}${e.vioSolucion ? ' · Viste la solución' : ''}`; };
    let pistasVistas = 0, intento = false;
    const pintarPistas = () => {
      F1.qs('#pistas', raiz).innerHTML = p.pistas.slice(0, pistasVistas).map((h, i) => `<div class="pista"><b>Pista ${i + 1} de ${p.pistas.length}.</b> ${F1.tx(h)}</div>`).join('');
      const b = F1.qs('#pista span', raiz);
      if (pistasVistas >= p.pistas.length) { F1.qs('#pista', raiz).disabled = true; b.textContent = 'No hay más pistas'; }
      else b.textContent = `Pedir una pista (${pistasVistas + 1} de ${p.pistas.length})`;
    };
    pintarPistas();
    F1.qs('#pista', raiz).onclick = () => { pistasVistas++; pintarPistas(); F1.avance.actualizarProb(id, { pistas: Math.max(F1.avance.prob(id).pistas, pistasVistas) }); reg(); };
    const vb = F1.qs('#verificar', raiz);
    if (vb) vb.onclick = () => {
      const r = F1.problemaUI.verificar(raiz, p, 'pp');
      if (!r.alguna) { F1.toast('Escribe al menos un resultado para verificar.'); return; }
      intento = true;
      DB().contar('intentos', id);
      const e = F1.avance.prob(id);
      const cambios = { intentos: e.intentos + 1 };
      if (r.todas && !e.resuelto) { cambios.resuelto = true; DB().contar('resueltos', id); F1.toast('¡Bien! Problema marcado como resuelto.'); const b = F1.qs('#resuelto', raiz); if (b) b.setAttribute('aria-pressed', 'true'); }
      F1.avance.actualizarProb(id, cambios); reg();
    };
    F1.qs('#verSol', raiz).onclick = async () => {
      if (!intento && !F1.avance.prob(id).intentos) {
        const ok = await F1.confirmar('¿Ver la solución ahora?', 'Aún no has verificado una respuesta. Intentarlo primero, aunque sea con una pista, ayuda a aprender más.', 'Ver la solución');
        if (!ok) return;
      }
      F1.qs('#solucion', raiz).innerHTML = F1.problemaUI.solucionHTML(p);
      F1.qs('#verSol', raiz).disabled = true;
      F1.qs('#solucion', raiz).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      F1.avance.actualizarProb(id, { vioSolucion: true }); reg();
    };
    const g = F1.qs('#guardar', raiz);
    if (g) g.onclick = () => {
      const v = !F1.avance.prob(id).guardado; F1.avance.actualizarProb(id, { guardado: v });
      g.setAttribute('aria-pressed', String(v)); g.innerHTML = `${v ? F1.ico.estrellaLlena : F1.ico.estrella} Guardar para repasar`;
      F1.toast(v ? 'Guardado en «Mis problemas».' : 'Quitado de guardados.');
    };
    const rs = F1.qs('#resuelto', raiz);
    if (rs) rs.onclick = () => { const v = !F1.avance.prob(id).resuelto; F1.avance.actualizarProb(id, { resuelto: v }); rs.setAttribute('aria-pressed', String(v)); F1.toast(v ? 'Marcado como resuelto.' : 'Marcado como pendiente.'); };
    const rep = F1.qs('#reportar', raiz);
    if (rep) rep.onclick = () => F1.reportar('problema', id);
  };

  // Reporte de errores (archivo incorrecto, clasificación, error en el contenido).
  F1.reportar = async function (tipo, ref) {
    const motivos = tipo === 'problema' ? ['Error en el enunciado o los datos', 'Error en la solución o la respuesta', 'Clasificación equivocada', 'Otro']
      : ['Archivo incorrecto o dañado', 'Clasificación equivocada', 'Falta la solución o está incompleta', 'Otro'];
    const r = await F1.pedirTexto('Reportar un problema', 'El equipo docente revisará tu reporte desde el panel.', motivos);
    if (!r) return;
    // Anónimo: no se guarda quién reporta (salvo que sea alguien del equipo docente con sesión).
    DB().d.reportes.unshift({ id: F1.uid('r'), fecha: F1.isoLocal(F1.hoy()), tipo, ref, motivo: r.motivo, detalle: r.detalle, usuario: F1.sesion.usuario()?.id || '', estado: 'abierto' });
    DB().guardar();
    F1.toast('Gracias. Tu reporte fue enviado al equipo docente.');
  };

  /* ---------------- práctica generada ---------------- */
  V.practica = (_, q) => {
    const clave = 'f1.practica.' + location.hash.split('?')[1];
    let ids = JSON.parse(sessionStorage.getItem(clave) || 'null');
    if (!ids) {
      const temas = (q.temas || '').split(',').filter(Boolean);
      let pool = DB().problemasPub().filter(p => (!temas.length || temas.includes(p.tema)) && (!q.nivel || p.nivel === q.nivel));
      pool = pool.map(p => [Math.random(), p]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
      ids = pool.slice(0, +q.n || 5).map(p => p.id);
      sessionStorage.setItem(clave, JSON.stringify(ids));
    }
    const probs = ids.map(id => DB().problema(id)).filter(Boolean);
    const temasTxt = (q.temas ? q.temas.split(',').map(t => DB().tema(t)?.titulo).filter(Boolean).join(', ') : 'todos los temas');
    return F1.cabecera('Práctica generada', `${probs.length} problemas de ${esc(temasTxt)}${q.nivel ? ', nivel ' + esc(q.nivel) : ''}. Resuelve en papel, escribe tus resultados y corrige al final.`, [['Problemas', '#/problemas'], ['Práctica']]) +
    `<section class="band"><div class="in" style="max-width:900px">
      ${probs.length < (+q.n || 5) ? `<div class="alerta">Solo hay ${probs.length} problemas que cumplen los criterios elegidos.</div>` : ''}
      ${probs.length ? `<ol class="lista" style="padding:0;list-style:none">${probs.map((p, i) => `<li class="tarjeta" id="pr-${i}">
        <div class="sec-tit" style="margin-bottom:8px"><h3 style="margin:0">${i + 1}. ${esc(p.titulo)}</h3><span class="chips">${F1.chipNivel(p.nivel)}<span class="chip">${esc(DB().tema(p.tema)?.titulo || '')}</span></span></div>
        ${F1.problemaUI.enunciadoHTML(p)}
        <div style="margin-top:14px">${F1.problemaUI.respuestaHTML(p, 'pr' + i)}</div>
        <div class="acciones" style="margin-top:12px"><button class="btn peq" data-sol="${i}">${F1.ico.ojo} Ver solución</button><a class="btn peq" href="#/problemas/${p.id}">Abrir con pistas</a></div>
        <div id="sol-${i}" style="margin-top:12px"></div></li>`).join('')}</ol>
      <div class="tarjeta" style="margin-top:18px;display:flex;gap:18px;align-items:center;flex-wrap:wrap">
        <button class="btn pri" id="corregir">Corregir práctica</button><a class="btn" href="#/problemas">Generar otra</a>
        <div id="puntaje" aria-live="polite"></div></div>` : '<p class="vacio">No hay problemas para esa combinación. <a href="#/problemas">Elige otros temas</a>.</p>'}
    </div></section>`;
  };
  V.practica.montar = (raiz) => {
    const clave = 'f1.practica.' + location.hash.split('?')[1];
    const ids = JSON.parse(sessionStorage.getItem(clave) || '[]');
    const probs = ids.map(id => DB().problema(id)).filter(Boolean);
    F1.qsa('[data-sol]', raiz).forEach(b => b.onclick = () => { const i = +b.dataset.sol; F1.qs('#sol-' + i, raiz).innerHTML = F1.problemaUI.solucionHTML(probs[i]); b.disabled = true; });
    const c = F1.qs('#corregir', raiz);
    if (c) c.onclick = () => {
      let bien = 0, total = 0;
      probs.forEach((p, i) => {
        if (!p.respuestas?.length) return;
        F1.problemaUI.verificar(raiz, p, 'pr' + i);
        p.respuestas.forEach((r, k) => { total++; const inp = F1.qs(`#pr${i}-r${k}`, raiz); if (inp.value.trim() && F1.verificar(inp.value, r).estado === 'bien') bien++; });
        DB().contar('intentos', p.id);
        const ok = p.respuestas.every((r, k) => F1.verificar(F1.qs(`#pr${i}-r${k}`, raiz).value, r).estado === 'bien');
        const e = F1.avance.prob(p.id);
        F1.avance.actualizarProb(p.id, { intentos: e.intentos + 1, resuelto: e.resuelto || ok });
      });
      F1.qs('#puntaje', raiz).innerHTML = `<span class="puntaje">${bien}/${total}</span> <span class="muted">resultados correctos</span>`;
    };
  };

  /* ---------------- mi avance ---------------- */
  const TIPO_FAV = { tema: 'Tema', lab: 'Laboratorio', sim: 'Simulación', doc: 'Biblioteca', eval: 'Evaluación' };
  V.miAvance = () => {
    const a = F1.avance.leer();
    const d = DB().d;
    const resueltos = DB().problemasPub().filter(p => a.problemas[p.id]?.resuelto);
    const guardados = DB().problemasPub().filter(p => a.problemas[p.id]?.guardado);
    const intentos = Object.values(a.problemas).reduce((s, e) => s + (e.intentos || 0), 0);
    const estudiados = d.temas.filter(t => a.temas[t.id] === 'estudiado');
    const favs = Object.values(a.favoritos || {}).sort((x, y) => (y.fecha || '').localeCompare(x.fecha || ''));
    const labs = (F1.LABS || []).map(l => { let n = 0; try { n = (JSON.parse(localStorage.getItem('f1.lab.' + l.id))?.filas || []).reduce((s, f) => s + (f.lect?.length || 0), 0); } catch (e) { n = 0; } return { l, n }; }).filter(x => x.n);
    const intentadas = Object.keys(a.evaluaciones || {}).map(id => DB().evaluacion(id)).filter(Boolean);
    const vacio = !F1.avance.hayDatos() && !labs.length && !intentadas.length;
    return F1.cabecera('Mi avance', 'Tu actividad en la página. No necesitas cuenta: se guarda solo en este navegador.') +
    `<section class="band"><div class="in">
      ${vacio ? `<div class="alerta" style="margin-bottom:20px"><b>Aún no hay actividad guardada.</b> Cuando marques un tema como estudiado, resuelvas un problema, guardes un favorito o tomes datos en el laboratorio, aparecerá aquí.</div>` : ''}
      <div class="kpis">
        <div class="kpi"><b>${estudiados.length}<small class="muted" style="font-size:18px"> / ${d.temas.filter(t => t.estado === 'publicado').length}</small></b><span>temas estudiados</span></div>
        <div class="kpi"><b>${resueltos.length}<small class="muted" style="font-size:18px"> / ${DB().problemasPub().length}</small></b><span>problemas resueltos</span></div>
        <div class="kpi"><b>${intentos}</b><span>verificaciones de respuesta</span></div>
        <div class="kpi"><b>${labs.length}</b><span>experiencias de laboratorio con datos</span></div>
        <div class="kpi"><b>${favs.length + guardados.length}</b><span>favoritos y problemas guardados</span></div>
      </div>
      <div class="dos-col">
        <div>
          <div class="tarjeta" style="margin-bottom:18px"><h3>Continúa donde te quedaste</h3>${a.recientes.length ? `<ul class="lista-links">${a.recientes.map(r => `<li><a href="${esc(r.ruta)}">${esc(r.titulo)} <span aria-hidden="true">→</span></a></li>`).join('')}</ul>` : '<p class="muted peq">Aquí aparecerán las últimas páginas que abriste: temas, problemas, experiencias y materiales.</p>'}</div>
          <div class="tarjeta" style="margin-bottom:18px"><h3>Avance por unidad</h3><p class="peq muted">Temas estudiados y problemas resueltos sobre el total de cada unidad.</p>
            <div class="barras">${d.unidades.map((un, i) => { const pct = F1.avance.unidad(un.id); return `<div class="barra"><a href="#/temas#u-${un.id}">${i + 1}. ${esc(un.nombre)}</a><div class="pista-b"><i style="width:${pct}%"></i></div><span class="v">${pct} %</span></div>`; }).join('')}</div></div>
          <div class="tarjeta" style="margin-bottom:18px"><h3>Favoritos</h3>${favs.length ? `<ul class="lista-links">${favs.map(f => `<li><a href="${esc(f.ruta)}"><span>${esc(f.titulo)}<br><small class="muted">${esc(TIPO_FAV[f.tipo] || f.tipo)}</small></span></a><button class="btn peq" data-quitar="${esc(f.tipo)}|${esc(f.id)}" aria-label="Quitar ${esc(f.titulo)} de favoritos">${F1.ico.basura}</button></li>`).join('')}</ul>` : '<p class="muted peq">Usa el botón «Favorito» en temas, experiencias, simulaciones, materiales y evaluaciones para tenerlos a mano aquí.</p>'}</div>
          <div class="tarjeta"><h3>Problemas guardados para repasar</h3>${guardados.length ? `<ul class="lista-links">${guardados.map(p => `<li><a href="#/problemas/${p.id}">${esc(p.titulo)} ${F1.chipNivel(p.nivel)}</a></li>`).join('')}</ul>` : '<p class="muted peq">Aún no guardaste problemas. Usa «Guardar para repasar» en cualquier problema.</p>'}</div>
        </div>
        <aside class="lateral">
          <div class="tarjeta"><h3>Siguiente paso sugerido</h3>${siguiente(a)}</div>
          <div class="tarjeta"><h3>Resueltos</h3>${resueltos.length ? `<ul class="lista-links">${resueltos.map(p => `<li><a href="#/problemas/${p.id}">${esc(p.titulo)} <span class="chip ok">${F1.ico.check} resuelto</span></a></li>`).join('')}</ul>` : '<p class="muted peq">Cuando verifiques una respuesta correcta, el problema aparecerá aquí.</p>'}</div>
          <div class="tarjeta"><h3>Laboratorio</h3>${labs.length ? `<ul class="lista-links">${labs.map(({ l, n }) => `<li><a href="#/laboratorio/${l.id}"><span>${esc(l.titulo)}<br><small class="muted">${F1.plural(n, 'lectura guardada', 'lecturas guardadas')}</small></span></a></li>`).join('')}</ul>` : '<p class="muted peq">Las tablas de datos que tomes en el <a href="#/laboratorio">laboratorio virtual</a> quedan guardadas aquí.</p>'}</div>
          ${intentadas.length ? `<div class="tarjeta"><h3>Prácticas que marcaste como intentadas</h3><ul class="lista-links">${intentadas.map(e => `<li><a href="#/evaluaciones?id=${e.id}">${esc(e.codigo)} · ${esc(e.ciclo)}</a></li>`).join('')}</ul></div>` : ''}
        </aside>
      </div>

      <div class="tarjeta" id="mis-datos" style="margin-top:22px"><h2 style="margin-top:0">Mis datos</h2>
        <p>Esta página no usa cuentas de estudiante ni envía tu actividad a ningún servidor. Lo siguiente se guarda <b>solo en este navegador</b> (almacenamiento local) y se pierde si borras los datos del navegador o usas otro dispositivo:</p>
        <ul class="peq">
          <li>Estado de cada tema (sin empezar, en curso o estudiado).</li>
          <li>Por problema: intentos de verificación, pistas usadas, si viste la solución, si lo resolviste o lo guardaste.</li>
          <li>Favoritos y las últimas páginas abiertas.</li>
          <li>Prácticas pasadas que marcaste como intentadas (para mostrar su solución).</li>
          <li>Las tablas de datos del laboratorio virtual.</li>
        </ul>
        <p class="peq muted">Los reportes de errores que envíes sí llegan al equipo docente, sin tu nombre. Las estadísticas generales de uso (visitas por tema, intentos por problema) se cuentan sin identificar a nadie.</p>
        <div class="acciones"><button class="btn" id="exportar">${F1.ico.descarga} Descargar mis datos</button>
          <label class="btn" for="importar">${F1.ico.subir} Cargar datos guardados</label><input type="file" id="importar" accept="application/json,.json" class="oculto">
          <button class="btn peligro" id="borrarDatos">${F1.ico.basura} Borrar mis datos</button></div>
        <p class="peq muted" style="margin:10px 0 0">«Cargar datos guardados» sirve para pasar tu avance a otro navegador con el archivo que descargaste.</p>
      </div>
    </div></section>`;
  };
  V.miAvance.montar = raiz => {
    F1.qsa('[data-quitar]', raiz).forEach(b => b.onclick = () => {
      const [tipo, id] = b.dataset.quitar.split('|');
      F1.avance.alternarFavorito(tipo, id); F1.toast('Quitado de tus favoritos.'); F1.render();
    });
    F1.qs('#exportar', raiz).onclick = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(F1.avance.exportar(), null, 1)], { type: 'application/json' }));
      a.download = `fisica1-mis-datos-${F1.isoLocal(F1.hoy())}.json`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    };
    F1.qs('#importar', raiz).onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      try {
        const obj = JSON.parse(await f.text());
        if (!await F1.confirmar('¿Cargar estos datos?', 'Reemplazan el avance, los favoritos y las tablas de laboratorio guardados en este navegador.', 'Cargar datos')) return;
        F1.avance.importar(obj); F1.toast('Datos cargados.'); F1.render();
      } catch (er) { F1.toast('No se pudo leer el archivo: ' + er.message); }
      e.target.value = '';
    };
    F1.qs('#borrarDatos', raiz).onclick = async () => {
      if (!await F1.confirmar('¿Borrar todos tus datos?', 'Se borran de este navegador tu avance, favoritos, problemas guardados, prácticas intentadas y tablas de laboratorio. No se puede deshacer: descárgalos antes si quieres conservarlos.', 'Borrar mis datos', true)) return;
      F1.avance.borrarTodo(); F1.toast('Tus datos se borraron de este navegador.'); F1.render();
    };
  };
  function siguiente(a) {
    const t = DB().d.temas.find(t => t.estado === 'publicado' && a.temas[t.id] !== 'estudiado');
    if (!t) return '<p class="peq">¡Marcaste todos los temas como estudiados! Prueba una práctica de nivel avanzado.</p><a class="btn pri" href="#/practica?nivel=avanzado&n=5">Práctica avanzada</a>';
    const p = DB().problemasPub().find(p => p.tema === t.id && !a.problemas[p.id]?.resuelto);
    return `<p class="peq">Continúa con <b>${esc(t.titulo)}</b>.</p><div class="acciones"><a class="btn pri peq" href="#/temas/${t.id}">Estudiar el tema</a>${p ? `<a class="btn peq" href="#/problemas/${p.id}">Resolver un problema</a>` : ''}</div>`;
  }
}
