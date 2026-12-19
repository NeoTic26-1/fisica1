/* Vistas públicas: inicio, temas, simulaciones, avisos, búsqueda, ingreso y ayuda. */
{
  const F1 = window.F1;
  const { esc } = F1;
  const V = F1.vistas = F1.vistas || {};
  const DB = () => F1.DB;

  const chipNivel = n => `<span class="chip ${F1.norm(n)}">${esc(n)}</span>`;
  const chipUnidad = uid => { const u = DB().unidad(uid); return u ? `<span class="chip unidad">U${DB().nUnidad(uid)} · ${esc(u.nombre)}</span>` : ''; };
  F1.chipNivel = chipNivel; F1.chipUnidad = chipUnidad;
  F1.requiereSesion = (txt = 'Requiere iniciar sesión') => `<span class="req">${F1.ico.candado} ${esc(txt)}</span>`;

  // Botón de favorito (sin cuenta: se guarda en este navegador).
  F1.botonFavorito = (tipo, id, titulo, ruta, texto = 'Favorito') => {
    const on = F1.avance.esFavorito(tipo, id);
    return `<button type="button" class="btn peq marcador" data-fav="${esc(tipo)}" data-fav-id="${esc(id)}" data-fav-tit="${esc(titulo)}" data-fav-ruta="${esc(ruta)}" aria-pressed="${on}">${on ? F1.ico.estrellaLlena : F1.ico.estrella} <span>${esc(texto)}</span></button>`;
  };
  F1.enlazarFavoritos = raiz => F1.qsa('[data-fav]', raiz).forEach(b => b.onclick = () => {
    const on = F1.avance.alternarFavorito(b.dataset.fav, b.dataset.favId, b.dataset.favTit, b.dataset.favRuta);
    b.setAttribute('aria-pressed', String(on));
    b.innerHTML = `${on ? F1.ico.estrellaLlena : F1.ico.estrella} <span>${b.querySelector('span').textContent}</span>`;
    F1.toast(on ? 'Agregado a tus favoritos (en «Mi avance»).' : 'Quitado de tus favoritos.');
  });
  F1.plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
  F1.cabecera = (titulo, lead, migas = []) => `<section class="band cab-sec"><div class="in">
    ${migas.length ? `<nav class="migas" aria-label="Ruta">${migas.map(([t, h]) => h ? `<a href="${h}">${esc(t)}</a> /` : `<span>${esc(t)}</span>`).join(' ')}</nav>` : ''}
    <h1>${esc(titulo)}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}</div></section>`;

  /* ---------------- inicio ---------------- */
  V.inicio = () => {
    const d = DB().d;
    const prox = [...d.avisos].filter(a => a.fecha >= F1.isoLocal(F1.hoy())).sort((a, b) => a.fecha.localeCompare(b.fecha)).slice(0, 3);
    const nPreg = DB().evalsVisibles().reduce((s, e) => s + (e.preguntas?.length || 0), 0);
    const accesos = [
      ['#/laboratorio', F1.ico.lab, 'Laboratorio virtual', 'Experiencias con toma de datos, ajuste lineal e incertidumbre, y simulaciones interactivas.', `${(F1.LABS || []).length} experiencias · ${d.simulaciones.length} simulaciones`],
      ['#/biblioteca', F1.ico.biblio, 'Biblioteca', 'Teoría, libros, presentaciones de los profesores, guías y formularios.', `${DB().docsVisibles().length} materiales`],
      ['#/evaluaciones', F1.ico.eval, 'PC y exámenes pasados', 'Enunciados, soluciones y preguntas ordenadas por tema.', `${DB().evalsVisibles().length} evaluaciones · ${nPreg} preguntas`],
      ['#/temas', F1.ico.temas, 'Temas del curso', 'Explicaciones, fórmulas con unidades, ejemplos y errores comunes.', `${d.temas.filter(t => t.estado === 'publicado').length} temas en ${d.unidades.length} unidades`],
      ['#/problemas', F1.ico.prob, 'Problemas y ejercicios', 'Practica con pistas progresivas y soluciones desarrolladas.', `${DB().problemasPub().length} problemas`],
      ['#/avisos', F1.ico.aviso, 'Calendario y avisos', 'Fechas de evaluaciones, entregas y novedades.', prox.length ? `Próximo: ${F1.fechaCorta(prox[0].fecha)}` : 'Sin fechas próximas'],
    ];
    const recientes = F1.avance.leer().recientes;
    const conAvance = F1.avance.hayDatos();
    return `
    <section class="band hero"><div class="in">
      <div>
        <h1>Física 1 para Ingeniería Industrial y de Sistemas</h1>
        <p class="lead">Laboratorio virtual, biblioteca con teoría, libros y presentaciones, y PC y exámenes pasados. Todo abierto, sin crear una cuenta, desde la computadora o el celular.</p>
        <form class="buscador" id="busqInicio" role="search">
          <label class="oculto" for="qInicio">Buscar temas, archivos, ejercicios y prácticas</label>
          <input id="qInicio" type="search" placeholder="Busca «plano inclinado», «PC1», «choque elástico»…" autocomplete="off">
          <button class="btn pri" type="submit">Buscar</button>
        </form>
        <div class="atajos-busq"><a href="#/buscar?q=parab%C3%B3lico">parabólico</a><a href="#/buscar?q=fricci%C3%B3n">fricción</a><a href="#/buscar?q=energ%C3%ADa">energía</a><a href="#/buscar?q=torque">torque</a></div>
        <div class="cifras">
          <div><b>${(F1.LABS || []).length + d.simulaciones.length}</b>experiencias y simulaciones</div>
          <div><b>${DB().docsVisibles().length}</b>materiales</div>
          <div><b>${DB().evalsVisibles().length}</b>PC y exámenes</div>
        </div>
      </div>
      <div class="hero-ilus">${F1.ilustracionPortada()}</div>
    </div></section>

    <section class="band"><div class="in">
      ${recientes.length ? `<div class="tarjeta" style="margin-bottom:22px"><div class="sec-tit" style="margin-bottom:6px"><h3 style="margin:0">Continúa donde te quedaste</h3><a href="#/mi-avance">Mi avance</a></div><ul class="lista-links">${recientes.slice(0, 4).map(r => `<li><a href="${esc(r.ruta)}">${esc(r.titulo)} <span aria-hidden="true">→</span></a></li>`).join('')}</ul></div>` : ''}
      <div class="sec-tit"><h2>¿Qué quieres hacer hoy?</h2></div>
      <div class="accesos">${accesos.map(([h, ic, t, p, n]) => `<a class="tarjeta acceso" href="${h}"><span class="ico">${ic}</span><span><h3>${t}</h3><p>${p}</p><span class="n">${esc(n)}</span></span></a>`).join('')}</div>
      <p class="peq muted" style="margin:16px 0 0">${F1.ico.check.replace('<svg', '<svg width="16" height="16" style="vertical-align:-3px"')} No necesitas cuenta. Tu avance y tus favoritos se guardan solo en este navegador; puedes verlos o borrarlos en <a href="#/mi-avance">Mi avance</a>.</p>
    </div></section>

    <section class="band" style="background:var(--papel);border-block:1px solid var(--linea)"><div class="in">
      <div class="sec-tit"><h2>Ruta del curso</h2><span class="acciones">${conAvance ? '<a href="#/mi-avance">Ver mi avance</a>' : ''}<a href="#/curso">Sílabo y cronograma</a></span></div>
      ${conAvance ? '' : '<p class="muted peq" style="margin:-8px 0 16px">Marca temas como estudiados para ver tu avance por unidad.</p>'}
      <div class="ruta${d.unidades.length > 6 ? ' filas' : ''}" style="--n:${d.unidades.length}">${d.unidades.map((un, i) => {
        const pct = conAvance ? F1.avance.unidad(un.id) : null;
        return `<a class="paso" href="#/temas#u-${un.id}"><span class="bola">${F1.iconoUnidad[un.icono] || F1.iconoUnidad.vectores}</span><b>${esc(un.nombre)}</b><small>Unidad ${i + 1} · ${F1.plural(DB().temasDe(un.id).length, 'tema', 'temas')}</small>${pct != null ? `<span class="avance" title="Avance ${pct} %"><i style="width:${pct}%"></i></span><small>${pct} % completado</small>` : ''}</a>`;
      }).join('')}</div>
    </div></section>

    <section class="band"><div class="in dos-col">
      <div>
        <div class="sec-tit"><h2>Experiencia destacada</h2><a href="#/laboratorio">Ver el laboratorio</a></div>
        <a class="tarjeta sim-card" href="#/laboratorio/caida-libre" style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr)">
          <span class="prev lab-prev">${F1.iconoLab ? F1.iconoLab('caida-libre') : ''}</span>
          <span class="txt"><h3>Caída libre: medición de g</h3><p>Suelta una esfera, mide el tiempo con una fotopuerta, ajusta una recta y reporta g con su incertidumbre.</p><span class="btn pri" style="margin-top:12px">Entrar al laboratorio</span></span>
        </a>
      </div>
      <div>
        <div class="sec-tit"><h2>Próximas fechas</h2><a href="#/avisos">Calendario</a></div>
        <div class="avisos-lista">${prox.length ? prox.map(avisoHTML).join('') : '<p class="vacio">No hay fechas próximas publicadas.</p>'}</div>
      </div>
    </div></section>`;
  };
  V.inicio.montar = raiz => {
    F1.qs('#busqInicio', raiz).onsubmit = e => { e.preventDefault(); location.hash = '#/buscar?q=' + encodeURIComponent(F1.qs('#qInicio', raiz).value.trim()); };
  };

  function avisoHTML(a) {
    const f = F1.fechaPartes(a.fecha);
    return `<article class="aviso"><div class="fecha"><b>${f.dia}</b><small>${f.mes}</small></div><div><h4>${esc(a.titulo)}</h4><p><span class="chip">${esc(a.tipo)}</span> ${esc(a.texto)}</p></div></article>`;
  }
  F1.avisoHTML = avisoHTML;

  /* ---------------- el curso (sílabo) ---------------- */
  const chipActividad = s => s.examen ? `<span class="chip avanzado">${F1.ico.eval} ${esc(s.actividad)}</span>`
    : s.pc ? `<span class="chip intermedio">${F1.ico.lapiz} ${esc(s.actividad)}</span>`
    : s.lab ? `<span class="chip basico">${F1.ico.lab} ${esc(s.actividad)}</span>` : `<span class="chip">${esc(s.actividad)}</span>`;
  V.curso = () => {
    const d = DB().d, S = d.silabo;
    if (!S) return F1.cabecera('El curso', 'Aún no se cargó el sílabo del curso.');
    const nUn = id => d.unidades.findIndex(u => u.id === id) + 1;
    const labsV = F1.LABS || [];
    const datos = [['Código', S.codigo], ['Ciclo del sílabo', S.ciclo], ['Créditos', String(S.creditos)], ['Horas semanales', `${S.horasTeoria} de teoría y ${S.horasPractica} de práctica o laboratorio`], ['Prerrequisito', S.prerequisito], ['Condición', S.condicion], ['Departamento académico', S.departamento], ['Sistema de calificación', S.sistema]];
    const notas = (pref, n) => [...Array(n)].map((_, i) => `<label class="nota-in"><span>${pref}${i + 1}</span><input type="number" inputmode="decimal" min="0" max="20" step="0.1" data-nota="${pref}${i + 1}" aria-label="${pref === 'PC' ? 'Práctica calificada' : 'Laboratorio'} ${i + 1}"></label>`).join('');
    return F1.cabecera(`${S.asignatura} · ${S.codigo}: el curso`, `Lo que dice el sílabo del ciclo ${esc(S.ciclo)}: unidades, cronograma por semanas, laboratorios, cómo se calcula el promedio y bibliografía.`) +
    `<section class="band"><div class="in dos-col">
      <div class="tarjeta"><h2 style="margin-top:0">Datos generales</h2>
        <div class="scroll"><table class="datos" style="margin:0"><tbody>${datos.map(([k, v]) => `<tr><th style="width:42%">${k}</th><td style="font-family:inherit;font-size:15px">${esc(v)}</td></tr>`).join('')}</tbody></table></div>
        <h3>Profesores del curso</h3><ul class="lista-simple">${S.profesores.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
        <h3>Sumilla</h3><p style="margin:0">${esc(S.sumilla)}</p>
      </div>
      <div>
        <div class="tarjeta" style="margin-bottom:16px"><h2 style="margin-top:0">En resumen</h2>
          <ul class="resumen-curso">
            <li><b>${d.unidades.length}</b> unidades en 15 semanas de clase</li>
            <li><b>${S.evaluacion.pcs}</b> prácticas calificadas (semanas ${S.semanas.filter(s => s.pc).map(s => s.n).join(', ')})</li>
            <li><b>${S.evaluacion.labs}</b> laboratorios</li>
            <li>Examen parcial en la semana ${S.semanas.find(s => s.examen === 'EP')?.n}, final en la ${S.semanas.find(s => s.examen === 'EF')?.n} y sustitutorio en la ${S.semanas.find(s => s.examen === 'ES')?.n}</li>
          </ul>
          <div class="acciones" style="margin-top:14px"><a class="btn pri" href="#/biblioteca/d-silabo">${F1.ico.biblio} Ver el sílabo completo (PDF)</a><button type="button" class="btn" id="irPromedio">Calcular mi promedio</button></div>
        </div>
        <div class="nota"><h4>Fechas</h4><p style="margin:0">El sílabo organiza el curso por semanas, no por fechas. Las fechas de cada ciclo se publican en <a href="#/avisos">Avisos</a>.</p></div>
      </div>
    </div></section>

    <section class="band" style="padding-top:0"><div class="in">
      <div class="sec-tit"><h2>Unidades de aprendizaje</h2><a href="#/temas">Ver los temas</a></div>
      <div class="tabla-wrap"><table class="t"><thead><tr><th>N.º</th><th>Unidad</th><th>Horas</th><th>Semanas</th><th>Temas en esta página</th></tr></thead><tbody>
        ${d.unidades.map((u, i) => { const ts = DB().temasDe(u.id); return `<tr><td><b>${i + 1}</b></td><td><a href="#/temas#u-${u.id}">${esc(u.nombre)}</a></td><td>${u.horas || '—'}</td><td>${esc(u.semanas || '—')}</td>
          <td>${ts.length ? ts.map(t => `<a href="#/temas/${t.id}">${esc(t.titulo)}</a>`).join('<br>') : '<span class="muted">Aún sin temas</span>'}</td></tr>`; }).join('')}
      </tbody></table></div>
    </div></section>

    <section class="band" style="padding-top:0"><div class="in">
      <div class="sec-tit"><h2>Cronograma por semanas</h2></div>
      <p class="muted peq" style="margin:-6px 0 12px">Cada actividad lleva un ícono y su nombre: práctica calificada, laboratorio o examen.</p>
      <div class="tabla-wrap"><table class="t cronograma"><thead><tr><th>Semana</th><th>Unidades</th><th>Actividad</th></tr></thead><tbody>
        ${S.semanas.map(s => `<tr${s.examen ? ' class="fila-examen"' : ''}><td><b>${s.n}</b></td><td>${s.unidades.length ? s.unidades.map(u => `<a href="#/temas#u-${u}">U${nUn(u)} · ${esc(DB().unidad(u)?.nombre || '')}</a>`).join('<br>') : '<span class="muted">—</span>'}</td><td>${chipActividad(s)}</td></tr>`).join('')}
      </tbody></table></div>
    </div></section>

    <section class="band" style="padding-top:0"><div class="in">
      <div class="sec-tit"><h2>Laboratorios</h2><a href="#/laboratorio">Laboratorio virtual</a></div>
      <div class="rejilla">${S.laboratorios.map(l => { const ex = l.labs.map(id => labsV.find(x => x.id === id)).filter(Boolean); const sem = S.semanas.find(s => s.lab === l.n)?.n;
        return `<div class="tarjeta"><span class="chip basico">${F1.ico.lab} Laboratorio N.° ${l.n}${sem ? ` · semana ${sem}` : ''}</span><h3 style="margin:10px 0 8px">${esc(l.titulo)}</h3>
          ${ex.length ? `<p class="peq" style="margin:0">Practica antes en el laboratorio virtual:</p><ul class="lista-links">${ex.map(x => `<li><a href="#/laboratorio/${x.id}">${esc(x.titulo)} <span aria-hidden="true">→</span></a></li>`).join('')}</ul>` : '<p class="peq muted" style="margin:0">Todavía no hay una experiencia virtual para este laboratorio.</p>'}</div>`; }).join('')}</div>
    </div></section>

    <section class="band" style="padding-top:0" id="cal-promedio"><div class="in dos-col" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))">
      <div class="tarjeta"><h2 style="margin-top:0">Sistema de evaluación ${esc(S.sistema)}</h2>
        <div class="formula"><div class="expr">${F1.fx('PF = \\frac{\\text{EP} + 2 \\text{ EF} + \\text{PP}}{4}')}</div><p class="desc">El examen final pesa el doble que el parcial y que el promedio de prácticas.</p></div>
        <div class="formula"><div class="expr">${F1.fx('\\text{PP} = \\frac{\\sum \\text{PC} + \\sum \\text{PL}}{8}')}</div><p class="desc">Hay ${S.evaluacion.pcs} prácticas calificadas (PC) y ${S.evaluacion.labs} de laboratorio (PL). Por reglamento se elimina la PC más baja y el laboratorio más bajo; se promedian las 8 notas que quedan.</p></div>
      </div>
      <div class="tarjeta"><h2 style="margin-top:0">Calcula tu promedio</h2>
        <p class="peq muted" style="margin-top:0">Escribe tus notas de 0 a 20. Se calcula aquí mismo: no se guardan ni se envían.</p>
        <fieldset class="notas"><legend>Prácticas calificadas</legend><div class="notas-fila">${notas('PC', S.evaluacion.pcs)}</div></fieldset>
        <fieldset class="notas"><legend>Laboratorios</legend><div class="notas-fila">${notas('PL', S.evaluacion.labs)}</div></fieldset>
        <fieldset class="notas"><legend>Exámenes</legend><div class="notas-fila"><label class="nota-in"><span>EP</span><input type="number" inputmode="decimal" min="0" max="20" step="0.1" data-nota="EP" aria-label="Examen parcial"></label><label class="nota-in"><span>EF</span><input type="number" inputmode="decimal" min="0" max="20" step="0.1" data-nota="EF" aria-label="Examen final"></label></div></fieldset>
        <div id="resPromedio" class="res-promedio" aria-live="polite"></div>
        <button type="button" class="btn peq" id="limpiarNotas">Borrar las notas</button>
      </div>
    </div></section>

    <section class="band" style="padding-top:0"><div class="in">
      <div class="sec-tit"><h2>Bibliografía del sílabo</h2></div>
      <ol class="biblio">${S.bibliografia.map(b => `<li>${esc(b)}</li>`).join('')}</ol>
      <p class="peq muted">Citas tal como aparecen en el sílabo. Esta página no enlaza copias de estos libros; búscalos en la biblioteca de la universidad.</p>
    </div></section>`;
  };
  V.curso.montar = raiz => {
    const res = F1.qs('#resPromedio', raiz); if (!res) return;
    const S = DB().d.silabo;
    const ins = F1.qsa('[data-nota]', raiz);
    const f2 = x => x.toFixed(2);
    const calcular = () => {
      const v = {}; const malas = [];
      ins.forEach(i => { const t = i.value.trim(); i.removeAttribute('aria-invalid'); if (t === '') return; const n = Number(t); if (!(n >= 0 && n <= 20)) { malas.push(i.dataset.nota); i.setAttribute('aria-invalid', 'true'); } else v[i.dataset.nota] = n; });
      if (malas.length) { res.innerHTML = `<div class="alerta error">Revisa ${malas.join(', ')}: cada nota va de 0 a 20.</div>`; return; }
      const pcs = [...Array(S.evaluacion.pcs)].map((_, i) => v['PC' + (i + 1)]), pls = [...Array(S.evaluacion.labs)].map((_, i) => v['PL' + (i + 1)]);
      const falta = [...pcs.map((x, i) => x == null && 'PC' + (i + 1)), ...pls.map((x, i) => x == null && 'PL' + (i + 1))].filter(Boolean);
      if (!Object.keys(v).length) { res.innerHTML = '<p class="muted peq">Completa tus notas para ver el promedio de prácticas y el promedio final.</p>'; return; }
      let html = '';
      if (falta.length) html += `<p class="peq">Para el promedio de prácticas faltan: ${falta.join(', ')}.</p>`;
      else {
        const suma = a => a.reduce((s, x) => s + x, 0);
        const minPC = Math.min(...pcs), minPL = Math.min(...pls);
        const PP = (suma(pcs) - minPC + suma(pls) - minPL) / (pcs.length - 1 + pls.length - 1);
        html += `<p>Promedio de prácticas: <b class="num-grande">PP = ${f2(PP)}</b><br><span class="peq muted">Se eliminaron la PC más baja (${f2(minPC)}) y el laboratorio más bajo (${f2(minPL)}).</span></p>`;
        if (v.EP != null && v.EF != null) html += `<p>Promedio final: <b class="num-grande">PF = ${f2((v.EP + 2 * v.EF + PP) / 4)}</b></p>`;
        else html += `<p class="peq">Para el promedio final faltan: ${['EP', 'EF'].filter(k => v[k] == null).join(' y ')}.</p>`;
      }
      res.innerHTML = html + '<p class="peq muted" style="margin:0">Se muestran dos decimales; el redondeo oficial lo define el reglamento de la universidad.</p>';
    };
    ins.forEach(i => i.addEventListener('input', calcular));
    F1.qs('#limpiarNotas', raiz).onclick = () => { ins.forEach(i => { i.value = ''; }); calcular(); ins[0].focus(); };
    F1.qs('#irPromedio', raiz).onclick = () => { F1.qs('#cal-promedio', raiz).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); ins[0].focus({ preventScroll: true }); };
    calcular();
  };

  /* ---------------- temas ---------------- */
  V.temas = () => {
    const d = DB().d;
    const conAvance = F1.avance.hayDatos();
    const sinConfirmar = d.unidades.filter(u => u.confirmada === false).length;
    return F1.cabecera('Temas del curso', `Organizados según las unidades del sílabo. Cada unidad indica sus semanas y lo que el sílabo incluye. <a href="#/curso">Ver el sílabo y el cronograma</a>.`) +
      `<section class="band"><div class="in">${sinConfirmar ? `<div class="nota" style="margin-bottom:22px"><h4>Organización por confirmar</h4><p style="margin:0">No contamos con el sílabo oficial. ${sinConfirmar === d.unidades.length ? 'Las unidades' : `${F1.plural(sinConfirmar, 'unidad', 'unidades')} de ${d.unidades.length}`} se armaron a partir de los materiales del curso (diapositivas, exámenes y carpetas del Drive) y están marcadas «por confirmar»: el orden y los nombres pueden cambiar cuando el equipo docente revise el sílabo.</p></div>` : ''}${d.unidades.map((un, i) => {
        const ts = DB().temasDe(un.id);
        return `<div class="unidad-bloque" id="u-${un.id}"><div class="unidad-cab"><span class="num">${i + 1}</span><div><h2>${esc(un.nombre)}</h2>
          <span class="muted peq">${un.semanas ? `Semana${/[–,-]/.test(un.semanas) ? 's' : ''} ${esc(un.semanas)} · ` : ''}${un.horas ? `${un.horas} horas · ` : ''}${F1.plural(ts.length, 'tema', 'temas')}${conAvance ? ` · ${F1.avance.unidad(un.id)} % de avance` : ''}</span></div></div>
          ${un.fuente || un.confirmada === false ? `<p class="unidad-fuente">${un.confirmada === false ? '<span class="chip intermedio">Por confirmar con el sílabo</span>' : `<span class="chip ok">${F1.ico.check} Según el sílabo</span>`}${un.fuente ? `<span>Fuente: ${esc(un.fuente)}</span>` : ''}</p>` : ''}
          ${un.contenidos?.length ? `<details class="contenidos-silabo"><summary>Lo que incluye el sílabo (${un.contenidos.length})</summary><ul>${un.contenidos.map(c => `<li>${esc(c)}</li>`).join('')}</ul></details>` : ''}
          <div class="rejilla">${ts.map(t => {
            const est = F1.avance.estadoTema(t.id);
            const np = DB().problemasPub().filter(p => p.tema === t.id).length;
            const lab = (F1.LABS || []).some(l => l.temas.includes(t.id));
            return `<a class="tarjeta tema-card" href="#/temas/${t.id}"><span class="mini">${F1.diagrama(t.diagrama)}</span><span><h3>${esc(t.titulo)}</h3><p>${esc(t.resumen)}</p>
              <span class="chips">${np ? `<span class="chip">${F1.plural(np, 'problema', 'problemas')}</span>` : ''}${t.simulaciones.length ? '<span class="chip">simulación</span>' : ''}${lab ? '<span class="chip">laboratorio</span>' : ''}${est === 'estudiado' ? `<span class="chip ok">${F1.ico.check} estudiado</span>` : est ? '<span class="chip intermedio">en curso</span>' : ''}</span></span></a>`;
          }).join('') || '<p class="vacio">Esta unidad aún no tiene temas publicados.</p>'}</div></div>`;
      }).join('')}</div></section>`;
  };

  V.tema = ({ id }) => {
    const t = DB().tema(id);
    if (!t || (t.estado !== 'publicado' && !F1.sesion.puede('contenidos'))) return V.noEncontrado();
    DB().contar('vistas', 'tema:' + id);
    F1.avance.reciente('#/temas/' + id, t.titulo);
    const est = F1.avance.estadoTema(id);
    const probs = DB().problemasPub().filter(p => p.tema === id);
    const sims = t.simulaciones.map(s => DB().sim(s)).filter(Boolean);
    const labs = (F1.LABS || []).filter(l => l.temas.includes(id));
    const preguntas = [];
    DB().evalsVisibles().forEach(e => (e.preguntas || []).forEach(p => { if (p.tema === id) preguntas.push({ e, p }); }));
    const lecturas = [];
    DB().docsVisibles().forEach(dc => {
      // Una entrada por material: si varios capítulos tratan el tema, se indica cuántos y se enlaza al primero.
      const caps = (dc.capitulos || []).map((c, i) => ({ c, i })).filter(({ c }) => c.tema === id || (!c.tema && c.unidad === t.unidad && !dc.tema));
      if (dc.tema === id) lecturas.push({ dc, cap: null, n: caps.length });
      else if (caps.length === 1) lecturas.push({ dc, cap: caps[0].c, i: caps[0].i });
      else if (caps.length > 1) lecturas.push({ dc, cap: caps[0].c, i: caps[0].i, n: caps.length });
    });
    const evals = DB().evalsVisibles().filter(e => e.temas.includes(id));
    const un = DB().unidad(t.unidad);
    return F1.cabecera(t.titulo, esc(t.resumen), [['Temas', '#/temas'], [`Unidad ${DB().nUnidad(t.unidad)}: ${un?.nombre || ''}`, '#/temas#u-' + t.unidad], [t.titulo]]) +
    `<section class="band"><div class="in dos-col">
      <article class="contenido">
        <div class="estado-tema" style="margin-bottom:20px">
          <span class="muted peq" id="etEstado">Tu avance:</span>
          <div class="seg" role="group" aria-labelledby="etEstado">${[['', 'Sin empezar'], ['en-curso', 'En curso'], ['estudiado', 'Estudiado']].map(([v, l]) => `<button type="button" data-estado="${v}" aria-pressed="${est === v}">${v === 'estudiado' ? F1.ico.check.replace('<svg', '<svg width="16" height="16" style="vertical-align:-3px"') + ' ' : ''}${l}</button>`).join('')}</div>
          ${F1.botonFavorito('tema', id, t.titulo, '#/temas/' + id)}
          ${t.estado !== 'publicado' ? '<span class="estado borrador">Borrador</span>' : ''}
        </div>
        <h2>Objetivos de aprendizaje</h2>
        <ul class="objetivos">${t.objetivos.map(o => `<li>${F1.tx(o)}</li>`).join('')}</ul>
        <h2>Explicación</h2>
        ${t.explicacion.map(p => `<p>${F1.tx(p)}</p>`).join('')}
        <h2>Conceptos y fórmulas principales</h2>
        ${t.formulas.map(f => `<div class="formula"><div class="expr">${F1.fx(f.expr)}</div>${f.desc ? `<p class="desc">${F1.tx(f.desc)}</p>` : ''}
          ${f.simbolos?.length ? `<div class="scroll"><table class="simbolos"><thead><tr><th>Símbolo</th><th>Significado</th><th>Unidad SI</th></tr></thead><tbody>${f.simbolos.map(s => `<tr><td>${F1.fx(s[0])}</td><td>${esc(s[1])}</td><td>${F1.u(s[2])}</td></tr>`).join('')}</tbody></table></div>` : ''}</div>`).join('')}
        ${t.diagrama ? `<h2>Diagrama</h2><figure class="diagrama" style="margin:0 0 14px">${F1.diagrama(t.diagrama)}<figcaption>${esc(diagramaPie(t.diagrama))}</figcaption></figure>` : ''}
        ${t.ejemplo ? `<h2>Ejemplo resuelto</h2><div class="tarjeta"><p><b>Enunciado.</b> ${F1.tx(t.ejemplo.enunciado)}</p>
          <details class="plegable" style="margin:0"><summary>Ver la resolución paso a paso</summary><div><ol>${t.ejemplo.pasos.map(p => `<li style="margin-bottom:8px">${F1.mx(p)}</li>`).join('')}</ol></div></details></div>` : ''}
        <h2>Errores comunes</h2>
        <ul class="errores">${t.errores.map(e => `<li>${F1.tx(e)}</li>`).join('')}</ul>
      </article>
      <aside class="lateral">
        <div class="tarjeta"><h3>Practica este tema</h3>
          ${probs.length ? `<ul class="lista-links">${probs.map(p => `<li><a href="#/problemas/${p.id}">${esc(p.titulo)} ${chipNivel(p.nivel)}</a></li>`).join('')}</ul>
          <a class="btn pri" style="margin-top:10px;width:100%" href="#/practica?temas=${id}">Generar práctica del tema</a>` : '<p class="muted peq">Aún no hay problemas para este tema.</p>'}
        </div>
        ${labs.length || sims.length ? `<div class="tarjeta"><h3>Laboratorio virtual</h3><ul class="lista-links">${labs.map(l => `<li><a href="#/laboratorio/${l.id}"><span>${esc(l.titulo)}<br><small class="muted">Experiencia con toma de datos</small></span> <span aria-hidden="true">→</span></a></li>`).join('')}${sims.map(s => `<li><a href="#/simulaciones/${s.id}"><span>${esc(s.titulo)}<br><small class="muted">Simulación</small></span> <span aria-hidden="true">→</span></a></li>`).join('')}</ul></div>` : ''}
        <div class="tarjeta"><h3>Lecturas y materiales</h3>
          ${lecturas.length ? `<ul class="lista-links">${lecturas.map(({ dc, cap, i, n }) => `<li><a href="#/biblioteca/${dc.id}${cap ? `?cap=${i}` : ''}"><span>${esc(cap && !n ? cap.titulo : dc.titulo)}<br><small class="muted">${esc(cap && !n ? dc.titulo + ' · págs. ' + (cap.impresoInicio ? cap.impresoInicio + '–' + cap.impresoFin + ' (impresas)' : cap.inicio + '–' + cap.fin) : dc.tipo + (n ? ' · ' + F1.plural(n, 'capítulo', 'capítulos') + ' de este tema' : ''))}</small></span></a></li>`).join('')}</ul>` : '<p class="muted peq">Sin lecturas asociadas todavía.</p>'}
        </div>
        ${preguntas.length ? `<div class="tarjeta"><h3>Preguntas de PC y exámenes</h3><ul class="lista-links">${preguntas.map(({ e, p }) => `<li><a href="${F1.urlPregunta(e, p)}"><span>${esc(e.codigo)} ${esc(e.ciclo)} · Pregunta ${p.n}${p.puntos ? ` (${esc(p.puntos)} puntos)` : ''}<br><small class="muted">${esc((p.extracto || '').slice(0, 90))}${(p.extracto || '').length > 90 ? '…' : ''}</small></span></a></li>`).join('')}</ul>
          <a class="btn peq" style="margin-top:10px" href="#/evaluaciones?vista=preguntas&tema=${id}">Ver todas por tema</a></div>`
          : evals.length ? `<div class="tarjeta"><h3>Evaluaciones pasadas con este tema</h3><ul class="lista-links">${evals.map(e => `<li><a href="#/evaluaciones?id=${e.id}">${esc(e.codigo)} · ${esc(e.ciclo)} <span class="chip">${esc(e.tipo)}</span></a></li>`).join('')}</ul></div>` : ''}
      </aside>
    </div></section>`;
  };
  V.tema.montar = (raiz, { id }) => {
    F1.enlazarFavoritos(raiz);
    F1.qsa('[data-estado]', raiz).forEach(b => b.onclick = () => {
      F1.avance.marcarTema(id, b.dataset.estado);
      F1.qsa('[data-estado]', raiz).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      F1.toast(b.dataset.estado === 'estudiado' ? 'Tema marcado como estudiado.' : 'Avance actualizado.');
    });
  };
  function diagramaPie(k) {
    return ({
      vectores: 'Componentes de un vector: proyecciones sobre los ejes x e y.', pendulo: 'Péndulo simple: su periodo depende de L y g.',
      graficas: 'Gráficas de un MRUV: x–t parabólica, v–t recta y a–t constante.', parabolico: 'Lanzamiento desde un acantilado: la llegada no está a la altura de salida.',
      dcl: 'Diagrama de cuerpo libre: solo las fuerzas que actúan sobre el bloque.', inclinado: 'Plano inclinado: el peso se descompone en mg sen θ y mg cos θ.',
      trabajo: 'Solo la componente de F paralela al desplazamiento realiza trabajo.', energia: 'La energía potencial se transforma en cinética y luego se disipa por fricción.',
      impulso: 'El impulso del bate invierte la cantidad de movimiento de la pelota.', choque: 'Choque frontal entre dos carritos sobre un riel.',
      rotacion: 'Cada punto de la rueda tiene v = ωr, tangente a su trayectoria.', polea: 'Con una polea de masa M, las tensiones dependen de su momento de inercia.',
    })[k] || '';
  }

  /* ---------------- simulaciones (la lista está en el laboratorio virtual) ---------------- */
  V.simulacion = ({ id }) => {
    const s = DB().sim(id), def = F1.SIMS[id];
    if (!s || !def) return V.noEncontrado();
    DB().contar('vistas', 'sim:' + id);
    F1.avance.reciente('#/simulaciones/' + id, s.titulo);
    const g = def.guia;
    return F1.cabecera(s.titulo, esc(g.intro), [['Laboratorio virtual', '#/laboratorio'], [s.titulo]]) +
    `<section class="band"><div class="in">
      <div class="chips" style="margin-bottom:14px;align-items:center">${chipUnidad(s.unidad)}<span class="chip">Simulación de conceptos</span>${F1.botonFavorito('sim', id, s.titulo, '#/simulaciones/' + id)}</div>
      <div id="simRaiz"></div>
      <div class="rejilla" style="margin-top:22px;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))">
        <div class="nota"><h4>¿Qué observar?</h4><ul>${g.observar.map(o => `<li>${esc(o)}</li>`).join('')}</ul></div>
        <div class="nota"><h4>Relaciones físicas</h4>${g.formulas.map(f => `<p class="m" style="font-size:19px;margin:.3em 0">${F1.fx(f)}</p>`).join('')}
          <p class="peq muted" style="margin:.6em 0 0">Temas: ${s.temas.map(tid => DB().tema(tid)).filter(Boolean).map(t => `<a href="#/temas/${t.id}">${esc(t.titulo)}</a>`).join(', ')}</p></div>
        <div class="nota"><h4>Modelo y supuestos</h4><ul>${g.modelo.map(o => `<li>${esc(o)}</li>`).join('')}</ul>
          <p class="peq muted" style="margin:.6em 0 0">Resultados con tres cifras significativas.</p></div>
      </div>
    </div></section>`;
  };
  V.simulacion.montar = (raiz, { id }) => {
    F1.enlazarFavoritos(raiz);
    const limpiar = F1.SIMS[id].montar(F1.qs('#simRaiz', raiz));
    F1.alSalir(limpiar);
  };

  /* ---------------- avisos ---------------- */
  V.avisos = () => {
    const hoy = F1.isoLocal(F1.hoy());
    const lista = [...DB().d.avisos].sort((a, b) => a.fecha.localeCompare(b.fecha));
    const prox = lista.filter(a => a.fecha >= hoy), pas = lista.filter(a => a.fecha < hoy).reverse();
    return F1.cabecera('Calendario y avisos', 'Fechas de evaluaciones, entregas y novedades publicadas por el equipo docente.') +
    `<section class="band"><div class="in dos-col"><div>
      <h2>Próximas fechas</h2><div class="avisos-lista">${prox.length ? prox.map(avisoHTML).join('') : '<p class="vacio">No hay fechas próximas.</p>'}</div>
      <h2 style="margin-top:28px">Anteriores</h2><div class="avisos-lista">${pas.length ? pas.map(avisoHTML).join('') : '<p class="vacio">Sin avisos anteriores.</p>'}</div>
    </div><aside class="lateral"><div class="tarjeta"><h3>¿Eres docente?</h3><p class="peq muted">Los avisos se publican desde el panel docente y aparecen también en la página de inicio.</p>
      ${F1.sesion.puede('avisos') ? '<a class="btn pri" href="#/panel/avisos">Publicar un aviso</a>' : '<a class="btn peq" href="#/ingresar">Acceso para docentes</a>'}</div></aside></div></section>`;
  };

  /* ---------------- búsqueda general ---------------- */
  V.buscar = (_, q) => {
    const d = DB().d;
    return F1.cabecera('Buscar en el curso', 'Encuentra temas, problemas, experiencias de laboratorio, materiales de la biblioteca (también por su contenido) y preguntas de PC y exámenes.') +
    `<section class="band"><div class="in">
      <form class="filtros" id="fBusq" role="search">
        <div class="campo ancho"><label for="bq">Palabras clave</label><input id="bq" type="search" value="${esc(q.q || '')}" placeholder="Ej.: plano inclinado, PC2, momento de inercia"></div>
        <div class="campo"><label for="bu">Unidad</label><select id="bu">${F1.opciones(d.unidades.map((u, i) => [u.id, `${i + 1}. ${u.nombre}`]), q.u, 'Todas')}</select></div>
        <div class="campo"><label for="bt">Tipo</label><select id="bt">${F1.opciones([['tema', 'Temas'], ['problema', 'Problemas'], ['simulacion', 'Laboratorio y simulaciones'], ['documento', 'Biblioteca'], ['evaluacion', 'Evaluaciones'], ['pregunta', 'Preguntas de PC y exámenes']], q.t, 'Todos')}</select></div>
        <div class="campo"><label for="bm">Tipo de material</label><select id="bm">${F1.opciones(d.categorias.tiposMaterial, q.m, 'Cualquiera')}</select></div>
        <div class="campo"><label for="bn">Dificultad</label><select id="bn">${F1.opciones(d.categorias.niveles, q.n, 'Cualquiera')}</select></div>
      </form>
      <div id="resBusq" aria-live="polite"></div>
    </div></section>`;
  };
  V.buscar.montar = async (raiz, _, q) => {
    const correr = () => {
      const f = { q: F1.qs('#bq', raiz).value, u: F1.qs('#bu', raiz).value, t: F1.qs('#bt', raiz).value, m: F1.qs('#bm', raiz).value, n: F1.qs('#bn', raiz).value };
      const params = new URLSearchParams(Object.entries(f).filter(([, v]) => v));
      history.replaceState(null, '', '#/buscar?' + params.toString());
      F1.qs('#resBusq', raiz).innerHTML = resultadosHTML(F1.buscar(f), f);
    };
    F1.qs('#fBusq', raiz).addEventListener('input', F1.debounce(correr, 160));
    F1.qs('#fBusq', raiz).addEventListener('change', correr);
    F1.qs('#fBusq', raiz).onsubmit = e => { e.preventDefault(); correr(); };
    if (!F1.indiceTexto.listo) { F1.qs('#resBusq', raiz).innerHTML = '<p class="muted">Preparando el índice de texto de los PDF…</p>'; await F1.cargarIndiceTexto(); }
    correr();
  };

  // Motor de búsqueda: puntúa coincidencias en títulos, descripciones y texto de los PDF.
  F1.buscar = function (f) {
    const DBx = DB(), d = DBx.d;
    const terms = F1.norm(f.q || '').split(/\s+/).filter(w => w.length > 1);
    const puntua = (campos) => {
      if (!terms.length) return 1;
      let p = 0;
      for (const w of terms) {
        let hit = false;
        campos.forEach(([txt, peso]) => { if (F1.norm(txt).includes(w)) { p += peso; hit = true; } });
        if (!hit) return 0;
      }
      return p;
    };
    const res = [];
    const quiere = t => !f.t || f.t === t;
    const deUnidad = uid => !f.u || uid === f.u;
    if (quiere('tema') && !f.m && !f.n) d.temas.filter(t => t.estado === 'publicado' && deUnidad(t.unidad)).forEach(t => {
      const p = puntua([[t.titulo, 5], [t.resumen, 2], [t.explicacion.join(' '), 1], [t.formulas.map(x => x.desc + ' ' + x.simbolos.map(s => s[1]).join(' ')).join(' '), 1], [t.errores.join(' '), 1]]);
      if (p) res.push({ tipo: 'tema', p, titulo: t.titulo, desc: t.resumen, href: '#/temas/' + t.id, unidad: t.unidad });
    });
    if (quiere('problema') && !f.m) DBx.problemasPub().filter(x => deUnidad(DBx.unidadDeTema(x.tema)) && (!f.n || x.nivel === f.n)).forEach(x => {
      const p = puntua([[x.titulo, 5], [x.enunciado, 2], [(x.etiquetas || []).join(' '), 3], [DBx.tema(x.tema)?.titulo || '', 2]]);
      if (p) res.push({ tipo: 'problema', p, titulo: x.titulo, desc: x.enunciado.replace(/\$/g, ''), href: '#/problemas/' + x.id, unidad: DBx.unidadDeTema(x.tema), nivel: x.nivel });
    });
    if (quiere('simulacion') && !f.m && !f.n) {
      (F1.LABS || []).filter(l => deUnidad(l.unidad)).forEach(l => {
        const p = puntua([[l.titulo, 5], [l.resumen, 2], [l.objetivo, 1], ['laboratorio experiencia', 1], [l.temas.map(t => DBx.tema(t)?.titulo).join(' '), 1]]);
        if (p) res.push({ tipo: 'laboratorio', p: p + 0.5, titulo: l.titulo, desc: l.resumen, href: '#/laboratorio/' + l.id, unidad: l.unidad });
      });
      d.simulaciones.filter(s => deUnidad(s.unidad)).forEach(s => {
        const p = puntua([[s.titulo, 5], [s.resumen, 2], [s.temas.map(t => DBx.tema(t)?.titulo).join(' '), 1]]);
        if (p) res.push({ tipo: 'simulacion', p, titulo: s.titulo, desc: s.resumen, href: '#/simulaciones/' + s.id, unidad: s.unidad });
      });
    }
    if (quiere('documento') && !f.n) DBx.docsVisibles().filter(x => (!f.m || x.tipo === f.m) && (!f.u || x.unidad === f.u || (x.capitulos || []).some(c => c.unidad === f.u))).forEach(x => {
      let p = puntua([[x.titulo, 5], [x.autor, 2], [x.descripcion, 2], [x.tipo, 1], [(x.capitulos || []).map(c => c.titulo).join(' '), 2]]);
      let extracto = null;
      const paginas = F1.indiceTexto.mapa.get(x.id) || [];
      if (terms.length) {
        for (let i = 0; i < paginas.length; i++) {
          const n = F1.norm(paginas[i]);
          if (terms.every(w => n.includes(w))) { extracto = { pagina: i + 1, texto: fragmento(paginas[i], terms) }; if (!p) p = 1; break; }
        }
      }
      if (p) res.push({ tipo: 'documento', p, titulo: x.titulo, desc: x.descripcion, href: '#/biblioteca/' + x.id + (extracto ? '?p=' + extracto.pagina : ''), extracto, formato: x.formato, unidad: x.unidad });
    });
    if (quiere('pregunta') && !f.m) DBx.evalsVisibles().filter(e => !f.n || e.dificultad === f.n).forEach(e => (e.preguntas || []).forEach(q => {
      if (f.u && DBx.unidadDeTema(q.tema) !== f.u) return;
      if (!terms.length && !f.t && !f.u) return;
      const p = puntua([[q.extracto || '', 3], [DBx.tema(q.tema)?.titulo || '', 2], [`${e.codigo} ${e.ciclo} ${e.tipo} pregunta`, 1]]);
      if (p) res.push({ tipo: 'pregunta', p, titulo: `${e.codigo} ${e.ciclo} · Pregunta ${q.n}`, desc: q.extracto, href: F1.urlPregunta(e, q), unidad: DBx.unidadDeTema(q.tema), nivel: e.dificultad });
    }));
    if (quiere('evaluacion') && !f.m) DBx.evalsVisibles().filter(e => (!f.n || e.dificultad === f.n) && (!f.u || e.temas.some(t => DBx.unidadDeTema(t) === f.u))).forEach(e => {
      let p = puntua([[e.codigo, 6], [e.nombre, 4], [e.ciclo, 3], [e.tipo, 2], [e.etiquetas.join(' '), 3], [e.temas.map(t => DBx.tema(t)?.titulo).join(' '), 2]]);
      let extracto = null;
      const paginas = F1.indiceTexto.mapa.get(e.id + ':enunciado') || [];
      if (terms.length) paginas.forEach((pg, i) => { if (!extracto && terms.every(w => F1.norm(pg).includes(w))) extracto = { pagina: i + 1, texto: fragmento(pg, terms) }; });
      if (!p && extracto) p = 1;
      if (p) res.push({ tipo: 'evaluacion', p, titulo: `${e.codigo} · ${e.nombre}`, desc: `${e.tipo} · ciclo ${e.ciclo} · ${F1.fechaCorta(e.fecha)}`, href: '#/evaluaciones?id=' + e.id, extracto, nivel: e.dificultad });
    });
    return res.sort((a, b) => b.p - a.p);
  };
  function fragmento(texto, terms) {
    const n = F1.norm(texto);
    const i = Math.max(0, n.indexOf(terms[0]) - 60);
    let frag = texto.slice(i, i + 180);
    let html = esc((i > 0 ? '…' : '') + frag + '…');
    for (const w of terms) {
      const nf = F1.norm(html);
      const k = nf.indexOf(w);
      if (k >= 0) html = html.slice(0, k) + '<mark>' + html.slice(k, k + w.length) + '</mark>' + html.slice(k + w.length);
    }
    return html;
  }
  const NOMBRE_TIPO = { tema: 'Tema', problema: 'Problema', simulacion: 'Simulación', laboratorio: 'Laboratorio', documento: 'Biblioteca', evaluacion: 'Evaluación', pregunta: 'Pregunta de evaluación' };
  function resultadosHTML(res, f) {
    if (!f.q && !f.u && !f.t && !f.m && !f.n) return '<p class="vacio">Escribe una palabra clave o elige un filtro para empezar.</p>';
    if (!res.length) return `<p class="vacio">No encontramos resultados${f.q ? ` para «${esc(f.q)}»` : ''}. Prueba con otra palabra o quita filtros.</p>`;
    return `<p class="res-cuenta">${res.length} resultado${res.length === 1 ? '' : 's'}</p><div class="lista">${res.map(r => `<a class="tarjeta prob-item" href="${r.href}">
      <span><span class="chips" style="margin-bottom:6px"><span class="chip unidad">${NOMBRE_TIPO[r.tipo]}</span>${r.formato && r.formato !== 'pdf' ? `<span class="chip">${esc(F1.FORMATOS[r.formato]?.nombre || r.formato)}</span>` : ''}${r.nivel ? chipNivel(r.nivel) : ''}${r.unidad ? `<span class="chip">Unidad ${DB().nUnidad(r.unidad)}</span>` : ''}</span>
      <h3>${esc(r.titulo)}</h3><p>${esc(r.desc || '')}</p>${r.extracto ? `<div class="coincide">Coincidencia en ${r.formato === 'pptx' ? 'la diapositiva' : 'la página'} ${r.extracto.pagina}: ${r.extracto.texto}</div>` : ''}</span>
      <span aria-hidden="true">→</span></a>`).join('')}</div>`;
  }

  /* ---------------- acceso para el equipo docente (simulado) ---------------- */
  V.ingresar = () => {
    const u = F1.sesion.usuario();
    const cuentas = DB().d.usuarios.filter(x => x.activo);
    const porRol = r => cuentas.find(x => x.rol === r);
    const tarjeta = (rol, titulo, lista) => {
      const c = porRol(rol);
      return `<div class="tarjeta rol"><h3>${titulo}</h3><ul>${lista.map(l => `<li>${l}</li>`).join('')}</ul>
        ${c ? `<button class="btn pri" data-entrar="${c.id}">Entrar como ${esc(c.nombre)}</button>` : '<p class="muted peq">No hay cuentas activas con este rol.</p>'}</div>`;
    };
    return F1.cabecera('Acceso para docentes', 'Los estudiantes no necesitan cuenta: el laboratorio, la biblioteca y las evaluaciones están abiertos. Este acceso es solo para quienes actualizan la página.') +
    `<section class="band"><div class="in ingreso">
      ${u ? `<div class="alerta">Sesión iniciada como <b>${esc(u.nombre)}</b> (${esc(F1.ROLES.find(r => r[0] === u.rol)?.[1] || u.rol)}). <button class="btn peq" id="salir">Cerrar sesión</button></div>` : ''}
      <div class="alerta">En este prototipo el ingreso está simulado: elige una cuenta de ejemplo. En producción se usará el correo institucional mediante inicio de sesión único (SSO), sin contraseñas guardadas en esta página.</div>
      <div class="roles">
        ${tarjeta('colaborador', 'Colaborador', ['Sube materiales y evaluaciones como borrador', 'Crea problemas y edita temas', 'Un docente revisa y publica lo que prepara'])}
        ${tarjeta('docente', 'Docente o editor', ['Publica, archiva y elimina materiales', 'Gestiona evaluaciones, avisos y reportes', 'Revisa estadísticas de uso'])}
        ${tarjeta('admin', 'Administrador', ['Gestiona cuentas del equipo y roles', 'Define permisos y categorías', 'Configura el curso y exporta los datos'])}
      </div>
      <p class="peq muted" style="margin-top:18px">¿Eres estudiante? No necesitas entrar aquí: vuelve al <a href="#/">inicio</a>. Tu avance se guarda en este navegador.</p>
    </div></section>`;
  };
  V.ingresar.montar = raiz => {
    F1.qsa('[data-entrar]', raiz).forEach(b => b.onclick = () => {
      F1.sesion.entrar(b.dataset.entrar);
      const u = F1.sesion.usuario();
      F1.toast(`Sesión iniciada: ${u.nombre}.`);
      location.hash = u.rol === 'admin' ? '#/admin' : '#/panel';
    });
    const s = F1.qs('#salir', raiz); if (s) s.onclick = () => { F1.sesion.salir(); F1.toast('Sesión cerrada.'); F1.render(); };
  };

  /* ---------------- ayuda ---------------- */
  V.ayuda = () => F1.cabecera('Cómo usar esta página', 'Una guía rápida para estudiantes y docentes.') +
    `<section class="band"><div class="in rejilla">
      <div class="tarjeta"><h3>Para estudiar un tema</h3><p>Entra a <a href="#/temas">Temas</a>, lee los objetivos y la explicación, revisa las fórmulas con sus símbolos y unidades, y termina con el ejemplo resuelto y los errores comunes.</p></div>
      <div class="tarjeta"><h3>Para practicar</h3><p>En <a href="#/problemas">Problemas</a> intenta primero y verifica tu respuesta numérica. Pide pistas una a una; la solución completa queda oculta hasta que decidas verla.</p></div>
      <div class="tarjeta"><h3>Para experimentar</h3><p>En el <a href="#/laboratorio">laboratorio virtual</a> toma datos, completa la tabla y obtén tu resultado con incertidumbre. En las simulaciones cambia una variable a la vez; «Restablecer valores» vuelve al inicio.</p></div>
      <div class="tarjeta"><h3>Sin cuenta</h3><p>Todo está abierto: no necesitas registrarte. Tu avance, tus favoritos y tus datos de laboratorio se guardan solo en este navegador; en <a href="#/mi-avance">Mi avance</a> puedes ver qué se guarda, descargarlo o borrarlo.</p></div>
      <div class="tarjeta"><h3>Para docentes</h3><p>Con el <a href="#/ingresar">acceso para docentes</a> se suben materiales (PDF, PowerPoint, Word), se crean problemas, se editan temas y se publican evaluaciones y avisos.</p></div>
      <div class="tarjeta"><h3>Precisión de los resultados</h3><p>Usamos g = 9.81 m/s² y mostramos tres cifras significativas: los datos de los problemas no justifican más precisión.</p></div>
    </div></section>
    <section class="band" style="padding-top:0" id="autores" aria-labelledby="autoresTit"><div class="in">
      <div class="sec-tit"><h2 id="autoresTit">Autores de la página</h2></div>
      <ul class="autores">${(F1.AUTORES || []).map(n => `<li>${esc(n)}</li>`).join('')}</ul>
    </div></section>`;

  V.noEncontrado = () => F1.cabecera('No encontramos esta página', 'Puede que el contenido se haya movido o ya no esté publicado.') + `<section class="band"><div class="in"><a class="btn pri" href="#/">Volver al inicio</a></div></section>`;
  V.sinPermiso = (txt = 'Esta sección es para el equipo docente.', login = true) => F1.cabecera('Acceso restringido', esc(txt)) +
    `<section class="band"><div class="in"><div class="bloqueo">${F1.ico.candado}<span>${esc(txt)}</span></div><p style="margin-top:16px" class="acciones"><a class="btn pri" href="#/">Volver al inicio</a>${login ? '<a class="btn" href="#/ingresar">Acceso para docentes</a>' : ''}</p></div></section>`;
}
