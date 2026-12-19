/* Diagramas científicos en SVG (temas, problemas, tarjetas) e ilustración de portada.
   Convención de colores: peso guinda, normal azul, fricción oro, fuerza aplicada verde,
   velocidades azul y trayectorias oro. */
{
  const F1 = window.F1;
  const C = { ink: 'var(--tinta)', ink2: 'var(--tinta-2)', g: 'var(--guinda)', az: 'var(--azul)', oro: 'var(--oro)', ve: 'var(--verde)', sup: 'var(--crema-2)', lin: 'var(--linea)', pap: 'var(--papel)' };
  const r1 = n => Math.round(n * 10) / 10;

  function flecha(x1, y1, x2, y2, c = C.ink, w = 2.4, cab = 10) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const hx = x2 - cab * Math.cos(a), hy = y2 - cab * Math.sin(a);
    const s = cab * 0.48;
    const p1 = `${r1(hx + s * Math.sin(a))},${r1(hy - s * Math.cos(a))}`, p2 = `${r1(hx - s * Math.sin(a))},${r1(hy + s * Math.cos(a))}`;
    return `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(hx)}" y2="${r1(hy)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${r1(x2)},${r1(y2)} ${p1} ${p2}" fill="${c}"/>`;
  }
  // Etiqueta con subíndice opcional: "v_0" → v con 0 como subíndice.
  function et(x, y, s, c = C.ink, anchor = 'middle', size = 16, italic = true) {
    const m = String(s).match(/^([^_]*)(?:_(.+))?$/);
    let t = F1.esc(m[1]);
    if (m[2]) t += `<tspan baseline-shift="sub" font-size="72%">${F1.esc(m[2])}</tspan>`;
    return `<text x="${r1(x)}" y="${r1(y)}" fill="${c}" font-size="${size}" text-anchor="${anchor}" style="font-family:var(--f-mat)"${italic ? ' font-style="italic"' : ''}>${t}</text>`;
  }
  const txt = (x, y, s, c = C.ink2, anchor = 'middle', size = 13) => `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="${anchor}" style="font-family:var(--f-txt)">${F1.esc(s)}</text>`;
  const linea = (x1, y1, x2, y2, c = C.ink, w = 2, extra = '') => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${c}" stroke-width="${w}" ${extra}/>`;
  const trazo = (x1, y1, x2, y2, c = C.ink2) => linea(x1, y1, x2, y2, c, 1.4, 'stroke-dasharray="5 4"');
  const svg = (w, h, cont, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${F1.esc(label)}" xmlns="http://www.w3.org/2000/svg">${cont}</svg>`;
  const rayado = (x1, x2, y, c = C.ink2) => { let s = ''; for (let x = x1; x < x2; x += 9) s += linea(x, y, x - 7, y + 8, c, 1.1); return s; };
  const arco = (cx, cy, r, a1, a2, c = C.ink2) => { // ángulos en grados; a2 > a1 gira en sentido antihorario
    const p = a => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)];
    const [x1, y1] = p(a1), [x2, y2] = p(a2);
    return `<path d="M${r1(x1)} ${r1(y1)} A${r} ${r} 0 ${Math.abs(a2 - a1) > 180 ? 1 : 0} ${a2 > a1 ? 0 : 1} ${r1(x2)} ${r1(y2)}" fill="none" stroke="${c}" stroke-width="1.6"/>`;
  };
  const bloque = (x, y, w, h, etiq, rot = 0, cx = x + w / 2, cy = y + h / 2) =>
    `<g transform="rotate(${rot} ${r1(cx)} ${r1(cy)})"><rect x="${r1(x)}" y="${r1(y)}" width="${w}" height="${h}" rx="4" fill="${C.sup}" stroke="${C.ink}" stroke-width="2"/>${etiq ? et(cx, cy + 6, etiq, C.ink, 'middle', 16) : ''}</g>`;

  const D = {};

  D.vectores = () => svg(320, 220,
    linea(40, 180, 300, 180, C.ink2, 1.6) + linea(60, 200, 60, 20, C.ink2, 1.6) + et(306, 185, 'x', C.ink2, 'start', 14) + et(66, 22, 'y', C.ink2, 'start', 14) +
    trazo(233.2, 80, 233.2, 180) + trazo(60, 80, 233.2, 80) +
    flecha(60, 180, 233.2, 180, C.oro, 3) + flecha(60, 180, 60, 80, C.oro, 3) +
    flecha(60, 180, 233.2, 80, C.g, 3.2, 12) + arco(60, 180, 40, 0, 30) +
    et(140, 118, 'A', C.g, 'middle', 19) + et(146, 204, 'A_x', C.oro) + et(50, 134, 'A_y', C.oro, 'end') + et(110, 172, 'θ', C.ink2, 'start', 15),
    'Vector A que forma un ángulo θ con el eje x, con sus componentes Ax y Ay');

  D.pendulo = () => svg(240, 230,
    linea(70, 30, 170, 30, C.ink, 2.4) + rayado(75, 170, 20) +
    trazo(120, 30, 120, 190) + linea(120, 30, 183.4, 165.9, C.ink, 2) + `<circle cx="183.4" cy="165.9" r="14" fill="${C.g}"/>` +
    arco(120, 30, 40, -90, -65) + et(131, 88, 'θ', C.ink2, 'middle', 14) +
    et(165, 95, 'L', C.ink, 'start', 17) + et(205, 172, 'm', C.ink, 'start', 16) +
    flecha(222, 110, 222, 175, C.g, 2.4) + et(214, 150, 'g', C.g, 'end', 16),
    'Péndulo simple de longitud L con una masa m, desviado un ángulo θ');

  D.graficas = () => {
    const panel = (x0, lab, col, pts) => {
      const ax = linea(x0, 120, x0 + 100, 120, C.ink2, 1.4) + linea(x0, 125, x0, 20, C.ink2, 1.4);
      const d = 'M' + pts.map(([u, v]) => `${r1(x0 + u * 95)} ${r1(120 - v * 90)}`).join(' L');
      return ax + `<path d="${d}" fill="none" stroke="${col}" stroke-width="3" stroke-linecap="round"/>` + et(x0 - 6, 30, lab, col, 'end', 16) + et(x0 + 100, 138, 't', C.ink2, 'end', 14);
    };
    const T = [...Array(21)].map((_, i) => i / 20);
    return svg(380, 150,
      panel(30, 'x', C.g, T.map(t => [t, 0.15 + 0.8 * t * t])) +
      panel(160, 'v', C.az, T.map(t => [t, 0.15 + 0.75 * t])) +
      panel(290, 'a', C.oro, T.map(t => [t, 0.5])),
      'Gráficas de posición, velocidad y aceleración en función del tiempo para un MRUV');
  };

  // Trayectoria real del ejemplo: h0 = 20 m, v0 = 15 m/s, θ = 35°.
  D.parabolico = () => {
    const s = 5.2, X0 = 80, Y0 = 120, g = 9.81, v0 = 15, th = 35 * Math.PI / 180;
    const vx = v0 * Math.cos(th), vy = v0 * Math.sin(th), h0 = 20;
    const tf = (vy + Math.sqrt(vy * vy + 2 * g * h0)) / g;
    const pts = [...Array(41)].map((_, i) => { const t = tf * i / 40; return `${r1(X0 + vx * t * s)} ${r1(Y0 - (vy * t - g * t * t / 2) * s)}`; });
    const xf = X0 + vx * tf * s, ys = Y0 + h0 * s;
    return svg(360, 262,
      `<path d="M20 ${ys} L20 ${Y0} L${X0} ${Y0} L${X0} ${ys} Z" fill="${C.sup}"/>` + linea(20, Y0, X0, Y0, C.ink, 2) + linea(X0, Y0, X0, ys, C.ink, 2) + linea(X0, ys, 350, ys, C.ink, 2) + linea(20, ys, X0, ys, C.ink, 2) +
      `<path d="M${pts.join(' L')}" fill="none" stroke="${C.oro}" stroke-width="2.6" stroke-dasharray="6 5"/>` +
      trazo(X0, Y0, X0 + 45, Y0) + flecha(X0, Y0, X0 + vx * 3, Y0 - vy * 3, C.az, 3) + arco(X0, Y0, 26, 0, 35) +
      et(X0 + 50, Y0 - 34, 'v_0', C.az) + et(X0 + 32, Y0 - 6, 'θ', C.ink2, 'start', 14) +
      linea(10, Y0, 10, ys, C.ink2, 1.2) + et(14, (Y0 + ys) / 2 + 5, 'h_0', C.ink, 'start', 15) +
      linea(X0, ys + 10, xf, ys + 10, C.ink2, 1.2) + linea(xf, ys + 5, xf, ys + 15, C.ink2, 1.2) +
      `<circle cx="${r1(xf)}" cy="${ys}" r="6" fill="${C.g}"/>` + et((X0 + xf) / 2, ys + 30, 'R', C.ink, 'middle', 15) +
      flecha(330, 30, 330, 80, C.g, 2.4) + et(322, 62, 'g', C.g, 'end'),
      'Proyectil lanzado desde un acantilado de altura h0 con rapidez v0 y ángulo θ; alcance R');
  };

  D.muro = () => {
    const s = 6, X0 = 40, Y0 = 200, v0 = 21.011, th = Math.PI / 4, g = 9.81;
    const R = v0 * v0 / g;
    const pts = [...Array(41)].map((_, i) => { const x = R * i / 40; const y = x * Math.tan(th) - g * x * x / (2 * v0 * v0 * 0.5); return `${r1(X0 + x * s)} ${r1(Y0 - y * s)}`; });
    return svg(360, 230,
      linea(10, Y0, 350, Y0, C.ink, 2) + `<rect x="216" y="140" width="10" height="60" fill="${C.g}"/>` +
      `<path d="M${pts.join(' L')}" fill="none" stroke="${C.oro}" stroke-width="2.6" stroke-dasharray="6 5"/>` +
      flecha(X0, Y0, X0 + 42, Y0 - 42, C.az, 3) + arco(X0, Y0, 24, 0, 45) + et(X0 + 30, Y0 - 6, 'θ', C.ink2, 'start', 14) + et(X0 + 52, Y0 - 44, 'v_0', C.az) +
      linea(X0, 214, 221, 214, C.ink2, 1.2) + txt(130, 228, '30.0 m') + linea(236, 140, 236, 200, C.ink2, 1.2) + txt(262, 175, '10.0 m'),
      'Balón lanzado a 45° que pasa justo sobre un muro de 10 m situado a 30 m');
  };

  D.dcl = () => svg(320, 215,
    linea(20, 160, 300, 160, C.ink, 2) + rayado(25, 300, 160) + bloque(120, 100, 80, 60, 'm') +
    flecha(200, 130, 280, 130, C.ve, 3) + et(284, 126, 'F', C.ve, 'start') +
    flecha(120, 150, 58, 150, C.oro, 3) + et(54, 145, 'f_k', C.oro, 'end') +
    flecha(160, 100, 160, 32, C.az, 3) + et(168, 40, 'N', C.az, 'start') +
    flecha(160, 130, 160, 205, C.g, 3) + et(168, 200, 'P = mg', C.g, 'start', 15) +
    flecha(222, 84, 262, 84, C.ink2, 1.8, 8) + et(242, 76, 'a', C.ink2, 'middle', 15),
    'Diagrama de cuerpo libre de un bloque jalado sobre un piso con fricción');

  D.inclinado = () => {
    const c = [161, 103.6];
    return svg(340, 225,
      `<path d="M30 200 L310 200 L310 38.3 Z" fill="${C.sup}" stroke="${C.ink}" stroke-width="2"/>` +
      bloque(c[0] - 25, c[1] - 18, 50, 36, '', -30, c[0], c[1]) +
      trazo(c[0], c[1], 130.7, 121.1) + trazo(c[0], c[1], 191.3, 156.1) +
      flecha(c[0], c[1], c[0], 173.6, C.g, 3) + et(c[0] + 8, 180, 'mg', C.g, 'start') +
      flecha(c[0], c[1], 131, 51.6, C.az, 3) + et(124, 50, 'N', C.az, 'end') +
      flecha(c[0], c[1], 204.3, 78.6, C.oro, 3) + et(210, 76, 'f_k', C.oro, 'start') +
      arco(30, 200, 40, 0, 30) + et(80, 194, 'θ', C.ink2, 'start', 15),
      'Bloque en un plano inclinado un ángulo θ con su peso, normal y fricción');
  };

  D['mesa-polea'] = () => svg(340, 230,
    linea(20, 100, 232, 100, C.ink, 3) + linea(32, 100, 32, 222, C.ink, 2.4) + linea(220, 100, 220, 222, C.ink, 2.4) +
    linea(230, 100, 245, 100, C.ink, 2) + `<circle cx="245" cy="100" r="15" fill="${C.pap}" stroke="${C.ink}" stroke-width="2"/><circle cx="245" cy="100" r="2.5" fill="${C.ink}"/>` +
    bloque(70, 60, 70, 40, 'm_1') + linea(140, 85, 245, 85, C.ink2, 1.6) + linea(260, 100, 260, 160, C.ink2, 1.6) + bloque(238, 160, 44, 40, 'm_2') +
    flecha(140, 74, 186, 74, C.ink, 2.2, 8) + et(190, 70, 'T', C.ink, 'start', 15) +
    flecha(262, 158, 262, 122, C.ink, 2.2, 8) + et(270, 130, 'T', C.ink, 'start', 15) +
    flecha(84, 46, 126, 46, C.ink2, 1.8, 8) + et(105, 38, 'a', C.ink2, 'middle', 15) +
    flecha(298, 164, 298, 204, C.ink2, 1.8, 8) + et(306, 190, 'a', C.ink2, 'start', 15),
    'Bloque m1 sobre una mesa lisa unido por una polea a un bloque colgante m2');

  D.trabajo = () => svg(340, 200,
    linea(20, 160, 320, 160, C.ink, 2) + rayado(25, 320, 160) +
    `<rect x="110" y="110" width="70" height="50" rx="5" fill="${C.sup}" stroke="${C.ink}" stroke-width="2"/>` + linea(110, 124, 180, 124, C.ink, 1.4) +
    linea(180, 125, 290, 42.1, C.ink2, 1.6) + flecha(180, 125, 251.9, 70.8, C.ve, 3.2) + et(258, 66, 'F', C.ve, 'start') +
    trazo(180, 125, 245, 125) + arco(180, 125, 36, 0, 37) + et(222, 118, 'θ', C.ink2, 'start', 14) +
    flecha(110, 184, 250, 184, C.ink, 2.2) + et(180, 178, 'd', C.ink, 'middle', 16),
    'Baúl arrastrado una distancia d por una fuerza F que forma un ángulo θ con la horizontal');

  D.energia = () => {
    let rug = ''; for (let x = 172; x < 318; x += 8) rug += linea(x, 180, x - 6, 188, C.oro, 1.4);
    return svg(360, 220,
      `<path d="M40 50 Q 70 180 150 180 L 345 180 L345 200 L40 200 Z" fill="${C.sup}"/>` +
      `<path d="M40 50 Q 70 180 150 180 L 345 180" fill="none" stroke="${C.ink}" stroke-width="2.4"/>` + rug +
      `<rect x="34" y="30" width="20" height="18" rx="3" fill="${C.g}"/>` +
      linea(20, 50, 20, 180, C.ink2, 1.2) + linea(14, 50, 26, 50, C.ink2, 1.2) + linea(14, 180, 26, 180, C.ink2, 1.2) + et(14, 122, 'h', C.ink, 'end', 16) +
      et(245, 168, 'μ_k', C.oro, 'middle', 16) + `<rect x="292" y="162" width="20" height="18" rx="3" fill="none" stroke="${C.g}" stroke-dasharray="4 3" stroke-width="1.6"/>` +
      flecha(172, 208, 300, 208, C.ink, 2) + et(236, 203, 'd', C.ink, 'middle', 15),
      'Bloque que baja por una rampa lisa desde la altura h y se detiene en un piso rugoso tras recorrer d');
  };

  D.resorte = () => {
    let zz = 'M22 160'; for (let i = 0; i < 8; i++) zz += ` L${26 + i * 8} ${i % 2 ? 150 : 170}`; zz += ' L92 160';
    let rug = ''; for (let x = 156; x < 232; x += 8) rug += linea(x, 180, x - 6, 188, C.oro, 1.4);
    return svg(380, 215,
      linea(18, 120, 18, 182, C.ink, 3) + linea(18, 180, 280, 180, C.ink, 2.4) + linea(280, 180, 362, 96, C.ink, 2.4) + rug +
      `<path d="${zz}" fill="none" stroke="${C.az}" stroke-width="2"/>` + bloque(92, 142, 38, 38, 'm') +
      et(56, 136, 'k', C.az, 'middle', 15) + et(194, 170, 'μ_k', C.oro, 'middle', 15) +
      linea(150, 200, 236, 200, C.ink2, 1.2) + et(193, 212, 'L', C.ink, 'middle', 14) +
      trazo(300, 110, 372, 110) + `<rect x="318" y="92" width="18" height="18" rx="3" fill="none" stroke="${C.g}" stroke-dasharray="4 3" stroke-width="1.6"/>` +
      linea(372, 110, 372, 180, C.ink2, 1.2) + et(366, 150, 'h', C.ink, 'end', 15),
      'Resorte comprimido que lanza un bloque a través de un tramo rugoso y luego por una rampa lisa');
  };

  D.impulso = () => svg(340, 180,
    `<rect x="208" y="24" width="22" height="132" rx="10" fill="${C.oro}" opacity=".85"/>` + `<circle cx="184" cy="90" r="13" fill="${C.pap}" stroke="${C.ink}" stroke-width="2"/>` +
    flecha(50, 56, 150, 56, C.az, 3) + et(100, 46, 'v_i', C.az) + txt(100, 76, 'antes') +
    flecha(150, 130, 50, 130, C.g, 3) + et(100, 120, 'v_f', C.g) + txt(100, 150, 'después') +
    flecha(171, 90, 132, 90, C.oro, 2.6, 9) + et(128, 95, 'F', C.oro, 'end', 15),
    'Pelota que llega al bate con velocidad vi y sale en sentido opuesto con velocidad vf');

  D.choque = () => {
    const carro = (x, lab) => `<rect x="${x}" y="70" width="70" height="38" rx="6" fill="${C.sup}" stroke="${C.ink}" stroke-width="2"/><circle cx="${x + 16}" cy="112" r="7" fill="${C.ink}"/><circle cx="${x + 54}" cy="112" r="7" fill="${C.ink}"/>` + et(x + 35, 95, lab);
    return svg(360, 150,
      linea(20, 119, 340, 119, C.ink2, 2) + carro(60, 'm_1') + carro(220, 'm_2') +
      flecha(64, 54, 144, 54, C.az, 3) + et(104, 44, 'v_1', C.az) +
      flecha(226, 54, 262, 54, C.az, 2.4, 9) + et(244, 44, 'v_2', C.az) + txt(180, 142, 'antes del choque'),
      'Dos carritos de masas m1 y m2 que se acercan para chocar en una dimensión');
  };

  D.balistico = () => svg(300, 240,
    linea(60, 20, 260, 20, C.ink, 3) + rayado(64, 260, 10) +
    linea(110, 20, 110, 150, C.ink2, 1.6) + linea(190, 20, 190, 150, C.ink2, 1.6) + bloque(110, 150, 80, 40, 'M') +
    trazo(110, 20, 193, 120) + trazo(190, 20, 273, 120) + `<rect x="193" y="120" width="80" height="40" rx="4" fill="none" stroke="${C.g}" stroke-dasharray="5 4" stroke-width="1.6"/>` +
    `<ellipse cx="40" cy="170" rx="9" ry="4" fill="${C.ink}"/>` + flecha(54, 170, 100, 170, C.az, 2.6, 9) + et(76, 162, 'v', C.az) + et(40, 192, 'm', C.ink, 'middle', 15) +
    trazo(190, 170, 292, 170) + trazo(273, 140, 292, 140) + linea(288, 140, 288, 170, C.ink2, 1.2) + et(282, 160, 'h', C.ink, 'end', 15),
    'Péndulo balístico: una bala de masa m se incrusta en un bloque M que sube una altura h');

  D.rotacion = () => svg(240, 220,
    `<circle cx="110" cy="115" r="80" fill="${C.sup}" stroke="${C.ink}" stroke-width="2.4"/>` +
    [0, 60, 120].map(a => linea(110 - 80 * Math.cos(a * Math.PI / 180), 115 - 80 * Math.sin(a * Math.PI / 180), 110 + 80 * Math.cos(a * Math.PI / 180), 115 + 80 * Math.sin(a * Math.PI / 180), C.lin, 2)).join('') +
    `<circle cx="110" cy="115" r="5" fill="${C.ink}"/>` + linea(110, 115, 179.3, 75, C.g, 2.4) + `<circle cx="179.3" cy="75" r="5" fill="${C.g}"/>` + et(150, 88, 'r', C.g, 'middle', 16) +
    flecha(179.3, 75, 149.3, 23, C.az, 3) + et(140, 28, 'v', C.az, 'end') +
    arco(110, 115, 32, 200, 330, C.oro) + flecha(132.7, 139.7, 138.2, 130.2, C.oro, 2, 8) + et(66, 158, 'ω, α', C.oro, 'middle', 15),
    'Rueda que gira con velocidad angular ω; un punto a distancia r del eje tiene velocidad tangencial v');

  D.polea = () => svg(260, 250,
    linea(70, 16, 190, 16, C.ink, 3) + rayado(74, 190, 6) + linea(130, 16, 130, 80, C.ink, 2.4) +
    `<circle cx="130" cy="80" r="45" fill="${C.sup}" stroke="${C.ink}" stroke-width="2.4"/><circle cx="130" cy="80" r="4" fill="${C.ink}"/>` +
    linea(130, 80, 85, 80, C.g, 2) + et(106, 74, 'R', C.g, 'middle', 15) + et(130, 112, 'M', C.ink, 'middle', 15) +
    linea(175, 80, 175, 186, C.ink2, 1.8) + bloque(150, 186, 50, 42, 'm') +
    flecha(177, 184, 177, 146, C.ink, 2.2, 8) + et(184, 160, 'T', C.ink, 'start', 15) +
    flecha(218, 190, 218, 232, C.ink2, 1.8, 8) + et(226, 216, 'a', C.ink2, 'start', 15) +
    arco(130, 80, 26, 150, 30, C.oro) + flecha(152.5, 67, 156, 74, C.oro, 2, 7) + et(130, 46, 'α', C.oro, 'middle', 14),
    'Bloque de masa m colgado de una cuerda enrollada en una polea de masa M y radio R');

  D.disco = () => svg(260, 200,
    `<circle cx="110" cy="110" r="70" fill="${C.sup}" stroke="${C.ink}" stroke-width="2.4"/><circle cx="110" cy="110" r="4" fill="${C.ink}"/>` +
    linea(110, 40, 238, 40, C.ink2, 1.8) + flecha(150, 40, 236, 40, C.ve, 3) + et(240, 36, 'F', C.ve, 'start') +
    linea(110, 110, 110, 40, C.g, 2) + et(100, 80, 'R', C.g, 'end', 15) + et(110, 150, 'M', C.ink, 'middle', 15) +
    arco(110, 110, 30, 120, 30, C.oro) + flecha(131.5, 92, 136, 98, C.oro, 2, 7) + et(150, 130, 'α', C.oro, 'start', 15),
    'Disco de masa M y radio R con una cuerda enrollada jalada por una fuerza tangencial F');

  D.curva = () => svg(260, 220,
    `<path d="M${r1(60 + 150 * Math.cos(-10 * Math.PI / 180))} ${r1(190 + 150 * Math.sin(-10 * Math.PI / 180))} A150 150 0 0 0 ${r1(60 + 150 * Math.cos(-85 * Math.PI / 180))} ${r1(190 + 150 * Math.sin(-85 * Math.PI / 180))}" fill="none" stroke="${C.sup}" stroke-width="30"/>` +
    `<path d="M${r1(60 + 150 * Math.cos(-10 * Math.PI / 180))} ${r1(190 + 150 * Math.sin(-10 * Math.PI / 180))} A150 150 0 0 0 ${r1(60 + 150 * Math.cos(-85 * Math.PI / 180))} ${r1(190 + 150 * Math.sin(-85 * Math.PI / 180))}" fill="none" stroke="${C.ink2}" stroke-width="1.2" stroke-dasharray="8 6"/>` +
    `<circle cx="60" cy="190" r="4" fill="${C.ink}"/>` + trazo(60, 190, 166, 84) + et(104, 150, 'r', C.ink, 'end', 16) +
    `<g transform="rotate(-45 166 84)"><rect x="150" y="75" width="32" height="18" rx="5" fill="${C.g}"/></g>` +
    flecha(166, 84, 124, 126, C.oro, 3) + et(134, 140, 'f_s', C.oro, 'start') +
    flecha(166, 84, 128, 46, C.az, 3) + et(122, 44, 'v', C.az, 'end') + txt(60, 210, 'centro'),
    'Vista superior de un auto en una curva plana: la fricción estática apunta hacia el centro');

  D.peralte = () => {
    const c = [165.9, 139.7];
    return svg(340, 225,
      `<path d="M40 190 L300 120.3 L300 215 L40 215 Z" fill="${C.sup}" stroke="${C.ink}" stroke-width="2"/>` +
      bloque(c[0] - 26, c[1] - 16, 52, 32, '', -15, c[0], c[1]) +
      flecha(c[0], c[1], c[0], 205, C.g, 3) + et(c[0] + 8, 205, 'mg', C.g, 'start') +
      flecha(c[0], c[1], 146.5, 67.3, C.az, 3) + et(140, 64, 'N', C.az, 'end') +
      flecha(c[0], c[1], 118.4, 152.4, C.oro, 3) + et(112, 150, 'f_s', C.oro, 'end') +
      flecha(120, 30, 46, 30, C.ink2, 1.8, 8) + txt(124, 34, 'hacia el centro', C.ink2, 'start') +
      arco(40, 190, 40, 0, 15) + et(90, 186, 'θ', C.ink2, 'start', 15),
      'Corte de una curva peraltada un ángulo θ con el peso, la normal y la fricción estática sobre el auto');
  };

  // Viga sobre dos apoyos con una caja: reacciones, pesos y distancias.
  D.viga = () => svg(340, 210,
    `<polygon points="40,150 26,176 54,176" fill="${C.sup}" stroke="${C.ink}" stroke-width="2"/><polygon points="300,150 286,176 314,176" fill="${C.sup}" stroke="${C.ink}" stroke-width="2"/>` +
    linea(10, 176, 330, 176, C.ink2, 1.6) + rayado(14, 330, 177) +
    `<rect x="30" y="136" width="280" height="14" rx="3" fill="${C.sup}" stroke="${C.ink}" stroke-width="2"/>` +
    bloque(82, 96, 46, 40, '') +
    flecha(40, 196, 40, 152, C.az, 3) + et(50, 196, 'R_A', C.az, 'start') +
    flecha(300, 196, 300, 152, C.az, 3) + et(290, 196, 'R_B', C.az, 'end') +
    flecha(170, 143, 170, 196, C.g, 3) + et(178, 196, 'P_viga', C.g, 'start', 15) +
    flecha(105, 116, 105, 172, C.g, 2.6) + et(98, 170, 'P_caja', C.g, 'end', 15) +
    trazo(40, 40, 40, 132) + trazo(105, 40, 105, 58) + trazo(170, 40, 170, 132) + trazo(300, 40, 300, 132) +
    linea(40, 46, 105, 46, C.ink2, 1.2) + et(72, 40, 'a', C.ink2, 'middle', 14) +
    linea(105, 46, 300, 46, C.ink2, 1.2) + txt(202, 40, 'resto de la viga', C.ink2, 'middle', 12) +
    `<circle cx="40" cy="143" r="4" fill="${C.oro}"/>` + txt(40, 128, 'A', C.ink, 'middle', 13) + txt(300, 128, 'B', C.ink, 'middle', 13),
    'Viga uniforme sobre dos apoyos A y B con una caja; reacciones RA y RB hacia arriba y pesos de la viga y de la caja hacia abajo');

  // Barra fija arriba que se alarga ΔL por una fuerza F.
  D.barra = () => svg(260, 240,
    linea(60, 24, 200, 24, C.ink, 3) + rayado(64, 200, 12) +
    `<rect x="112" y="26" width="36" height="140" fill="none" stroke="${C.ink2}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
    `<rect x="114" y="26" width="32" height="162" fill="${C.sup}" stroke="${C.ink}" stroke-width="2"/>` +
    flecha(130, 188, 130, 228, C.ve, 3) + et(140, 222, 'F', C.ve, 'start') +
    linea(90, 26, 90, 166, C.ink2, 1.2) + linea(84, 26, 96, 26, C.ink2, 1.2) + linea(84, 166, 96, 166, C.ink2, 1.2) + et(82, 100, 'L_0', C.ink2, 'end', 15) +
    linea(176, 166, 176, 188, C.g, 1.6) + linea(170, 166, 182, 166, C.g, 1.6) + linea(170, 188, 182, 188, C.g, 1.6) + et(186, 182, 'ΔL', C.g, 'start', 15) +
    linea(148, 70, 200, 60, C.ink2, 1) + et(204, 62, 'A', C.ink2, 'start', 15) + txt(130, 110, 'Y', C.ink2, 'middle', 15),
    'Barra de longitud inicial L0 y sección A, fija en su extremo superior, que se alarga ΔL al aplicar una fuerza F');

  // Cuerpo sumergido colgado de un dinamómetro: peso, empuje y tensión.
  D.arquimedes = () => svg(280, 240,
    linea(70, 14, 210, 14, C.ink, 3) + rayado(74, 210, 4) + linea(140, 14, 140, 34, C.ink2, 2) +
    `<rect x="128" y="34" width="24" height="44" rx="4" fill="${C.pap}" stroke="${C.ink}" stroke-width="2"/>` + linea(132, 46, 148, 46, C.ink2, 1) + linea(132, 56, 148, 56, C.ink2, 1) + linea(132, 66, 148, 66, C.ink2, 1) +
    linea(140, 78, 140, 128, C.ink2, 1.6) +
    `<path d="M50 104 V222 H230 V104" fill="none" stroke="${C.ink}" stroke-width="2.4"/><rect x="52" y="118" width="176" height="102" fill="${C.az}" opacity=".16"/>` + linea(52, 118, 228, 118, C.az, 1.6) +
    `<rect x="116" y="128" width="48" height="56" rx="3" fill="${C.sup}" stroke="${C.ink}" stroke-width="2"/>` +
    flecha(146, 134, 146, 92, C.ink, 2.4) + et(154, 98, 'T', C.ink, 'start', 15) +
    flecha(122, 178, 122, 146, C.az, 3) + et(112, 168, 'E', C.az, 'end') +
    flecha(158, 156, 158, 214, C.g, 3) + et(166, 210, 'mg', C.g, 'start') +
    linea(240, 118, 240, 184, C.ink2, 1.2) + linea(234, 184, 246, 184, C.ink2, 1.2) + et(248, 156, 'h', C.ink2, 'start', 15) + txt(206, 112, 'ρ', C.az, 'middle', 15),
    'Cuerpo colgado de un dinamómetro y sumergido en un líquido de densidad ρ: tensión T y empuje E hacia arriba, peso mg hacia abajo');

  // Barra que se dilata al pasar de T0 a T.
  D.dilatacion = () => svg(320, 170,
    `<rect x="40" y="40" width="200" height="22" rx="3" fill="${C.sup}" stroke="${C.ink}" stroke-width="2"/>` + et(270, 56, 'T_0', C.ink2, 'start', 15) +
    `<rect x="40" y="104" width="230" height="22" rx="3" fill="${C.g}" opacity=".85"/>` + et(282, 120, 'T', C.g, 'start', 16) +
    trazo(240, 36, 240, 140) + linea(40, 30, 40, 140, C.ink2, 1.4) +
    linea(40, 148, 240, 148, C.ink2, 1.2) + et(140, 164, 'L_0', C.ink2, 'middle', 15) +
    linea(240, 148, 270, 148, C.oro, 2.4) + et(256, 164, 'ΔL', C.oro, 'middle', 15),
    'Barra de longitud L0 a la temperatura T0 que se alarga ΔL al calentarse hasta T');

  // Onda armónica en un instante: amplitud A, longitud de onda λ y sentido de propagación v.
  D.onda = () => {
    const x0 = 60, y0 = 110, A = 50, lam = 140, pts = [];
    for (let x = 0; x <= 252; x += 4) pts.push(`${r1(x0 + x)} ${r1(y0 - A * Math.sin(2 * Math.PI * x / lam))}`);
    return svg(340, 220,
      linea(x0 - 10, y0, 322, y0, C.ink2, 1.4) + et(326, y0 + 5, 'x', C.ink2, 'start', 14) +
      `<path d="M${pts.join(' L')}" fill="none" stroke="${C.az}" stroke-width="3"/>` +
      trazo(36, y0 - A, x0 + lam / 4, y0 - A) + linea(36, y0 - A, 36, y0, C.g, 1.8) + linea(30, y0 - A, 42, y0 - A, C.g, 1.8) + linea(30, y0, 42, y0, C.g, 1.8) +
      et(26, y0 - A / 2 + 5, 'A', C.g, 'end', 16) +
      trazo(x0 + lam / 4, y0 - A - 12, x0 + lam / 4, y0 - A) + trazo(x0 + 5 * lam / 4, y0 - A - 12, x0 + 5 * lam / 4, y0 - A) +
      flecha(x0 + 3 * lam / 4, y0 - A - 8, x0 + lam / 4, y0 - A - 8, C.oro, 1.8, 8) + flecha(x0 + 3 * lam / 4, y0 - A - 8, x0 + 5 * lam / 4, y0 - A - 8, C.oro, 1.8, 8) +
      et(x0 + 3 * lam / 4, y0 - A - 16, 'λ', C.oro, 'middle', 16) +
      flecha(230, 196, 300, 196, C.ve, 2.6) + et(306, 201, 'v', C.ve, 'start'),
      'Onda armónica en un instante: amplitud A, longitud de onda λ entre dos crestas y rapidez de propagación v hacia la derecha');
  };

  // Ciclo en el diagrama P–V: dos isobaras y dos isocoras; el área encerrada es el trabajo neto.
  D.ciclo = () => svg(320, 230,
    linea(50, 200, 300, 200, C.ink2, 1.6) + linea(50, 210, 50, 20, C.ink2, 1.6) + et(306, 205, 'V', C.ink2, 'start', 15) + et(44, 24, 'P', C.ink2, 'end', 15) +
    `<rect x="100" y="60" width="150" height="90" fill="${C.oro}" opacity=".18"/>` +
    flecha(100, 60, 250, 60, C.g, 2.6) + flecha(250, 60, 250, 150, C.az, 2.6) + flecha(250, 150, 100, 150, C.g, 2.6) + flecha(100, 150, 100, 60, C.az, 2.6) +
    `<circle cx="100" cy="60" r="4" fill="${C.ink}"/><circle cx="250" cy="60" r="4" fill="${C.ink}"/><circle cx="250" cy="150" r="4" fill="${C.ink}"/><circle cx="100" cy="150" r="4" fill="${C.ink}"/>` +
    txt(100, 50, 'a', C.ink, 'middle', 13) + txt(250, 50, 'b', C.ink, 'middle', 13) + txt(260, 166, 'c', C.ink, 'start', 13) + txt(90, 166, 'd', C.ink, 'end', 13) +
    trazo(100, 150, 100, 200) + trazo(250, 150, 250, 200) + et(100, 218, 'V_1', C.ink2, 'middle', 14) + et(250, 218, 'V_2', C.ink2, 'middle', 14) +
    trazo(50, 60, 100, 60) + trazo(50, 150, 100, 150) + et(44, 65, 'P_1', C.ink2, 'end', 14) + et(44, 155, 'P_2', C.ink2, 'end', 14) +
    txt(175, 110, 'trabajo neto', C.ink, 'middle', 13) + txt(175, 126, '= área encerrada', C.ink, 'middle', 13),
    'Ciclo rectangular en un diagrama presión-volumen recorrido en sentido horario: el área encerrada es el trabajo neto del ciclo');

  F1.diagrama = (clave, clase = '') => (D[clave] ? D[clave]() : '');
  F1.diagramasDisponibles = Object.keys(D);

  /* Íconos de unidades (línea, 48×48) */
  const U = p => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  F1.iconoUnidad = {
    vectores: U('<path d="M8 40 L36 14"/><path d="M28 13h8v8"/><path d="M8 40h26"/><path d="M28 36l6 4-6 4"/>'),
    cinematica: U('<path d="M6 40 Q22 2 42 40" stroke-dasharray="4 4"/><circle cx="34" cy="20" r="4" fill="currentColor"/>'),
    dinamica: U('<rect x="8" y="20" width="18" height="16" rx="2"/><path d="M26 28h16M36 23l6 5-6 5"/><path d="M4 36h40"/>'),
    energia: U('<path d="M6 10 Q12 38 30 38 H44"/><circle cx="10" cy="12" r="4" fill="currentColor"/><path d="M34 30v-8M40 30v-14"/>'),
    choques: U('<circle cx="14" cy="26" r="8"/><circle cx="34" cy="26" r="8"/><path d="M4 12h12M12 8l4 4-4 4M44 12H32M36 8l-4 4 4 4"/>'),
    rotacion: U('<circle cx="24" cy="24" r="14"/><circle cx="24" cy="24" r="2" fill="currentColor"/><path d="M24 4a20 20 0 0 1 19 14"/><path d="M44 12l-1 7-7-2"/>'),
    estatica: U('<path d="M24 10v28"/><path d="M8 16h32"/><path d="M8 16l-4 12h8zM40 16l-4 12h8z"/><path d="M4 28a4 3 0 0 0 8 0M36 28a4 3 0 0 0 8 0"/><path d="M16 40h16"/>'),
    fluidos: U('<path d="M10 10v28a4 4 0 0 0 4 4h20a4 4 0 0 0 4-4V10"/><path d="M10 22c5-3 9 3 14 0s9-3 14 0"/><rect x="19" y="26" width="10" height="10" rx="1"/><path d="M24 26V6"/>'),
    oscilaciones: U('<path d="M4 24c4-14 8-14 12 0s8 14 12 0 8-14 12 0 4 8 4 8"/><path d="M4 40h40" stroke-dasharray="3 4"/>'),
    temperatura: U('<path d="M20 30V10a4 4 0 0 1 8 0v20"/><circle cx="24" cy="35" r="7"/><path d="M24 35V18" stroke-width="3.4"/><path d="M32 12h6M32 18h4M32 24h6"/>'),
  };

  /* Ilustración de portada: proyectil con imágenes estroboscópicas (datos del ejemplo real). */
  F1.ilustracionPortada = function () {
    const s = 12.5, X0 = 92, Yb = 430, g = 9.81, v0 = 15, th = 35 * Math.PI / 180, h0 = 20;
    const vx = v0 * Math.cos(th), vy = v0 * Math.sin(th);
    const tf = (vy + Math.sqrt(vy * vy + 2 * g * h0)) / g;
    const Y0 = Yb - h0 * s;
    const P = t => [X0 + vx * t * s, Y0 - (vy * t - g * t * t / 2) * s];
    const tray = [...Array(61)].map((_, i) => P(tf * i / 60).map(r1).join(' ')).join(' L');
    let estro = '';
    for (let t = 0.3; t < tf - 0.1; t += 0.3) { const [x, y] = P(t); estro += `<circle cx="${r1(x)}" cy="${r1(y)}" r="7" fill="#f6eedf" opacity="${r1(0.25 + 0.6 * t / tf)}"/>`; }
    const tA = vy / g, [xa, ya] = P(tA);
    const t2 = 2.3, [x2, y2] = P(t2), vy2 = vy - g * t2, k = 3.6;
    const xf = X0 + vx * tf * s;
    let rej = '';
    for (let x = 0; x <= 640; x += 32) rej += `<line x1="${x}" y1="0" x2="${x}" y2="480" stroke="#f6eedf" stroke-opacity=".06"/>`;
    for (let y = 0; y <= 480; y += 32) rej += `<line x1="0" y1="${y}" x2="640" y2="${y}" stroke="#f6eedf" stroke-opacity=".06"/>`;
    const fl = (x1, y1, x2, y2, c, w) => flecha(x1, y1, x2, y2, c, w, 13);
    const lab = (x, y, s2, c, a = 'start', sz = 22) => et(x, y, s2, c, a, sz);
    return `<svg viewBox="0 0 640 480" role="img" aria-label="Ilustración: trayectoria parabólica de una piedra lanzada desde un acantilado, con imágenes cada 0.3 s y sus vectores velocidad" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="luz" cx="78%" cy="12%" r="75%"><stop offset="0" stop-color="#a8394b"/><stop offset="1" stop-color="#7a1c2c" stop-opacity="0"/></radialGradient>
        <linearGradient id="acant" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5c1420"/><stop offset="1" stop-color="#3d0b14"/></linearGradient>
        <linearGradient id="cerro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#93303f"/><stop offset="1" stop-color="#7f2333"/></linearGradient>
      </defs>
      <rect width="640" height="480" fill="url(#luz)"/>${rej}
      <circle cx="540" cy="86" r="38" fill="#f2cf72" opacity=".9"/><circle cx="540" cy="86" r="58" fill="#f2cf72" opacity=".12"/>
      <path d="M0 400 Q120 330 250 372 T520 340 T640 360 V480 H0Z" fill="url(#cerro)" opacity=".55"/>
      <path d="M180 430 Q320 392 470 414 T640 404 V480 H180Z" fill="#8a2a39" opacity=".8"/>
      <path d="M0 ${Yb} H640 V480 H0Z" fill="#4a0e18"/>
      <path d="M0 ${Yb} H640" stroke="#c45a6a" stroke-width="2"/>
      <path d="M0 ${Y0 + 4} Q20 ${Y0 - 2} ${X0 + 6} ${Y0} L${X0 + 18} ${Yb} H0Z" fill="url(#acant)"/>
      <path d="M0 ${Y0 + 4} Q20 ${Y0 - 2} ${X0 + 6} ${Y0}" stroke="#d07080" stroke-width="3" fill="none"/>
      <path d="M${X0 + 6} ${Y0} L${X0 + 18} ${Yb}" stroke="#2a060c" stroke-width="3" opacity=".6"/>
      <ellipse cx="${r1(xf)}" cy="${Yb + 4}" rx="22" ry="5" fill="#2a060c" opacity=".55"/>
      <g transform="rotate(-35 ${X0} ${Y0 - 6})"><rect x="${X0 - 26}" y="${Y0 - 16}" width="40" height="16" rx="7" fill="#f6eedf"/><rect x="${X0 + 8}" y="${Y0 - 14}" width="8" height="12" rx="2" fill="#d9a441"/></g>
      <circle cx="${X0 - 14}" cy="${Y0 - 3}" r="9" fill="#d9a441" stroke="#3d0b14" stroke-width="2"/>
      <path d="M${tray}" fill="none" stroke="#f2cf72" stroke-width="3" stroke-dasharray="9 7"/>
      ${estro}
      <circle cx="${r1(xf)}" cy="${Yb - 8}" r="9" fill="#f2cf72"/>
      ${fl(X0, Y0, X0 + vx * k, Y0 - vy * k, '#9cc3ff', 4)}
      ${lab(X0 + vx * k + 6, Y0 - vy * k - 4, 'v_0', '#cfe1ff')}
      ${fl(xa, ya, xa + vx * k, ya, '#9cc3ff', 4)}${lab(xa + vx * k / 2, ya - 14, 'v', '#cfe1ff', 'middle')}
      <line x1="${r1(x2)}" y1="${r1(y2)}" x2="${r1(x2 + vx * k)}" y2="${r1(y2)}" stroke="#cfe1ff" stroke-width="2" stroke-dasharray="5 4"/>
      <line x1="${r1(x2)}" y1="${r1(y2)}" x2="${r1(x2)}" y2="${r1(y2 - vy2 * k)}" stroke="#cfe1ff" stroke-width="2" stroke-dasharray="5 4"/>
      ${fl(x2, y2, x2 + vx * k, y2 - vy2 * k, '#9cc3ff', 4)}
      ${lab(x2 + vx * k + 8, y2 - vy2 * k + 6, 'v', '#cfe1ff')}
      ${fl(600, 170, 600, 250, '#f2cf72', 4)}${lab(588, 220, 'g', '#f2cf72', 'end')}
      <line x1="${X0 + 30}" y1="${Yb + 26}" x2="${r1(xf)}" y2="${Yb + 26}" stroke="#f6eedf" stroke-opacity=".7" stroke-width="1.5"/>
      <line x1="${r1(xf)}" y1="${Yb + 18}" x2="${r1(xf)}" y2="${Yb + 34}" stroke="#f6eedf" stroke-opacity=".7" stroke-width="1.5"/>
      <text x="${r1((X0 + xf) / 2)}" y="${Yb + 46}" fill="#f6eedf" font-size="16" text-anchor="middle" style="font-family:var(--f-txt)">alcance 37.8 m · tiempo de vuelo 3.08 s</text>
      <line x1="40" y1="${Y0}" x2="40" y2="${Yb}" stroke="#f6eedf" stroke-opacity=".6" stroke-width="1.5"/>
      ${lab(48, (Y0 + Yb) / 2, 'h_0', '#f6eedf', 'start', 20)}
      <text x="40" y="60" fill="#f6eedf" fill-opacity=".35" font-size="22" style="font-family:var(--f-mat)" font-style="italic">y = h₀ + v₀ sen θ · t − ½ g t²</text>
    </svg>`;
  };
}
