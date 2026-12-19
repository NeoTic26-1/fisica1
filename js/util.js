/* Utilidades comunes: escape de texto, fórmulas, cifras significativas, íconos y avisos. */
window.F1 = window.F1 || {};
{
  const F1 = window.F1;

  // Todo texto que viene de datos editables se escapa antes de entrar al HTML.
  F1.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Normaliza para búsquedas: minúsculas y sin tildes.
  F1.norm = s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  F1.uid = p => (p || 'id') + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  /* ---------- Fórmulas ----------
     Sintaxis sencilla para el equipo docente:
       v_0, v_{f}, t^2, x^{1/2}, \frac{a}{b}, \sqrt{x}, \vec{F}, \text{ m/s}
       letras griegas: \theta \mu \Delta \omega \alpha \tau \Sigma \pi \rho \phi \lambda \varphi
       símbolos: \cdot \times \approx \le \ge \pm \to \deg \infty \sum \neq */
  const SIMB = {
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', Delta: 'Δ', epsilon: 'ε', varepsilon: 'ε', theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π',
    rho: 'ρ', sigma: 'σ', Sigma: 'Σ', tau: 'τ', phi: 'φ', varphi: 'φ', omega: 'ω', Omega: 'Ω',
    cdot: '·', times: '×', approx: '≈', le: '≤', ge: '≥', pm: '±', to: '→', deg: '°', infty: '∞', sum: 'Σ', neq: '≠', partial: '∂', nabla: '∇', eta: 'η', quad: '\u2003', ',': '\u2009'
  };
  // Unidades escritas después de un número ("2.5 m/s^2", "13.1 N") se muestran rectas, no como variables.
  const UNIDADES = /(\d|\))\s+(kg\\cdot m\/s|kg·m\/s|N\\cdot s|N·s|N\\cdot m|N·m|m\/s\^\{?2\}?|rad\/s\^\{?2\}?|m\/s|rad\/s|km\/h|N\/m|kg\/m\^\{?3\}?|kJ|kg|rad|Hz|Pa|mm|m\^\{?2\}?|m\^\{?3\}?|N|J|W|m|s)(?![A-Za-z])/g;
  F1.fx = function (src, opts = {}) {
    const ital = opts.italic !== false;
    let i = 0;
    let s = String(src ?? '');
    if (!opts._dentro) { s = s.replace(UNIDADES, '$1\\text{ $2}'); opts = { ...opts, _dentro: true }; }
    function grupo() { // lee {..} o un solo carácter / comando
      if (s[i] === '{') {
        let d = 0, j = i;
        for (; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}') { d--; if (!d) break; } }
        const dentro = s.slice(i + 1, j); i = j + 1; return F1.fx(dentro, opts);
      }
      if (s[i] === '\\') { return comando(); }
      const c = s[i++] ?? ''; return texto(c);
    }
    function texto(t) {
      const e = F1.esc(t).replace(/-/g, '−');
      return ital ? e.replace(/(^|[^A-Za-zÀ-ÿ])([A-Za-z])(?![A-Za-z])/g, '$1<i>$2</i>') : e;
    }
    function comando() {
      i++;
      let nom = '';
      while (i < s.length && /[A-Za-z]/.test(s[i])) nom += s[i++];
      if (!nom && s[i]) nom = s[i++];
      if (nom === 'frac') { const a = grupo(), b = grupo(); return `<span class="frac"><span>${a}</span><span>${b}</span></span>`; }
      if (nom === 'sqrt') { return `√<span class="raiz">${grupo()}</span>`; }
      if (nom === 'hat') { return `<b class="hat">${grupo().replace(/<\/?i>/g, '')}\u0302</b>`; } // vectores unitarios: î, r̂, θ̂
      if (nom === 'vec') { return `<span class="vec">${grupo().replace(/<\/?i>/g, '')}</span>`; }
      if (nom === 'text') { const save = opts.italic; opts.italic = false; const r = grupo(); opts.italic = save; return `<span>${r}</span>`; }
      if (['sin', 'cos', 'tan', 'ln', 'log', 'exp'].includes(nom)) { while (s[i] === ' ') i++; return `<span>${nom}</span>\u2009`; } // funciones: rectas
      return SIMB[nom] ?? F1.esc('\\' + nom);
    }
    let out = '', buf = '';
    const vaciar = () => { if (buf) { out += texto(buf); buf = ''; } };
    while (i < s.length) {
      const c = s[i];
      if (c === '_' || c === '^') { vaciar(); i++; const g = grupo(); out += c === '_' ? `<sub>${g}</sub>` : `<sup>${g}</sup>`; }
      else if (c === '\\') { vaciar(); out += comando(); }
      else if (c === '{') { vaciar(); out += grupo(); }
      else { buf += c; i++; }
    }
    vaciar();
    return out;
  };
  F1.m = (src, opts) => `<span class="m">${F1.fx(src, opts)}</span>`;
  // Texto mixto: lo que va entre $…$ es fórmula y el resto es texto normal. Sin $, todo es fórmula.
  F1.mx = src => {
    const s = String(src ?? '');
    if (!s.includes('$')) return F1.m(s);
    return s.split('$').map((seg, k) => k % 2 ? F1.m(seg) : F1.esc(seg)).join('');
  };
  // Prosa con fórmulas opcionales entre $…$ (enunciados, pistas, razonamientos).
  F1.tx = src => String(src ?? '').split('$').map((seg, k) => k % 2 ? F1.m(seg) : F1.esc(seg)).join('');
  F1.u = src => F1.fx(src, { italic: false }); // unidades: siempre rectas

  /* ---------- Cifras significativas ----------
     Los resultados se muestran con 3 cifras significativas: los datos de entrada y g = 9.81 m/s²
     no justifican más precisión. */
  F1.sig = function (x, n = 3) {
    if (!isFinite(x)) return '—';
    if (Math.abs(x) < 1e-12) return '0';
    const e = Math.floor(Math.log10(Math.abs(x)));
    if (e >= 5 || e < -3) {
      const man = x / 10 ** e;
      return `${man.toFixed(n - 1)} × 10<sup>${e}</sup>`;
    }
    const dec = Math.max(0, n - 1 - e);
    let r = x.toFixed(dec);
    if (r === '-0' || /^-0\.0*$/.test(r)) r = r.slice(1);
    return r;
  };
  F1.sigTxt = (x, n = 3) => F1.sig(x, n).replace(' × 10<sup>', 'e').replace('</sup>', '');

  /* Valor con incertidumbre (laboratorio): la incertidumbre se redondea a 1 cifra significativa
     (2 si empieza en 1 o 2) y el valor se redondea a la misma posición decimal. */
  F1.conIncert = function (v, s) {
    if (!isFinite(v)) return { v: '—', s: '—', texto: '—' };
    if (!(s > 0) || !isFinite(s)) return { v: F1.sig(v, 3), s: '', texto: F1.sig(v, 3) };
    const e = Math.floor(Math.log10(s));
    const lider = s / 10 ** e;
    let dec = -(e - (lider < 2.95 ? 1 : 0));
    let sr = Math.round(s * 10 ** dec) / 10 ** dec;
    if (Math.floor(Math.log10(sr)) > e && lider >= 2.95) dec -= 1; // 0.0096 → 0.01
    const fmt = x => dec > 0 ? x.toFixed(dec) : String(Math.round(x / 10 ** -dec) * 10 ** -dec);
    const vs = fmt(v).replace(/^-(0\.?0*)$/, '$1'), ss = fmt(s);
    return { v: vs, s: ss, dec, texto: `(${vs.replace(/^-/, '−')} ± ${ss})` };
  };

  /* Detecta preguntas numeradas en el texto de un enunciado («1. …», «Pregunta 2 …», «Problema 3 …»).
     Solo devuelve lo que está en el texto; exige numeración consecutiva desde 1 y, si no la hay, no
     devuelve nada para que el editor las registre a mano. */
  F1.detectarPreguntas = function (paginas) {
    const res = [];
    const re = /(?:^|[\s)])(?:(?:Pregunta|Problema)\s*(\d{1,2})\s*[.:)\-–]?|(\d{1,2})[.)])\s+(?=[A-ZÁÉÍÓÚÑ¿(])/g;
    (paginas || []).forEach((txt, ip) => {
      const marcas = [];
      let m;
      re.lastIndex = 0;
      while ((m = re.exec(txt))) marcas.push({ n: +(m[1] || m[2]), ini: m.index + m[0].length, cab: m.index });
      // Conserva solo la secuencia consecutiva que continúa la numeración ya encontrada.
      let esperado = res.length + 1;
      const ok = [];
      for (const mk of marcas) if (mk.n === esperado) { ok.push(mk); esperado++; }
      ok.forEach((mk, k) => {
        const fin = k + 1 < ok.length ? ok[k + 1].cab : txt.length;
        let cuerpo = txt.slice(mk.ini, fin).trim();
        const pts = cuerpo.match(/\((\d+(?:[.,]\d+)?)\s*(?:puntos?|ptos?\.?|pts?\.?)\)/i);
        cuerpo = cuerpo.replace(/\s*(Enunciado|Solución)$/i, '');
        res.push({ n: mk.n, pagina: ip + 1, puntos: pts ? pts[1].replace(',', '.') : '', extracto: cuerpo.replace(/\s*\(\d+(?:[.,]\d+)?\s*(?:puntos?|ptos?\.?|pts?\.?)\)\s*/i, ' ').trim().slice(0, 220) });
      });
    });
    return res;
  };

  // Lee un número escrito por el estudiante: acepta coma decimal, "e" y "×10^".
  F1.leerNumero = function (txt) {
    let t = String(txt).trim().replace(/\s+/g, '').replace(',', '.').replace(/[×x\*]10\^?/i, 'e').replace('−', '-');
    if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(t)) return NaN;
    return parseFloat(t);
  };

  // Compara una respuesta con la esperada usando tolerancia relativa (por defecto 2 %).
  F1.verificar = function (txt, esp) {
    const x = F1.leerNumero(txt);
    if (!isFinite(x)) return { estado: 'invalido', msg: 'Escribe un número (puedes usar coma o punto decimal, y 1.2e3 para potencias de 10).' };
    const tol = (esp.tol ?? 2) / 100;
    const v = esp.valor;
    const err = v === 0 ? Math.abs(x) : Math.abs(x - v) / Math.abs(v);
    const lim = v === 0 ? (esp.tolAbs ?? 0.01) : tol;
    if (err <= lim) return { estado: 'bien', msg: '¡Correcto! Tu resultado coincide dentro de la tolerancia.' };
    if (v !== 0 && Math.abs(x + v) / Math.abs(v) <= lim) return { estado: 'cerca', msg: 'El valor coincide pero el signo no. Revisa el sentido elegido como positivo.' };
    if (err <= lim * 3) return { estado: 'cerca', msg: 'Muy cerca. Revisa el redondeo de pasos intermedios o el valor de g usado (9.81 m/s²).' };
    if (v !== 0 && [10, 100, 1000].some(k => Math.abs(x * k - v) / Math.abs(v) <= lim || Math.abs(x / k - v) / Math.abs(v) <= lim))
      return { estado: 'mal', msg: 'Difiere en una potencia de 10: revisa las conversiones de unidades.' };
    return { estado: 'mal', msg: 'Aún no. Revisa el planteamiento o pide una pista.' };
  };

  /* ---------- Fechas (siempre locales, nunca toISOString) ---------- */
  F1.hoy = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
  F1.isoLocal = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  F1.desdeIso = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
  F1.masDias = n => { const d = F1.hoy(); d.setDate(d.getDate() + n); return F1.isoLocal(d); };
  const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'set', 'oct', 'nov', 'dic'];
  F1.fechaCorta = s => { const d = F1.desdeIso(s); return `${d.getDate()} ${MESES[d.getMonth()]} ${d.getFullYear()}`; };
  F1.fechaPartes = s => { const d = F1.desdeIso(s); return { dia: d.getDate(), mes: MESES[d.getMonth()] }; };

  /* ---------- Íconos (SVG en línea, sin emoji) ---------- */
  const I = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  F1.ico = {
    temas: I('<path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5c.8 0 1.5-.7 1.5-1.5z"/><path d="M6.5 8h2.5M6.5 11h2.5M15.5 8H18"/>'),
    sim: I('<path d="M3 18c3-10 6-10 9 0s6 10 9 0" /><circle cx="12" cy="18" r="1.6" fill="currentColor"/><path d="M3 21h18"/>'),
    prob: I('<path d="M5 3h10l4 4v14H5z"/><path d="M15 3v4h4"/><path d="M8 12h8M8 16h5"/>'),
    biblio: I('<path d="M4 4h4v16H4zM9 4h4v16H9z"/><path d="m14.5 5 3.8-1 3.2 15.5-3.8 1z"/>'),
    eval: I('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 9 1.6 1.6L12.5 7.5M8 15h8"/>'),
    aviso: I('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
    candado: I('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
    check: I('<path d="m5 12.5 4.5 4.5L19 7"/>'),
    estrella: I('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),
    estrellaLlena: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>`,
    bombilla: I('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'),
    ojo: I('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    descarga: I('<path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14"/>'),
    doc: I('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>'),
    docSol: I('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="m9 14 2 2 4-4.5"/>'),
    bandera: I('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
    reiniciar: I('<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v5h5"/>'),
    play: I('<path d="M7 5v14l11-7z"/>'),
    pausa: I('<path d="M8 5v14M16 5v14"/>'),
    subir: I('<path d="M12 20V9m0 0-4.5 4.5M12 9l4.5 4.5M5 4h14"/>'),
    lapiz: I('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>'),
    archivo: I('<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10h14V9M10 13h4"/>'),
    usuario: I('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),
    flechaIzq: I('<path d="m15 5-7 7 7 7"/>'),
    flechaDer: I('<path d="m9 5 7 7-7 7"/>'),
    mas: I('<path d="M12 5v14M5 12h14"/>'),
    menos: I('<path d="M5 12h14"/>'),
    basura: I('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
    lab: I('<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>'),
    tabla: I('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M9 4v16"/>'),
    diapo: I('<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8M7 8h6M7 11h9"/>'),
    avance: I('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
    subirOrden: I('<path d="m6 15 6-6 6 6"/>'),
    bajarOrden: I('<path d="m6 9 6 6 6-6"/>'),
  };

  /* ---------- Avisos breves y diálogos ---------- */
  let tt;
  F1.toast = msg => {
    const t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('ver');
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove('ver'), 3200);
  };
  // Diálogo de confirmación accesible; devuelve una promesa con true/false.
  F1.confirmar = (titulo, texto, aceptar = 'Aceptar', peligro = false) => new Promise(res => {
    const d = document.getElementById('dialogo');
    d.innerHTML = `<form method="dialog" class="d-in"><h3>${F1.esc(titulo)}</h3><p>${F1.esc(texto)}</p>
      <div class="acciones"><button class="btn ${peligro ? 'pri' : 'pri'}" value="si">${F1.esc(aceptar)}</button><button class="btn" value="no">Cancelar</button></div></form>`;
    d.onclose = () => res(d.returnValue === 'si');
    d.showModal();
  });
  F1.pedirTexto = (titulo, texto, opciones) => new Promise(res => {
    const d = document.getElementById('dialogo');
    const ops = (opciones || []).map(o => `<label class="check"><input type="radio" name="op" value="${F1.esc(o)}"> ${F1.esc(o)}</label>`).join('');
    d.innerHTML = `<form method="dialog" class="d-in"><h3>${F1.esc(titulo)}</h3><p class="muted">${F1.esc(texto)}</p>${ops}
      <div class="campo"><label for="dlgTxt">Detalle</label><textarea id="dlgTxt" maxlength="600"></textarea></div>
      <div class="acciones"><button class="btn pri" value="si">Enviar</button><button class="btn" value="no">Cancelar</button></div></form>`;
    d.onclose = () => {
      if (d.returnValue !== 'si') return res(null);
      res({ motivo: d.querySelector('input[name=op]:checked')?.value || 'Otro', detalle: d.querySelector('#dlgTxt').value.trim() });
    };
    d.showModal();
  });

  F1.debounce = (fn, ms = 200) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
  F1.qs = (sel, el = document) => el.querySelector(sel);
  F1.qsa = (sel, el = document) => [...el.querySelectorAll(sel)];
  F1.opciones = (lista, sel, vacio) => (vacio ? `<option value="">${F1.esc(vacio)}</option>` : '') +
    lista.map(o => { const [v, t] = Array.isArray(o) ? o : [o, o]; return `<option value="${F1.esc(v)}"${String(v) === String(sel ?? '') ? ' selected' : ''}>${F1.esc(t)}</option>`; }).join('');
  F1.color = (el, prop = 'color') => getComputedStyle(el)[prop];
}
