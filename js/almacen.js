/* Almacén del prototipo: datos del curso, sesión, permisos, avance y archivos.
   En el prototipo todo vive en el navegador (localStorage + IndexedDB). La interfaz de este módulo
   es la que en producción implementaría una API en el servidor (ver README). */
{
  const F1 = window.F1;
  const CLAVE = 'f1.datos';
  const CLAVE_SESION = 'f1.sesion';

  function cargar() {
    try {
      const d = JSON.parse(localStorage.getItem(CLAVE));
      if (d && d.version === F1.semilla().version) return d;
    } catch (e) { /* datos dañados: se vuelve a la semilla */ }
    const s = F1.semilla();
    localStorage.setItem(CLAVE, JSON.stringify(s));
    return s;
  }

  const DB = {
    d: null,
    init() { this.d = cargar(); },
    guardar() {
      try { localStorage.setItem(CLAVE, JSON.stringify(this.d)); }
      catch (e) { F1.toast('No se pudo guardar: el almacenamiento del navegador está lleno.'); }
    },
    restablecer() { localStorage.removeItem(CLAVE); this.d = cargar(); },

    // ---- consultas
    unidad: id => DB.d.unidades.find(u => u.id === id),
    tema: id => DB.d.temas.find(t => t.id === id),
    problema: id => DB.d.problemas.find(p => p.id === id),
    sim: id => DB.d.simulaciones.find(s => s.id === id),
    documento: id => DB.d.documentos.find(x => x.id === id),
    evaluacion: id => DB.d.evaluaciones.find(x => x.id === id),
    usuario: id => DB.d.usuarios.find(u => u.id === id),
    nUnidad(id) { return DB.d.unidades.findIndex(u => u.id === id) + 1; },
    temasDe(uid, todos) { return DB.d.temas.filter(t => t.unidad === uid && (todos || t.estado === 'publicado')); },
    unidadDeTema(tid) { return DB.tema(tid)?.unidad || ''; },
    problemasPub() { return DB.d.problemas.filter(p => p.estado === 'publicado'); },
    docsVisibles() { return DB.d.documentos.filter(x => x.estado === 'publicado'); },
    evalsVisibles() { return DB.d.evaluaciones.filter(x => x.estado === 'publicado'); },

    // ---- métricas (conteos locales; en producción, eventos en el servidor)
    contar(tipo, clave) {
      const m = DB.d.metricas[tipo] || (DB.d.metricas[tipo] = {});
      m[clave] = (m[clave] || 0) + 1;
      DB.guardar();
    },
  };
  F1.DB = DB;

  /* ---------------- sesión y permisos ----------------
     Los estudiantes no inician sesión: todo el contenido es público. Solo el equipo docente entra
     para editar. El prototipo simula ese ingreso eligiendo una cuenta de ejemplo.
     En producción: inicio de sesión institucional (SSO/OAuth) y permisos verificados en el servidor. */
  const PUBLICAS = ['progreso', 'reportar'];
  F1.sesion = {
    usuario() {
      const id = localStorage.getItem(CLAVE_SESION);
      const u = id && DB.usuario(id);
      return u && u.activo ? u : null;
    },
    entrar(id) { localStorage.setItem(CLAVE_SESION, id); },
    salir() { localStorage.removeItem(CLAVE_SESION); },
    rol() { return this.usuario()?.rol || 'visitante'; },
    puede(cap) {
      if (PUBLICAS.includes(cap)) return true;
      const u = this.usuario();
      if (!u) return false;
      return (DB.d.permisos[u.rol] || []).includes(cap);
    },
    esEditor() { return ['materiales', 'contenidos', 'problemas', 'evaluaciones', 'avisos', 'estadisticas', 'reportes'].some(c => this.puede(c)); },
    esAdmin() { return ['usuarios', 'permisos', 'categorias', 'configuracion'].some(c => this.puede(c)); },
  };

  /* ---------------- avance del estudiante ----------------
     Sin cuenta: se guarda solo en este navegador (localStorage) y nunca se envía a un servidor.
     «Mi avance» explica qué se guarda y permite descargarlo o borrarlo. */
  const CLAVE_AVANCE = 'f1.avance';
  F1.avance = {
    clave() { return CLAVE_AVANCE; },
    leer() {
      const base = { temas: {}, problemas: {}, evaluaciones: {}, recientes: [], favoritos: {} };
      try { return Object.assign(base, JSON.parse(localStorage.getItem(CLAVE_AVANCE)) || {}); } catch (e) { return base; }
    },
    escribir(a) {
      try { localStorage.setItem(CLAVE_AVANCE, JSON.stringify(a)); }
      catch (e) { F1.toast('No se pudo guardar tu avance: el almacenamiento del navegador está lleno o bloqueado.'); }
    },
    // Favoritos de cualquier tipo de contenido: clave «tipo:id».
    esFavorito(tipo, id) { return !!this.leer().favoritos[tipo + ':' + id]; },
    alternarFavorito(tipo, id, titulo, ruta) {
      const a = this.leer(), k = tipo + ':' + id;
      if (a.favoritos[k]) delete a.favoritos[k]; else a.favoritos[k] = { tipo, id, titulo, ruta, fecha: F1.isoLocal(F1.hoy()) };
      this.escribir(a);
      return !!a.favoritos[k];
    },
    // Todo lo que esta página guarda en el navegador de la persona (avance y datos de laboratorio).
    clavesLocales() { return Object.keys(localStorage).filter(k => k === CLAVE_AVANCE || k.startsWith('f1.avance.') || k.startsWith('f1.lab.')); },
    exportar() {
      const out = { exportado: new Date().toISOString(), avance: this.leer(), laboratorio: {} };
      this.clavesLocales().filter(k => k.startsWith('f1.lab.')).forEach(k => { try { out.laboratorio[k.slice(7)] = JSON.parse(localStorage.getItem(k)); } catch (e) { /* nada */ } });
      return out;
    },
    importar(obj) {
      if (!obj || typeof obj !== 'object' || !obj.avance || typeof obj.avance !== 'object') throw new Error('El archivo no tiene el formato de «Mis datos».');
      const base = { temas: {}, problemas: {}, evaluaciones: {}, recientes: [], favoritos: {} };
      this.escribir(Object.assign(base, obj.avance));
      Object.entries(obj.laboratorio || {}).forEach(([id, v]) => { if (/^[\w-]+$/.test(id)) localStorage.setItem('f1.lab.' + id, JSON.stringify(v)); });
    },
    borrarTodo() {
      this.clavesLocales().forEach(k => localStorage.removeItem(k));
      Object.keys(sessionStorage).filter(k => k.startsWith('f1.')).forEach(k => sessionStorage.removeItem(k));
    },
    prob(id) { return this.leer().problemas[id] || { intentos: 0, resuelto: false, guardado: false, pistas: 0, vioSolucion: false }; },
    actualizarProb(id, cambios) {
      const a = this.leer();
      a.problemas[id] = Object.assign(this.prob(id), cambios);
      this.escribir(a);
    },
    estadoTema(id) { return this.leer().temas[id] || ''; },
    marcarTema(id, estado) { const a = this.leer(); if (estado) a.temas[id] = estado; else delete a.temas[id]; this.escribir(a); },
    intentoEval(id) { return !!this.leer().evaluaciones[id]; },
    marcarIntentoEval(id) { const a = this.leer(); a.evaluaciones[id] = F1.isoLocal(F1.hoy()); this.escribir(a); },
    reciente(ruta, titulo) {
      const a = this.leer();
      a.recientes = [{ ruta, titulo }, ...a.recientes.filter(r => r.ruta !== ruta)].slice(0, 6);
      this.escribir(a);
    },
    hayDatos() { const a = this.leer(); return !!(Object.keys(a.temas).length || Object.keys(a.problemas).length || a.recientes.length || Object.keys(a.favoritos).length); },
    // Porcentaje de avance por unidad: temas estudiados + problemas resueltos.
    unidad(uid) {
      const a = this.leer();
      const temas = DB.temasDe(uid);
      const probs = DB.problemasPub().filter(p => DB.unidadDeTema(p.tema) === uid);
      const total = temas.length + probs.length;
      if (!total) return 0;
      const hechos = temas.filter(t => a.temas[t.id] === 'estudiado').length + probs.filter(p => a.problemas[p.id]?.resuelto).length;
      return Math.round(100 * hechos / total);
    },
  };

  /* ---------------- archivos subidos (IndexedDB) ----------------
     Guarda los PDF subidos desde el panel y el texto extraído para la búsqueda.
     En producción: almacenamiento de objetos (por ejemplo S3 o similar) con URLs firmadas. */
  let dbp;
  function idb() {
    if (dbp) return dbp;
    dbp = new Promise((res, rej) => {
      const r = indexedDB.open('f1-archivos', 1);
      r.onupgradeneeded = () => { r.result.createObjectStore('pdf'); r.result.createObjectStore('texto'); r.result.createObjectStore('miniatura'); };
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    return dbp;
  }
  F1.archivos = {
    async poner(almacen, clave, valor) {
      const db = await idb();
      return new Promise((res, rej) => { const tx = db.transaction(almacen, 'readwrite'); tx.objectStore(almacen).put(valor, clave); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    },
    async obtener(almacen, clave) {
      const db = await idb();
      return new Promise((res, rej) => { const r = db.transaction(almacen).objectStore(almacen).get(clave); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    },
    async borrar(almacen, clave) {
      const db = await idb();
      return new Promise(res => { const tx = db.transaction(almacen, 'readwrite'); tx.objectStore(almacen).delete(clave); tx.oncomplete = res; });
    },
    async limpiar() {
      const db = await idb();
      await Promise.all(['pdf', 'texto', 'miniatura'].map(a => new Promise(res => { const tx = db.transaction(a, 'readwrite'); tx.objectStore(a).clear(); tx.oncomplete = res; })));
    },
    // Devuelve una URL utilizable para un documento (muestra en disco o archivo subido).
    async url(doc) {
      if (doc.origen === 'muestra' || /^muestras\//.test(doc.archivo || '')) return doc.archivo;
      const blob = await this.obtener('pdf', doc.archivo);
      return blob ? URL.createObjectURL(blob) : null;
    },
    async urlRuta(ruta) {
      if (!ruta) return null;
      if (/^muestras\//.test(ruta)) return ruta;
      const blob = await this.obtener('pdf', ruta);
      return blob ? URL.createObjectURL(blob) : null;
    },
    // Texto por página (o por diapositiva): de las muestras viene precalculado; de los subidos, de IndexedDB.
    async texto(doc) {
      const nombre = (doc.archivo || '').replace(/^muestras\//, '');
      if (window.MUESTRAS_PDF?.[nombre]) return window.MUESTRAS_PDF[nombre].texto;
      if (window.MUESTRAS_OFFICE?.[nombre]) return window.MUESTRAS_OFFICE[nombre].texto;
      return (await this.obtener('texto', doc.archivo)) || [];
    },
    // Borra del navegador todas las versiones de un material eliminado.
    async borrarDoc(doc) {
      const claves = [doc.archivo, doc.archivoVista, ...(doc.versiones || []).map(v => v.archivo)].filter(c => c && !/^muestras\//.test(c));
      for (const c of claves) { await this.borrar('pdf', c); await this.borrar('texto', c); await this.borrar('miniatura', 'mini:' + c); }
    },
  };

  /* Archivos enlazados desde Google Drive: no se copian a la página; se muestran con el visor de Drive.
     Rutas: drive:<id> (archivo subido a Drive), gsheet:<id>, gdoc:<id>, gslides:<id> (archivos de Google). */
  F1.drive = {
    ref(ruta) { const m = /^(drive|gsheet|gdoc|gslides):([\w-]{10,})$/.exec(ruta || ''); return m ? { tipo: m[1], id: m[2] } : null; },
    es(ruta) { return !!this.ref(ruta); },
    urls(ruta) {
      const r = this.ref(ruta); if (!r) return null;
      const id = r.id;
      if (r.tipo === 'gsheet') return { vista: `https://docs.google.com/spreadsheets/d/${id}/preview`, abrir: `https://docs.google.com/spreadsheets/d/${id}/edit?usp=sharing` };
      if (r.tipo === 'gdoc') return { vista: `https://docs.google.com/document/d/${id}/preview`, abrir: `https://docs.google.com/document/d/${id}/edit?usp=sharing` };
      if (r.tipo === 'gslides') return { vista: `https://docs.google.com/presentation/d/${id}/embed`, abrir: `https://docs.google.com/presentation/d/${id}/edit?usp=sharing` };
      return { vista: `https://drive.google.com/file/d/${id}/preview`, abrir: `https://drive.google.com/file/d/${id}/view?usp=sharing` };
    },
    // Convierte un enlace para compartir de Drive en una ruta. Devuelve null si no lo reconoce.
    desdeEnlace(texto) {
      const s = String(texto || '').trim();
      let m = /docs\.google\.com\/spreadsheets\/d\/([\w-]{10,})/.exec(s); if (m) return 'gsheet:' + m[1];
      m = /docs\.google\.com\/document\/d\/([\w-]{10,})/.exec(s); if (m) return 'gdoc:' + m[1];
      m = /docs\.google\.com\/presentation\/d\/([\w-]{10,})/.exec(s); if (m) return 'gslides:' + m[1];
      m = /drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:[^#]*&)?id=)([\w-]{10,})/.exec(s); if (m) return 'drive:' + m[1];
      if (/drive\.google\.com\/drive\/(?:u\/\d+\/)?folders\//.test(s)) return 'carpeta';
      return null;
    },
  };

  // Índice de texto en memoria para la búsqueda dentro de los PDF.
  F1.indiceTexto = { mapa: new Map(), listo: false };
  F1.cargarIndiceTexto = async function () {
    const mapa = new Map();
    for (const d of DB.d.documentos) {
      try { mapa.set(d.id, (await F1.archivos.texto(d)) || []); } catch (e) { mapa.set(d.id, []); }
    }
    for (const e of DB.d.evaluaciones) {
      for (const campo of ['enunciado', 'solucion']) {
        const nombre = (e[campo] || '').replace(/^muestras\//, '');
        if (window.MUESTRAS_PDF?.[nombre]) mapa.set(e.id + ':' + campo, window.MUESTRAS_PDF[nombre].texto);
        else if (e[campo]) { try { mapa.set(e.id + ':' + campo, (await F1.archivos.obtener('texto', e[campo])) || []); } catch (er) { /* sin texto */ } }
      }
    }
    F1.indiceTexto = { mapa, listo: true };
  };

  /* ---------------- reglas de acceso ---------------- */
  F1.acceso = {
    // Todo material publicado es público. Los borradores y archivados solo los ve el equipo docente.
    doc(d) {
      if (d.estado !== 'publicado' && !F1.sesion.puede('materiales')) return { ok: false, motivo: 'Este material no está publicado.' };
      return { ok: true };
    },
    descarga(d) { return d.descarga || F1.sesion.puede('materiales'); },
    // Visibilidad de la solución de una evaluación pasada (sin cuentas: el «intento» se marca en este navegador).
    solucion(e) {
      if (!e.solucion && !e.solucionJunta) return { ok: false, motivo: 'Sin solución publicada' };
      if (F1.sesion.puede('ver-docentes')) return { ok: true };
      switch (e.visibilidad) {
        case 'publica': return { ok: true };
        case 'tras-intento':
          return F1.avance.intentoEval(e.id) ? { ok: true } : { ok: false, motivo: 'Se muestra cuando marques que ya la intentaste', intento: true };
        case 'docentes': return { ok: false, motivo: 'El docente aún no la publica' };
        default: return { ok: false, motivo: 'No disponible' };
      }
    },
  };
}
