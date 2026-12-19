/* Arranque, enrutador por hash y cabecera (menú de usuario, navegación, búsqueda). */
{
  const F1 = window.F1;
  const V = F1.vistas;
  const { esc } = F1;

  // [patrón, vista, nombres de parámetros, sección del menú]
  const RUTAS = [
    [/^$/, 'inicio', [], ''],
    [/^temas$/, 'temas', [], 'temas'],
    [/^temas\/([^/]+)$/, 'tema', ['id'], 'temas'],
    [/^laboratorio$/, 'laboratorio', [], 'laboratorio'],
    [/^laboratorio\/([^/]+)$/, 'experiencia', ['id'], 'laboratorio'],
    [/^simulaciones$/, 'laboratorio', [], 'laboratorio'],
    [/^simulaciones\/([^/]+)$/, 'simulacion', ['id'], 'laboratorio'],
    [/^problemas$/, 'problemas', [], 'problemas'],
    [/^problemas\/([^/]+)$/, 'problema', ['id'], 'problemas'],
    [/^practica$/, 'practica', [], 'problemas'],
    [/^biblioteca$/, 'biblioteca', [], 'biblioteca'],
    [/^biblioteca\/([^/]+)$/, 'documento', ['id'], 'biblioteca'],
    [/^evaluaciones$/, 'evaluaciones', [], 'evaluaciones'],
    [/^evaluaciones\/([^/]+)\/(enunciado|solucion)$/, 'evaluacionArchivo', ['id', 'archivo'], 'evaluaciones'],
    [/^avisos$/, 'avisos', [], 'avisos'],
    [/^curso$/, 'curso', [], 'curso'],
    [/^buscar$/, 'buscar', [], ''],
    [/^ingresar$/, 'ingresar', [], ''],
    [/^mi-avance$/, 'miAvance', [], 'mi-avance'],
    [/^panel(?:\/([^/]+))?$/, 'panel', ['tab'], ''],
    [/^admin(?:\/([^/]+))?$/, 'admin', ['tab'], ''],
    [/^ayuda$/, 'ayuda', [], ''],
  ];

  // Funciones de limpieza de la vista actual (animaciones, visores, URLs temporales).
  let limpiezas = [];
  F1.alSalir = fn => limpiezas.push(fn);
  const limpiar = () => { limpiezas.forEach(fn => { try { fn(); } catch (e) { console.error(e); } }); limpiezas = []; };

  function leerHash() {
    let h = location.hash.replace(/^#\/?/, '');
    let ancla = '';
    const iA = h.indexOf('#'); if (iA >= 0) { ancla = h.slice(iA + 1); h = h.slice(0, iA); }
    let consulta = '';
    const iQ = h.indexOf('?'); if (iQ >= 0) { consulta = h.slice(iQ + 1); h = h.slice(0, iQ); }
    const q = {};
    new URLSearchParams(consulta).forEach((v, k) => { q[k] = v; });
    return { ruta: h.replace(/\/+$/, ''), q, ancla, clave: h + '?' + consulta };
  }

  let rutaAnterior = null;
  F1.render = function () {
    const { ruta, q, ancla, clave } = leerHash();
    const main = document.getElementById('principal');
    let vista = 'noEncontrado', params = {}, sec = '';
    for (const [re, v, nombres, s] of RUTAS) {
      const m = ruta.match(re);
      if (m) { vista = v; sec = s; nombres.forEach((n, i) => { if (m[i + 1] != null) params[n] = decodeURIComponent(m[i + 1]); }); break; }
    }
    limpiar();
    const nueva = clave !== rutaAnterior;
    const scroll = window.scrollY;
    try {
      main.innerHTML = V[vista](params, q);
      V[vista].montar?.(main, params, q);
    } catch (e) {
      console.error(e);
      main.innerHTML = F1.cabecera('Algo salió mal', 'No se pudo mostrar esta página. Vuelve a intentarlo; si el problema continúa, avisa al equipo docente.') +
        `<section class="band"><div class="in"><pre class="alerta error" style="white-space:pre-wrap">${esc(e.message)}</pre><a class="btn pri" href="#/">Volver al inicio</a></div></section>`;
    }
    cabecera(sec, ruta);
    const h1 = main.querySelector('h1');
    document.title = (h1 && vista !== 'inicio' ? h1.textContent.trim() + ' · ' : '') + `${F1.DB.d.config.curso} FIIS`;
    if (ancla) { const el = document.getElementById(ancla); if (el) { el.scrollIntoView(); el.focus?.({ preventScroll: true }); } }
    else if (nueva) { window.scrollTo(0, 0); main.focus({ preventScroll: true }); }
    else window.scrollTo(0, scroll);
    rutaAnterior = clave;
  };

  /* ---------------- cabecera ---------------- */
  const nav = document.getElementById('nav'), menuBtn = document.getElementById('menuBtn');
  function cabecera(sec, ruta) {
    F1.qsa('a[data-sec]').forEach(a => { if (a.dataset.sec === sec) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    nav.classList.remove('abierto'); menuBtn.setAttribute('aria-expanded', 'false');
    document.getElementById('avisoDemo').hidden = !F1.DB.d.config.mostrarAvisoDemo;
    const q = document.getElementById('cabQ'); if (ruta !== 'buscar') q.value = '';
    usuario();
  }
  menuBtn.onclick = () => { const a = nav.classList.toggle('abierto'); menuBtn.setAttribute('aria-expanded', String(a)); };

  function usuario() {
    const el = document.getElementById('usuario');
    const u = F1.sesion.usuario();
    // Los estudiantes no inician sesión: «Mi avance» siempre está a mano; el acceso del equipo docente queda en el pie de página.
    if (!u) { el.innerHTML = `<a class="btn-ingresar" href="#/mi-avance" data-sec="mi-avance">${F1.ico.avance} <span>Mi avance</span></a>`; if (leerHash().ruta === 'mi-avance') F1.qs('a', el).setAttribute('aria-current', 'page'); return; }
    const ini = u.nombre.replace(/^(Prof\.|Dr\.|Dra\.|Ing\.)\s*/i, '').split(/\s+/).map(x => x[0]).slice(0, 2).join('').toUpperCase();
    const rol = F1.ROLES.find(r => r[0] === u.rol)?.[1] || u.rol;
    el.innerHTML = `<button class="btn-usuario" id="btnUsr" aria-expanded="false" aria-controls="menuUsr" aria-haspopup="true"><span class="av" aria-hidden="true">${esc(ini)}</span><span class="nom-usr"><b style="display:block;font-size:15px;line-height:1.1">${esc(u.nombre)}</b><small>${esc(rol)}</small></span></button>
      <div class="menu-usr" id="menuUsr">
        ${F1.sesion.esEditor() ? '<a href="#/panel">Panel docente</a>' : ''}
        <a href="#/mi-avance">Mi avance (en este navegador)</a>
        ${F1.sesion.esAdmin() ? '<a href="#/admin">Administración</a>' : ''}
        <a href="#/ingresar">Cambiar de cuenta</a><hr><button type="button" id="cerrarSesion">Cerrar sesión</button></div>`;
    const b = F1.qs('#btnUsr', el), m = F1.qs('#menuUsr', el);
    const abrir = v => { m.classList.toggle('abierto', v); b.setAttribute('aria-expanded', String(v)); };
    b.onclick = e => { e.stopPropagation(); abrir(!m.classList.contains('abierto')); };
    m.onclick = e => { if (e.target.closest('a')) abrir(false); };
    F1.qs('#cerrarSesion', el).onclick = () => {
      F1.sesion.salir(); F1.toast('Sesión cerrada. Todo el contenido sigue abierto.');
      if (/^(panel|admin)/.test(leerHash().ruta)) location.hash = '#/'; else F1.render();
    };
  }
  document.addEventListener('click', e => { const m = document.getElementById('menuUsr'); if (m && !e.target.closest('#usuario')) { m.classList.remove('abierto'); F1.qs('#btnUsr')?.setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const m = document.getElementById('menuUsr');
    if (m?.classList.contains('abierto')) { m.classList.remove('abierto'); F1.qs('#btnUsr').focus(); }
  });

  document.getElementById('cabBuscar').onsubmit = e => {
    e.preventDefault();
    const q = document.getElementById('cabQ').value.trim();
    location.hash = '#/buscar' + (q ? '?q=' + encodeURIComponent(q) : '');
  };

  /* ---------------- arranque ---------------- */
  F1.DB.init();
  const pieAutores = document.getElementById('pieAutores');
  if (pieAutores) pieAutores.innerHTML = (F1.AUTORES || []).map(n => `<li>${F1.esc(n)}</li>`).join('');
  window.addEventListener('hashchange', F1.render);
  // Si otra pestaña cambia los datos o la sesión, se vuelve a dibujar la vista actual.
  window.addEventListener('storage', e => { if (e.key === 'f1.datos') F1.DB.init(); if (e.key && e.key.startsWith('f1.')) F1.render(); });
  F1.render();
}
