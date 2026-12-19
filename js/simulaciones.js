/* Simulaciones interactivas (canvas). Cada simulación:
   - tiene controles con unidades visibles y un botón para restaurar los valores iniciales;
   - muestra resultados con 3 cifras significativas (los datos y g = 9.81 m/s² no justifican más);
   - explica qué observar y bajo qué supuestos vale el modelo. */
{
  const F1 = window.F1;
  const G = 9.81;
  const sig = (x, n = 3) => F1.sig(x, n);

  /* ---------------- utilidades comunes ---------------- */
  function paleta() {
    const p = document.createElement('span');
    document.body.appendChild(p);
    const out = {};
    const vars = { ink: '--tinta', ink2: '--tinta-2', g: '--guinda', az: '--azul', oro: '--oro', ve: '--verde', lin: '--linea', sup: '--crema-2', pap: '--papel', crema: '--crema' };
    for (const [k, v] of Object.entries(vars)) { p.style.color = `var(${v})`; out[k] = getComputedStyle(p).color; }
    p.remove();
    return out;
  }
  const alfa = (rgb, a) => rgb.replace('rgb(', 'rgba(').replace(')', `, ${a})`);
  function pasoBonito(rango, n = 6) {
    const bruto = rango / n, e = 10 ** Math.floor(Math.log10(bruto)), f = bruto / e;
    return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * e;
  }
  const fmtEje = x => (Math.abs(x) < 1e-9 ? '0' : +x.toPrecision(4) + '');
  function flechaC(ctx, x1, y1, x2, y2, color, w = 2.5) {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return;
    const a = Math.atan2(y2 - y1, x2 - x1), cab = Math.min(11, L * 0.45);
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - cab * Math.cos(a), y2 - cab * Math.sin(a)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - cab * Math.cos(a) + cab * 0.5 * Math.sin(a), y2 - cab * Math.sin(a) - cab * 0.5 * Math.cos(a));
    ctx.lineTo(x2 - cab * Math.cos(a) - cab * 0.5 * Math.sin(a), y2 - cab * Math.sin(a) + cab * 0.5 * Math.cos(a));
    ctx.closePath(); ctx.fill();
  }
  const fuenteTxt = (s = 13) => `${s}px "Source Sans 3", system-ui, sans-serif`;
  const fuenteMat = (s = 16) => `italic ${s}px "STIX Two Text", "Cambria Math", serif`;
  function texto(ctx, s, x, y, color, opts = {}) {
    ctx.font = opts.mat ? fuenteMat(opts.size || 16) : fuenteTxt(opts.size || 13);
    ctx.fillStyle = color; ctx.textAlign = opts.align || 'left'; ctx.textBaseline = opts.base || 'alphabetic';
    if (opts.fondo) {
      const w = ctx.measureText(s).width, h = (opts.size || 13) + 4;
      const x0 = opts.align === 'center' ? x - w / 2 : opts.align === 'right' ? x - w : x;
      ctx.fillStyle = opts.fondo; ctx.fillRect(x0 - 3, y - h + 3, w + 6, h); ctx.fillStyle = color;
    }
    ctx.fillText(s, x, y);
  }

  // Controles deslizantes con caja numérica sincronizada y unidad visible.
  function controlesHTML(defs) {
    return defs.map(d => `<div class="ctrl">
      <div class="et"><label for="r-${d.id}">${d.et}</label><output id="o-${d.id}" for="r-${d.id}"></output></div>
      <div class="par"><input type="range" id="r-${d.id}" min="${d.min}" max="${d.max}" step="${d.paso}" value="${d.v}">
      <input type="number" id="n-${d.id}" min="${d.min}" max="${d.max}" step="${d.paso}" value="${d.v}" aria-label="${F1.esc(d.nombre)} en ${F1.esc(d.u || 'unidades')}"></div></div>`).join('');
  }
  function enlazarControles(raiz, defs, vals, alCambiar) {
    for (const d of defs) {
      const r = F1.qs('#r-' + d.id, raiz), n = F1.qs('#n-' + d.id, raiz), o = F1.qs('#o-' + d.id, raiz);
      const pintar = () => { o.innerHTML = `${vals[d.id]}${d.u ? '&nbsp;' + F1.u(d.u) : ''}`; };
      const fijar = (v, desde) => {
        v = Math.min(d.max, Math.max(d.min, v));
        vals[d.id] = +v.toFixed(4);
        if (desde !== r) r.value = vals[d.id];
        if (desde !== n) n.value = vals[d.id];
        pintar(); alCambiar(d.id);
      };
      r.addEventListener('input', () => fijar(+r.value, r));
      n.addEventListener('change', () => { const v = parseFloat(String(n.value).replace(',', '.')); if (isFinite(v)) fijar(v, n); else n.value = vals[d.id]; });
      d.fijar = v => fijar(v);
      pintar();
    }
  }
  const lectura = (id, nombre) => `<div class="lectura"><small>${nombre}</small><b id="${id}">—</b></div>`;
  const ponerLectura = (raiz, id, valor, unidad) => { const el = F1.qs('#' + id, raiz); if (el) el.innerHTML = `${valor}${unidad ? `<span>${F1.u(unidad)}</span>` : ''}`; };

  // Lienzo con alta densidad de píxeles y redibujo al cambiar de tamaño.
  function crearLienzo(canvas, proporcion, dibujar) {
    const ctx = canvas.getContext('2d');
    const estado = { W: 0, H: 0, ctx };
    const ajustar = () => {
      const w = canvas.clientWidth || 600;
      const r = typeof proporcion === 'function' ? proporcion(w) : proporcion;
      const h = Math.round(w * r);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      estado.W = w; estado.H = h;
      dibujar();
    };
    const ro = new ResizeObserver(() => { if (canvas.clientWidth !== estado.W) ajustar(); });
    ro.observe(canvas);
    estado.ro = ro;
    // Tamaño correcto desde el primer cuadro (tras terminar de montar la simulación).
    queueMicrotask(() => { if (canvas.isConnected && canvas.clientWidth && !estado.W) ajustar(); });
    return estado;
  }

  function bucle(paso) {
    let id = 0, activo = false, t0 = 0;
    const tick = now => { if (!activo) return; const seguir = paso((now - t0) / 1000); if (seguir === false) { activo = false; return; } id = requestAnimationFrame(tick); };
    return {
      iniciar(offset = 0) { cancelAnimationFrame(id); activo = true; t0 = performance.now() - offset * 1000; id = requestAnimationFrame(tick); },
      parar() { activo = false; cancelAnimationFrame(id); },
      get activo() { return activo; },
    };
  }

  function marco(sim, defsHTML, extra = {}) {
    return `<div class="sim">
      <div>
        <div class="lienzo"><canvas id="lienzo" aria-describedby="lecturas"></canvas></div>
        ${extra.debajoLienzo || ''}
        <div class="lecturas" id="lecturas" aria-live="polite">${extra.lecturas || ''}</div>
      </div>
      <div class="controles">
        <h3>Controles</h3>
        ${extra.antes || ''}${defsHTML}${extra.despues || ''}
        <div class="acciones" style="margin-top:6px">
          ${extra.botones || ''}
          <button class="btn" id="restablecer" type="button">${F1.ico.reiniciar} Restablecer valores</button>
        </div>
        <p id="avisoSim" class="aviso-sim" role="alert"></p>
      </div>
    </div>`;
  }

  const SIMS = {};

  /* =====================================================================
     1. Movimiento parabólico
     ===================================================================== */
  SIMS.parabolico = {
    guia: {
      intro: 'Un proyectil lanzado cerca de la superficie terrestre sigue una parábola: avanza con velocidad horizontal constante mientras su velocidad vertical cambia a razón de g. Cambia la rapidez, el ángulo y la altura de lanzamiento y compara las trayectorias.',
      observar: [
        'Con altura inicial 0, el alcance es máximo a 45° y dos ángulos complementarios (por ejemplo 30° y 60°) dan el mismo alcance.',
        'Si lanzas desde una altura, el ángulo de alcance máximo es menor que 45°: revisa el valor que indica la simulación.',
        'Duplicar v₀ cuadruplica el alcance y la altura máxima cuando h₀ = 0 (ambos son proporcionales a v₀²).',
        'En el punto más alto la velocidad no es cero: solo se anula su componente vertical.',
      ],
      modelo: ['Sin resistencia del aire.', 'g = 9.81 m/s², constante y vertical.', 'El proyectil se trata como partícula; el suelo es horizontal (y = 0).'],
      formulas: ['x = v_0 cos \\theta \\, t', 'y = h_0 + v_0 sen \\theta \\, t - \\frac{1}{2} g t^2'],
    },
    defs: [
      { id: 'v0', nombre: 'Rapidez inicial', et: 'Rapidez inicial, <span class="m"><i>v</i><sub>0</sub></span>', u: 'm/s', min: 1, max: 40, paso: 0.5, v: 15 },
      { id: 'th', nombre: 'Ángulo de lanzamiento', et: 'Ángulo, <span class="m"><i>θ</i></span>', u: '°', min: 0, max: 90, paso: 1, v: 35 },
      { id: 'h0', nombre: 'Altura inicial', et: 'Altura inicial, <span class="m"><i>h</i><sub>0</sub></span>', u: 'm', min: 0, max: 50, paso: 0.5, v: 20 },
    ],
    montar(raiz) {
      const defs = this.defs.map(d => ({ ...d }));
      const vals = Object.fromEntries(defs.map(d => [d.id, d.v]));
      raiz.innerHTML = marco(this, controlesHTML(defs), {
        lecturas: lectura('lR', 'Alcance, R') + lectura('lH', 'Altura máxima, H') + lectura('lT', 'Tiempo de vuelo, T') + lectura('lV', 'Rapidez al llegar'),
        despues: `<label class="check"><input type="checkbox" id="conservar" checked> Conservar trayectorias lanzadas para comparar</label>
                  <label class="check"><input type="checkbox" id="vectores" checked> Mostrar vector velocidad y componentes</label>
                  <p class="peq muted" id="optimo"></p>`,
        botones: `<button class="btn pri" id="lanzar" type="button">${F1.ico.play} Lanzar</button><button class="btn" id="borrar" type="button">Borrar comparación</button>`,
      });
      const canvas = F1.qs('#lienzo', raiz);
      let col = paleta();
      let anteriores = [];
      let ta = null; // tiempo de la animación (null = sin bola)
      const calc = (v0, thDeg, h0) => {
        const th = thDeg * Math.PI / 180, vx = v0 * Math.cos(th), vy = v0 * Math.sin(th);
        const T = (vy + Math.sqrt(vy * vy + 2 * G * h0)) / G;
        const H = vy > 0 ? h0 + vy * vy / (2 * G) : h0;
        const tH = vy > 0 ? vy / G : 0;
        return { v0, th, thDeg, h0, vx, vy, T, R: vx * T, H, tH, vf: Math.hypot(vx, vy - G * T) };
      };
      const actual = () => calc(vals.v0, vals.th, vals.h0);
      const lz = crearLienzo(canvas, w => (w < 560 ? 0.78 : 0.6), dibujar);

      function dibujar() {
        const { ctx, W, H } = lz; if (!W) return;
        const c = actual();
        const todas = [c, ...anteriores];
        let xmax = Math.max(10, ...todas.map(t => t.R)) * 1.1;
        let ymax = Math.max(5, ...todas.map(t => t.H)) * 1.18;
        const xmin = -Math.max(0.06 * xmax, 1);
        const pad = { l: 46, r: 14, t: 14, b: 34 };
        const sc = Math.min((W - pad.l - pad.r) / (xmax - xmin), (H - pad.t - pad.b) / ymax);
        // ajustar el rango visible a la escala igual en x e y
        xmax = xmin + (W - pad.l - pad.r) / sc; ymax = (H - pad.t - pad.b) / sc;
        const X = x => pad.l + (x - xmin) * sc, Y = y => H - pad.b - y * sc;
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = col.pap; ctx.fillRect(0, 0, W, H);
        // cuadrícula
        const paso = pasoBonito(Math.max(xmax - xmin, ymax), 7);
        ctx.lineWidth = 1; ctx.strokeStyle = col.lin;
        for (let x = 0; x <= xmax; x += paso) { ctx.beginPath(); ctx.moveTo(X(x), Y(0)); ctx.lineTo(X(x), pad.t); ctx.stroke(); texto(ctx, fmtEje(x), X(x), H - pad.b + 16, col.ink2, { align: 'center', size: 12 }); }
        for (let y = paso; y <= ymax; y += paso) { ctx.beginPath(); ctx.moveTo(X(0), Y(y)); ctx.lineTo(W - pad.r, Y(y)); ctx.stroke(); texto(ctx, fmtEje(y), pad.l - 6, Y(y) + 4, col.ink2, { align: 'right', size: 12 }); }
        texto(ctx, 'x (m)', W - pad.r, H - 4, col.ink2, { align: 'right', size: 12 });
        texto(ctx, 'y (m)', 4, pad.t + 10, col.ink2, { size: 12 });
        // suelo y plataforma
        ctx.fillStyle = col.sup; ctx.fillRect(X(xmin), Y(c.h0), X(0) - X(xmin), Y(0) - Y(c.h0));
        ctx.strokeStyle = col.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(xmin), Y(0)); ctx.lineTo(W - pad.r, Y(0)); ctx.stroke();
        if (c.h0 > 0) { ctx.beginPath(); ctx.moveTo(X(xmin), Y(c.h0)); ctx.lineTo(X(0), Y(c.h0)); ctx.lineTo(X(0), Y(0)); ctx.stroke(); }
        // trayectorias anteriores
        const trazar = (t, color, ancho, guion) => {
          ctx.strokeStyle = color; ctx.lineWidth = ancho; ctx.setLineDash(guion || []);
          ctx.beginPath();
          for (let i = 0; i <= 80; i++) { const tt = t.T * i / 80; const x = t.vx * tt, y = t.h0 + t.vy * tt - G * tt * tt / 2; i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y)); }
          ctx.stroke(); ctx.setLineDash([]);
        };
        anteriores.forEach((t, k) => {
          trazar(t, alfa(col.ink2, 0.45), 1.6, [5, 5]);
          { const der = X(t.R) + 110 < W; texto(ctx, `${sig(t.v0)} m/s, ${t.thDeg}°`, der ? X(t.R) + 8 : X(t.R) - 8, Y(0) - 30 - 16 * (k % 3), col.ink2, { align: der ? 'left' : 'right', size: 11, fondo: alfa(col.pap, 0.85) }); }
        });
        trazar(c, col.oro, 2.8);
        // altura máxima y alcance
        if (c.vy > 0) {
          const xa = c.vx * c.tH;
          ctx.setLineDash([4, 4]); ctx.strokeStyle = col.ink2; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(X(xa), Y(c.H)); ctx.lineTo(X(xa), Y(0)); ctx.stroke(); ctx.setLineDash([]);
          texto(ctx, `H = ${sig(c.H)} m`, X(xa) + 6, Y(c.H) - 8, col.ink, { size: 13, fondo: alfa(col.pap, 0.85) });
        }
        ctx.fillStyle = col.g; ctx.beginPath(); ctx.arc(X(c.R), Y(0), 5, 0, 7); ctx.fill();
        { const der = X(c.R) + 92 < W; texto(ctx, `R = ${sig(c.R)} m`, der ? X(c.R) + 10 : X(c.R) - 10, Y(0) - 10, col.g, { align: der ? 'left' : 'right', size: 13, fondo: alfa(col.pap, 0.85) }); }
        // ángulo de lanzamiento
        ctx.strokeStyle = col.ink2; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(X(0), Y(c.h0), 26, -c.th, 0); ctx.stroke();
        // proyectil y vectores
        const tb = ta == null ? 0 : ta;
        const xb = c.vx * tb, yb = c.h0 + c.vy * tb - G * tb * tb / 2, vyb = c.vy - G * tb;
        if (F1.qs('#vectores', raiz).checked) {
          const k = 60 / Math.max(c.v0, 1);
          ctx.setLineDash([4, 3]);
          flechaC(ctx, X(xb), Y(yb), X(xb) + c.vx * k, Y(yb), alfa(col.az, 0.7), 1.6);
          flechaC(ctx, X(xb), Y(yb), X(xb), Y(yb) - vyb * k, alfa(col.az, 0.7), 1.6);
          ctx.setLineDash([]);
          flechaC(ctx, X(xb), Y(yb), X(xb) + c.vx * k, Y(yb) - vyb * k, col.az, 2.6);
          texto(ctx, 'v', X(xb) + c.vx * k + 5, Y(yb) - vyb * k, col.az, { mat: true, size: 17 });
        }
        ctx.fillStyle = col.g; ctx.beginPath(); ctx.arc(X(xb), Y(yb), 7, 0, 7); ctx.fill();
        if (ta != null) texto(ctx, `t = ${sig(tb)} s`, W - pad.r - 4, pad.t + 14, col.ink, { align: 'right', size: 14, fondo: alfa(col.pap, 0.9) });
      }

      function actualizar() {
        const c = actual();
        ponerLectura(raiz, 'lR', sig(c.R), 'm');
        ponerLectura(raiz, 'lH', sig(c.H), 'm');
        ponerLectura(raiz, 'lT', sig(c.T), 's');
        ponerLectura(raiz, 'lV', sig(c.vf), 'm/s');
        // ángulo de alcance máximo para estos v0 y h0 (búsqueda en pasos de 0.5°)
        let mejor = 0, Rm = -1;
        for (let a = 0; a <= 90; a += 0.5) { const r = calc(c.v0, a, c.h0).R; if (r > Rm + 1e-9) { Rm = r; mejor = a; } }
        F1.qs('#optimo', raiz).innerHTML = `Con estos valores de <span class="m"><i>v</i><sub>0</sub></span> y <span class="m"><i>h</i><sub>0</sub></span>, el alcance máximo se obtiene con θ ≈ ${Math.round(mejor)}° (R ≈ ${sig(Rm)} m).`;
        dibujar();
      }
      const anim = bucle(t => { const c = actual(); ta = Math.min(t, c.T); dibujar(); if (t >= c.T) return false; });
      enlazarControles(raiz, defs, vals, () => { anim.parar(); ta = null; actualizar(); });
      F1.qs('#lanzar', raiz).onclick = () => {
        const c = actual();
        if (F1.qs('#conservar', raiz).checked && !anteriores.some(t => t.v0 === c.v0 && t.thDeg === c.thDeg && t.h0 === c.h0)) anteriores = [...anteriores, c].slice(-5);
        anim.iniciar();
      };
      F1.qs('#borrar', raiz).onclick = () => { anteriores = []; dibujar(); };
      F1.qs('#vectores', raiz).onchange = dibujar;
      F1.qs('#restablecer', raiz).onclick = () => { anim.parar(); ta = null; anteriores = []; defs.forEach(d => d.fijar(d.v)); };
      const mq = matchMedia('(prefers-color-scheme: dark)'); const tema = () => { col = paleta(); dibujar(); }; mq.addEventListener('change', tema);
      actualizar();
      return () => { anim.parar(); lz.ro.disconnect(); mq.removeEventListener('change', tema); };
    }
  };

  /* =====================================================================
     2. Cinemática: gráficas x–t, v–t y a–t
     ===================================================================== */
  SIMS.cinematica = {
    guia: {
      intro: 'Un móvil se desplaza sobre una recta con aceleración constante. Elige su posición, velocidad y aceleración iniciales y recorre el tiempo para ver cómo se construyen las tres gráficas.',
      observar: [
        'La pendiente de la recta tangente a la gráfica x–t (línea punteada) es la velocidad en ese instante.',
        'La pendiente de la gráfica v–t es la aceleración, que aquí es constante.',
        'El área sombreada bajo la gráfica v–t es el desplazamiento: azul si es positivo, guinda si es negativo.',
        'Si v₀ y a tienen signos opuestos, el móvil frena, se detiene en t = −v₀/a y luego regresa: ahí la gráfica x–t tiene su vértice.',
      ],
      modelo: ['Movimiento en una dimensión con aceleración constante durante 10 s.', 'El signo indica el sentido respecto al eje x.'],
      formulas: ['x = x_0 + v_0 t + \\frac{1}{2} a t^2', 'v = v_0 + a t'],
    },
    defs: [
      { id: 'x0', nombre: 'Posición inicial', et: 'Posición inicial, <span class="m"><i>x</i><sub>0</sub></span>', u: 'm', min: -20, max: 20, paso: 1, v: -10 },
      { id: 'v0', nombre: 'Velocidad inicial', et: 'Velocidad inicial, <span class="m"><i>v</i><sub>0</sub></span>', u: 'm/s', min: -10, max: 10, paso: 0.5, v: 6 },
      { id: 'a', nombre: 'Aceleración', et: 'Aceleración, <span class="m"><i>a</i></span>', u: 'm/s^2', min: -4, max: 4, paso: 0.1, v: -1.2 },
    ],
    montar(raiz) {
      const defs = this.defs.map(d => ({ ...d }));
      const vals = Object.fromEntries(defs.map(d => [d.id, d.v]));
      const TF = 10;
      raiz.innerHTML = marco(this, controlesHTML(defs), {
        lecturas: lectura('lt', 'Tiempo') + lectura('lx', 'Posición, x') + lectura('lv', 'Velocidad, v') + lectura('ldx', 'Desplazamiento, Δx') + lectura('ld', 'Distancia recorrida'),
        antes: `<div class="ctrl"><div class="et"><label for="rt">Tiempo, <span class="m"><i>t</i></span></label><output id="ot"></output></div><input type="range" id="rt" min="0" max="${TF}" step="0.01" value="0"></div>`,
        botones: `<button class="btn pri" id="play" type="button">${F1.ico.play} Reproducir</button>`,
        despues: `<p class="peq muted" id="giro"></p>`,
      });
      const canvas = F1.qs('#lienzo', raiz);
      let col = paleta();
      let tc = 0;
      const x = t => vals.x0 + vals.v0 * t + 0.5 * vals.a * t * t;
      const v = t => vals.v0 + vals.a * t;
      const lz = crearLienzo(canvas, w => (w < 560 ? 1.25 : 0.92), dibujar);

      function grafica(ctx, top, alto, W, fn, nombre, unidad, color, extra) {
        const pad = { l: 52, r: 14 };
        const xs = [...Array(101)].map((_, i) => fn(TF * i / 100));
        let lo = Math.min(0, ...xs), hi = Math.max(0, ...xs);
        if (hi - lo < 1e-6) { hi += 1; lo -= 1; }
        const m = (hi - lo) * 0.12; lo -= m; hi += m;
        const T = t => pad.l + t / TF * (W - pad.l - pad.r), Y = y => top + alto - (y - lo) / (hi - lo) * alto;
        // ejes y cuadrícula
        ctx.strokeStyle = col.lin; ctx.lineWidth = 1;
        const paso = pasoBonito(hi - lo, 4);
        for (let y = Math.ceil(lo / paso) * paso; y <= hi; y += paso) { ctx.beginPath(); ctx.moveTo(pad.l, Y(y)); ctx.lineTo(W - pad.r, Y(y)); ctx.stroke(); texto(ctx, fmtEje(y), pad.l - 6, Y(y) + 4, col.ink2, { align: 'right', size: 11 }); }
        ctx.strokeStyle = col.ink2; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(pad.l, Y(0)); ctx.lineTo(W - pad.r, Y(0)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(pad.l, top); ctx.lineTo(pad.l, top + alto); ctx.stroke();
        texto(ctx, nombre, 6, top + 14, color, { mat: true, size: 17 });
        texto(ctx, `(${unidad})`, 6, top + 30, col.ink2, { size: 11 });
        if (extra) extra(ctx, T, Y);
        ctx.strokeStyle = color; ctx.lineWidth = 2.6; ctx.beginPath();
        xs.forEach((y, i) => { const px = T(TF * i / 100), py = Y(y); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }); ctx.stroke();
        ctx.fillStyle = color; ctx.beginPath(); ctx.arc(T(tc), Y(fn(tc)), 5.5, 0, 7); ctx.fill();
        return { T, Y };
      }

      function dibujar() {
        const { ctx, W, H } = lz; if (!W) return;
        ctx.clearRect(0, 0, W, H); ctx.fillStyle = col.pap; ctx.fillRect(0, 0, W, H);
        // pista
        const xsT = [...Array(101)].map((_, i) => x(TF * i / 100));
        let lo = Math.min(0, ...xsT), hi = Math.max(0, ...xsT); const m = Math.max(2, (hi - lo) * 0.08); lo -= m; hi += m;
        const P = xx => 52 + (xx - lo) / (hi - lo) * (W - 66);
        const yp = 52;
        ctx.strokeStyle = col.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(40, yp); ctx.lineTo(W - 8, yp); ctx.stroke();
        const paso = pasoBonito(hi - lo, 8);
        for (let q = Math.ceil(lo / paso) * paso; q <= hi; q += paso) { ctx.strokeStyle = col.ink2; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(P(q), yp); ctx.lineTo(P(q), yp + 6); ctx.stroke(); texto(ctx, fmtEje(q), P(q), yp + 19, col.ink2, { align: 'center', size: 11 }); }
        texto(ctx, 'x (m)', W - 8, yp + 34, col.ink2, { align: 'right', size: 11 });
        const xc = x(tc), vc = v(tc);
        ctx.fillStyle = col.g; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(P(xc) - 15, yp - 20, 30, 14, 4) : ctx.rect(P(xc) - 15, yp - 20, 30, 14); ctx.fill();
        ctx.fillStyle = col.ink; [-8, 8].forEach(d => { ctx.beginPath(); ctx.arc(P(xc) + d, yp - 4, 4, 0, 7); ctx.fill(); });
        const kv = 34 / 10, ka = 34 / 4;
        flechaC(ctx, P(xc), yp - 28, P(xc) + vc * kv, yp - 28, col.az, 2.4); if (Math.abs(vc) > 0.3) texto(ctx, 'v', P(xc) + vc * kv + (vc > 0 ? 4 : -12), yp - 24, col.az, { mat: true });
        flechaC(ctx, P(xc), yp - 40, P(xc) + vals.a * ka, yp - 40, col.oro, 2.4); if (Math.abs(vals.a) > 0.15) texto(ctx, 'a', P(xc) + vals.a * ka + (vals.a > 0 ? 4 : -12), yp - 36, col.oro, { mat: true });
        // gráficas
        const top0 = 96, gap = 22, alto = (H - top0 - 2 * gap - 26) / 3;
        grafica(ctx, top0, alto, W, x, 'x', 'm', col.g, (c, T, Y) => {
          // tangente: pendiente = v
          const d = 1.6; c.setLineDash([5, 4]); c.strokeStyle = col.az; c.lineWidth = 1.6; c.beginPath();
          c.moveTo(T(Math.max(0, tc - d)), Y(x(tc) - vc * (tc - Math.max(0, tc - d)))); c.lineTo(T(Math.min(TF, tc + d)), Y(x(tc) + vc * (Math.min(TF, tc + d) - tc))); c.stroke(); c.setLineDash([]);
        });
        grafica(ctx, top0 + alto + gap, alto, W, v, 'v', 'm/s', col.az, (c, T, Y) => {
          // área bajo v–t entre 0 y tc (positiva azul, negativa guinda)
          for (const [signo, color] of [[1, alfa(col.az, 0.2)], [-1, alfa(col.g, 0.2)]]) {
            c.save(); c.beginPath();
            if (signo > 0) c.rect(0, 0, W, Y(0)); else c.rect(0, Y(0), W, H);
            c.clip(); c.fillStyle = color; c.beginPath(); c.moveTo(T(0), Y(0));
            for (let i = 0; i <= 60; i++) { const t = tc * i / 60; c.lineTo(T(t), Y(v(t))); }
            c.lineTo(T(tc), Y(0)); c.closePath(); c.fill(); c.restore();
          }
        });
        const g3 = grafica(ctx, top0 + 2 * (alto + gap), alto, W, () => vals.a, 'a', 'm/s²', col.oro);
        // eje de tiempo común y cursor
        const pasoT = 1;
        for (let t = 0; t <= TF; t += pasoT) texto(ctx, String(t), g3.T(t), H - 8, col.ink2, { align: 'center', size: 11 });
        texto(ctx, 't (s)', W - 14, H - 22, col.ink2, { align: 'right', size: 11 });
        ctx.strokeStyle = alfa(col.ink, 0.5); ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(g3.T(tc), top0); ctx.lineTo(g3.T(tc), H - 22); ctx.stroke(); ctx.setLineDash([]);
      }

      function distancia(t) {
        const tg = vals.a !== 0 ? -vals.v0 / vals.a : -1;
        if (tg > 0 && tg < t) return Math.abs(x(tg) - vals.x0) + Math.abs(x(t) - x(tg));
        return Math.abs(x(t) - vals.x0);
      }
      function actualizar() {
        F1.qs('#ot', raiz).innerHTML = `${tc.toFixed(2)}&nbsp;s`;
        F1.qs('#rt', raiz).value = tc;
        ponerLectura(raiz, 'lt', tc.toFixed(2), 's');
        ponerLectura(raiz, 'lx', sig(x(tc)), 'm');
        ponerLectura(raiz, 'lv', sig(v(tc)), 'm/s');
        ponerLectura(raiz, 'ldx', sig(x(tc) - vals.x0), 'm');
        ponerLectura(raiz, 'ld', sig(distancia(tc)), 'm');
        const tg = vals.a !== 0 ? -vals.v0 / vals.a : -1;
        F1.qs('#giro', raiz).textContent = tg > 0 && tg <= TF
          ? `El móvil se detiene e invierte su sentido en t = ${sig(tg)} s, en x = ${sig(x(tg))} m.`
          : 'Con estos valores el móvil no invierte su sentido en los primeros 10 s.';
        dibujar();
      }
      const anim = bucle(t => { tc = Math.min(TF, t); actualizar(); if (tc >= TF) { boton(false); return false; } });
      const boton = on => { F1.qs('#play', raiz).innerHTML = on ? `${F1.ico.pausa} Pausa` : `${F1.ico.play} Reproducir`; };
      F1.qs('#play', raiz).onclick = () => {
        if (anim.activo) { anim.parar(); boton(false); return; }
        if (tc >= TF) tc = 0;
        anim.iniciar(tc); boton(true);
      };
      F1.qs('#rt', raiz).addEventListener('input', e => { anim.parar(); boton(false); tc = +e.target.value; actualizar(); });
      enlazarControles(raiz, defs, vals, () => actualizar());
      F1.qs('#restablecer', raiz).onclick = () => { anim.parar(); boton(false); tc = 0; defs.forEach(d => d.fijar(d.v)); };
      const mq = matchMedia('(prefers-color-scheme: dark)'); const tema = () => { col = paleta(); dibujar(); }; mq.addEventListener('change', tema);
      actualizar();
      return () => { anim.parar(); lz.ro.disconnect(); mq.removeEventListener('change', tema); };
    }
  };

  /* =====================================================================
     3. Leyes de Newton: bloque con fuerza aplicada y fricción
     ===================================================================== */
  SIMS.newton = {
    guia: {
      intro: 'Un bloque en reposo sobre un piso horizontal recibe una fuerza F que forma un ángulo θ con la horizontal. El diagrama de cuerpo libre muestra cada fuerza a escala; la segunda ley da la aceleración.',
      observar: [
        'Mientras F cos θ no supere μₛN, la fricción estática crece junto con la fuerza y el bloque no se mueve.',
        'Al superar ese límite, la fricción cae a μₖN y aparece la aceleración: mira el salto en la gráfica de fricción.',
        'Inclinar la fuerza hacia arriba reduce la normal (N = mg − F sen θ) y con ella la fricción.',
        'Con la misma fuerza neta, duplicar la masa reduce la aceleración a la mitad.',
      ],
      modelo: ['Piso horizontal y rígido; el bloque se trata como partícula.', 'Coeficientes de fricción constantes con μₖ ≤ μₛ.', 'g = 9.81 m/s². Si F sen θ supera el peso, el bloque se despega y el modelo deja de valer.'],
      formulas: ['N = m g - F sen \\theta', 'a = \\frac{F cos \\theta - \\mu_k N}{m}'],
    },
    defs: [
      { id: 'm', nombre: 'Masa', et: 'Masa, <span class="m"><i>m</i></span>', u: 'kg', min: 1, max: 50, paso: 0.5, v: 10 },
      { id: 'F', nombre: 'Fuerza aplicada', et: 'Fuerza aplicada, <span class="m"><i>F</i></span>', u: 'N', min: 0, max: 200, paso: 1, v: 60 },
      { id: 'th', nombre: 'Ángulo de la fuerza', et: 'Ángulo de la fuerza, <span class="m"><i>θ</i></span>', u: '°', min: 0, max: 60, paso: 1, v: 0 },
      { id: 'mus', nombre: 'Coeficiente de fricción estática', et: 'Fricción estática, <span class="m"><i>μ</i><sub>s</sub></span>', u: '', min: 0, max: 1, paso: 0.01, v: 0.5 },
      { id: 'muk', nombre: 'Coeficiente de fricción cinética', et: 'Fricción cinética, <span class="m"><i>μ</i><sub>k</sub></span>', u: '', min: 0, max: 1, paso: 0.01, v: 0.3 },
    ],
    montar(raiz) {
      const defs = this.defs.map(d => ({ ...d }));
      const vals = Object.fromEntries(defs.map(d => [d.id, d.v]));
      raiz.innerHTML = marco(this, controlesHTML(defs), {
        lecturas: lectura('lN', 'Normal, N') + lectura('lf', 'Fricción') + lectura('lfm', 'Fricción estática máxima') + lectura('la', 'Aceleración, a') + lectura('lv', 'Velocidad'),
        debajoLienzo: `<div class="lienzo" style="margin-top:12px"><canvas id="lienzo2" aria-label="Gráfica de la fricción en función de la fuerza aplicada"></canvas></div>`,
        botones: `<button class="btn pri" id="mover" type="button">${F1.ico.play} Iniciar movimiento</button>`,
        despues: `<p class="peq" id="estado"></p>`,
      });
      const canvas = F1.qs('#lienzo', raiz), canvas2 = F1.qs('#lienzo2', raiz);
      let col = paleta();
      let t = 0;
      const calc = (F = vals.F) => {
        const th = vals.th * Math.PI / 180, P = vals.m * G;
        const Fx = F * Math.cos(th), Fy = F * Math.sin(th);
        const N = P - Fy;
        if (N < 0) return { despega: true, P, Fx, Fy, N: 0, f: 0, fmax: 0, a: 0, estatico: false };
        const fmax = vals.mus * N;
        if (Fx <= fmax + 1e-9) return { P, Fx, Fy, N, f: Fx, fmax, a: 0, estatico: true };
        const f = vals.muk * N;
        return { P, Fx, Fy, N, f, fmax, a: (Fx - f) / vals.m, estatico: false };
      };
      const lz = crearLienzo(canvas, w => (w < 560 ? 0.8 : 0.56), dibujar);
      const lz2 = crearLienzo(canvas2, w => (w < 560 ? 0.55 : 0.32), dibujar2);

      function dibujar() {
        const { ctx, W, H } = lz; if (!W) return;
        const c = calc();
        ctx.clearRect(0, 0, W, H); ctx.fillStyle = col.pap; ctx.fillRect(0, 0, W, H);
        const yS = H * 0.68, bw = Math.min(120, W * 0.2), bh = bw * 0.68, cx = W * 0.45, cy = yS - bh / 2;
        const x = 0.5 * c.a * t * t; // m recorridos
        // piso con marcas cada metro que se desplazan con el bloque
        ctx.strokeStyle = col.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, yS); ctx.lineTo(W, yS); ctx.stroke();
        const pxm = 70;
        const off = (x * pxm) % pxm;
        ctx.strokeStyle = col.ink2; ctx.lineWidth = 1.2;
        for (let px = -off; px < W + pxm; px += pxm / 4) { ctx.beginPath(); ctx.moveTo(px, yS); ctx.lineTo(px - 8, yS + 10); ctx.stroke(); }
        // bloque
        ctx.fillStyle = col.sup; ctx.strokeStyle = col.ink; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.rect(cx - bw / 2, yS - bh, bw, bh); ctx.fill(); ctx.stroke();
        texto(ctx, `${sig(vals.m)} kg`, cx - bw / 2 + 6, yS - bh + 17, col.ink, { align: 'left', size: 13 });
        // fuerzas a escala
        const max = Math.max(c.P, c.N, vals.F, c.f, 1), L = Math.min(H * 0.36, 130) / max;
        const th = vals.th * Math.PI / 180;
        const etq = (s, x2, y2, color, al = 'left') => texto(ctx, s, x2, y2, color, { size: 13, align: al, fondo: alfa(col.pap, 0.85) });
        flechaC(ctx, cx, cy, cx, cy + c.P * L, col.g, 3); etq(`P = ${sig(c.P)} N`, cx + 8, cy + c.P * L - 2, col.g);
        if (c.N > 0) { flechaC(ctx, cx, cy, cx, cy - c.N * L, col.az, 3); etq(`N = ${sig(c.N)} N`, cx + 8, cy - c.N * L + 12, col.az); }
        if (vals.F > 0) { flechaC(ctx, cx, cy, cx + vals.F * L * Math.cos(th), cy - vals.F * L * Math.sin(th), col.ve, 3); etq(`F = ${sig(vals.F)} N`, cx + vals.F * L * Math.cos(th) + 6, cy - vals.F * L * Math.sin(th) - 6, col.ve); }
        if (c.f > 0.01) { flechaC(ctx, cx - bw / 2, yS - 6, cx - bw / 2 - c.f * L, yS - 6, col.oro, 3); etq(`${c.estatico ? 'fₛ' : 'fₖ'} = ${sig(c.f)} N`, cx - bw / 2 - c.f * L - 4, yS - 14, col.oro, 'right'); }
        if (c.a > 0) { flechaC(ctx, cx - 30, yS - bh - 22, cx + 30, yS - bh - 22, col.ink2, 2); texto(ctx, `a = ${sig(c.a)} m/s²`, cx, yS - bh - 32, col.ink, { align: 'center', size: 13 }); }
        texto(ctx, 'Diagrama de cuerpo libre (fuerzas a escala)', 10, 20, col.ink2, { size: 12 });
        if (t > 0) texto(ctx, `t = ${sig(t)} s   x = ${sig(x)} m`, W - 10, 20, col.ink, { align: 'right', size: 13 });
      }
      function dibujar2() {
        const { ctx, W, H } = lz2; if (!W) return;
        const c = calc();
        ctx.clearRect(0, 0, W, H); ctx.fillStyle = col.pap; ctx.fillRect(0, 0, W, H);
        const pad = { l: 50, r: 14, t: 26, b: 30 };
        const Fmax = 200;
        const pts = [...Array(201)].map((_, i) => { const F = Fmax * i / 200; const r = calc(F); return [F, r.despega ? NaN : r.f]; });
        const fm = Math.max(1, ...pts.map(p => p[1]).filter(isFinite)) * 1.15;
        const X = F => pad.l + F / Fmax * (W - pad.l - pad.r), Y = f => H - pad.b - f / fm * (H - pad.t - pad.b);
        ctx.strokeStyle = col.lin; ctx.lineWidth = 1;
        const py = pasoBonito(fm, 4); for (let f = 0; f <= fm; f += py) { ctx.beginPath(); ctx.moveTo(pad.l, Y(f)); ctx.lineTo(W - pad.r, Y(f)); ctx.stroke(); texto(ctx, fmtEje(f), pad.l - 6, Y(f) + 4, col.ink2, { align: 'right', size: 11 }); }
        for (let F = 0; F <= Fmax; F += 50) texto(ctx, String(F), X(F), H - pad.b + 15, col.ink2, { align: 'center', size: 11 });
        texto(ctx, 'F (N)', W - pad.r, H - 4, col.ink2, { align: 'right', size: 11 });
        texto(ctx, 'Fricción sobre el bloque (N) según la fuerza aplicada', 8, 16, col.ink2, { size: 12 });
        ctx.strokeStyle = col.oro; ctx.lineWidth = 2.4; ctx.beginPath();
        let ini = false; pts.forEach(([F, f]) => { if (!isFinite(f)) return; ini ? ctx.lineTo(X(F), Y(f)) : ctx.moveTo(X(F), Y(f)); ini = true; }); ctx.stroke();
        if (!c.despega) { ctx.fillStyle = col.g; ctx.beginPath(); ctx.arc(X(vals.F), Y(c.f), 6, 0, 7); ctx.fill(); }
      }
      function actualizar() {
        if (vals.muk > vals.mus) { defs[4].fijar(vals.mus); F1.qs('#avisoSim', raiz).textContent = 'μₖ no puede superar a μₛ: se ajustó μₖ = μₛ.'; return; }
        const c = calc();
        F1.qs('#avisoSim', raiz).textContent = c.despega ? 'F sen θ supera el peso: el bloque se despega del piso y el modelo deja de valer.' : (F1.qs('#avisoSim', raiz).textContent.startsWith('μ') ? F1.qs('#avisoSim', raiz).textContent : '');
        ponerLectura(raiz, 'lN', sig(c.N), 'N');
        F1.qs('#lf', raiz).previousElementSibling.textContent = c.estatico ? 'Fricción estática, fₛ' : 'Fricción cinética, fₖ';
        ponerLectura(raiz, 'lf', sig(c.f), 'N');
        ponerLectura(raiz, 'lfm', sig(c.fmax), 'N');
        ponerLectura(raiz, 'la', sig(c.a), 'm/s^2');
        ponerLectura(raiz, 'lv', sig(c.a * t), 'm/s');
        F1.qs('#estado', raiz).textContent = c.despega ? '' : c.estatico
          ? `En reposo: F cos θ = ${sig(c.Fx)} N no supera μₛN = ${sig(c.fmax)} N, así que la fricción estática la equilibra.`
          : `Desliza: F cos θ = ${sig(c.Fx)} N supera μₛN = ${sig(c.fmax)} N. Fuerza neta = ${sig(c.Fx - c.f)} N.`;
        dibujar(); dibujar2();
      }
      const anim = bucle(tt => { t = Math.min(tt, 4); actualizar(); if (tt >= 4) return false; });
      F1.qs('#mover', raiz).onclick = () => { if (calc().a <= 0) { F1.toast('Con estos valores el bloque no se mueve: aumenta F o reduce μₛ.'); return; } anim.iniciar(); };
      enlazarControles(raiz, defs, vals, id => { if (id !== 'muk' && id !== 'mus') F1.qs('#avisoSim', raiz).textContent = ''; anim.parar(); t = 0; actualizar(); });
      F1.qs('#restablecer', raiz).onclick = () => { anim.parar(); t = 0; F1.qs('#avisoSim', raiz).textContent = ''; defs.forEach(d => d.fijar(d.v)); };
      const mq = matchMedia('(prefers-color-scheme: dark)'); const tema = () => { col = paleta(); dibujar(); dibujar2(); }; mq.addEventListener('change', tema);
      actualizar();
      return () => { anim.parar(); lz.ro.disconnect(); lz2.ro.disconnect(); mq.removeEventListener('change', tema); };
    }
  };

  /* =====================================================================
     4. Trabajo y energía: pista con dos rampas lisas y un tramo rugoso
     ===================================================================== */
  SIMS.energia = {
    guia: {
      intro: 'Un bloque baja por una rampa lisa, cruza un tramo horizontal de 4.00 m con fricción y sube por otra rampa lisa. Las barras muestran en todo momento la energía cinética, la potencial y la disipada por la fricción.',
      observar: [
        'En las rampas lisas la suma K + U no cambia: lo que pierde una forma lo gana la otra.',
        'Cada cruce del tramo rugoso disipa μₖ m g L: la línea punteada (altura máxima alcanzable) baja en esa cantidad dividida entre m g.',
        'La distancia total recorrida en el tramo rugoso hasta detenerse no depende de la masa: d = (v₀²/2 + g h)/(μₖ g).',
        'Sin fricción (μₖ = 0) el bloque oscila sin fin entre la misma altura.',
      ],
      modelo: ['Rampas a 45°, lisas; tramo horizontal de 4.00 m con fricción cinética constante.', 'El bloque se trata como partícula y conserva su rapidez al pasar de un tramo a otro.', 'g = 9.81 m/s²; nivel de referencia de U en el tramo horizontal.'],
      formulas: ['K_i + U_i + W_{nc} = K_f + U_f', 'W_{fricción} = -\\mu_k m g d'],
    },
    defs: [
      { id: 'm', nombre: 'Masa', et: 'Masa, <span class="m"><i>m</i></span>', u: 'kg', min: 0.5, max: 10, paso: 0.5, v: 2 },
      { id: 'h', nombre: 'Altura inicial', et: 'Altura inicial, <span class="m"><i>h</i></span>', u: 'm', min: 0.5, max: 10, paso: 0.1, v: 4 },
      { id: 'v0', nombre: 'Rapidez inicial', et: 'Rapidez inicial, <span class="m"><i>v</i><sub>0</sub></span>', u: 'm/s', min: 0, max: 8, paso: 0.1, v: 0 },
      { id: 'mu', nombre: 'Coeficiente de fricción cinética', et: 'Fricción del tramo, <span class="m"><i>μ</i><sub>k</sub></span>', u: '', min: 0, max: 0.8, paso: 0.01, v: 0.15 },
    ],
    montar(raiz) {
      const defs = this.defs.map(d => ({ ...d }));
      const vals = Object.fromEntries(defs.map(d => [d.id, d.v]));
      const L = 4, ALFA = Math.PI / 4, SA = Math.sin(ALFA), CA = Math.cos(ALFA);
      raiz.innerHTML = marco(this, controlesHTML(defs), {
        debajoLienzo: `<div class="tarjeta" style="margin-top:12px;padding:14px 16px"><div class="barras" id="barras"></div></div>`,
        lecturas: lectura('lvb', 'Rapidez en la base') + lectura('ld', 'Distancia en el tramo rugoso hasta detenerse') + lectura('lc', 'Cruces del tramo rugoso') + lectura('lt', 'Tiempo'),
        botones: `<button class="btn pri" id="soltar" type="button">${F1.ico.play} Soltar bloque</button>`,
      });
      const canvas = F1.qs('#lienzo', raiz);
      let col = paleta();
      let st;
      const geo = () => { const Hr = Math.max(1.5, (vals.h + vals.v0 * vals.v0 / (2 * G)) * 1.18 + 0.3); const Lr = Hr / SA; return { Hr, Lr, S: 2 * Lr + L }; };
      function reiniciar() {
        const g = geo();
        st = { s: (g.Hr - vals.h) / SA, v: vals.v0, t: 0, Eth: 0, seg: 0, parado: false, cruces: 0, enFlat: false, g };
      }
      const pos = (s, g) => {
        if (s <= g.Lr) return { x: s * CA, y: g.Hr - s * SA, ang: -ALFA };
        if (s <= g.Lr + L) return { x: g.Hr + (s - g.Lr), y: 0, ang: 0 };
        const u = s - g.Lr - L; return { x: g.Hr + L + u * CA, y: u * SA, ang: ALFA };
      };
      // Avance analítico por tramos de aceleración constante (sin errores acumulados de integración).
      function avanzar(dt) {
        const g = st.g;
        let guard = 0;
        while (dt > 1e-9 && !st.parado && guard++ < 50) {
          const seg = segDe(st.s, st.v, g);
          let a, limites;
          if (seg === 0) { a = G * SA; limites = [g.Lr]; }
          else if (seg === 2) { a = -G * SA; limites = [g.Lr + L]; }
          else {
            if (Math.abs(st.v) < 1e-9) { st.parado = true; break; }
            a = -vals.mu * G * Math.sign(st.v); limites = [g.Lr, g.Lr + L];
          }
          let tau = dt;
          for (const b of limites) {
            const d = b - st.s; // resolver ½ a τ² + v τ − d = 0
            const raices = Math.abs(a) < 1e-12 ? [d / st.v] : (() => { const disc = st.v * st.v + 2 * a * d; if (disc < 0) return []; const q = Math.sqrt(disc); return [(-st.v + q) / a, (-st.v - q) / a]; })();
            for (const r of raices) if (r > 1e-9 && r < tau) tau = r;
          }
          let parar = false;
          if (seg === 1 && vals.mu > 0) { const tStop = Math.abs(st.v) / (vals.mu * G); if (tStop <= tau) { tau = tStop; parar = true; } }
          const s0 = st.s;
          st.s += st.v * tau + 0.5 * a * tau * tau; st.v += a * tau; st.t += tau; dt -= tau;
          if (seg === 1) st.Eth += vals.mu * vals.m * G * Math.abs(st.s - s0);
          if (parar) { st.v = 0; st.parado = true; }
          for (const b of [g.Lr, g.Lr + L]) if (Math.abs(st.s - b) < 1e-7) st.s = b; // fija la frontera exacta
          // cruces completos del tramo rugoso: cada vez que el bloque sale de él
          const ahora = segDe(st.s, st.v, g);
          if (st.seg === 1 && ahora !== 1) st.cruces++;
          st.seg = ahora;
        }
      }
      function segDe(s, v, g) {
        if (s < g.Lr - 1e-9) return 0;
        if (s > g.Lr + L + 1e-9) return 2;
        if (Math.abs(s - g.Lr) < 1e-9) return v < 0 ? 0 : 1;
        if (Math.abs(s - g.Lr - L) < 1e-9) return v > 0 ? 2 : 1;
        return 1;
      }
      const lz = crearLienzo(canvas, w => (w < 560 ? 0.72 : 0.5), dibujar);
      function dibujar() {
        const { ctx, W, H } = lz; if (!W) return;
        const g = st.g;
        ctx.clearRect(0, 0, W, H); ctx.fillStyle = col.pap; ctx.fillRect(0, 0, W, H);
        const pad = { l: 44, r: 14, t: 16, b: 22 };
        const ancho = 2 * g.Hr + L;
        const sc = Math.min((W - pad.l - pad.r) / ancho, (H - pad.t - pad.b) / g.Hr);
        const ox = pad.l + ((W - pad.l - pad.r) - ancho * sc) / 2;
        const X = x => ox + x * sc, Y = y => H - pad.b - y * sc;
        // escala de alturas
        const paso = pasoBonito(g.Hr, 5);
        ctx.strokeStyle = col.lin; ctx.lineWidth = 1;
        for (let y = 0; y <= g.Hr + 1e-9; y += paso) { ctx.beginPath(); ctx.moveTo(pad.l - 4, Y(y)); ctx.lineTo(W - pad.r, Y(y)); ctx.stroke(); texto(ctx, fmtEje(y), pad.l - 8, Y(y) + 4, col.ink2, { align: 'right', size: 11 }); }
        texto(ctx, 'altura (m)', 4, 12, col.ink2, { size: 11 });
        // pista
        ctx.fillStyle = col.sup; ctx.beginPath(); ctx.moveTo(X(0), Y(g.Hr)); ctx.lineTo(X(g.Hr), Y(0)); ctx.lineTo(X(g.Hr + L), Y(0)); ctx.lineTo(X(ancho), Y(g.Hr)); ctx.lineTo(X(ancho), H); ctx.lineTo(X(0), H); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = col.ink; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(X(0), Y(g.Hr)); ctx.lineTo(X(g.Hr), Y(0)); ctx.lineTo(X(g.Hr + L), Y(0)); ctx.lineTo(X(ancho), Y(g.Hr)); ctx.stroke();
        ctx.strokeStyle = col.oro; ctx.lineWidth = 1.5;
        for (let x = X(g.Hr) + 6; x < X(g.Hr + L); x += 8) { ctx.beginPath(); ctx.moveTo(x, Y(0) + 2); ctx.lineTo(x - 6, Y(0) + 9); ctx.stroke(); }
        texto(ctx, `tramo rugoso, L = 4.00 m, μₖ = ${vals.mu.toFixed(2)}`, X(g.Hr + L / 2), Y(0) + 20, col.oro, { align: 'center', size: 12 });
        // altura máxima alcanzable = (K + U)/(m g)
        const p = pos(st.s, g);
        const Em = 0.5 * vals.m * st.v * st.v + vals.m * G * p.y;
        const hMax = Em / (vals.m * G);
        ctx.setLineDash([6, 5]); ctx.strokeStyle = col.az; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(X(0), Y(hMax)); ctx.lineTo(X(ancho), Y(hMax)); ctx.stroke(); ctx.setLineDash([]);
        texto(ctx, `altura máxima alcanzable: ${sig(hMax)} m`, X(ancho) - 4, Y(hMax) - 6, col.az, { align: 'right', size: 12, fondo: alfa(col.pap, 0.85) });
        // bloque
        const lado = Math.max(16, Math.min(30, 0.5 * sc));
        ctx.save(); ctx.translate(X(p.x), Y(p.y)); ctx.rotate(-p.ang);
        ctx.fillStyle = col.g; ctx.fillRect(-lado / 2, -lado, lado, lado); ctx.restore();
        if (Math.abs(st.v) > 0.05) {
          const k = 5, dir = Math.sign(st.v);
          const ux = Math.cos(p.ang) * dir, uy = Math.sin(p.ang) * dir;
          const bx = X(p.x) - Math.sin(p.ang) * lado * 0.5, by = Y(p.y) - Math.cos(p.ang) * lado * 1.6;
          flechaC(ctx, bx, by, bx + ux * Math.abs(st.v) * k, by - uy * Math.abs(st.v) * k, col.az, 2.4);
        }
      }
      function barras() {
        const g = st.g, p = pos(st.s, g);
        const K = 0.5 * vals.m * st.v * st.v, U = vals.m * G * p.y, E0 = 0.5 * vals.m * vals.v0 * vals.v0 + vals.m * G * vals.h;
        const filas = [['Energía cinética, K', K, col.az], ['Energía potencial, U', U, col.g], ['Energía disipada por fricción', st.Eth, col.oro], ['Total', K + U + st.Eth, col.ink]];
        F1.qs('#barras', raiz).innerHTML = filas.map(([n, v, c]) => `<div class="barra"><span>${n}</span><div class="pista-b"><i style="width:${Math.max(0, Math.min(100, 100 * v / E0))}%;background:${c}"></i></div><span class="v">${sig(v)} J</span></div>`).join('');
        ponerLectura(raiz, 'lt', sig(st.t), 's');
        ponerLectura(raiz, 'lc', String(st.cruces), '');
      }
      function actualizarFijos() {
        const vb = Math.sqrt(vals.v0 * vals.v0 + 2 * G * vals.h);
        ponerLectura(raiz, 'lvb', sig(vb), 'm/s');
        F1.qs('#ld', raiz).innerHTML = vals.mu > 0 ? `${sig((vals.v0 * vals.v0 / 2 + G * vals.h) / (vals.mu * G))}<span>m</span>` : 'no se detiene';
      }
      let ultimo = 0;
      const anim = bucle(tt => {
        const dt = tt - ultimo; ultimo = tt;
        avanzar(Math.min(dt, 0.05));
        dibujar(); barras();
        if (st.parado || st.t > 120) { F1.qs('#soltar', raiz).innerHTML = `${F1.ico.reiniciar} Repetir`; return false; }
      });
      F1.qs('#soltar', raiz).onclick = () => { reiniciar(); ultimo = 0; F1.qs('#soltar', raiz).innerHTML = `${F1.ico.play} Soltar bloque`; anim.iniciar(); };
      enlazarControles(raiz, defs, vals, () => { anim.parar(); reiniciar(); actualizarFijos(); dibujar(); barras(); F1.qs('#soltar', raiz).innerHTML = `${F1.ico.play} Soltar bloque`; });
      F1.qs('#restablecer', raiz).onclick = () => { anim.parar(); defs.forEach(d => d.fijar(d.v)); };
      const mq = matchMedia('(prefers-color-scheme: dark)'); const tema = () => { col = paleta(); dibujar(); barras(); }; mq.addEventListener('change', tema);
      reiniciar(); actualizarFijos(); barras();
      return () => { anim.parar(); lz.ro.disconnect(); mq.removeEventListener('change', tema); };
    }
  };

  /* =====================================================================
     5. Cantidad de movimiento y choques en una dimensión
     ===================================================================== */
  SIMS.choques = {
    guia: {
      intro: 'Dos carritos se mueven sobre un riel horizontal sin fricción y chocan de frente. Elige masas, velocidades y el tipo de choque; compara la cantidad de movimiento y la energía cinética antes y después.',
      observar: [
        'La cantidad de movimiento total es la misma antes y después en todos los tipos de choque.',
        'Solo en el choque elástico se conserva la energía cinética; en el perfectamente inelástico la pérdida es la máxima posible.',
        'Con masas iguales y choque elástico, los carritos intercambian velocidades.',
        'El triángulo bajo el riel marca el centro de masa: se mueve con velocidad constante, antes y después del choque.',
      ],
      modelo: ['Riel horizontal sin fricción: no hay fuerza externa neta horizontal.', 'Choque instantáneo, frontal, con coeficiente de restitución e (1 elástico, 0 perfectamente inelástico).', 'El carrito 1 empieza a la izquierda del carrito 2.'],
      formulas: ['m_1 v_1 + m_2 v_2 = m_1 v_1′ + m_2 v_2′', 'v_2′ - v_1′ = -e (v_2 - v_1)'],
    },
    defs: [
      { id: 'm1', nombre: 'Masa del carrito 1', et: 'Masa 1, <span class="m"><i>m</i><sub>1</sub></span>', u: 'kg', min: 0.5, max: 5, paso: 0.1, v: 2 },
      { id: 'v1', nombre: 'Velocidad del carrito 1', et: 'Velocidad 1, <span class="m"><i>v</i><sub>1</sub></span>', u: 'm/s', min: -5, max: 5, paso: 0.1, v: 3 },
      { id: 'm2', nombre: 'Masa del carrito 2', et: 'Masa 2, <span class="m"><i>m</i><sub>2</sub></span>', u: 'kg', min: 0.5, max: 5, paso: 0.1, v: 3 },
      { id: 'v2', nombre: 'Velocidad del carrito 2', et: 'Velocidad 2, <span class="m"><i>v</i><sub>2</sub></span>', u: 'm/s', min: -5, max: 5, paso: 0.1, v: -1 },
      { id: 'e', nombre: 'Coeficiente de restitución', et: 'Coeficiente de restitución, <span class="m"><i>e</i></span>', u: '', min: 0, max: 1, paso: 0.05, v: 0.5 },
    ],
    montar(raiz) {
      const defs = this.defs.map(d => ({ ...d }));
      const vals = Object.fromEntries(defs.map(d => [d.id, d.v]));
      let tipo = 'elastico';
      raiz.innerHTML = marco(this, controlesHTML(defs), {
        antes: `<div class="ctrl"><span class="et"><b>Tipo de choque</b></span><div class="seg" role="group" aria-label="Tipo de choque">
          <button type="button" data-t="elastico" aria-pressed="true">Elástico</button><button type="button" data-t="inelastico" aria-pressed="false">Inelástico</button><button type="button" data-t="perfecto" aria-pressed="false">Perf. inelástico</button></div></div>`,
        debajoLienzo: `<div class="tabla-wrap" style="margin-top:12px"><table class="t" id="tablaChoque"></table></div>`,
        lecturas: lectura('lp', 'Cantidad de movimiento total') + lectura('lk', 'Energía cinética perdida') + lectura('lvcm', 'Velocidad del centro de masa'),
        botones: `<button class="btn pri" id="chocar" type="button">${F1.ico.play} Iniciar</button>`,
      });
      const canvas = F1.qs('#lienzo', raiz);
      let col = paleta();
      let t = 0;
      const e = () => (tipo === 'elastico' ? 1 : tipo === 'perfecto' ? 0 : vals.e);
      const ancho = m => 0.5 + 0.12 * m;
      const calc = () => {
        const { m1, m2, v1, v2 } = vals, ee = e();
        const chocan = v1 > v2;
        const p = m1 * v1 + m2 * v2;
        const v1f = chocan ? (p - m2 * ee * (v1 - v2)) / (m1 + m2) : v1;
        const v2f = chocan ? (p + m1 * ee * (v1 - v2)) / (m1 + m2) : v2;
        const x1 = 2.5, x2 = 7.5, gap = x2 - x1 - (ancho(m1) + ancho(m2)) / 2;
        const tc = chocan ? gap / (v1 - v2) : Infinity;
        const Ki = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2, Kf = 0.5 * m1 * v1f * v1f + 0.5 * m2 * v2f * v2f;
        return { chocan, v1f, v2f, tc, x1, x2, p, Ki, Kf, vcm: p / (m1 + m2) };
      };
      const posiciones = (c, tt) => {
        if (tt <= c.tc) return [c.x1 + vals.v1 * tt, c.x2 + vals.v2 * tt];
        const a1 = c.x1 + vals.v1 * c.tc, a2 = c.x2 + vals.v2 * c.tc;
        return [a1 + c.v1f * (tt - c.tc), a2 + c.v2f * (tt - c.tc)];
      };
      const lz = crearLienzo(canvas, w => (w < 560 ? 0.62 : 0.4), dibujar);
      function dibujar() {
        const { ctx, W, H } = lz; if (!W) return;
        const c = calc();
        ctx.clearRect(0, 0, W, H); ctx.fillStyle = col.pap; ctx.fillRect(0, 0, W, H);
        const X = x => 20 + x / 10 * (W - 40), yR = H * 0.62;
        ctx.strokeStyle = col.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(0), yR); ctx.lineTo(X(10), yR); ctx.stroke();
        for (let q = 0; q <= 10; q++) { ctx.strokeStyle = col.ink2; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(X(q), yR); ctx.lineTo(X(q), yR + 6); ctx.stroke(); texto(ctx, String(q), X(q), yR + 19, col.ink2, { align: 'center', size: 11 }); }
        texto(ctx, 'x (m)', X(10), yR + 34, col.ink2, { align: 'right', size: 11 });
        const [p1, p2] = posiciones(c, t);
        const vel = t <= c.tc ? [vals.v1, vals.v2] : [c.v1f, c.v2f];
        const carro = (xc, m, colr, lab, v) => {
          const w = ancho(m) / 10 * (W - 40), h = Math.min(46, 18 + 6 * m);
          ctx.fillStyle = colr; ctx.beginPath(); ctx.rect(X(xc) - w / 2, yR - h - 8, w, h); ctx.fill();
          ctx.fillStyle = col.ink; [-0.3, 0.3].forEach(d => { ctx.beginPath(); ctx.arc(X(xc) + d * w, yR - 5, 5, 0, 7); ctx.fill(); });
          texto(ctx, lab, X(xc), yR - h - 44, col.ink, { align: 'center', size: 13 });
          const k = 22;
          if (Math.abs(v) > 0.02) flechaC(ctx, X(xc), yR - h - 18, X(xc) + v * k, yR - h - 18, col.az, 2.6);
          texto(ctx, `${sig(v)} m/s`, X(xc), yR - h - 26, col.az, { align: 'center', size: 12 });
        };
        carro(p1, vals.m1, col.g, `m₁ = ${sig(vals.m1)} kg`, vel[0]);
        carro(p2, vals.m2, alfa(col.ink2, 1), `m₂ = ${sig(vals.m2)} kg`, vel[1]);
        const xcm = (vals.m1 * p1 + vals.m2 * p2) / (vals.m1 + vals.m2);
        ctx.fillStyle = col.oro; ctx.beginPath(); ctx.moveTo(X(xcm), yR + 24); ctx.lineTo(X(xcm) - 7, yR + 36); ctx.lineTo(X(xcm) + 7, yR + 36); ctx.closePath(); ctx.fill();
        texto(ctx, 'centro de masa', X(xcm), yR + 50, col.oro, { align: 'center', size: 11 });
        texto(ctx, `t = ${sig(t)} s${t > c.tc ? ' · después del choque' : ' · antes del choque'}`, 10, 18, col.ink, { size: 13 });
      }
      function tabla() {
        const c = calc();
        const f = (x, u) => `${sig(x)} ${u}`;
        const filas = [
          ['Velocidad carrito 1', f(vals.v1, 'm/s'), f(c.v1f, 'm/s')],
          ['Velocidad carrito 2', f(vals.v2, 'm/s'), f(c.v2f, 'm/s')],
          ['Cantidad de movimiento total', f(c.p, 'kg·m/s'), f(vals.m1 * c.v1f + vals.m2 * c.v2f, 'kg·m/s')],
          ['Energía cinética total', f(c.Ki, 'J'), f(c.Kf, 'J')],
        ];
        F1.qs('#tablaChoque', raiz).innerHTML = `<thead><tr><th>Magnitud</th><th>Antes</th><th>Después</th></tr></thead><tbody>${filas.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody>`;
        ponerLectura(raiz, 'lp', sig(c.p), 'kg·m/s');
        F1.qs('#lk', raiz).innerHTML = c.chocan ? `${sig(c.Ki - c.Kf)}<span>J</span> <span>(${c.Ki > 0 ? Math.round(100 * (c.Ki - c.Kf) / c.Ki) : 0} %)</span>` : '—';
        ponerLectura(raiz, 'lvcm', sig(c.vcm), 'm/s');
        F1.qs('#avisoSim', raiz).textContent = c.chocan ? '' : 'Con estas velocidades el carrito 1 no alcanza al 2: no hay choque.';
        F1.qs('#r-e', raiz).disabled = F1.qs('#n-e', raiz).disabled = tipo !== 'inelastico';
      }
      const anim = bucle(tt => { t = tt; dibujar(); const c = calc(); const [a, b] = posiciones(c, t); if (t > Math.min(8, (isFinite(c.tc) ? c.tc : 0) + 4) || (a < -1 && b < -1) || (a > 11 && b > 11)) return false; });
      F1.qs('#chocar', raiz).onclick = () => { t = 0; anim.iniciar(); };
      F1.qsa('.seg button', raiz).forEach(b => b.onclick = () => { tipo = b.dataset.t; F1.qsa('.seg button', raiz).forEach(x => x.setAttribute('aria-pressed', String(x === b))); anim.parar(); t = 0; tabla(); dibujar(); });
      enlazarControles(raiz, defs, vals, () => { anim.parar(); t = 0; tabla(); dibujar(); });
      F1.qs('#restablecer', raiz).onclick = () => { anim.parar(); t = 0; tipo = 'elastico'; F1.qsa('.seg button', raiz).forEach(x => x.setAttribute('aria-pressed', String(x.dataset.t === 'elastico'))); defs.forEach(d => d.fijar(d.v)); };
      const mq = matchMedia('(prefers-color-scheme: dark)'); const tema = () => { col = paleta(); dibujar(); }; mq.addEventListener('change', tema);
      tabla();
      return () => { anim.parar(); lz.ro.disconnect(); mq.removeEventListener('change', tema); };
    }
  };

  F1.SIMS = SIMS;
  // Utilidades de dibujo compartidas con el laboratorio virtual.
  F1.simUtil = { G, paleta, alfa, pasoBonito, fmtEje, flechaC, texto, controlesHTML, enlazarControles, lectura, ponerLectura, crearLienzo, bucle };
}
