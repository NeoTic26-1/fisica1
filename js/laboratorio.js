/* Laboratorio virtual: experiencias con toma de datos simulada.
   Cada experiencia reproduce el trabajo del laboratorio presencial: montaje, lecturas con la
   resolución del instrumento y error aleatorio, tabla de datos, gráfica con ajuste lineal por
   mínimos cuadrados (o estadística de mediciones repetidas) y resultado con su incertidumbre.
   El valor de referencia queda oculto hasta que la persona decide compararlo.
   Los datos se guardan solo en este navegador (clave «f1.lab.<id>»). */
{
  const F1 = window.F1;
  const { esc } = F1;
  const V = F1.vistas;
  const DB = () => F1.DB;
  const { G, texto, flechaC, alfa, pasoBonito, fmtEje } = F1.simUtil;
  const RAD = Math.PI / 180;
  const D_RIEL = 0.800, M_TOTAL = 0.500, F_RESIDUAL = 0.004;

  const gauss = s => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return s * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const red = (x, res) => Math.round(x / res) * res;
  const media = a => a.reduce((s, x) => s + x, 0) / a.length;
  const reducido = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ci = (v, s) => F1.conIncert(v, s).texto;

  // Ajuste lineal y = a + b x por mínimos cuadrados, con desviaciones estándar de a y b.
  function ajusteLineal(xs, ys) {
    const n = xs.length;
    if (n < 3 || new Set(xs.map(x => x.toFixed(9))).size < 2) return null;
    let Sx = 0, Sy = 0, Sxx = 0, Sxy = 0, Syy = 0;
    for (let i = 0; i < n; i++) { Sx += xs[i]; Sy += ys[i]; Sxx += xs[i] ** 2; Sxy += xs[i] * ys[i]; Syy += ys[i] ** 2; }
    const D = n * Sxx - Sx * Sx;
    const b = (n * Sxy - Sx * Sy) / D, a = (Sy - b * Sx) / n;
    let r2 = 0;
    for (let i = 0; i < n; i++) r2 += (ys[i] - a - b * xs[i]) ** 2;
    const s = Math.sqrt(r2 / (n - 2));
    const den = Math.sqrt(D * (n * Syy - Sy * Sy));
    return { a, b, sa: s * Math.sqrt(Sxx / D), sb: s * Math.sqrt(n / D), r: den ? (n * Sxy - Sx * Sy) / den : 1, n };
  }
  function estadistica(xs) {
    const n = xs.length;
    if (n < 2) return null;
    const m = media(xs);
    const s = Math.sqrt(xs.reduce((t, x) => t + (x - m) ** 2, 0) / (n - 1));
    return { n, m, s, sm: s / Math.sqrt(n) };
  }

  /* ---------------- piezas de dibujo ---------------- */
  function caja(ctx, x, y, w, h, fondo, borde) {
    ctx.fillStyle = fondo; ctx.fillRect(x, y, w, h);
    if (borde) { ctx.strokeStyle = borde; ctx.lineWidth = 1.2; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1); }
  }
  // Pantalla de un instrumento digital (mismos colores en modo claro y oscuro).
  function pantalla(ctx, x, y, w, titulo, valor) {
    ctx.fillStyle = '#211a17'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, 52, 8) : ctx.rect(x, y, w, 52); ctx.fill();
    texto(ctx, titulo, x + 10, y + 16, '#e9dcc4', { size: 11 });
    ctx.font = '600 22px ui-monospace, "Cascadia Mono", Consolas, monospace'; ctx.fillStyle = '#ffd27a'; ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
    ctx.fillText(valor, x + w - 10, y + 43);
  }
  function cota(ctx, x1, y1, x2, y2, col) { flechaC(ctx, (x1 + x2) / 2, (y1 + y2) / 2, x1, y1, col, 1.3); flechaC(ctx, (x1 + x2) / 2, (y1 + y2) / 2, x2, y2, col, 1.3); }

  /* ================= 1. Caída libre ================= */
  function dibCaida(ctx, W, H, col, e) {
    ctx.clearRect(0, 0, W, H);
    const top = 58, bot = H - 24, hmax = 1.6, pxm = (bot - top) / hmax;
    const xr = Math.round(Math.max(84, Math.min(W * 0.3, 210)));
    caja(ctx, xr - 70, bot, 150, 8, col.ink2);
    caja(ctx, xr - 46, top - 36, 7, bot - top + 36, col.lin, col.ink2);
    caja(ctx, xr - 46, top - 36, 52, 6, col.lin, col.ink2);
    caja(ctx, xr - 11, top - 30, 22, 16, col.ink2);
    // Regla graduada (cero a la altura del centro de la esfera al soltarla).
    const xg = xr + 30;
    caja(ctx, xg, top, 22, hmax * pxm, alfa(col.oro, 0.22), alfa(col.oro, 0.8));
    ctx.strokeStyle = col.ink2; ctx.lineWidth = 1;
    for (let c = 0; c <= 160; c += 5) {
      const y = Math.round(top + c / 100 * pxm) + 0.5;
      ctx.beginPath(); ctx.moveTo(xg, y); ctx.lineTo(xg + (c % 10 ? 5 : 10), y); ctx.stroke();
      if (c % 20 === 0) texto(ctx, (c / 100).toFixed(1), xg + 26, y + 4, col.ink2, { size: 11 });
    }
    // Fotopuerta a la altura h.
    const h = e.x, yg = top + h * pxm;
    caja(ctx, xr - 26, yg - 8, 8, 16, col.az); caja(ctx, xr + 18, yg - 8, 8, 16, col.az); caja(ctx, xr - 26, yg + 8, 52, 4, col.az);
    ctx.setLineDash([4, 3]); ctx.strokeStyle = col.g; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(xr - 18, yg); ctx.lineTo(xr + 18, yg); ctx.stroke(); ctx.setLineDash([]);
    // Cota de la altura.
    const xd = xg + 54;
    ctx.strokeStyle = alfa(col.ink2, 0.5); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(xr + 12, top); ctx.lineTo(xd + 6, top); ctx.moveTo(xr + 28, yg); ctx.lineTo(xd + 6, yg); ctx.stroke();
    cota(ctx, xd, top, xd, yg, col.ink);
    texto(ctx, `h = ${h.toFixed(3)} m`, xd + 8, (top + yg) / 2 + 5, col.ink, { size: 13, fondo: alfa(col.pap, 0.9) });
    // Esfera.
    let y = 0;
    if (e.anim) y = Math.min((bot - 10 - top) / pxm, 0.5 * G * e.anim.t ** 2);
    const yb = top + y * pxm;
    const gr = ctx.createRadialGradient(xr - 3, yb - 3, 1, xr, yb, 9);
    gr.addColorStop(0, '#f4f4f4'); gr.addColorStop(1, '#5b5f66');
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(xr, yb, 8, 0, 2 * Math.PI); ctx.fill();
    pantalla(ctx, W - 160, 8, 152, 'Cronómetro (fotopuerta)', e.display);
  }

  /* ================= 2. Segunda ley en riel de aire ================= */
  function dibNewton(ctx, W, H, col, e) {
    ctx.clearRect(0, 0, W, H);
    const yT = Math.round(H * 0.32);
    const pxm = Math.min((W - 130) / 1.08, (H - yT - 84) / 0.86);
    const xP = W - 40, x0 = xP - 1.04 * pxm;
    caja(ctx, x0 - 6, yT + 10, xP - x0 + 6, 7, col.ink2);
    caja(ctx, x0, yT, xP - x0 - 14, 10, col.lin, col.ink2);
    for (let k = 1; k < 12; k++) { ctx.fillStyle = alfa(col.ink2, 0.35); ctx.fillRect(x0 + k * (xP - x0 - 14) / 12, yT + 4, 2, 2); }
    // Polea.
    ctx.fillStyle = col.sup; ctx.strokeStyle = col.ink2; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(xP, yT - 4, 12, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(xP, yT - 4, 2.5, 0, 2 * Math.PI); ctx.fillStyle = col.ink2; ctx.fill();
    // Fotopuertas y distancia d.
    const xs0 = x0 + 0.1 * pxm, xs1 = xs0 + D_RIEL * pxm;
    [xs0, xs1].forEach((x, k) => { caja(ctx, x - 3, yT - 34, 6, 34, col.az); texto(ctx, String(k + 1), x, yT - 40, col.az, { size: 12, align: 'center' }); });
    cota(ctx, xs0, yT + 32, xs1, yT + 32, col.ink);
    texto(ctx, `d = ${D_RIEL.toFixed(3)} m`, (xs0 + xs1) / 2, yT + 50, col.ink, { size: 13, align: 'center', fondo: alfa(col.pap, 0.9) });
    // Carrito con las pesas que no cuelgan.
    const m = e.x, nCuelga = Math.round(m / 0.01) - 1, nCarro = 9 - nCuelga;
    const s = e.anim ? Math.min(D_RIEL, 0.5 * e.anim.a * e.anim.t ** 2) : 0;
    const cw = 62, ch = 20, frente = xs0 + s * pxm;
    caja(ctx, frente - cw, yT - ch, cw, ch, col.g);
    for (let k = 0; k < nCarro; k++) caja(ctx, frente - cw + 5 + (k % 5) * 11, yT - ch - 6 - Math.floor(k / 5) * 6, 9, 5, col.oro, col.ink2);
    // Cuerda y masa colgante.
    ctx.strokeStyle = col.ink2; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(frente, yT - 10); ctx.lineTo(xP, yT - 16); ctx.stroke();
    const yM = yT + 22 + s * pxm, hM = 8 + 5 * (nCuelga + 1);
    ctx.beginPath(); ctx.moveTo(xP + 12, yT - 4); ctx.lineTo(xP + 12, yM); ctx.stroke();
    caja(ctx, xP + 3, yM, 18, hM, col.oro, col.ink2);
    texto(ctx, `m = ${m.toFixed(3)} kg`, xP - 2, yM + hM / 2 + 4, col.ink, { size: 12, align: 'right', fondo: alfa(col.pap, 0.9) });
    texto(ctx, `Masa total del sistema: ${M_TOTAL.toFixed(3)} kg`, 12, H - 12, col.ink2, { size: 12 });
    pantalla(ctx, 12, 8, 150, 'Cronómetro (1 → 2)', e.display);
  }

  /* ================= 3. Ley de Hooke ================= */
  const longitud = (m, est) => est.ocultos.L0[est.sel] + m * G / est.ocultos.k[est.sel];
  function dibHooke(ctx, W, H, col, e, est) {
    ctx.clearRect(0, 0, W, H);
    const top = 30, pxm = (H - top - 64) / 0.40;
    const xs = Math.round(Math.max(90, W * 0.32));
    caja(ctx, xs - 70, top - 12, 140, 12, col.ink2);
    texto(ctx, `Resorte ${est.sel}`, xs - 66, top + 14, col.ink2, { size: 12 });
    let L = longitud(e.x, est);
    if (e.trans) {
      const L1 = longitud(e.trans.desde, est), t = e.trans.t;
      L = L + (L1 - L) * Math.exp(-t / 0.16) * Math.cos(11 * t);
    }
    // Resorte en zigzag.
    const y1 = top, y2 = top + L * pxm - 12, vueltas = 14, amp = 9;
    ctx.strokeStyle = col.ink2; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(xs, y1); ctx.lineTo(xs, y1 + 6);
    for (let k = 0; k <= vueltas; k++) { const yy = y1 + 6 + (y2 - y1 - 12) * k / vueltas; ctx.lineTo(xs + (k === 0 || k === vueltas ? 0 : (k % 2 ? amp : -amp)), yy); }
    ctx.lineTo(xs, y2); ctx.stroke();
    // Indicador y regla.
    const yp = top + L * pxm, xr = xs + 56;
    ctx.strokeStyle = col.g; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xs, y2); ctx.lineTo(xs, yp); ctx.moveTo(xs - 4, yp); ctx.lineTo(xr + 4, yp); ctx.stroke();
    caja(ctx, xr, top, 26, 0.40 * pxm, alfa(col.oro, 0.22), alfa(col.oro, 0.8));
    ctx.strokeStyle = col.ink2; ctx.lineWidth = 1;
    for (let c = 0; c <= 40; c++) {
      const y = Math.round(top + c / 100 * pxm) + 0.5;
      ctx.beginPath(); ctx.moveTo(xr + 26, y); ctx.lineTo(xr + 26 - (c % 5 ? 5 : 11), y); ctx.stroke();
      if (c % 5 === 0) texto(ctx, (c / 100).toFixed(2), xr + 32, y + 4, col.ink2, { size: 11 });
    }
    texto(ctx, 'm', xr + 32, top - 6, col.ink2, { size: 11 });
    // Portapesas y masas de 50 g.
    const n = Math.round(e.x / 0.05);
    ctx.strokeStyle = col.ink2; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xs, yp); ctx.lineTo(xs, yp + 14); ctx.stroke();
    for (let k = 0; k < n; k++) caja(ctx, xs - 18, yp + 14 + k * 7, 36, 6, col.oro, col.ink2);
    texto(ctx, `m = ${e.x.toFixed(3)} kg`, xs - 26, yp + 26 + Math.max(0, n - 1) * 7, col.ink, { size: 12, align: 'right', fondo: alfa(col.pap, 0.9) });
    pantalla(ctx, W - 160, 8, 152, 'Lectura de la regla', e.display);
  }

  /* ================= 4. Rozamiento estático ================= */
  function dibFriccion(ctx, W, H, col, e) {
    ctx.clearRect(0, 0, W, H);
    const x0 = 46, y0 = H - 40;
    const Lp = Math.min(W - 100, (y0 - 76) / Math.sin(48 * RAD));
    let th = e.fin ? e.fin.th : 0, s = e.fin ? e.fin.s : 0.8;
    if (e.anim) {
      const A = e.anim, subida = A.thc / 8;
      if (A.t < subida) { th = 8 * A.t; s = 0.8; }
      else { th = A.thc; const t2 = A.t - subida; s = Math.max(0.12, 0.8 - 0.5 * A.acc * t2 * t2); }
    }
    caja(ctx, x0 - 14, y0, Lp + 44, 6, col.ink2);
    // Transportador.
    ctx.strokeStyle = alfa(col.ink2, 0.8); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(x0, y0, 74, -50 * RAD, 0); ctx.stroke();
    for (let a = 0; a <= 50; a += 5) {
      const c = Math.cos(-a * RAD), sn = Math.sin(-a * RAD), l = a % 10 ? 5 : 9;
      ctx.beginPath(); ctx.moveTo(x0 + 74 * c, y0 + 74 * sn); ctx.lineTo(x0 + (74 - l) * c, y0 + (74 - l) * sn); ctx.stroke();
      if (a % 10 === 0) texto(ctx, a + '°', x0 + 88 * c, y0 + 88 * sn + 4, col.ink2, { size: 10, align: 'center' });
    }
    if (th > 0) { ctx.fillStyle = alfa(col.oro, 0.35); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.arc(x0, y0, 64, -th * RAD, 0); ctx.closePath(); ctx.fill(); }
    // Plano y gato elevador.
    const xe = x0 + Lp * Math.cos(th * RAD), ye = y0 - Lp * Math.sin(th * RAD);
    ctx.strokeStyle = col.ink2; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xe, ye + 4); ctx.lineTo(xe, y0); ctx.stroke();
    ctx.save(); ctx.translate(x0, y0); ctx.rotate(-th * RAD);
    caja(ctx, 0, -8, Lp, 8, col.lin, col.ink2);
    caja(ctx, s * Lp - 23, -8 - 24, 46, 24, col.g);
    texto(ctx, e.sel, s * Lp, -14, '#fff7ea', { size: 12, align: 'center' });
    ctx.restore();
    ctx.beginPath(); ctx.arc(x0, y0, 4, 0, 2 * Math.PI); ctx.fillStyle = col.ink2; ctx.fill();
    pantalla(ctx, W - 160, 8, 152, 'Ángulo (transportador)', e.display);
  }

  /* ================= 5. Principio de Arquímedes ================= */
  // Cilindro colgado de un sensor de fuerza; una plataforma elevadora sube el vaso hasta sumergirlo h.
  const R_CIL = 0.0200, A_CIL = Math.PI * R_CIL * R_CIL, H_CIL = 0.100;
  const LIQ = { A: 'az', B: 'oro', C: 'g' };
  function dibArquimedes(ctx, W, H, col, e, est) {
    ctx.clearRect(0, 0, W, H);
    const pxm = Math.max(600, (H - 132) / 0.24), xc = Math.round(Math.max(110, Math.min(W * 0.36, 240)));
    let h = e.x;
    if (e.trans) { const k = Math.min(1, e.trans.t / e.trans.dur), s = k * k * (3 - 2 * k); h = e.trans.desde + (e.x - e.trans.desde) * s; }
    // Soporte, sensor de fuerza e hilo.
    caja(ctx, xc - 80, 12, 160, 8, col.ink2);
    caja(ctx, xc - 16, 20, 32, 44, col.lin, col.ink2);
    texto(ctx, 'sensor', xc, 47, col.ink2, { size: 10, align: 'center' });
    const yTop = 100, yBot = yTop + H_CIL * pxm, rpx = R_CIL * pxm;
    ctx.strokeStyle = col.ink2; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(xc, 64); ctx.lineTo(xc, yTop); ctx.stroke();
    // Vaso con líquido sobre la plataforma: la superficie queda h por encima de la base del cilindro.
    const ys = yBot - h * pxm, prof = 0.14 * pxm, wv = 0.11 * pxm, yFondo = ys + prof;
    const liq = col[LIQ[est.sel] || 'az'];
    caja(ctx, xc - wv / 2, ys, wv, prof, alfa(liq, 0.24));
    ctx.strokeStyle = alfa(liq, 0.9); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(xc - wv / 2 - 2, ys); ctx.lineTo(xc + wv / 2 + 2, ys); ctx.stroke();
    ctx.strokeStyle = col.ink; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(xc - wv / 2, ys - 0.025 * pxm); ctx.lineTo(xc - wv / 2, yFondo); ctx.lineTo(xc + wv / 2, yFondo); ctx.lineTo(xc + wv / 2, ys - 0.025 * pxm); ctx.stroke();
    // Plataforma elevadora (tijera) hasta la mesa.
    const yMesa = H - 10;
    caja(ctx, xc - wv / 2 - 10, yFondo, wv + 20, 6, col.ink2);
    caja(ctx, xc - 90, yMesa, 180, 6, col.ink2);
    ctx.strokeStyle = col.ink2; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(xc - wv / 2, yFondo + 6); ctx.lineTo(xc + wv / 2, yMesa); ctx.moveTo(xc + wv / 2, yFondo + 6); ctx.lineTo(xc - wv / 2, yMesa); ctx.stroke();
    // Cilindro con marcas cada centímetro desde su base.
    caja(ctx, xc - rpx, yTop, 2 * rpx, yBot - yTop, alfa(col.ink2, 0.35), col.ink);
    ctx.strokeStyle = col.pap; ctx.lineWidth = 1;
    for (let cm = 1; cm < 10; cm++) {
      const y = Math.round(yBot - cm / 100 * pxm) + 0.5;
      ctx.beginPath(); ctx.moveTo(xc - rpx, y); ctx.lineTo(xc - rpx + (cm % 2 ? 6 : 11), y); ctx.stroke();
      if (cm % 2 === 0) texto(ctx, String(cm), xc - rpx - 6, y + 4, col.ink2, { size: 10, align: 'right' });
    }
    texto(ctx, 'cm', xc - rpx - 6, yTop + 10, col.ink2, { size: 10, align: 'right' });
    texto(ctx, `h = ${(h * 100).toFixed(1)} cm sumergido`, xc + rpx + 12, Math.min(yBot, ys) + 4, col.ink, { size: 12, fondo: alfa(col.pap, 0.9) });
    pantalla(ctx, W - 160, 8, 152, 'Sensor de fuerza', e.display);
  }

  /* ================= definiciones de las experiencias ================= */
  const LABS = [
    {
      id: 'caida-libre', titulo: 'Caída libre: medición de g', unidad: 'u2', temas: ['rectilineo'],
      resumen: 'Suelta una esfera desde distintas alturas, mide el tiempo con una fotopuerta y obtén g con un ajuste lineal.',
      objetivo: 'Determinar la aceleración de la gravedad a partir de la relación entre la altura de caída y el tiempo que tarda la esfera.',
      formulas: ['h = \\frac{1}{2} g t^2'],
      fundamento: ['Si graficas $h$ en función de $t^2$ obtienes una recta que pasa por el origen y cuya pendiente $b$ es $g/2$. Por eso $g = 2 b$.'],
      materiales: ['Soporte universal con electroimán', 'Esfera de acero', 'Fotopuerta conectada a un cronómetro digital (resolución 0.1 ms)', 'Regla vertical (resolución 1 mm)'],
      procedimiento: ['Ubica la fotopuerta a una altura h bajo la esfera con el control «Altura de caída».', 'Pulsa «Soltar la esfera» y anota el tiempo. Repite hasta tener 3 lecturas para esa altura.', 'Repite para al menos 5 alturas distintas entre 0.20 m y 1.50 m.', 'Revisa la gráfica h vs t² y el resultado del ajuste.', 'Escribe tu resultado y luego compáralo con el valor de referencia.'],
      supuestos: ['Se desprecia la resistencia del aire.', 'La esfera parte del reposo al cortar la corriente del electroimán.', 'El error aleatorio simula la ubicación de la fotopuerta (unos 1.5 mm) y la variación al soltar (unos 0.4 ms).'],
      preguntas: ['¿Por qué conviene graficar h en función de t² y no de t?', '¿Qué significado físico tiene el intercepto del ajuste? ¿Es compatible con cero?', 'Si la regla tuviera un error sistemático de +5 mm en todas las alturas, ¿cambiaría la pendiente o el intercepto?', '¿Tu valor de g es compatible con la referencia dentro de dos veces su incertidumbre?'],
      modo: 'ajuste', rep: 3, boton: 'Soltar la esfera', alt: 'Montaje: esfera sostenida por un electroimán, regla vertical graduada en metros y fotopuerta a la altura h.',
      prop: 0.62, propM: 1.05,
      control: { id: 'h', et: 'Altura de caída h', nombre: 'la altura', u: 'm', min: 0.2, max: 1.5, paso: 0.01, v: 0.4 },
      colX: [{ et: 'h', u: 'm', f: x => x.toFixed(3) }],
      lect: { et: i => `t_${i + 1}`, u: 's', dec: 4 }, medio: { et: 't_{prom}', u: 's', dec: 4 },
      derivadas: [{ et: 't_{prom}^2', u: 's^2', f: (x, m) => (m * m).toFixed(5) }],
      ejeX: { et: 't² (s²)', corto: 't²', f: (x, m) => m * m }, ejeY: { et: 'h (m)', corto: 'h', f: x => x }, cero: { x: true, y: true },
      uB: 'm/s^2', uA: 'm', vacio: '0.0000 s',
      nuevaFila: () => ({ err: gauss(0.0015) }),
      medir: f => red(Math.sqrt(2 * (f.x + f.err) / G) + gauss(0.0004), 1e-4),
      duracion: () => Math.sqrt(2 * 1.62 / G) + 0.25,
      enCurso: A => Math.min(A.t, A.valor).toFixed(4) + ' s',
      final: v => v.toFixed(4) + ' s',
      resultado: aj => ({ simbolo: 'g', valor: 2 * aj.b, sigma: 2 * aj.sb, u: 'm/s^2', ref: G, refTxt: 'valor de g que usa el simulador', extras: [`Intercepto: ${ci(aj.a, aj.sa)} m. Si su valor absoluto es menor que unas dos veces su incertidumbre, es compatible con cero.`] }),
      dibujar: dibCaida,
    },
    {
      id: 'segunda-ley', titulo: 'Segunda ley de Newton en riel de aire', unidad: 'u3', temas: ['newton'],
      resumen: 'Pasa pesas del carrito al portapesas, mide el tiempo en recorrer 0.800 m y comprueba que la aceleración es proporcional a la fuerza.',
      objetivo: 'Verificar que la aceleración de un sistema de masa constante es proporcional a la fuerza neta y obtener la masa del sistema a partir de la pendiente.',
      formulas: ['a = \\frac{F}{M_T}', 'a = \\frac{2 d}{t^2}'],
      fundamento: ['El sistema (carrito, portapesas y pesas) tiene masa total $M_T$ constante: las pesas solo se pasan del carrito al portapesas. La fuerza neta es el peso colgante $F = m g$, así que la gráfica $a$ vs $F$ es una recta de pendiente $1/M_T$.', 'Como el carrito parte del reposo en la fotopuerta 1, la aceleración se obtiene del tiempo $t$ en recorrer la distancia $d$ hasta la fotopuerta 2.'],
      materiales: ['Riel de aire con compresor', 'Carrito deslizador', 'Polea de baja fricción', 'Portapesas de 10 g y 9 pesas de 10 g', 'Dos fotopuertas separadas d = 0.800 m y cronómetro (resolución 1 ms)', 'Masa total del sistema medida con balanza: 0.500 kg'],
      procedimiento: ['Elige la masa colgante m; las demás pesas quedan sobre el carrito.', 'Pulsa «Soltar el carrito» y anota el tiempo entre las fotopuertas. Repite 3 veces.', 'Repite para al menos 5 masas colgantes distintas.', 'Revisa la gráfica a vs F: su pendiente es 1/M_T.', 'Compara la masa obtenida con la medida con balanza.'],
      supuestos: ['Cuerda y polea ideales, de masa despreciable.', 'Queda una fricción residual pequeña (riel y polea) que el simulador mantiene constante.', 'El error aleatorio simula la variación al soltar el carrito (unos 3 ms).'],
      preguntas: ['¿Por qué se pasan las pesas del carrito al portapesas en vez de agregar pesas nuevas?', '¿Qué indica el intercepto de la recta? Estima la fuerza de fricción residual.', '¿La tensión de la cuerda es igual a m g? Justifica con el diagrama de cuerpo libre de la masa colgante.', 'Compara la masa del ajuste con la medida con balanza: ¿son compatibles?'],
      modo: 'ajuste', rep: 3, boton: 'Soltar el carrito', alt: 'Montaje: riel de aire horizontal con un carrito, dos fotopuertas separadas 0.800 m y una polea con una masa colgante.',
      prop: 0.6, propM: 0.95,
      control: { id: 'm', et: 'Masa colgante m', nombre: 'la masa colgante', u: 'kg', min: 0.01, max: 0.1, paso: 0.01, v: 0.03 },
      colX: [{ et: 'm', u: 'kg', f: x => x.toFixed(3) }, { et: 'F = m g', u: 'N', f: x => (x * G).toFixed(4) }],
      lect: { et: i => `t_${i + 1}`, u: 's', dec: 3 }, medio: { et: 't_{prom}', u: 's', dec: 3 },
      derivadas: [{ et: 'a = 2d/t_{prom}^2', u: 'm/s^2', f: (x, m) => (2 * D_RIEL / (m * m)).toFixed(4) }],
      ejeX: { et: 'F (N)', corto: 'F', f: x => x * G }, ejeY: { et: 'a (m/s²)', corto: 'a', f: (x, m) => 2 * D_RIEL / (m * m) }, cero: { x: true, y: true },
      uB: '1/kg', uA: 'm/s^2', vacio: '0.000 s',
      medir: f => red(Math.sqrt(2 * D_RIEL / ((f.x * G - F_RESIDUAL) / M_TOTAL)) + gauss(0.003), 1e-3),
      duracion: v => v + 0.3,
      animDatos: (v, f) => ({ a: (f.x * G - F_RESIDUAL) / M_TOTAL }),
      enCurso: A => Math.min(A.t, A.valor).toFixed(3) + ' s',
      final: v => v.toFixed(3) + ' s',
      resultado: aj => ({ simbolo: 'M_T', valor: 1 / aj.b, sigma: aj.sb / (aj.b * aj.b), u: 'kg', ref: M_TOTAL, refTxt: 'masa total medida con balanza', extras: [`Intercepto: ${ci(aj.a, aj.sa)} m/s². Un intercepto negativo indica una fuerza que se opone al movimiento; su valor es f ≈ −a·M<sub>T</sub> = ${ci(-aj.a / aj.b, aj.sa / aj.b)} N.`] }),
      dibujar: dibNewton,
    },
    {
      id: 'ley-hooke', titulo: 'Ley de Hooke: constante de un resorte', unidad: 'u7', temas: ['elasticidad', 'conservacion'],
      resumen: 'Cuelga masas de un resorte, lee su longitud en una regla y obtén la constante elástica k con un ajuste lineal.',
      objetivo: 'Determinar la constante elástica de un resorte a partir de la relación lineal entre la fuerza aplicada y su longitud.',
      formulas: ['F = k (L - L_0)', 'U_e = \\frac{1}{2} k x^2'],
      fundamento: ['En equilibrio, el peso de las masas colgadas $F = m g$ es igual a la fuerza del resorte. Si graficas $F$ en función de la lectura $L$, la pendiente es $k$ y el corte con el eje horizontal es la longitud sin carga $L_0$.', 'Con $k$ conocida puedes calcular la energía potencial elástica almacenada para un estiramiento $x = L - L_0$.'],
      materiales: ['Soporte con tres resortes (A, B y C) de constante desconocida', 'Portapesas y masas de 50 g', 'Regla vertical (resolución 1 mm) con indicador'],
      procedimiento: ['Elige un resorte. Empieza sin masas (m = 0) y lee la regla.', 'Agrega masas de 50 g en 50 g. En cada carga lee la regla al cargar y al descargar (2 lecturas).', 'Registra al menos 5 cargas distintas.', 'Revisa la gráfica F vs L: su pendiente es k.', 'Escribe tu resultado y luego revela el valor de referencia.'],
      supuestos: ['El resorte trabaja en su zona elástica: no queda deformado.', 'Se desprecia la masa del resorte.', 'El error aleatorio simula la lectura de la regla (paralaje de unos 0.6 mm).'],
      preguntas: ['¿Por qué se grafica F en función de L y no al revés para obtener k?', '¿Qué representa el corte de la recta con el eje horizontal?', 'Con tu valor de k, calcula la energía almacenada con la carga máxima.', '¿Cuál de los tres resortes es más rígido? ¿Cómo lo ves en la gráfica?'],
      modo: 'ajuste', rep: 2, boton: 'Leer la regla', alt: 'Montaje: resorte colgado de un soporte, con un indicador frente a una regla vertical y masas de 50 g.',
      prop: 0.62, propM: 1.05, transicion: 0.9,
      selector: { et: 'Resorte', ops: [['A', 'A'], ['B', 'B'], ['C', 'C']], v: 'A', cambio: 'resorte' },
      control: { id: 'm', et: 'Masa colgada m', nombre: 'la masa colgada', u: 'kg', min: 0, max: 0.3, paso: 0.05, v: 0 },
      colX: [{ et: 'm', u: 'kg', f: x => x.toFixed(3) }, { et: 'F = m g', u: 'N', f: x => (x * G).toFixed(3) }],
      lect: { et: i => (i ? 'L_{descarga}' : 'L_{carga}'), u: 'm', dec: 3 }, medio: { et: 'L_{prom}', u: 'm', dec: 4 },
      derivadas: [],
      ejeX: { et: 'L (m)', corto: 'L', f: (x, m) => m }, ejeY: { et: 'F (N)', corto: 'F', f: x => x * G }, cero: { x: false, y: true },
      uB: 'N/m', uA: 'N', vacio: '— m',
      ocultos: () => ({ k: { A: 20 + 10 * Math.random(), B: 40 + 15 * Math.random(), C: 70 + 20 * Math.random() }, L0: { A: 0.15 + 0.02 * Math.random(), B: 0.13 + 0.02 * Math.random(), C: 0.11 + 0.02 * Math.random() } }),
      medir: (f, est) => red(longitud(f.x, est) + gauss(0.0006), 1e-3),
      duracion: () => 0.35,
      enCurso: () => 'leyendo…',
      final: v => v.toFixed(3) + ' m',
      resultado: (aj, est) => ({ simbolo: 'k', valor: aj.b, sigma: aj.sb, u: 'N/m', ref: est.ocultos.k[est.sel], refTxt: `constante del resorte ${est.sel} en el simulador`, extras: [`Longitud sin carga estimada: L<sub>0</sub> = −a/b ≈ ${F1.sig(-aj.a / aj.b, 3)} m.`] }),
      dibujar: dibHooke,
    },
    {
      id: 'rozamiento', titulo: 'Coeficiente de rozamiento estático', unidad: 'u3', temas: ['friccion'],
      resumen: 'Inclina un plano hasta que el bloque empieza a deslizar, repite la medición y calcula μs con su incertidumbre.',
      objetivo: 'Determinar el coeficiente de rozamiento estático entre un bloque y un plano a partir del ángulo crítico, y estimar su incertidumbre con mediciones repetidas.',
      formulas: ['\\mu_s = \\tan \\theta_c', '\\sigma_{\\mu} = \\frac{\\sigma_{\\theta}}{\\cos^2 \\theta_c}'],
      fundamento: ['Justo antes de deslizar, la fricción estática alcanza su máximo: $m g sen \\theta_c = \\mu_s m g cos \\theta_c$, de donde $\\mu_s = tan \\theta_c$.', 'El ángulo crítico cambia un poco entre ensayos, por eso se repite la medición y se usa el promedio. Su incertidumbre es $s/\\sqrt{n}$ y se propaga a $\\mu_s$ con el ángulo en radianes.'],
      materiales: ['Plano inclinable con transportador (resolución 0.5°)', 'Bloques A (madera), B (aluminio) y C (caucho)'],
      procedimiento: ['Elige un bloque y colócalo en la parte alta del plano.', 'Pulsa «Inclinar el plano»: sube lentamente hasta que el bloque desliza y se lee el ángulo.', 'Repite al menos 8 veces con el mismo bloque.', 'Revisa el promedio, la desviación estándar y μs.', 'Escribe tu resultado y luego revela el valor de referencia.'],
      supuestos: ['El plano se inclina despacio y sin sacudidas.', 'La rugosidad cambia un poco entre ensayos: el coeficiente varía alrededor de su valor medio (unos 5 %).', 'Los coeficientes son valores del simulador, no datos tabulados de esos materiales.'],
      preguntas: ['¿Por qué no basta con una sola medición del ángulo?', '¿Cómo cambia la incertidumbre del promedio si duplicas el número de ensayos?', '¿Depende μs de la masa del bloque? Justifica con las ecuaciones.', 'Después de empezar a deslizar el bloque acelera: ¿qué dice eso de μk comparado con μs?'],
      modo: 'estadistica', rep: 1, boton: 'Inclinar el plano', alt: 'Montaje: plano inclinable con un bloque y un transportador en el eje de giro.',
      prop: 0.55, propM: 0.85,
      selector: { et: 'Bloque', ops: [['A', 'A · madera'], ['B', 'B · aluminio'], ['C', 'C · caucho']], v: 'A', cambio: 'bloque' },
      lect: { et: () => '\\theta_c', u: '°', dec: 1 },
      ejeX: { et: 'Ensayo', corto: 'Ensayo' }, ejeY: { et: 'θc (°)', corto: 'θc' },
      vacio: '0.0°',
      ocultos: () => ({ mu: { A: 0.32 + 0.08 * Math.random(), B: 0.2 + 0.07 * Math.random(), C: 0.55 + 0.15 * Math.random() } }),
      medir: (f, est) => red(Math.atan(est.ocultos.mu[est.sel] * (1 + gauss(0.05))) / RAD, 0.5),
      animDatos: v => ({ thc: v, acc: 0.2 * G * Math.sin(v * RAD) }),
      duracion: v => v / 8 + Math.sqrt(2 * 0.68 / (0.2 * G * Math.sin(v * RAD))) + 0.3,
      enCurso: A => Math.min(A.thc, red(8 * A.t, 0.5)).toFixed(1) + '°',
      final: v => v.toFixed(1) + '°',
      resultado: (st, est) => { const th = st.m * RAD, sth = st.sm * RAD; return { simbolo: '\\mu_s', valor: Math.tan(th), sigma: sth / Math.cos(th) ** 2, u: '', ref: est.ocultos.mu[est.sel], refTxt: `coeficiente medio del bloque ${est.sel} en el simulador`, extras: [`Ángulo crítico promedio: θ<sub>c</sub> = ${ci(st.m, st.sm)}° (desviación estándar ${F1.sig(st.s, 2)}°, ${st.n} ensayos).`] }; },
      dibujar: dibFriccion,
    },
    {
      id: 'arquimedes', titulo: 'Principio de Arquímedes: densidad de un líquido', unidad: 'u9', temas: ['hidrostatica'],
      resumen: 'Sumerge poco a poco un cilindro colgado de un sensor de fuerza y obtén la densidad del líquido con un ajuste lineal.',
      objetivo: 'Determinar la densidad de un líquido a partir de cómo disminuye el peso aparente de un cilindro al sumergirlo, y estimar la densidad del cilindro.',
      formulas: ['F = W - \\rho_L g A h', '\\rho_L = -\\frac{b}{g A}'],
      fundamento: ['Al sumergir el cilindro una profundidad $h$, el líquido lo empuja hacia arriba con $E = \\rho_L g A h$, donde $A$ es el área de su base. El sensor marca el peso aparente $F = W - E$.', 'La gráfica $F$ vs $h$ es una recta: su pendiente $b = -\\rho_L g A$ da la densidad del líquido y su intercepto es el peso $W$ del cilindro. Con el cilindro sumergido por completo se obtiene también su densidad: $\\rho_c = W / (g A H)$.', 'Basado en el experimento de densidad de la guía de laboratorio del curso, que usa una balanza con jinetillos; aquí se usa un sensor de fuerza.'],
      materiales: ['Soporte universal con sensor de fuerza (resolución 0.01 N)', 'Cilindro metálico de radio 2.00 cm y altura 10.0 cm, con marcas cada centímetro', 'Vaso con el líquido sobre una plataforma elevadora', 'Líquidos A, B y C de densidad desconocida'],
      procedimiento: ['Elige un líquido. Con el cilindro fuera del líquido (h = 0) lee el sensor: es el peso W.', 'Sube la plataforma para sumergir el cilindro 1 cm más y lee el sensor. Toma 3 lecturas en cada profundidad.', 'Repite hasta sumergirlo por completo (h = 10 cm); usa al menos 5 profundidades.', 'Revisa la gráfica F vs h: su pendiente es −ρ g A.', 'Escribe tu resultado y luego compáralo con el valor de referencia.'],
      supuestos: ['El cilindro no toca el fondo ni las paredes del vaso.', 'El nivel del líquido casi no sube al sumergir el cilindro (vaso ancho); la profundidad se lee en las marcas del cilindro.', 'El error aleatorio simula la lectura de la profundidad (unos 0.8 mm) y la fluctuación del sensor (unos 0.004 N).', 'Las densidades de los líquidos son valores del simulador, no datos tabulados.'],
      preguntas: ['¿Por qué el peso aparente disminuye de forma lineal con h?', '¿Qué representa el intercepto de la recta? Compáralo con tu primera lectura a h = 0.', 'Con tus datos, calcula la densidad del cilindro. ¿De qué material podría ser?', '¿Qué pasaría con la gráfica si siguieras bajando el cilindro después de sumergirlo por completo?'],
      modo: 'ajuste', rep: 3, boton: 'Leer el sensor', alt: 'Montaje: cilindro colgado de un sensor de fuerza, parcialmente sumergido en un vaso con líquido sobre una plataforma elevadora.',
      prop: 0.62, propM: 1.05, transicion: 0.8,
      selector: { et: 'Líquido', ops: [['A', 'A · agua'], ['B', 'B · aceite'], ['C', 'C · salmuera']], v: 'A', cambio: 'líquido' },
      control: { id: 'h', et: 'Profundidad sumergida h', nombre: 'la profundidad', u: 'm', min: 0, max: 0.1, paso: 0.01, v: 0 },
      colX: [{ et: 'h', u: 'm', f: x => x.toFixed(3) }],
      lect: { et: i => `F_${i + 1}`, u: 'N', dec: 2 }, medio: { et: 'F_{prom}', u: 'N', dec: 3 },
      derivadas: [],
      ejeX: { et: 'h (m)', corto: 'h', f: x => x }, ejeY: { et: 'F (N)', corto: 'F', f: (x, m) => m }, cero: { x: true, y: false },
      uB: 'N/m', uA: 'N', vacio: '0.00 N',
      ocultos: () => ({ rho: { A: 997, B: 880 + 50 * Math.random(), C: 1080 + 120 * Math.random() }, m: 0.330 + 0.02 * Math.random() }),
      nuevaFila: () => ({ err: gauss(0.0008) }),
      medir: (f, est) => red(est.ocultos.m * G - est.ocultos.rho[est.sel] * G * A_CIL * Math.max(0, f.x + f.err) + gauss(0.004), 0.01),
      duracion: () => 0.5,
      enCurso: () => 'midiendo…',
      final: v => v.toFixed(2) + ' N',
      resultado: (aj, est) => ({ simbolo: '\\rho_L', valor: -aj.b / (G * A_CIL), sigma: aj.sb / (G * A_CIL), u: 'kg/m^3', ref: est.ocultos.rho[est.sel], refTxt: `densidad del líquido ${est.sel} en el simulador`,
        extras: [`Intercepto: peso del cilindro W = ${ci(aj.a, aj.sa)} N.`, `Densidad del cilindro: ρ<sub>c</sub> = W / (g A H) = ${ci(aj.a / (G * A_CIL * H_CIL), aj.sa / (G * A_CIL * H_CIL))} kg/m³.`] }),
      dibujar: dibArquimedes,
    },
  ];
  F1.LABS = LABS;

  // Ilustraciones de las tarjetas (SVG en línea).
  const ICONO = {
    'caida-libre': '<rect x="22" y="8" width="5" height="64" rx="1" fill="var(--linea)" stroke="var(--tinta-2)"/><rect x="22" y="8" width="34" height="4" fill="var(--linea)"/><rect x="48" y="12" width="14" height="8" fill="var(--tinta-2)"/><circle cx="55" cy="26" r="5" fill="#6b6f76"/><path d="M55 34v18" stroke="var(--guinda)" stroke-dasharray="3 3"/><path d="M45 56h4m12 0h4M45 60h20" stroke="var(--azul)" stroke-width="4"/><rect x="74" y="14" width="10" height="56" fill="var(--oro)" opacity=".35"/><path d="M74 20h5M74 30h5M74 40h5M74 50h5M74 60h5" stroke="var(--tinta-2)"/><rect x="12" y="72" width="70" height="4" fill="var(--tinta-2)"/>',
    'segunda-ley': '<rect x="8" y="44" width="96" height="5" fill="var(--linea)" stroke="var(--tinta-2)"/><rect x="30" y="32" width="26" height="12" fill="var(--guinda)"/><circle cx="106" cy="42" r="6" fill="var(--crema-2)" stroke="var(--tinta-2)"/><path d="M56 38l50-2M112 42v14" stroke="var(--tinta-2)"/><rect x="107" y="56" width="10" height="12" fill="var(--oro)" stroke="var(--tinta-2)"/><rect x="24" y="24" width="3" height="20" fill="var(--azul)"/><rect x="80" y="24" width="3" height="20" fill="var(--azul)"/>',
    'ley-hooke': '<rect x="20" y="6" width="60" height="6" fill="var(--tinta-2)"/><path d="M45 12v4l8 3-16 5 16 5-16 5 16 5-16 5 8 3v4" fill="none" stroke="var(--tinta-2)" stroke-width="1.6"/><path d="M45 52v6M41 52h34" stroke="var(--guinda)" stroke-width="2"/><rect x="36" y="58" width="18" height="5" fill="var(--oro)" stroke="var(--tinta-2)"/><rect x="36" y="64" width="18" height="5" fill="var(--oro)" stroke="var(--tinta-2)"/><rect x="74" y="12" width="10" height="62" fill="var(--oro)" opacity=".35"/><path d="M84 22h-5M84 32h-5M84 42h-5M84 52h-5M84 62h-5" stroke="var(--tinta-2)"/>',
    'rozamiento': '<rect x="10" y="68" width="100" height="4" fill="var(--tinta-2)"/><path d="M16 68 104 30" stroke="var(--tinta-2)" stroke-width="4"/><g transform="rotate(-23.4 66 46)"><rect x="56" y="36" width="20" height="11" fill="var(--guinda)"/></g><path d="M104 32v36" stroke="var(--tinta-2)" stroke-width="2"/><path d="M44 68a28 28 0 0 0-2-11" fill="none" stroke="var(--oro)" stroke-width="3"/><text x="48" y="64" font-size="9" fill="var(--tinta-2)">θ</text>',
    'arquimedes': '<rect x="30" y="6" width="60" height="5" fill="var(--tinta-2)"/><rect x="52" y="11" width="16" height="14" fill="var(--linea)" stroke="var(--tinta-2)"/><path d="M60 25v8" stroke="var(--tinta-2)"/><rect x="52" y="33" width="16" height="26" fill="var(--tinta-2)" opacity=".5" stroke="var(--tinta)"/><rect x="34" y="44" width="52" height="24" fill="var(--azul)" opacity=".22"/><path d="M34 38v30h52V38" fill="none" stroke="var(--tinta)" stroke-width="2"/><path d="M34 44h52" stroke="var(--azul)"/><path d="M30 70h60M36 72l48 6M84 72l-48 6M24 78h72" stroke="var(--tinta-2)" stroke-width="2"/>',
  };
  const icono = id => `<svg viewBox="0 0 120 80" aria-hidden="true" style="width:100%;height:100%">${ICONO[id] || ''}</svg>`;
  F1.iconoLab = icono;

  /* ---------------- datos guardados en el navegador ---------------- */
  const clave = id => 'f1.lab.' + id;
  function cargar(L) {
    let e = null;
    try { e = JSON.parse(localStorage.getItem(clave(L.id))); } catch (er) { e = null; }
    e = Object.assign({ filas: [], sel: L.selector?.v || '', revelado: false }, e || {});
    if (L.ocultos && !e.ocultos) e.ocultos = L.ocultos();
    e.filas = (e.filas || []).filter(f => f && Array.isArray(f.lect) && f.lect.length);
    return e;
  }
  const nDatos = id => { try { return (JSON.parse(localStorage.getItem(clave(id)))?.filas || []).reduce((s, f) => s + (f.lect?.length || 0), 0); } catch (e) { return 0; } };

  // Laboratorio del sílabo al que corresponde una experiencia virtual (si lo hay).
  const labSilabo = id => (DB().d.silabo?.laboratorios || []).find(l => l.labs.includes(id));

  /* ---------------- lista ---------------- */
  const previa = { parabolico: 'parabolico', cinematica: 'graficas', newton: 'dcl', energia: 'energia', choques: 'choque' };
  V.laboratorio = () => F1.cabecera('Laboratorio virtual', 'Experiencias con toma de datos y simulaciones interactivas. Se usan sin cuenta: tus mediciones quedan guardadas en este navegador.') +
    `<section class="band"><div class="in">
      <div class="sec-tit"><h2>Experiencias con toma de datos</h2></div>
      <p class="muted" style="margin:-6px 0 16px">Como en el laboratorio presencial: mides con instrumentos que tienen resolución y error aleatorio, completas la tabla, ajustas una recta y reportas el resultado con su incertidumbre.</p>
      <div class="rejilla">${LABS.map(L => { const n = nDatos(L.id); return `<a class="tarjeta sim-card" href="#/laboratorio/${L.id}">
        <span class="prev lab-prev">${icono(L.id)}</span><span class="txt"><span class="chips">${F1.chipUnidad(L.unidad)}${labSilabo(L.id) ? `<span class="chip basico">Lab. N.° ${labSilabo(L.id).n} del sílabo</span>` : ''}</span><h3 style="margin-top:8px">${esc(L.titulo)}</h3><p>${esc(L.resumen)}</p>
        ${n ? `<span class="chip ok">${F1.ico.tabla} ${n} lectura${n === 1 ? '' : 's'} guardada${n === 1 ? '' : 's'}</span>` : ''}</span></a>`; }).join('')}</div>
      <div class="sec-tit" style="margin-top:36px"><h2>Simulaciones de conceptos</h2></div>
      <p class="muted" style="margin:-6px 0 16px">Sin error de medición: cambia una variable a la vez y observa su efecto. Cada simulación indica sus supuestos.</p>
      <div class="rejilla">${DB().d.simulaciones.map(s => `<a class="tarjeta sim-card" href="#/simulaciones/${s.id}">
        <span class="prev">${F1.diagrama(previa[s.id] || 'parabolico')}</span><span class="txt">${F1.chipUnidad(s.unidad)}<h3 style="margin-top:8px">${esc(s.titulo)}</h3><p>${esc(s.resumen)}</p></span></a>`).join('')}</div>
      <div class="nota" style="margin-top:24px"><h4>Propuestas para ampliar el laboratorio</h4>
        <p style="margin:0">Laboratorios del sílabo que todavía no tienen una experiencia virtual: N.° 1 Medición; N.° 3 Trabajo y energía / Dinámica de rotación (por ejemplo, polea con masa, unidad 6); N.° 5 Nivel de intensidad sonora, cuerdas vibrantes y velocidad del sonido (unidad 8); N.° 6 Dilatación lineal y calor específico de los sólidos (unidad 10). <a href="#/curso">Ver los laboratorios del sílabo</a>.</p></div>
    </div></section>`;
  V.simulaciones = V.laboratorio;

  /* ---------------- experiencia ---------------- */
  V.experiencia = ({ id }) => {
    const L = LABS.find(l => l.id === id);
    if (!L) return V.noEncontrado();
    DB().contar('vistas', 'lab:' + id);
    F1.avance.reciente('#/laboratorio/' + id, L.titulo);
    const ruta = '#/laboratorio/' + id;
    return F1.cabecera(L.titulo, esc(L.objetivo), [['Laboratorio virtual', '#/laboratorio'], [L.titulo]]) +
    `<section class="band" style="padding-top:20px"><div class="in">
      <div class="chips" style="margin-bottom:14px;align-items:center">${F1.chipUnidad(L.unidad)}${labSilabo(id) ? `<a class="chip basico" href="#/curso">${F1.ico.lab} Laboratorio N.° ${labSilabo(id).n} del sílabo</a>` : ''}${L.temas.map(t => DB().tema(t)).filter(Boolean).map(t => `<a class="chip" href="#/temas/${t.id}">Tema: ${esc(t.titulo)}</a>`).join('')}
        ${F1.botonFavorito('lab', id, L.titulo, ruta)}</div>
      <div class="sim lab">
        <div>
          <div class="lienzo"><canvas id="lzLab" role="img" aria-label="${esc(L.alt)}"></canvas></div>
          <div class="lecturas" aria-live="polite">
            <div class="lectura"><small>Última lectura</small><b id="lecInst">—</b></div>
            <div class="lectura"><small>${L.modo === 'estadistica' ? 'Bloque' : esc(L.control.et)}</small><b id="lecVar">—</b></div>
            <div class="lectura"><small>${L.modo === 'estadistica' ? 'Ensayos' : 'Lecturas en este punto'}</small><b id="lecCuenta">—</b></div>
          </div>
        </div>
        <div class="controles">
          <h3>Toma de datos</h3>
          ${L.selector ? `<div class="ctrl"><div class="et"><span id="selEt">${esc(L.selector.et)}</span></div><div class="seg" role="group" aria-labelledby="selEt">${L.selector.ops.map(([v, t]) => `<button type="button" data-sel="${v}">${esc(t)}</button>`).join('')}</div></div>` : ''}
          ${L.control ? F1.simUtil.controlesHTML([L.control]) : ''}
          <div class="acciones" style="margin-top:4px"><button class="btn pri" id="medir" type="button">${F1.ico.play} ${esc(L.boton)}</button></div>
          <p id="avisoLab" class="aviso-sim" role="status"></p>
          <p class="peq muted" style="margin:10px 0 0">${L.modo === 'ajuste' ? `Toma ${L.rep} lecturas en cada punto y al menos 5 puntos distintos.` : 'Repite al menos 8 ensayos con el mismo bloque.'} <button type="button" class="enlace" id="verGuia">Ver el procedimiento</button></p>
        </div>
      </div>
      <div class="dos-col" style="margin-top:22px">
        <div>
          <div class="tarjeta" style="margin-bottom:18px"><div class="sec-tit" style="margin-bottom:10px"><h2 style="margin:0">Tabla de datos</h2>
            <div class="acciones"><button class="btn peq" id="csv" type="button">${F1.ico.descarga} Descargar CSV</button><button class="btn peq" id="borrar" type="button">${F1.ico.basura} Borrar datos</button>${L.ocultos ? '<button class="btn peq" id="nuevoEq" type="button">Cambiar de equipo</button>' : ''}</div></div>
            <div class="tabla-wrap"><table class="t datos-lab" id="tDatos"></table></div></div>
          <div class="tarjeta" style="margin-bottom:18px"><h2>${L.modo === 'ajuste' ? 'Gráfica y ajuste lineal' : 'Dispersión de los ensayos'}</h2>
            <div class="lienzo grafica"><canvas id="lzGraf" role="img" aria-label="${L.modo === 'ajuste' ? `Gráfica de ${esc(L.ejeY.et)} en función de ${esc(L.ejeX.et)} con la recta de ajuste` : 'Ángulo crítico de cada ensayo con su promedio'}. Los valores están en la tabla de datos."></canvas></div>
            <p id="resAjuste" class="peq" style="margin:10px 0 0"></p></div>
          <div class="tarjeta"><h2>Resultado</h2><div id="resultado" aria-live="polite"></div></div>
        </div>
        <aside class="lateral" id="guia" tabindex="-1" aria-label="Guía de la experiencia">
          <div class="tarjeta"><h3>Fundamento</h3>${L.formulas.map(f => `<p class="m" style="font-size:20px;margin:.3em 0">${F1.fx(f)}</p>`).join('')}${L.fundamento.map(p => `<p class="peq">${F1.tx(p)}</p>`).join('')}</div>
          <div class="tarjeta"><h3>Materiales</h3><ul class="peq">${L.materiales.map(m => `<li>${esc(m)}</li>`).join('')}</ul></div>
          <div class="tarjeta"><h3>Procedimiento</h3><ol class="peq">${L.procedimiento.map(m => `<li>${esc(m)}</li>`).join('')}</ol></div>
          <div class="tarjeta"><h3>Preguntas para el informe</h3><ol class="peq">${L.preguntas.map(m => `<li>${esc(m)}</li>`).join('')}</ol></div>
          <div class="nota"><h4>Modelo y datos simulados</h4><ul class="peq">${L.supuestos.map(m => `<li>${esc(m)}</li>`).join('')}</ul>
            <p class="peq muted" style="margin:.5em 0 0">Los datos son simulados para practicar el análisis; no reemplazan la práctica presencial.</p></div>
        </aside>
      </div>
    </div></section>`;
  };

  V.experiencia.montar = (raiz, { id }) => {
    const L = LABS.find(l => l.id === id);
    if (!L) return;
    const U = F1.simUtil;
    const est = cargar(L);
    const c = L.control;
    const vals = {};
    if (c) vals[c.id] = est.x != null ? est.x : c.v;
    let col = U.paleta(), anim = null, trans = null, hover = -1, puntosPx = [], analisis = { pts: [] };
    let ultimo = est.ultimo || null;
    const guardar = () => { try { localStorage.setItem(clave(L.id), JSON.stringify(est)); } catch (e) { F1.toast('No se pudieron guardar los datos en este navegador.'); } };
    const btn = F1.qs('#medir', raiz);
    const aviso = (t, tipo = '') => { const a = F1.qs('#avisoLab', raiz); a.textContent = t; a.dataset.tipo = tipo; };

    const display = () => anim ? L.enCurso(anim) : ultimo ? L.final(ultimo.valor) : L.vacio;
    const ctxDibujo = () => ({ x: c ? vals[c.id] : null, sel: est.sel, anim, trans, display: display(), fin: L.id === 'rozamiento' && ultimo ? { th: ultimo.valor, s: 0.12 } : null });
    const lz = U.crearLienzo(F1.qs('#lzLab', raiz), w => (w < 560 ? L.propM : L.prop), () => dibujar());
    const lg = U.crearLienzo(F1.qs('#lzGraf', raiz), w => (w < 560 ? 0.8 : 0.52), () => grafica());
    function dibujar() { if (lz.W) L.dibujar(lz.ctx, lz.W, lz.H, col, ctxDibujo(), est); }

    const fmtX = x => `${x.toFixed(3)} ${c.u}`;
    function pintarLecturas() {
      F1.qs('#lecInst', raiz).textContent = display();
      if (L.modo === 'estadistica') {
        F1.qs('#lecVar', raiz).textContent = L.selector.ops.find(o => o[0] === est.sel)?.[1] || est.sel;
        F1.qs('#lecCuenta', raiz).textContent = String(est.filas.length);
      } else {
        F1.qs('#lecVar', raiz).textContent = fmtX(vals[c.id]);
        const f = est.filas.find(f => Math.abs(f.x - vals[c.id]) < 1e-9);
        F1.qs('#lecCuenta', raiz).textContent = `${f ? f.lect.length : 0} de ${L.rep}`;
      }
    }

    const loop = U.bucle(t => {
      if (anim) { anim.t = t; if (t >= anim.dur) { terminar(); return false; } }
      else if (trans) { trans.t = t; if (t >= trans.dur) { trans = null; dibujar(); return false; } }
      else return false;
      dibujar(); pintarLecturas();
    });

    btn.onclick = () => {
      if (anim) return;
      let fila;
      if (L.modo === 'estadistica') fila = { x: est.filas.length + 1, lect: [] };
      else {
        const x = vals[c.id];
        fila = est.filas.find(f => Math.abs(f.x - x) < 1e-9);
        if (fila && fila.lect.length >= L.rep) { aviso(`Ya tienes ${L.rep} lecturas para ${fmtX(x)}. Cambia ${c.nombre} para medir otro punto.`); return; }
        if (!fila) fila = { x, lect: [], ...(L.nuevaFila?.(x, est) || {}) };
      }
      const valor = L.medir(fila, est);
      const dur = reducido() ? 0 : L.duracion(valor, fila, est);
      anim = { t: 0, dur, valor, fila, ...(L.animDatos?.(valor, fila, est) || {}) };
      trans = null;
      btn.disabled = true; aviso('');
      F1.qsa('.controles input, .controles .seg button', raiz).forEach(el => { el.disabled = true; });
      if (!dur) terminar(); else loop.iniciar();
    };
    function terminar() {
      const { valor, fila } = anim;
      anim = null;
      if (!est.filas.includes(fila)) est.filas.push(fila);
      fila.lect.push(valor);
      ultimo = { valor, x: fila.x };
      est.ultimo = ultimo;
      guardar();
      btn.disabled = false;
      F1.qsa('.controles input, .controles .seg button', raiz).forEach(el => { el.disabled = false; });
      if (L.modo === 'ajuste' && fila.lect.length === L.rep) aviso(`Punto completo. Cambia ${c.nombre} para el siguiente.`, 'ok');
      dibujar(); pintarTodo();
    }

    // Control de la variable independiente.
    if (c) {
      let previo = vals[c.id];
      U.enlazarControles(raiz, [c], vals, () => {
        est.x = vals[c.id]; guardar();
        if (L.transicion && !anim && !reducido()) { trans = { t: 0, dur: L.transicion, desde: previo }; loop.iniciar(); }
        previo = vals[c.id];
        aviso(''); dibujar(); pintarLecturas();
      });
    }
    // Selector de resorte o bloque.
    const pintarSel = () => F1.qsa('[data-sel]', raiz).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.sel === est.sel)));
    F1.qsa('[data-sel]', raiz).forEach(b => b.onclick = async () => {
      if (b.dataset.sel === est.sel) return;
      if (est.filas.length && !await F1.confirmar(`¿Cambiar de ${L.selector.cambio}?`, `Los datos de la tabla son del ${L.selector.cambio} ${est.sel}. Al cambiar se borran; descárgalos antes en CSV si los necesitas.`, 'Cambiar y borrar', true)) return;
      est.sel = b.dataset.sel; est.filas = []; est.revelado = false; ultimo = null; est.ultimo = null;
      guardar(); pintarSel(); dibujar(); pintarTodo();
    });
    pintarSel();

    F1.qs('#borrar', raiz).onclick = async () => {
      if (!est.filas.length) return F1.toast('La tabla ya está vacía.');
      if (!await F1.confirmar('¿Borrar todos los datos?', 'Se borra la tabla de esta experiencia en este navegador. Descárgala antes en CSV si la necesitas.', 'Borrar datos', true)) return;
      est.filas = []; est.revelado = false; ultimo = null; est.ultimo = null; guardar(); dibujar(); pintarTodo();
    };
    const ne = F1.qs('#nuevoEq', raiz);
    if (ne) ne.onclick = async () => {
      if (!await F1.confirmar('¿Cambiar de equipo?', 'Se usa otro equipo del mismo tipo (resortes, bloques, líquidos o cilindro), con valores ocultos nuevos. La tabla actual se borra.', 'Cambiar de equipo', true)) return;
      est.ocultos = L.ocultos(); est.filas = []; est.revelado = false; ultimo = null; est.ultimo = null; guardar(); dibujar(); pintarTodo();
      F1.toast('Equipo cambiado: empieza a medir de nuevo.');
    };
    F1.qs('#verGuia', raiz).onclick = () => { const g = F1.qs('#guia', raiz); g.scrollIntoView({ behavior: reducido() ? 'auto' : 'smooth', block: 'start' }); g.focus({ preventScroll: true }); };
    F1.qs('#csv', raiz).onclick = () => {
      if (!est.filas.length) return F1.toast('Aún no hay datos para descargar.');
      const { cab, filas } = tabla();
      const limpiar = s => String(s).replace(/<[^>]+>/g, '').replace(/"/g, '""');
      const csv = [cab.map(h => `"${limpiar(h.txt)}"`).join(','), ...filas.map(f => f.celdas.map(v => `"${limpiar(v)}"`).join(','))].join('\r\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }));
      a.download = `${L.id}${est.sel ? '-' + est.sel : ''}-datos.csv`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    };

    // Tabla: columnas de la variable, lecturas, promedio y magnitudes derivadas.
    function tabla() {
      const filas = est.filas.map((f, i) => ({ f, i }));
      const cab = [];
      const plano = s => s.replace(/\\theta/g, 'θ').replace(/\\tan\s*/g, 'tan ').replace(/\\mu/g, 'μ').replace(/[{}\\]/g, '').replace(/\^2/g, '²').replace(/_/g, ' ');
      const th = (et, u) => ({ html: `${F1.fx(et)}${u ? ` (${F1.u(u)})` : ''}`, txt: `${plano(et)}${u ? ` (${plano(u)})` : ''}` });
      if (L.modo === 'estadistica') {
        cab.push({ html: 'Ensayo', txt: 'Ensayo' }, th('\\theta_c', '°'), th('\\tan \\theta_c', ''));
        return { cab, filas: filas.map(({ f, i }) => ({ i, celdas: [String(f.x), f.lect[0].toFixed(1), Math.tan(f.lect[0] * RAD).toFixed(3)] })) };
      }
      filas.sort((a, b) => a.f.x - b.f.x);
      L.colX.forEach(k => cab.push(th(k.et, k.u)));
      for (let r = 0; r < L.rep; r++) cab.push(th(L.lect.et(r), L.lect.u));
      if (L.rep > 1) cab.push(th(L.medio.et, L.medio.u));
      L.derivadas.forEach(k => cab.push(th(k.et, k.u)));
      return {
        cab, filas: filas.map(({ f, i }) => {
          const m = media(f.lect);
          const celdas = L.colX.map(k => k.f(f.x));
          for (let r = 0; r < L.rep; r++) celdas.push(f.lect[r] != null ? f.lect[r].toFixed(L.lect.dec) : '—');
          if (L.rep > 1) celdas.push(m.toFixed(L.medio.dec));
          L.derivadas.forEach(k => celdas.push(k.f(f.x, m)));
          return { i, celdas };
        }),
      };
    }
    function pintarTabla() {
      const { cab, filas } = tabla();
      F1.qs('#tDatos', raiz).innerHTML = `<thead><tr>${cab.map(h => `<th scope="col">${h.html}</th>`).join('')}<th><span class="oculto">Acciones</span></th></tr></thead><tbody>
        ${filas.map((f, k) => `<tr>${f.celdas.map(v => `<td>${v}</td>`).join('')}<td><button type="button" class="btn peq" data-borrar="${f.i}" aria-label="Borrar la fila ${k + 1}">${F1.ico.basura}</button></td></tr>`).join('')
        || `<tr><td colspan="${cab.length + 1}" class="muted">Aún no hay datos. ${L.modo === 'ajuste' ? `Elige ${c.nombre} y pulsa «${esc(L.boton)}».` : `Pulsa «${esc(L.boton)}» para el primer ensayo.`}</td></tr>`}</tbody>`;
      F1.qsa('[data-borrar]', raiz).forEach(b => b.onclick = () => {
        est.filas.splice(+b.dataset.borrar, 1);
        if (L.modo === 'estadistica') est.filas.forEach((f, k) => { f.x = k + 1; });
        guardar(); pintarTodo(); F1.toast('Fila borrada.');
      });
    }

    function analizar() {
      const pts = est.filas.map(f => {
        const m = media(f.lect);
        return L.modo === 'estadistica' ? { x: f.x, y: f.lect[0] } : { x: L.ejeX.f(f.x, m), y: L.ejeY.f(f.x, m) };
      });
      analisis = { pts };
      if (L.modo === 'ajuste') analisis.aj = ajusteLineal(pts.map(p => p.x), pts.map(p => p.y));
      else analisis.st = estadistica(pts.map(p => p.y));
    }

    function grafica() {
      const { ctx, W, H } = lg;
      if (!W) return;
      ctx.clearRect(0, 0, W, H);
      const A = analisis;
      const m = { l: 62, r: 18, t: 34, b: 50 };
      const pw = W - m.l - m.r, ph = H - m.t - m.b;
      puntosPx = [];
      if (!A.pts.length) { texto(ctx, 'La gráfica aparece cuando registras datos.', W / 2, H / 2, col.ink2, { align: 'center', size: 14 }); return; }
      const xs = A.pts.map(p => p.x);
      let ys = A.pts.map(p => p.y);
      if (A.st) ys = ys.concat([A.st.m - A.st.s, A.st.m + A.st.s]);
      let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      if (A.st) { x0 = 0; x1 = Math.max(x1, 8) + 1; }
      else {
        const dx = (x1 - x0) || Math.abs(x1) || 1;
        if (L.cero.x) x0 = Math.min(0, x0); else x0 -= dx * 0.1;
        x1 += dx * 0.08;
      }
      const dy = (y1 - y0) || Math.abs(y1) || 1;
      if (L.cero?.y) y0 = Math.min(0, y0); else y0 -= dy * 0.15;
      y1 += dy * 0.12;
      const sx = A.st ? Math.max(1, Math.round(pasoBonito(x1 - x0, W < 500 ? 4 : 8))) : pasoBonito(x1 - x0, W < 500 ? 4 : 6);
      const sy = pasoBonito(y1 - y0, 5);
      x0 = Math.floor(x0 / sx + 1e-9) * sx; x1 = Math.ceil(x1 / sx - 1e-9) * sx; y0 = Math.floor(y0 / sy + 1e-9) * sy; y1 = Math.ceil(y1 / sy - 1e-9) * sy;
      const X = v => m.l + (v - x0) / (x1 - x0) * pw, Y = v => m.t + ph - (v - y0) / (y1 - y0) * ph;
      ctx.lineWidth = 1;
      for (let v = x0; v <= x1 + sx * 1e-6; v += sx) {
        const px = Math.round(X(v)) + 0.5;
        ctx.strokeStyle = alfa(col.ink2, 0.13); ctx.beginPath(); ctx.moveTo(px, m.t); ctx.lineTo(px, m.t + ph); ctx.stroke();
        texto(ctx, fmtEje(+v.toPrecision(6)), px, m.t + ph + 16, col.ink2, { size: 11, align: 'center' });
      }
      for (let v = y0; v <= y1 + sy * 1e-6; v += sy) {
        const py = Math.round(Y(v)) + 0.5;
        ctx.strokeStyle = alfa(col.ink2, Math.abs(v) < sy * 1e-6 ? 0.45 : 0.13); ctx.beginPath(); ctx.moveTo(m.l, py); ctx.lineTo(m.l + pw, py); ctx.stroke();
        texto(ctx, fmtEje(+v.toPrecision(6)), m.l - 6, py + 4, col.ink2, { size: 11, align: 'right' });
      }
      ctx.strokeStyle = alfa(col.ink2, 0.6); ctx.beginPath(); ctx.moveTo(m.l + 0.5, m.t); ctx.lineTo(m.l + 0.5, m.t + ph + 0.5); ctx.lineTo(m.l + pw, m.t + ph + 0.5); ctx.stroke();
      texto(ctx, L.ejeX.et, m.l + pw / 2, H - 10, col.ink, { size: 12, align: 'center' });
      ctx.save(); ctx.translate(14, m.t + ph / 2); ctx.rotate(-Math.PI / 2); texto(ctx, L.ejeY.et, 0, 0, col.ink, { size: 12, align: 'center' }); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(m.l, m.t, pw, ph); ctx.clip();
      if (A.aj) { ctx.strokeStyle = col.az; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(x0), Y(A.aj.a + A.aj.b * x0)); ctx.lineTo(X(x1), Y(A.aj.a + A.aj.b * x1)); ctx.stroke(); }
      if (A.st) {
        ctx.fillStyle = alfa(col.az, 0.14); ctx.fillRect(m.l, Y(A.st.m + A.st.s), pw, Y(A.st.m - A.st.s) - Y(A.st.m + A.st.s));
        ctx.strokeStyle = col.az; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(m.l, Y(A.st.m)); ctx.lineTo(m.l + pw, Y(A.st.m)); ctx.stroke();
      }
      ctx.restore();
      A.pts.forEach((p, i) => {
        const px = X(p.x), py = Y(p.y);
        puntosPx.push({ px, py, p });
        ctx.beginPath(); ctx.arc(px, py, i === hover ? 6.5 : 5, 0, 2 * Math.PI); ctx.fillStyle = col.g; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = col.pap; ctx.stroke();
      });
      // Leyenda.
      let lx = m.l + 4;
      const ly = 16;
      ctx.beginPath(); ctx.arc(lx + 5, ly - 4, 5, 0, 2 * Math.PI); ctx.fillStyle = col.g; ctx.fill();
      texto(ctx, 'Datos', lx + 14, ly, col.ink, { size: 12 }); lx += 62;
      if (A.aj || A.st) {
        ctx.strokeStyle = col.az; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(lx, ly - 4); ctx.lineTo(lx + 20, ly - 4); ctx.stroke();
        texto(ctx, A.aj ? 'Ajuste lineal' : 'Promedio', lx + 26, ly, col.ink, { size: 12 }); lx += A.aj ? 112 : 92;
        if (A.st) { ctx.fillStyle = alfa(col.az, 0.2); ctx.fillRect(lx, ly - 10, 18, 12); texto(ctx, '± desviación estándar', lx + 24, ly, col.ink, { size: 12 }); }
      }
      if (hover >= 0 && puntosPx[hover]) {
        const q = puntosPx[hover];
        const t = A.st ? `Ensayo ${q.p.x}: ${q.p.y.toFixed(1)}°` : `${L.ejeX.corto} = ${F1.sigTxt(q.p.x, 4)}, ${L.ejeY.corto} = ${F1.sigTxt(q.p.y, 4)}`;
        ctx.font = '13px "Source Sans 3", system-ui, sans-serif';
        const w = ctx.measureText(t).width + 14;
        const bx = Math.min(W - w - 4, Math.max(4, q.px + 10)), by = Math.max(4, q.py - 34);
        ctx.fillStyle = col.pap; ctx.strokeStyle = col.ink2; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.rect(bx, by, w, 24); ctx.fill(); ctx.stroke();
        texto(ctx, t, bx + 7, by + 16, col.ink, { size: 13 });
      }
    }
    const lzg = F1.qs('#lzGraf', raiz);
    const alMover = ev => {
      const r = lzg.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
      let mejor = -1, dmin = 18;
      puntosPx.forEach((q, i) => { const d = Math.hypot(q.px - x, q.py - y); if (d < dmin) { dmin = d; mejor = i; } });
      if (mejor !== hover) { hover = mejor; grafica(); }
    };
    lzg.addEventListener('pointermove', alMover);
    lzg.addEventListener('pointerdown', alMover);
    lzg.addEventListener('pointerleave', () => { if (hover !== -1) { hover = -1; grafica(); } });

    function pintarResultado() {
      const A = analisis, box = F1.qs('#resultado', raiz), ra = F1.qs('#resAjuste', raiz);
      if (!(A.aj || A.st)) {
        ra.textContent = '';
        box.innerHTML = `<p class="vacio">${L.modo === 'ajuste' ? `Para el ajuste necesitas al menos 3 puntos con valores distintos de ${c.nombre}. Llevas ${A.pts.length}.` : `Para el promedio y su incertidumbre necesitas al menos 2 ensayos. Llevas ${A.pts.length}.`}</p>`;
        return;
      }
      const R = L.resultado(A.aj || A.st, est);
      const r = F1.conIncert(R.valor, R.sigma);
      const un = R.u ? ' ' + F1.u(R.u) : '';
      ra.innerHTML = A.aj
        ? `Recta de ajuste por mínimos cuadrados, ${F1.fx('y = a + b x')}: pendiente ${F1.fx('b')} = ${ci(A.aj.b, A.aj.sb)} ${F1.u(L.uB)}; intercepto ${F1.fx('a')} = ${ci(A.aj.a, A.aj.sa)} ${F1.u(L.uA)}; ${A.aj.n} puntos; coeficiente de correlación r = ${A.aj.r.toFixed(4)}.`
        : `${A.st.n} ensayos · promedio ${ci(A.st.m, A.st.sm)}° · desviación estándar ${F1.sig(A.st.s, 2)}°.`;
      box.innerHTML = `<p class="valor-lab">${F1.fx(R.simbolo)} = ${r.texto}${un}</p>
        <p class="peq">${R.extras.join(' ')}</p>
        <p class="peq muted">La incertidumbre es la desviación estándar ${L.modo === 'ajuste' ? 'de la pendiente del ajuste' : 'del promedio'}, redondeada a una cifra significativa (dos si empieza en 1 o 2); el valor se redondea a la misma cifra decimal.${(A.aj?.n || A.st?.n) < 5 ? ' Con pocos puntos la incertidumbre es poco confiable: toma más datos.' : ''}</p>
        ${est.revelado ? comparacion(R) : `<button class="btn" id="revelar" type="button">${F1.ico.ojo} Comparar con el valor de referencia</button><p class="peq muted" style="margin:8px 0 0">Anota primero tu resultado: la referencia queda oculta hasta que decidas verla.</p>`}`;
      const rv = F1.qs('#revelar', box);
      if (rv) rv.onclick = () => { est.revelado = true; guardar(); pintarResultado(); };
    }
    function comparacion(R) {
      const dif = Math.abs(R.valor - R.ref), pct = dif / Math.abs(R.ref) * 100, ok = dif <= 2 * R.sigma;
      const un = R.u ? ' ' + F1.u(R.u) : '';
      return `<div class="alerta ${ok ? 'ok' : ''}"><b>Referencia</b> (${esc(R.refTxt)}): ${F1.sig(R.ref, 3)}${un}.<br>
        Diferencia: ${F1.sig(dif, 2)}${un} (${F1.sig(pct, 2)} %). ${ok ? 'Es menor que dos veces tu incertidumbre: tu resultado es compatible con la referencia.' : 'Supera dos veces tu incertidumbre: busca puntos atípicos o un error sistemático y coméntalo en tu informe.'}</div>`;
    }

    function pintarTodo() { analizar(); pintarTabla(); grafica(); pintarResultado(); pintarLecturas(); }
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const tema = () => { col = U.paleta(); dibujar(); grafica(); };
    mq.addEventListener('change', tema);
    F1.enlazarFavoritos(raiz);
    pintarTodo();
    F1.alSalir(() => { loop.parar(); lz.ro.disconnect(); lg.ro.disconnect(); mq.removeEventListener('change', tema); });
  };
}
