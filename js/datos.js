/* Contenido inicial del curso (datos de ejemplo).
   El equipo docente puede editar todo esto desde el panel; los cambios se guardan en el navegador
   y se pueden exportar como JSON para reemplazar este archivo en el servidor. */
{
  const F1 = window.F1;
  const M = window.MUESTRAS_PDF || {};
  const O = window.MUESTRAS_OFFICE || {};

  // Unidades del sílabo de Física I (BFI01), ciclo 2026-1: nombre, horas, semanas y contenidos tal como
  // aparecen en el documento (secciones IV y V). «contenidos» se muestra en cada unidad.
  const FUENTE_SILABO = 'Sílabo de Física I (BFI01), ciclo 2026-1';
  const unidades = [
    { id: 'u1', nombre: 'Introducción a la física, mediciones, vectores', icono: 'vectores', horas: 4, semanas: '1',
      contenidos: ['Introducción a la física y su relación con otras ciencias', 'El método científico', 'Magnitudes físicas, sistema de unidades y mediciones', 'Orden de magnitud y cifras significativas', 'Escalares y vectores: representación y suma', 'Producto escalar, producto vectorial y triple producto', 'Funciones vectoriales y derivación con respecto a un escalar'] },
    { id: 'u2', nombre: 'Cinemática', icono: 'cinematica', horas: 6, semanas: '2–3',
      contenidos: ['Sistemas de referencia y coordenados', 'Posición, trayectoria, desplazamiento y longitud recorrida', 'Velocidad y aceleración medias e instantáneas', 'MRU, aceleración constante (caída libre) y aceleración variable', 'Movimiento parabólico', 'Componentes tangencial y normal de la aceleración', 'Movimiento circular: magnitudes angulares', 'Componentes radial y transversal', 'Movimiento curvilíneo en el espacio', 'Movimiento relativo'] },
    { id: 'u3', nombre: 'Dinámica de un punto material', icono: 'dinamica', horas: 5, semanas: '3–4',
      contenidos: ['Fuerzas y unidades', 'Leyes de Newton y diagrama de cuerpo libre', 'Masa y peso', 'Sistemas de referencia inercial y acelerado', 'Leyes de Newton en el movimiento rectilíneo', 'Leyes de Newton en el movimiento curvilíneo: componentes tangencial, normal, radial y transversal', 'Momento angular; torque o momento de una fuerza', 'Fuerza gravitatoria y campo', 'Fuerza ficticia'] },
    { id: 'u4', nombre: 'Teoremas de conservación de un punto material', icono: 'energia', horas: 8, semanas: '4–6',
      contenidos: ['Trabajo de una fuerza constante y variable', 'Trabajo del peso, de la fuerza gravitacional y de la fuerza elástica', 'Potencia', 'Energía cinética y energía potencial', 'Teorema del trabajo y la energía', 'Fuerzas conservativas y función energía potencial', 'Conservación de la energía mecánica', 'Cantidad de movimiento lineal, impulso y su conservación', 'Impulso y momento angulares; conservación del momento angular'] },
    { id: 'u5', nombre: 'Sistema de partículas', icono: 'choques', horas: 5, semanas: '6–7',
      contenidos: ['Fuerzas internas y externas', 'Centro de masa: posición y movimiento', 'Trabajo y energía; conservación de la energía', 'Momento e impulso lineales; conservación del momento lineal', 'Choques', 'Impulso y momento angulares; conservación del momento angular'] },
    { id: 'u6', nombre: 'Movimiento del cuerpo rígido', icono: 'rotacion', horas: 3, semanas: '9',
      contenidos: ['Definición de cuerpo rígido', 'Cinemática y dinámica', 'Leyes de conservación', 'Rotación respecto de un eje fijo', 'Rodadura'] },
    { id: 'u7', nombre: 'Estática y elasticidad', icono: 'estatica', horas: 5, semanas: '9–10',
      contenidos: ['Equilibrio de una partícula: primera condición', 'Equilibrio del cuerpo rígido: segunda condición', 'Cuerpo rígido sometido a dos fuerzas', 'Esfuerzo y deformación unitaria', 'Módulos de elasticidad de un sólido', 'Energía potencial elástica'] },
    { id: 'u8', nombre: 'Vibraciones y ondas sonoras', icono: 'oscilaciones', horas: 8, semanas: '11–12',
      contenidos: ['Movimiento armónico simple; sistema masa-resorte; energía', 'Péndulo', 'Movimiento armónico amortiguado; factor de calidad Q', 'Movimiento armónico forzado y resonancia', 'Movimiento ondulatorio, tipos de onda y función de onda', 'Superposición, interferencia y ondas estacionarias', 'Sonido: energía, intensidad y nivel de intensidad', 'Efecto Doppler'] },
    { id: 'u9', nombre: 'Fluidos', icono: 'fluidos', horas: 4, semanas: '13',
      contenidos: ['Idea de fluido', 'Densidad y presión', 'Variación de la presión con la profundidad; medida de la presión', 'Principio de Pascal', 'Principio de Arquímedes', 'Dinámica de fluidos'] },
    { id: 'u10', nombre: 'Temperatura y calor. Termodinámica', icono: 'temperatura', horas: 8, semanas: '14–15',
      contenidos: ['Temperatura y equilibrio térmico', 'Dilatación térmica', 'Calor y energía térmica; capacidad calorífica y calor específico', 'Cambios de fase y propagación del calor', 'Gases ideales', 'Leyes de la termodinámica', 'Ciclo de Carnot, máquinas térmicas y refrigeradores', 'Entropía'] },
  ].map(u => ({ ...u, confirmada: true, fuente: FUENTE_SILABO }));

  // Datos generales, cronograma, laboratorios, evaluación y bibliografía del sílabo (página «El curso»).
  const silabo = {
    archivo: 'muestras/silabo-2026-1.pdf',
    asignatura: 'Física I', codigo: 'BFI01', ciclo: '2026-1', prerequisito: 'BMA02/FB101', departamento: 'Estudios Generales',
    condicion: 'Obligatorio', creditos: 5, horasTeoria: 4, horasPractica: 2, sistema: 'F',
    profesores: ['Valdivia Mendoza, Hector', 'Cañote Fajardo, Percy', 'San Bartolomé Montero, Jaime', 'Mosquera Molina, Miguel', 'Romero Aquino, Juan'],
    sumilla: 'Curso teórico, práctico y experimental sobre los principios básicos de la mecánica: cinemática, dinámica y leyes de conservación de una partícula y de cuerpos rígidos, trabajo y energía, mecánica de fluidos, vibraciones y ondas, y física térmica y termodinámica. Incluye prácticas de laboratorio dirigidas en las que el estudiante hace el montaje experimental.',
    // Semana: unidades que se avanzan y actividad evaluada o de laboratorio.
    semanas: [
      { n: 1, unidades: ['u1'], actividad: 'Introducción al laboratorio' },
      { n: 2, unidades: ['u2'], actividad: 'Prueba de entrada' },
      { n: 3, unidades: ['u2', 'u3'], actividad: 'Laboratorio N.° 1', lab: 1 },
      { n: 4, unidades: ['u3', 'u4'], actividad: 'Primera práctica calificada', pc: 1 },
      { n: 5, unidades: ['u4'], actividad: 'Laboratorio N.° 2', lab: 2 },
      { n: 6, unidades: ['u4', 'u5'], actividad: 'Segunda práctica calificada', pc: 2 },
      { n: 7, unidades: ['u5'], actividad: 'Seminario' },
      { n: 8, unidades: [], actividad: 'Examen parcial: unidades 1 a 5', examen: 'EP' },
      { n: 9, unidades: ['u6', 'u7'], actividad: 'Laboratorio N.° 3', lab: 3 },
      { n: 10, unidades: ['u7'], actividad: 'Laboratorio N.° 4', lab: 4 },
      { n: 11, unidades: ['u8'], actividad: 'Tercera práctica calificada', pc: 3 },
      { n: 12, unidades: ['u8'], actividad: 'Laboratorio N.° 5', lab: 5 },
      { n: 13, unidades: ['u9'], actividad: 'Laboratorio N.° 6', lab: 6 },
      { n: 14, unidades: ['u10'], actividad: 'Cuarta práctica calificada', pc: 4 },
      { n: 15, unidades: ['u10'], actividad: 'Seminario' },
      { n: 16, unidades: [], actividad: 'Examen final: unidades 6 a 10', examen: 'EF' },
      { n: 17, unidades: [], actividad: 'Examen sustitutorio: todas las unidades', examen: 'ES' },
    ],
    laboratorios: [
      { n: 1, titulo: 'Medición', labs: [] },
      { n: 2, titulo: 'Vectores velocidad y aceleración instantánea y segunda ley de Newton', labs: ['segunda-ley'] },
      { n: 3, titulo: 'Trabajo y energía / Dinámica de rotación', labs: [] },
      { n: 4, titulo: 'Experimento de Arquímedes (densidad)', labs: ['arquimedes'] },
      { n: 5, titulo: 'Medida del nivel de intensidad sonora / Cuerdas vibrantes / Velocidad del sonido', labs: [] },
      { n: 6, titulo: 'Dilatación lineal / Calor específico de los sólidos', labs: [] },
    ],
    evaluacion: { pcs: 4, labs: 6 },
    bibliografia: [
      'Alonso, M. y Finn, E. J. (1999). Física, volumen I: Mecánica. Pearson Educación.',
      'Bedford, A., Fowler, W. L., Fowler, W. y de la Cera Alonso, J. E. (1996). Mecánica para ingeniería: Dinámica. Addison Wesley Iberoamericana.',
      'Beer, F. P. y Johnston, E. R. (1998). Mecánica vectorial para ingenieros: Dinámica. McGraw-Hill/Interamericana de España.',
      'Beer, F. P. y Johnston, R. (1986). Mecánica vectorial para ingenieros: Estática.',
      'de Ercilla, S. B., García, E. B. y Muñoz, C. G. (2006). Física general. Editorial Tébar.',
      'Feynman, R. P., Leighton, R. B. y Sands, M. (2011). The Feynman Lectures on Physics, Vol. I: The New Millennium Edition. Basic Books.',
      'Hibbeler, R. C. (2004). Mecánica vectorial para ingenieros: Dinámica. Pearson Educación.',
      'Serway, R. A. y otro autor (2003). Física, volumen 1. Ediciones Paraninfo. (El sílabo no muestra bien el nombre del segundo autor.)',
      'Tipler, P. A. y Mosca, G. (2021). Física para la ciencia y la tecnología, Vol. 1: Mecánica, oscilaciones y ondas, termodinámica. Reverté.',
      'Young, H. D., Freedman, R. A. y Ford, A. L. (2008). Sears and Zemansky\'s University Physics. Pearson Addison-Wesley.',
    ],
  };

  const temas = [
    {
      id: 'magnitudes', unidad: 'u1', titulo: 'Magnitudes, unidades y análisis dimensional',
      resumen: 'Cómo expresar una medida con su unidad, convertir unidades y comprobar que una ecuación tiene sentido físico.',
      objetivos: ['Distinguir magnitudes fundamentales y derivadas del SI.', 'Convertir unidades con factores de conversión.', 'Verificar la homogeneidad dimensional de una ecuación.', 'Reportar resultados con las cifras significativas adecuadas.'],
      explicacion: [
        'En mecánica bastan tres magnitudes fundamentales: longitud (L), masa (M) y tiempo (T), con unidades SI metro, kilogramo y segundo. Las demás —velocidad, fuerza, energía— son derivadas y sus unidades se construyen a partir de ellas.',
        'Una ecuación física es válida solo si todos sus términos tienen las mismas dimensiones. El análisis dimensional permite detectar errores algebraicos y deducir la forma de una relación entre magnitudes, aunque no sus constantes numéricas.',
        'Las cifras significativas indican la precisión de una medida. El resultado de un cálculo no debe tener más cifras significativas que el dato menos preciso.'
      ],
      formulas: [
        { expr: '[F] = M L T^{-2}', desc: 'Dimensiones de la fuerza: 1 N = 1 kg·m/s².', simbolos: [['[F]', 'dimensiones de la fuerza', 'N'], ['M', 'masa', 'kg'], ['L', 'longitud', 'm'], ['T', 'tiempo', 's']] },
        { expr: '1\\text{ km/h} = \\frac{1000\\text{ m}}{3600\\text{ s}} \\approx 0.278\\text{ m/s}', desc: 'Factor de conversión frecuente en problemas de autos.', simbolos: [] },
        { expr: '\\frac{\\Delta A}{A} = \\frac{\\Delta a}{a} + \\frac{\\Delta b}{b}', desc: 'Cota del error relativo de un producto A = a b (por ejemplo, un área medida con una regla). Si los errores son aleatorios e independientes, se combinan en cuadratura y la cota es menor.', simbolos: [['\\Delta a, \\Delta b', 'incertidumbres de cada medida', 'igual que a y b'], ['\\Delta A / A', 'error relativo del resultado', 'adimensional']] }
      ],
      diagrama: 'pendulo',
      ejemplo: {
        enunciado: 'El periodo T de un péndulo simple depende de su longitud L y de g. Usa análisis dimensional para hallar la forma de T.',
        pasos: ['Propón $T = k L^a g^b$, con $k$ adimensional.', 'Dimensiones: $T = L^a (L T^{-2})^b = L^{a+b} T^{-2b}$.', 'Igualando exponentes: $a + b = 0$ y $-2b = 1$, de donde $b = -1/2$ y $a = 1/2$.', 'Resultado: $T = k \\sqrt{L/g}$. El análisis dimensional no da $k$ (vale $2\\pi$).']
      },
      errores: ['Sumar magnitudes con dimensiones distintas, por ejemplo metros con segundos.', 'Olvidar convertir km/h a m/s antes de usar fórmulas del SI.', 'Escribir más cifras de las que permiten los datos: 9.81 m/s² × 2.4 s no da 23.544 m/s, sino 24 m/s (dos cifras, como 2.4 s).'],
      simulaciones: [], estado: 'publicado'
    },
    {
      id: 'vectores', unidad: 'u1', titulo: 'Vectores: componentes, productos y gradiente',
      resumen: 'Representar magnitudes con dirección, operar con los productos escalar y vectorial, y calcular el gradiente de un campo escalar.',
      objetivos: ['Descomponer un vector en componentes rectangulares.', 'Sumar vectores analíticamente.', 'Calcular el producto escalar y el ángulo entre dos vectores.', 'Calcular el producto vectorial e interpretar su módulo como un área.', 'Calcular el gradiente de un campo escalar en coordenadas cartesianas y polares.'],
      explicacion: [
        'Un vector se describe por su módulo, dirección y sentido. En el plano, si forma un ángulo θ con el eje +x, sus componentes son $A_x = A cos \\theta$ y $A_y = A sen \\theta$.',
        'Para sumar vectores se suman sus componentes. El módulo del resultado se obtiene con el teorema de Pitágoras y la dirección con la arcotangente, revisando el cuadrante.',
        'El producto escalar A·B es un número que mide la proyección de un vector sobre otro: es cero si son perpendiculares. El producto vectorial A×B es un vector perpendicular a ambos cuyo módulo es el área del paralelogramo que forman; su sentido sigue la regla de la mano derecha.',
        'El operador nabla $\\nabla$ aplicado a un campo escalar $\\varphi$ —por ejemplo, la temperatura en cada punto de una placa— da el gradiente: un vector que apunta hacia donde $\\varphi$ crece más rápido y cuyo módulo es esa rapidez de cambio por unidad de longitud. En coordenadas polares la componente angular lleva el factor $1/r$, porque un cambio $d\\theta$ recorre una longitud $r d\\theta$.'
      ],
      formulas: [
        { expr: 'A_x = A cos \\theta \\quad A_y = A sen \\theta', desc: 'Componentes de un vector en el plano.', simbolos: [['A', 'módulo del vector', 'según la magnitud'], ['\\theta', 'ángulo medido desde el eje +x', '°'], ['A_x, A_y', 'componentes rectangulares', 'igual que A']] },
        { expr: '\\vec{A} \\cdot \\vec{B} = A_x B_x + A_y B_y + A_z B_z = A B cos \\varphi', desc: 'Producto escalar.', simbolos: [['\\varphi', 'ángulo entre los vectores', '°']] },
        { expr: '|\\vec{A} \\times \\vec{B}| = A B sen \\varphi', desc: 'Módulo del producto vectorial: área del paralelogramo formado por A y B.', simbolos: [] },
        { expr: '\\nabla \\varphi = \\frac{\\partial \\varphi}{\\partial x} \\hat{i} + \\frac{\\partial \\varphi}{\\partial y} \\hat{j} + \\frac{\\partial \\varphi}{\\partial z} \\hat{k}', desc: 'Gradiente en coordenadas cartesianas.', simbolos: [['\\varphi', 'campo escalar', 'según la magnitud'], ['\\hat{i}, \\hat{j}, \\hat{k}', 'vectores unitarios de los ejes', 'adimensional']] },
        { expr: '\\nabla \\varphi = \\frac{\\partial \\varphi}{\\partial r} \\hat{r} + \\frac{1}{r} \\frac{\\partial \\varphi}{\\partial \\theta} \\hat{\\theta}', desc: 'Gradiente en coordenadas polares.', simbolos: [['r, \\theta', 'distancia al origen y ángulo', 'm, rad']] }
      ],
      diagrama: 'vectores',
      ejemplo: {
        enunciado: 'Un vector de 12.0 m forma 30.0° con el eje +x. Halla sus componentes.',
        pasos: ['A_x = A cos \\theta = 12.0 cos 30.0\\deg = 10.4 m', 'A_y = A sen \\theta = 12.0 sen 30.0\\deg = 6.00 m', 'Comprobación: \\sqrt{10.4^2 + 6.00^2} \\approx 12.0 m']
      },
      errores: ['Usar el ángulo medido desde el eje y como si fuera desde el eje x.', 'Calcular la dirección con $arctan(A_y / A_x)$ sin revisar el cuadrante.', 'Confundir el producto escalar (un número) con el vectorial (un vector).', 'Olvidar el factor $1/r$ en la componente angular del gradiente en polares.'],
      simulaciones: [], estado: 'publicado'
    },
    {
      id: 'rectilineo', unidad: 'u2', titulo: 'Movimiento rectilíneo',
      resumen: 'Posición, velocidad y aceleración en una dimensión: MRU, MRUV y caída libre, con su lectura en gráficas.',
      objetivos: ['Relacionar posición, velocidad y aceleración como derivadas.', 'Aplicar las ecuaciones del MRUV.', 'Interpretar pendientes y áreas en las gráficas x–t y v–t.', 'Resolver problemas de caída libre.'],
      explicacion: [
        'La velocidad es la rapidez de cambio de la posición, v = dx/dt, y la aceleración es la rapidez de cambio de la velocidad, a = dv/dt. Ambas tienen signo: indica el sentido respecto al eje elegido.',
        'Si la aceleración es constante (MRUV) valen las tres ecuaciones de abajo. Cuando a = 0 el movimiento es uniforme (MRU).',
        'En la gráfica x–t la pendiente es la velocidad; en la gráfica v–t la pendiente es la aceleración y el área bajo la curva es el desplazamiento.',
        'En caída libre, sin resistencia del aire, la aceleración es g = 9.81 m/s² hacia abajo para cualquier cuerpo, sin importar su masa.'
      ],
      formulas: [
        { expr: 'v = v_0 + a t', desc: '', simbolos: [['v', 'velocidad en el instante t', 'm/s'], ['v_0', 'velocidad inicial', 'm/s'], ['a', 'aceleración constante', 'm/s^2'], ['t', 'tiempo', 's']] },
        { expr: 'x = x_0 + v_0 t + \\frac{1}{2} a t^2', desc: '', simbolos: [['x', 'posición', 'm'], ['x_0', 'posición inicial', 'm']] },
        { expr: 'v^2 = v_0^2 + 2 a (x - x_0)', desc: 'Útil cuando no se conoce el tiempo.', simbolos: [] }
      ],
      diagrama: 'graficas',
      ejemplo: {
        enunciado: 'Un auto acelera uniformemente de 5.0 m/s a 25 m/s en 8.0 s. ¿Cuál es su aceleración y qué distancia recorre?',
        pasos: ['a = \\frac{v - v_0}{t} = \\frac{25 - 5.0}{8.0} = 2.5 m/s^2', 'd = \\frac{v_0 + v}{2} t = \\frac{5.0 + 25}{2} (8.0) = 120 m']
      },
      errores: ['Usar las ecuaciones del MRUV cuando la aceleración no es constante.', 'Confundir desplazamiento con distancia recorrida cuando el móvil cambia de sentido.', 'Tomar g positiva hacia abajo en una ecuación y negativa en otra.'],
      simulaciones: ['cinematica'], estado: 'publicado'
    },
    {
      id: 'plano', unidad: 'u2', titulo: 'Movimiento en el plano: parabólico y circular',
      resumen: 'Proyectiles como superposición de dos movimientos y aceleración centrípeta en trayectorias circulares.',
      objetivos: ['Descomponer el movimiento de un proyectil en x e y.', 'Calcular tiempo de vuelo, altura máxima y alcance.', 'Calcular la aceleración centrípeta en un movimiento circular.'],
      explicacion: [
        'Sin resistencia del aire, un proyectil se mueve con velocidad constante en x y con aceleración −g en y. Ambos movimientos ocurren en el mismo tiempo.',
        'La altura máxima se alcanza cuando $v_y = 0$. El tiempo de vuelo se obtiene resolviendo $y(t) = 0$, o la altura de llegada que corresponda.',
        'Si el lanzamiento y la llegada están a la misma altura, el alcance R = v₀² sen 2θ / g es máximo a 45°. Si se lanza desde una altura, el ángulo óptimo es menor que 45°.',
        'En un movimiento circular de radio r la velocidad es tangente y la aceleración centrípeta v²/r apunta al centro, aunque la rapidez sea constante.'
      ],
      formulas: [
        { expr: 'x = v_0 cos \\theta \\, t', desc: 'Movimiento horizontal uniforme.', simbolos: [['v_0', 'rapidez de lanzamiento', 'm/s'], ['\\theta', 'ángulo sobre la horizontal', '°']] },
        { expr: 'y = h_0 + v_0 sen \\theta \\, t - \\frac{1}{2} g t^2', desc: 'Movimiento vertical con aceleración −g.', simbolos: [['h_0', 'altura inicial', 'm'], ['g', 'aceleración de la gravedad, 9.81', 'm/s^2']] },
        { expr: 'R = \\frac{v_0^2 sen 2\\theta}{g}', desc: 'Solo si la llegada está a la misma altura que el lanzamiento.', simbolos: [['R', 'alcance horizontal', 'm']] },
        { expr: 'a_c = \\frac{v^2}{r}', desc: 'Aceleración centrípeta.', simbolos: [['a_c', 'aceleración centrípeta', 'm/s^2'], ['r', 'radio de la trayectoria', 'm']] }
      ],
      diagrama: 'parabolico',
      ejemplo: {
        enunciado: 'Se lanza un proyectil desde un acantilado de 20.0 m con 15.0 m/s a 35.0° sobre la horizontal. Halla el tiempo de vuelo y el alcance.',
        pasos: ['v_{0x} = 15.0 cos 35.0\\deg = 12.3 m/s \\quad v_{0y} = 15.0 sen 35.0\\deg = 8.60 m/s', '0 = 20.0 + 8.60 t - 4.905 t^2 \\to t = 3.08 s (raíz positiva)', 'x = 12.3 (3.08) = 37.8 m']
      },
      errores: ['Usar $R = v_0^2 sen 2\\theta / g$ cuando el proyectil se lanza desde una altura.', 'Pensar que en el punto más alto la velocidad es cero: solo $v_y$ es cero.', 'Mezclar grados y radianes en la calculadora.'],
      simulaciones: ['parabolico'], estado: 'publicado'
    },
    {
      id: 'newton', unidad: 'u3', titulo: 'Leyes de Newton y diagrama de cuerpo libre',
      resumen: 'Fuerza, masa e interacción: cómo plantear la segunda ley a partir de un diagrama de cuerpo libre.',
      objetivos: ['Enunciar e interpretar las tres leyes de Newton.', 'Dibujar diagramas de cuerpo libre correctos.', 'Plantear ΣF = m a por componentes.', 'Resolver sistemas de cuerpos unidos por cuerdas y poleas.'],
      explicacion: [
        'La primera ley dice que, sin fuerza neta, un cuerpo mantiene su velocidad. La segunda relaciona la fuerza neta con la aceleración: ΣF = m a. La tercera afirma que las fuerzas aparecen en pares de acción y reacción que actúan sobre cuerpos distintos.',
        'El diagrama de cuerpo libre (DCL) aísla un cuerpo y muestra solo las fuerzas externas que actúan sobre él: peso, normal, tensiones, fricción y fuerzas aplicadas.',
        'Con el DCL se elige un sistema de ejes —de preferencia uno alineado con la aceleración— y se escribe una ecuación por eje.',
        'Con cuerdas ideales, la tensión es la misma a lo largo de la cuerda y los cuerpos unidos tienen la misma magnitud de aceleración.'
      ],
      formulas: [
        { expr: '\\Sigma \\vec{F} = m \\vec{a}', desc: 'Segunda ley de Newton.', simbolos: [['\\Sigma F', 'fuerza neta', 'N'], ['m', 'masa', 'kg'], ['a', 'aceleración', 'm/s^2']] },
        { expr: 'P = m g', desc: 'Peso cerca de la superficie terrestre.', simbolos: [['P', 'peso', 'N'], ['g', 'aceleración de la gravedad, 9.81', 'm/s^2']] }
      ],
      diagrama: 'dcl',
      ejemplo: {
        enunciado: 'Un bloque de 4.0 kg sobre una mesa lisa está unido por una cuerda y una polea ideal a un bloque colgante de 2.0 kg. Halla la aceleración y la tensión.',
        pasos: ['Bloque en la mesa: T = m_1 a', 'Bloque colgante: m_2 g - T = m_2 a', 'Sumando: a = \\frac{m_2 g}{m_1 + m_2} = \\frac{2.0 (9.81)}{6.0} = 3.27 m/s^2', 'T = m_1 a = 4.0 (3.27) = 13.1 N']
      },
      errores: ['Incluir en el DCL fuerzas que el cuerpo ejerce sobre otros.', 'Suponer que la normal siempre es igual al peso.', 'Agregar una “fuerza centrípeta” extra en el DCL: es el nombre de la resultante radial, no una fuerza nueva.'],
      simulaciones: ['newton'], estado: 'publicado'
    },
    {
      id: 'friccion', unidad: 'u3', titulo: 'Fricción y dinámica circular',
      resumen: 'Fricción estática y cinética, planos inclinados y fuerzas que producen movimiento circular.',
      objetivos: ['Distinguir fricción estática y cinética.', 'Resolver problemas en planos inclinados con fricción.', 'Identificar qué fuerza actúa como centrípeta en una curva.'],
      explicacion: [
        'La fricción estática se ajusta a lo necesario para impedir el deslizamiento, hasta un máximo μₛN. Superado ese valor, el cuerpo desliza y actúa la fricción cinética μₖN, que suele ser menor.',
        'En un plano inclinado conviene usar ejes paralelo y perpendicular al plano: el peso tiene componentes m g sen θ a lo largo del plano y m g cos θ perpendicular a él.',
        'En un movimiento circular, la suma de fuerzas hacia el centro es m v²/r. Esa función la puede cumplir la fricción, la normal, la tensión o el peso, según el caso.'
      ],
      formulas: [
        { expr: 'f_s \\le \\mu_s N', desc: 'Fricción estática: como máximo μₛN.', simbolos: [['f_s', 'fricción estática', 'N'], ['\\mu_s', 'coeficiente estático', 'adimensional'], ['N', 'fuerza normal', 'N']] },
        { expr: 'f_k = \\mu_k N', desc: 'Fricción cinética, mientras hay deslizamiento.', simbolos: [['\\mu_k', 'coeficiente cinético', 'adimensional']] },
        { expr: '\\Sigma F_r = m \\frac{v^2}{r}', desc: 'Componente radial de la segunda ley.', simbolos: [['\\Sigma F_r', 'suma de fuerzas hacia el centro', 'N']] }
      ],
      diagrama: 'inclinado',
      ejemplo: {
        enunciado: 'Un bloque desliza hacia abajo por un plano inclinado de 30° con μₖ = 0.25. ¿Cuál es su aceleración?',
        pasos: ['N = m g cos \\theta \\quad f_k = \\mu_k m g cos \\theta', 'm a = m g sen \\theta - \\mu_k m g cos \\theta', 'a = g (sen 30\\deg - 0.25 cos 30\\deg) = 9.81 (0.500 - 0.217) = 2.78 m/s^2']
      },
      errores: ['Usar siempre f = μₛN aunque el cuerpo no esté a punto de deslizar.', 'Escribir N = m g en un plano inclinado (sin otras fuerzas perpendiculares, es m g cos θ).', 'Dibujar la fricción opuesta a la fuerza aplicada en lugar de opuesta al deslizamiento o a su tendencia.'],
      simulaciones: ['newton'], estado: 'publicado'
    },
    {
      id: 'trabajo', unidad: 'u4', titulo: 'Trabajo, energía cinética y potencia',
      resumen: 'Trabajo de una fuerza, teorema trabajo–energía y potencia.',
      objetivos: ['Calcular el trabajo de una fuerza constante.', 'Aplicar el teorema trabajo–energía cinética.', 'Calcular potencia media e instantánea.'],
      explicacion: [
        'Una fuerza constante F que actúa durante un desplazamiento d realiza trabajo W = F d cos θ, donde θ es el ángulo entre ambos. El trabajo puede ser positivo, negativo o nulo.',
        'El trabajo neto sobre un cuerpo es igual al cambio de su energía cinética: $W_{neto} = \\Delta K$. Esta relación permite resolver problemas sin calcular tiempos ni aceleraciones.',
        'La potencia mide qué tan rápido se realiza trabajo: P = W/Δt. Para una fuerza constante sobre un cuerpo que se mueve en su dirección, P = F v.'
      ],
      formulas: [
        { expr: 'W = F d cos \\theta', desc: 'Trabajo de una fuerza constante.', simbolos: [['W', 'trabajo', 'J'], ['F', 'módulo de la fuerza', 'N'], ['d', 'módulo del desplazamiento', 'm'], ['\\theta', 'ángulo entre la fuerza y el desplazamiento', '°']] },
        { expr: 'W_{neto} = \\Delta K = \\frac{1}{2} m v_f^2 - \\frac{1}{2} m v_i^2', desc: 'Teorema trabajo–energía.', simbolos: [['K', 'energía cinética', 'J'], ['m', 'masa', 'kg'], ['v', 'rapidez', 'm/s']] },
        { expr: 'P = \\frac{W}{\\Delta t} = F v', desc: 'Potencia.', simbolos: [['P', 'potencia', 'W'], ['\\Delta t', 'intervalo de tiempo', 's']] }
      ],
      diagrama: 'trabajo',
      ejemplo: {
        enunciado: 'Una fuerza de 50.0 N forma 37.0° con un desplazamiento de 8.00 m. ¿Cuánto trabajo realiza?',
        pasos: ['W = F d cos \\theta = 50.0 (8.00) cos 37.0\\deg', 'W = 400 (0.799) = 319 J']
      },
      errores: ['Olvidar el coseno: solo la componente de F paralela al desplazamiento hace trabajo.', 'Pensar que la normal siempre hace trabajo (es perpendicular al movimiento sobre una superficie fija).', 'Confundir potencia (W) con energía (J).'],
      simulaciones: ['energia'], estado: 'publicado'
    },
    {
      id: 'conservacion', unidad: 'u4', titulo: 'Energía potencial y conservación de la energía',
      resumen: 'Energía potencial gravitatoria y elástica, conservación de la energía mecánica y pérdidas por fricción.',
      objetivos: ['Calcular energías potenciales gravitatoria y elástica.', 'Aplicar la conservación de la energía mecánica.', 'Incluir el trabajo de la fricción como energía disipada.'],
      explicacion: [
        'Las fuerzas conservativas tienen una energía potencial asociada: $U_g = m g y$ para el peso y $U_e = \\frac{1}{2} k x^2$ para un resorte.',
        'Si solo realizan trabajo fuerzas conservativas, la energía mecánica E = K + U se conserva: lo que pierde una forma lo gana la otra.',
        'La fricción es no conservativa: transforma energía mecánica en energía térmica. Entonces $K_i + U_i + W_{nc} = K_f + U_f$, con $W_{nc}$ negativo.'
      ],
      formulas: [
        { expr: 'U_g = m g y', desc: 'Energía potencial gravitatoria.', simbolos: [['U_g', 'energía potencial gravitatoria', 'J'], ['y', 'altura sobre el nivel de referencia', 'm']] },
        { expr: 'U_e = \\frac{1}{2} k x^2', desc: 'Energía potencial elástica.', simbolos: [['k', 'constante del resorte', 'N/m'], ['x', 'deformación del resorte', 'm']] },
        { expr: 'K_i + U_i + W_{nc} = K_f + U_f', desc: 'Balance de energía con fuerzas no conservativas.', simbolos: [['W_{nc}', 'trabajo de fuerzas no conservativas', 'J']] }
      ],
      diagrama: 'energia',
      ejemplo: {
        enunciado: 'Un bloque parte del reposo a 2.0 m de altura en una rampa lisa y luego recorre un piso horizontal con μₖ = 0.30. ¿Cuánto avanza en el piso hasta detenerse?',
        pasos: ['m g h - \\mu_k m g d = 0', 'd = \\frac{h}{\\mu_k} = \\frac{2.0}{0.30} = 6.7 m', 'La masa se cancela: el resultado no depende de $m$.']
      },
      errores: ['Cambiar el nivel de referencia a mitad del problema.', 'Aplicar conservación de la energía mecánica cuando hay fricción.', 'Creer que un cuerpo más pesado llega más rápido al pie de una rampa lisa.'],
      simulaciones: ['energia'], estado: 'publicado'
    },
    {
      id: 'impulso', unidad: 'u4', titulo: 'Impulso y cantidad de movimiento',
      resumen: 'Cantidad de movimiento lineal, impulso de una fuerza y conservación en sistemas aislados.',
      objetivos: ['Calcular la cantidad de movimiento de una partícula y de un sistema.', 'Relacionar el impulso con el cambio de cantidad de movimiento.', 'Aplicar la conservación de la cantidad de movimiento.'],
      explicacion: [
        'La cantidad de movimiento lineal es p = m v: un vector con la dirección de la velocidad.',
        'El impulso de una fuerza durante un intervalo es $J = F_{prom} \\Delta t$ y es igual al cambio de cantidad de movimiento. Por eso alargar el tiempo de contacto reduce la fuerza promedio, como en las bolsas de aire.',
        'Si la fuerza externa neta sobre un sistema es nula, su cantidad de movimiento total se conserva, aunque haya fuerzas internas muy grandes.'
      ],
      formulas: [
        { expr: '\\vec{p} = m \\vec{v}', desc: 'Cantidad de movimiento lineal.', simbolos: [['p', 'cantidad de movimiento', 'kg·m/s'], ['m', 'masa', 'kg'], ['v', 'velocidad', 'm/s']] },
        { expr: '\\vec{J} = \\vec{F}_{prom} \\Delta t = \\Delta \\vec{p}', desc: 'Teorema impulso–cantidad de movimiento.', simbolos: [['J', 'impulso', 'N·s'], ['\\Delta t', 'tiempo de contacto', 's']] }
      ],
      diagrama: 'impulso',
      ejemplo: {
        enunciado: 'Una pelota de 0.145 kg llega a 38 m/s y sale en sentido contrario a 45 m/s. ¿Qué impulso recibe?',
        pasos: ['Positivo hacia donde sale la pelota: v_i = -38 m/s, v_f = +45 m/s', 'J = m (v_f - v_i) = 0.145 (45 + 38) = 12.0 N\\cdot s']
      },
      errores: ['Restar rapideces en lugar de velocidades con signo al calcular Δp de un rebote.', 'Aplicar conservación cuando actúan fuerzas externas importantes durante el intervalo.', 'Confundir impulso (N·s) con fuerza (N).'],
      simulaciones: ['choques'], estado: 'publicado'
    },
    {
      id: 'choques', unidad: 'u5', titulo: 'Choques y centro de masa',
      resumen: 'Choques elásticos e inelásticos en una dimensión y movimiento del centro de masa.',
      objetivos: ['Clasificar choques según la conservación de la energía cinética.', 'Resolver choques en una dimensión.', 'Calcular la posición y la velocidad del centro de masa.'],
      explicacion: [
        'En todo choque de un sistema aislado se conserva la cantidad de movimiento total.',
        'En un choque elástico también se conserva la energía cinética. En uno inelástico parte de ella se transforma en calor, sonido o deformación; si los cuerpos quedan unidos, el choque es perfectamente inelástico y la pérdida es la máxima posible.',
        'El coeficiente de restitución e compara las velocidades relativas después y antes del choque: e = 1 en un choque elástico y e = 0 en uno perfectamente inelástico.',
        'El centro de masa de un sistema aislado se mueve con velocidad constante, haya o no choques.'
      ],
      formulas: [
        { expr: 'm_1 v_1 + m_2 v_2 = m_1 v_1′ + m_2 v_2′', desc: 'Conservación de la cantidad de movimiento (las primas indican después del choque).', simbolos: [['v_1, v_2', 'velocidades antes del choque', 'm/s'], ['v_1′, v_2′', 'velocidades después del choque', 'm/s']] },
        { expr: 'e = -\\frac{v_2′ - v_1′}{v_2 - v_1}', desc: 'Coeficiente de restitución.', simbolos: [['e', 'coeficiente de restitución', 'adimensional']] },
        { expr: 'x_{cm} = \\frac{\\Sigma m_i x_i}{\\Sigma m_i}', desc: 'Posición del centro de masa.', simbolos: [['x_{cm}', 'posición del centro de masa', 'm']] }
      ],
      diagrama: 'choque',
      ejemplo: {
        enunciado: 'Un auto de 1200 kg a 15 m/s choca con otro de 800 kg en reposo y quedan unidos. Halla la rapidez final y la energía disipada.',
        pasos: ['1200 (15) = (1200 + 800) v \\to v = 9.0 m/s', 'K_i = \\frac{1}{2} (1200) (15)^2 = 135 kJ \\quad K_f = \\frac{1}{2} (2000) (9.0)^2 = 81 kJ', 'Energía disipada: 54 kJ, el 40 % de la inicial.']
      },
      errores: ['Suponer que la energía cinética se conserva en todo choque.', 'Olvidar el signo de la velocidad de un cuerpo que se mueve hacia la izquierda.', 'Pensar que el centro de masa siempre está dentro de un cuerpo.'],
      simulaciones: ['choques'], estado: 'publicado'
    },
    {
      id: 'rotacion', unidad: 'u6', titulo: 'Cinemática rotacional y momento de inercia',
      resumen: 'Variables angulares, su relación con las lineales y la inercia rotacional de un cuerpo.',
      objetivos: ['Usar las ecuaciones de rotación con aceleración angular constante.', 'Relacionar velocidad y aceleración angulares con las lineales.', 'Calcular momentos de inercia de cuerpos simples.'],
      explicacion: [
        'Un cuerpo rígido que gira alrededor de un eje fijo se describe con la posición angular θ (rad), la velocidad angular ω (rad/s) y la aceleración angular α (rad/s²).',
        'Si $\\alpha$ es constante, las ecuaciones son análogas a las del MRUV. Un punto a distancia r del eje tiene rapidez $v = \\omega r$ y aceleración tangencial $a_t = \\alpha r$.',
        'El momento de inercia I = Σ m r² mide la resistencia de un cuerpo a cambiar su rotación; depende de cómo se distribuye la masa respecto al eje.'
      ],
      formulas: [
        { expr: '\\omega = \\omega_0 + \\alpha t', desc: '', simbolos: [['\\omega', 'velocidad angular', 'rad/s'], ['\\alpha', 'aceleración angular', 'rad/s^2']] },
        { expr: '\\theta = \\theta_0 + \\omega_0 t + \\frac{1}{2} \\alpha t^2', desc: '', simbolos: [['\\theta', 'posición angular', 'rad']] },
        { expr: 'v = \\omega r \\quad a_t = \\alpha r', desc: 'Relación entre variables lineales y angulares.', simbolos: [['r', 'distancia al eje', 'm']] },
        { expr: 'I_{disco} = \\frac{1}{2} M R^2', desc: 'Disco o cilindro sólido respecto a su eje.', simbolos: [['I', 'momento de inercia', 'kg·m^2'], ['M', 'masa', 'kg'], ['R', 'radio', 'm']] }
      ],
      diagrama: 'rotacion',
      ejemplo: {
        enunciado: 'Una rueda parte del reposo con α = 3.0 rad/s². ¿Qué velocidad angular tiene y cuántas vueltas da en 4.0 s?',
        pasos: ['\\omega = \\alpha t = 3.0 (4.0) = 12 rad/s', '\\theta = \\frac{1}{2} \\alpha t^2 = \\frac{1}{2} (3.0) (4.0)^2 = 24 rad', 'Vueltas: \\frac{24}{2\\pi} = 3.8']
      },
      errores: ['Usar grados o revoluciones en v = ω r: ω debe estar en rad/s.', 'Pensar que el momento de inercia depende solo de la masa.', 'Confundir la aceleración tangencial con la centrípeta.'],
      simulaciones: [], estado: 'publicado'
    },
    {
      id: 'torque', unidad: 'u6', titulo: 'Torque y dinámica rotacional',
      resumen: 'Torque de una fuerza, segunda ley para la rotación, energía cinética rotacional y momento angular.',
      objetivos: ['Calcular el torque de una fuerza respecto a un eje.', 'Aplicar Στ = I α.', 'Resolver sistemas de poleas con masa.', 'Aplicar la conservación del momento angular.'],
      explicacion: [
        'El torque τ = r F sen φ mide la capacidad de una fuerza para hacer girar un cuerpo; depende de la fuerza y de su brazo de palanca.',
        'La segunda ley para la rotación alrededor de un eje fijo es Στ = I α. En una polea con masa, las tensiones a ambos lados de la cuerda son distintas.',
        'Un cuerpo que rota tiene energía cinética ½ I ω². El momento angular L = I ω se conserva si el torque externo neto es cero.'
      ],
      formulas: [
        { expr: '\\tau = r F sen \\varphi', desc: 'Torque de una fuerza.', simbolos: [['\\tau', 'torque', 'N·m'], ['r', 'distancia del eje al punto de aplicación', 'm'], ['\\varphi', 'ángulo entre r y F', '°']] },
        { expr: '\\Sigma \\tau = I \\alpha', desc: 'Segunda ley para la rotación.', simbolos: [] },
        { expr: 'K_{rot} = \\frac{1}{2} I \\omega^2 \\quad L = I \\omega', desc: 'Energía cinética de rotación y momento angular.', simbolos: [['L', 'momento angular', 'kg·m^2/s']] }
      ],
      diagrama: 'polea',
      ejemplo: {
        enunciado: 'Un bloque de 2.0 kg cuelga de una cuerda enrollada en una polea que es un disco sólido de 3.0 kg y 0.10 m de radio. Halla la aceleración del bloque.',
        pasos: ['Bloque: m g - T = m a', 'Polea: T R = \\frac{1}{2} M R^2 \\frac{a}{R} \\to T = \\frac{1}{2} M a', 'a = \\frac{m g}{m + M/2} = \\frac{2.0 (9.81)}{3.5} = 5.61 m/s^2']
      },
      errores: ['Suponer tensiones iguales a ambos lados de una polea con masa.', 'Olvidar el brazo de palanca: usar F en lugar de r F sen φ.', 'Mezclar signos de torques sin fijar un sentido positivo de giro.'],
      simulaciones: [], estado: 'publicado'
    },
    {
      id: 'equilibrio', unidad: 'u7', titulo: 'Equilibrio del cuerpo rígido',
      resumen: 'Condiciones de equilibrio de traslación y de rotación, centro de gravedad y reacciones en apoyos.',
      objetivos: ['Plantear las dos condiciones de equilibrio de un cuerpo rígido.', 'Elegir un punto conveniente para sumar torques.', 'Calcular tensiones y reacciones en apoyos, cables y bisagras.'],
      explicacion: [
        'Una partícula está en equilibrio si la fuerza neta es cero. Un cuerpo rígido necesita además que el torque neto sea cero: si no, aunque su centro de masa no se mueva, empezaría a girar.',
        'El peso de un cuerpo extenso se aplica en su centro de gravedad; en una barra uniforme, en su punto medio.',
        'Los torques se pueden sumar respecto a cualquier punto. Conviene elegir el punto por donde pasan las fuerzas desconocidas: sus torques son cero y quedan menos incógnitas.',
        'Un apoyo liso solo empuja perpendicularmente a la superficie; una bisagra o articulación puede ejercer una fuerza en cualquier dirección, que se escribe con dos componentes.'
      ],
      formulas: [
        { expr: '\\Sigma \\vec{F} = 0', desc: 'Equilibrio de traslación (una ecuación por eje).', simbolos: [['\\Sigma F', 'fuerza neta', 'N']] },
        { expr: '\\Sigma \\tau_O = 0', desc: 'Equilibrio de rotación, respecto a cualquier punto O.', simbolos: [['\\tau_O', 'torque respecto al punto O', 'N·m']] },
        { expr: 'x_{cg} = \\frac{\\Sigma m_i x_i}{\\Sigma m_i}', desc: 'Centro de gravedad (igual al centro de masa si g es uniforme).', simbolos: [['x_{cg}', 'posición del centro de gravedad', 'm']] }
      ],
      diagrama: 'viga',
      ejemplo: {
        enunciado: 'Una viga uniforme de 12.0 kg y 4.00 m descansa sobre dos apoyos en sus extremos A y B. Sobre ella hay una caja de 30.0 kg a 1.00 m de A. Halla las reacciones en los apoyos.',
        pasos: ['Pesos: $P_{viga} = 12.0 (9.81) = 117.7$ N en el centro; $P_{caja} = 30.0 (9.81) = 294.3$ N.', 'Torques respecto a A: $R_B (4.00) - 117.7 (2.00) - 294.3 (1.00) = 0$, de donde $R_B = 132$ N.', 'Fuerzas verticales: $R_A + R_B = 117.7 + 294.3$, de donde $R_A = 280$ N.', 'Comprobación: el apoyo más cercano a la caja soporta más carga.']
      },
      errores: ['Olvidar el peso de la viga o ponerlo en un extremo en lugar de su centro de gravedad.', 'Sumar torques respecto a un punto y mezclarlos con torques calculados respecto a otro.', 'Dar a un apoyo liso una componente de fuerza paralela a la superficie.'],
      simulaciones: [], estado: 'publicado'
    },
    {
      id: 'elasticidad', unidad: 'u7', titulo: 'Elasticidad: esfuerzo, deformación y módulo de Young',
      resumen: 'Cómo se deforma un sólido bajo carga: esfuerzo, deformación unitaria y la ley de Hooke para barras y resortes.',
      objetivos: ['Calcular el esfuerzo y la deformación unitaria de una barra o un alambre.', 'Usar el módulo de Young para hallar el alargamiento.', 'Relacionar la ley de Hooke de una barra con la de un resorte.'],
      explicacion: [
        'Cuando se tira de una barra con una fuerza F, el esfuerzo es la fuerza por unidad de área de la sección, F/A. La deformación unitaria es el alargamiento dividido entre la longitud inicial, ΔL/L₀: no tiene unidades.',
        'Mientras el material trabaja en su zona elástica, el esfuerzo es proporcional a la deformación unitaria. La constante es el módulo de Young Y, propio de cada material: cuanto mayor es Y, más rígido es.',
        'De ahí resulta que una barra se comporta como un resorte de constante $k = Y A / L_0$: duplicar la longitud duplica el alargamiento, y duplicar el área lo reduce a la mitad.',
        'Superado el límite elástico, el material queda deformado de forma permanente y estas relaciones dejan de valer.'
      ],
      formulas: [
        { expr: '\\sigma = \\frac{F}{A} \\quad \\varepsilon = \\frac{\\Delta L}{L_0}', desc: 'Esfuerzo y deformación unitaria.', simbolos: [['\\sigma', 'esfuerzo', 'Pa'], ['A', 'área de la sección transversal', 'm^2'], ['\\varepsilon', 'deformación unitaria', 'adimensional'], ['L_0', 'longitud inicial', 'm']] },
        { expr: 'Y = \\frac{\\sigma}{\\varepsilon} \\to \\Delta L = \\frac{F L_0}{A Y}', desc: 'Módulo de Young y alargamiento de una barra.', simbolos: [['Y', 'módulo de Young', 'Pa']] },
        { expr: 'F = k x', desc: 'Ley de Hooke para un resorte.', simbolos: [['k', 'constante del resorte', 'N/m'], ['x', 'deformación del resorte', 'm']] }
      ],
      diagrama: 'barra',
      ejemplo: {
        enunciado: 'Un alambre de acero de 2.00 m de largo y 1.00 mm de diámetro sostiene una masa de 10.0 kg. Con Y = 2.0 × 10¹¹ Pa, ¿cuánto se alarga?',
        pasos: ['A = \\pi r^2 = \\pi (0.500 \\times 10^{-3})^2 = 7.85 \\times 10^{-7} m^2', '\\Delta L = \\frac{F L_0}{A Y} = \\frac{98.1 (2.00)}{(7.85 \\times 10^{-7}) (2.0 \\times 10^{11})} = 1.2 \\times 10^{-3} m', '$Y$ tiene dos cifras significativas, así que el resultado también: 1.2 mm.']
      },
      errores: ['Usar el diámetro como si fuera el radio al calcular el área.', 'No convertir mm² a m² antes de usar Y en pascales.', 'Aplicar la ley de Hooke más allá del límite elástico.'],
      simulaciones: [], estado: 'publicado'
    },
    {
      id: 'hidrostatica', unidad: 'u9', titulo: 'Fluidos: presión, Pascal, Arquímedes y Bernoulli',
      resumen: 'Densidad y presión en un fluido en reposo, principio de Pascal, empuje de Arquímedes, tensión superficial y fluidos en movimiento (continuidad y Bernoulli).',
      objetivos: ['Calcular la presión a una profundidad dada.', 'Aplicar el principio de Pascal.', 'Calcular el empuje y determinar densidades con el principio de Arquímedes.', 'Interpretar la tensión superficial como fuerza por unidad de longitud.', 'Usar la ecuación de continuidad y la de Bernoulli en un fluido ideal.'],
      explicacion: [
        'La densidad es la masa por unidad de volumen, ρ = m/V. La presión es la fuerza perpendicular por unidad de área; en un líquido en reposo aumenta con la profundidad y no depende de la forma del recipiente.',
        'Según el principio de Pascal, un cambio de presión en un fluido encerrado se transmite igual a todos sus puntos: en eso se basa la prensa hidráulica.',
        'Un cuerpo sumergido recibe un empuje vertical hacia arriba igual al peso del fluido que desaloja. Si se pesa el cuerpo en el aire (W) y sumergido (peso aparente), la diferencia es el empuje; con eso se obtiene su volumen y su densidad.',
        'La superficie de un líquido se comporta como una membrana tensa. La tensión superficial γ es la fuerza por unidad de longitud a lo largo de un borde; se mide, por ejemplo, con la fuerza necesaria para despegar un anillo de la superficie.',
        'En un fluido ideal que fluye (incompresible y sin viscosidad), el caudal es el mismo en todas las secciones de un tubo: donde el tubo se angosta, el fluido va más rápido. La ecuación de Bernoulli es la conservación de la energía por unidad de volumen: donde la rapidez aumenta, la presión disminuye.'
      ],
      formulas: [
        { expr: 'P = P_0 + \\rho g h', desc: 'Presión a una profundidad h en un líquido en reposo.', simbolos: [['P_0', 'presión en la superficie', 'Pa'], ['\\rho', 'densidad del líquido', 'kg/m^3'], ['h', 'profundidad', 'm']] },
        { expr: 'E = \\rho_f g V_s', desc: 'Empuje de Arquímedes.', simbolos: [['E', 'empuje', 'N'], ['\\rho_f', 'densidad del fluido', 'kg/m^3'], ['V_s', 'volumen sumergido', 'm^3']] },
        { expr: '\\rho = \\rho_f \\frac{W}{W - W_{ap}}', desc: 'Densidad de un sólido a partir de su peso en el aire y su peso aparente sumergido por completo.', simbolos: [['W', 'peso en el aire', 'N'], ['W_{ap}', 'peso aparente sumergido', 'N']] },
        { expr: '\\gamma = \\frac{F}{L}', desc: 'Tensión superficial.', simbolos: [['\\gamma', 'tensión superficial', 'N/m'], ['L', 'longitud del borde en contacto', 'm']] },
        { expr: 'A_1 v_1 = A_2 v_2', desc: 'Ecuación de continuidad (caudal constante).', simbolos: [['A', 'área de la sección', 'm^2'], ['v', 'rapidez del fluido', 'm/s']] },
        { expr: 'P_1 + \\frac{1}{2} \\rho v_1^2 + \\rho g y_1 = P_2 + \\frac{1}{2} \\rho v_2^2 + \\rho g y_2', desc: 'Ecuación de Bernoulli a lo largo de una línea de corriente.', simbolos: [['y', 'altura', 'm']] }
      ],
      diagrama: 'arquimedes',
      ejemplo: {
        enunciado: 'Un bloque pesa 4.90 N en el aire y 3.10 N completamente sumergido en agua (ρ = 1000 kg/m³). Halla su densidad.',
        pasos: ['Empuje: E = W - W_{ap} = 4.90 - 3.10 = 1.80 N', 'Como $E = \\rho_{agua} g V$ y $W = \\rho g V$, se cumple $\\rho / \\rho_{agua} = W / E$.', '\\rho = 1000 \\frac{4.90}{1.80} = 2.72 \\times 10^3 kg/m^3']
      },
      errores: ['Usar el volumen total del cuerpo cuando solo una parte está sumergida.', 'Confundir presión absoluta y manométrica (la diferencia es la presión atmosférica).', 'Pensar que la presión en el fondo depende de la forma del recipiente.', 'Aplicar Bernoulli entre puntos de líneas de corriente distintas o a un fluido muy viscoso.'],
      simulaciones: [], estado: 'publicado'
    },
    {
      id: 'mas', unidad: 'u8', titulo: 'Movimiento armónico simple y péndulo',
      resumen: 'Oscilaciones de una masa unida a un resorte y del péndulo simple: periodo, frecuencia y energía.',
      objetivos: ['Escribir la posición de un oscilador armónico en función del tiempo.', 'Calcular periodo, frecuencia y frecuencia angular.', 'Aplicar la conservación de la energía en el MAS.', 'Usar el periodo del péndulo simple y conocer su límite de validez.'],
      explicacion: [
        'Un movimiento armónico simple (MAS) aparece cuando la fuerza que actúa es proporcional al desplazamiento y opuesta a él, como la de un resorte: F = −k x. La posición oscila como un coseno.',
        'La frecuencia angular depende solo de la masa y del resorte, no de la amplitud: por eso el periodo de un oscilador es el mismo aunque se le suelte desde más lejos.',
        'La energía mecánica se conserva y vale ½ k A². En los extremos toda es potencial; al pasar por el equilibrio toda es cinética y la rapidez es máxima.',
        'Un péndulo simple de longitud L oscila con MAS solo si el ángulo es pequeño (unos 10° o menos); su periodo no depende de la masa.'
      ],
      formulas: [
        { expr: 'x = A cos (\\omega t + \\varphi)', desc: 'Posición en el MAS.', simbolos: [['A', 'amplitud', 'm'], ['\\omega', 'frecuencia angular', 'rad/s'], ['\\varphi', 'fase inicial', 'rad']] },
        { expr: '\\omega = \\sqrt{\\frac{k}{m}} \\quad T = \\frac{2 \\pi}{\\omega} \\quad f = \\frac{1}{T}', desc: 'Masa unida a un resorte.', simbolos: [['T', 'periodo', 's'], ['f', 'frecuencia', 'Hz']] },
        { expr: 'T = 2 \\pi \\sqrt{\\frac{L}{g}}', desc: 'Péndulo simple con ángulos pequeños.', simbolos: [['L', 'longitud del péndulo', 'm']] },
        { expr: 'E = \\frac{1}{2} k A^2 \\quad v_{max} = \\omega A', desc: 'Energía y rapidez máxima.', simbolos: [['E', 'energía mecánica', 'J']] }
      ],
      diagrama: 'pendulo',
      ejemplo: {
        enunciado: 'Una masa de 0.250 kg unida a un resorte de k = 40.0 N/m oscila con amplitud 0.100 m. Halla ω, el periodo, la rapidez máxima y la energía.',
        pasos: ['\\omega = \\sqrt{40.0 / 0.250} = 12.6 rad/s', 'T = \\frac{2 \\pi}{\\omega} = 0.497 s', 'v_{max} = \\omega A = 12.6 (0.100) = 1.26 m/s', 'E = \\frac{1}{2} (40.0) (0.100)^2 = 0.200 J']
      },
      errores: ['Usar la fórmula del péndulo simple para amplitudes grandes.', 'Confundir la frecuencia f (Hz) con la frecuencia angular ω (rad/s).', 'Creer que el periodo de un MAS depende de la amplitud.'],
      simulaciones: [], estado: 'publicado'
    },
    {
      id: 'ondas', unidad: 'u8', titulo: 'Ondas mecánicas y sonido',
      resumen: 'Función de onda, rapidez de propagación, ondas estacionarias en una cuerda, intensidad y nivel de intensidad del sonido, y efecto Doppler.',
      objetivos: ['Reconocer amplitud, longitud de onda, periodo y rapidez en una función de onda.', 'Calcular la rapidez de una onda en una cuerda tensa.', 'Hallar las frecuencias de las ondas estacionarias de una cuerda fija en sus extremos.', 'Calcular el nivel de intensidad sonora en decibeles.', 'Aplicar el efecto Doppler.'],
      explicacion: [
        'Una onda mecánica es una perturbación que viaja por un medio y transporta energía sin transportar materia. En una onda transversal el medio vibra perpendicular a la dirección de propagación (una cuerda); en una longitudinal vibra en la misma dirección (el sonido en el aire).',
        'Una onda armónica se describe con su amplitud A, su longitud de onda λ (distancia entre dos crestas) y su periodo T. La rapidez de propagación depende del medio: en una cuerda, de la tensión y de la masa por unidad de longitud.',
        'Cuando dos ondas se superponen, sus desplazamientos se suman. En una cuerda fija en los dos extremos, la superposición de la onda que va y la que vuelve forma ondas estacionarias, que solo existen para ciertas frecuencias.',
        'El oído percibe intensidades muy diferentes, por eso se usa una escala logarítmica: el nivel de intensidad en decibeles. Si la fuente o el observador se mueven, la frecuencia que se oye cambia (efecto Doppler).'
      ],
      formulas: [
        { expr: 'y = A sin (k x - \\omega t) \\quad k = \\frac{2 \\pi}{\\lambda} \\quad v = \\lambda f = \\frac{\\omega}{k}', desc: 'Onda armónica que viaja en el sentido +x.', simbolos: [['A', 'amplitud', 'm'], ['k', 'número de onda', 'rad/m'], ['\\lambda', 'longitud de onda', 'm'], ['f', 'frecuencia', 'Hz']] },
        { expr: 'v = \\sqrt{\\frac{F}{\\mu}}', desc: 'Rapidez de una onda en una cuerda tensa.', simbolos: [['F', 'tensión de la cuerda', 'N'], ['\\mu', 'masa por unidad de longitud', 'kg/m']] },
        { expr: 'f_n = n \\frac{v}{2 L} \\quad n = 1, 2, 3 ...', desc: 'Frecuencias de las ondas estacionarias en una cuerda fija en ambos extremos.', simbolos: [['L', 'longitud de la cuerda', 'm'], ['n', 'número del armónico', '']] },
        { expr: '\\beta = 10 log \\frac{I}{I_0} \\quad I_0 = 10^{-12} \\text{ W/m²}', desc: 'Nivel de intensidad sonora.', simbolos: [['\\beta', 'nivel de intensidad', 'dB'], ['I', 'intensidad', 'W/m^2']] },
        { expr: "f' = f \\frac{v + v_o}{v - v_s}", desc: 'Efecto Doppler cuando la fuente y el observador se acercan; si se alejan, cambian los signos de v_o y v_s.', simbolos: [['v', 'rapidez del sonido', 'm/s'], ['v_o', 'rapidez del observador', 'm/s'], ['v_s', 'rapidez de la fuente', 'm/s']] }
      ],
      diagrama: 'onda',
      ejemplo: {
        enunciado: 'Una cuerda de guitarra de 0.800 m tiene una masa por unidad de longitud de 5.00 × 10⁻³ kg/m y está tensada con 80.0 N. Halla la rapidez de las ondas y las dos primeras frecuencias de vibración.',
        pasos: ['v = \\sqrt{\\frac{80.0}{5.00 \\times 10^{-3}}} = 126 m/s', 'f_1 = \\frac{v}{2 L} = \\frac{126}{2 (0.800)} = 79.1 Hz', 'f_2 = 2 f_1 = 158 Hz']
      },
      errores: ['Confundir la rapidez de la onda con la rapidez con que vibran las partículas del medio.', 'Sumar decibeles: dos fuentes iguales de 70 dB dan unos 73 dB, no 140 dB.', 'Usar la masa por unidad de longitud en g/m sin pasarla a kg/m.', 'En el efecto Doppler, no distinguir si se mueve la fuente o el observador.'],
      simulaciones: [], estado: 'publicado'
    },
    {
      id: 'temperatura', unidad: 'u10', titulo: 'Temperatura, dilatación y calor',
      resumen: 'Escalas de temperatura, dilatación térmica de sólidos y calor necesario para cambiar la temperatura de un cuerpo.',
      objetivos: ['Convertir entre las escalas Celsius y Kelvin.', 'Calcular la dilatación lineal de una barra.', 'Calcular el calor absorbido o cedido con el calor específico.'],
      explicacion: [
        'La temperatura mide qué tan caliente está un cuerpo; dos cuerpos en contacto llegan al equilibrio térmico cuando alcanzan la misma temperatura. En física se usa la escala Kelvin: T(K) = T(°C) + 273.15. Una variación de 1 °C es igual a una de 1 K.',
        'Casi todos los sólidos se dilatan al calentarse. Para cambios moderados, el alargamiento de una barra es proporcional a su longitud inicial y al cambio de temperatura.',
        'El calor es energía que pasa de un cuerpo a otro por diferencia de temperatura. Para elevar la temperatura de una masa m hace falta Q = m c ΔT, donde c es el calor específico del material.'
      ],
      formulas: [
        { expr: 'T_K = T_C + 273.15', desc: 'De grados Celsius a kelvin.', simbolos: [['T_K', 'temperatura absoluta', 'K'], ['T_C', 'temperatura en grados Celsius', '°C']] },
        { expr: '\\Delta L = \\alpha L_0 \\Delta T', desc: 'Dilatación lineal.', simbolos: [['\\alpha', 'coeficiente de dilatación lineal', '1/°C'], ['\\Delta T', 'cambio de temperatura', '°C o K']] },
        { expr: 'Q = m c \\Delta T', desc: 'Calor para cambiar la temperatura sin cambio de fase.', simbolos: [['Q', 'calor', 'J'], ['c', 'calor específico', 'J/(kg·K)']] }
      ],
      diagrama: 'dilatacion',
      ejemplo: {
        enunciado: 'Un riel de acero mide 12.0 m a 10 °C. Con α = 1.2 × 10⁻⁵ 1/°C, ¿cuánto se alarga cuando llega a 40 °C?',
        pasos: ['\\Delta T = 40 - 10 = 30\\text{ °C}', '\\Delta L = \\alpha L_0 \\Delta T = (1.2 \\times 10^{-5}) (12.0) (30) = 4.3 \\times 10^{-3} m', 'Son unos $4$ mm: por eso los rieles se colocan con pequeñas juntas.']
      },
      errores: ['Confundir calor (energía que se transfiere) con temperatura.', 'Sumar 273 a una diferencia de temperaturas: ΔT es igual en °C y en K.', 'Usar el coeficiente de dilatación lineal para un cambio de volumen (allí es unas 3α).'],
      simulaciones: [], estado: 'publicado'
    },
    {
      id: 'termodinamica', unidad: 'u10', titulo: 'Gases ideales y leyes de la termodinámica',
      resumen: 'Ecuación del gas ideal, trabajo en el diagrama P–V, primera ley, máquinas térmicas, ciclo de Carnot y entropía.',
      objetivos: ['Usar la ecuación de estado del gas ideal.', 'Calcular el trabajo de un gas como área en el diagrama P–V.', 'Aplicar la primera ley de la termodinámica.', 'Calcular la eficiencia de una máquina térmica y el límite de Carnot.', 'Interpretar la segunda ley con la entropía.'],
      explicacion: [
        'Un gas ideal cumple P V = n R T, con la temperatura en kelvin. Su estado se representa como un punto en el diagrama presión-volumen.',
        'Cuando el gas se expande hace trabajo sobre su entorno; ese trabajo es el área bajo la curva del proceso en el diagrama P–V. En un ciclo, el trabajo neto es el área encerrada.',
        'La primera ley es la conservación de la energía: el calor que recibe el gas se reparte entre aumentar su energía interna y hacer trabajo.',
        'Una máquina térmica toma calor de un foco caliente, hace trabajo y cede el resto a un foco frío. La segunda ley dice que no se puede convertir todo el calor en trabajo: ninguna máquina supera la eficiencia de Carnot, que solo depende de las temperaturas de los focos. La entropía de un sistema aislado nunca disminuye.'
      ],
      formulas: [
        { expr: 'P V = n R T \\quad R = 8.314 \\text{ J/(mol·K)}', desc: 'Ecuación de estado del gas ideal.', simbolos: [['P', 'presión', 'Pa'], ['V', 'volumen', 'm^3'], ['n', 'cantidad de sustancia', 'mol'], ['T', 'temperatura absoluta', 'K']] },
        { expr: 'W = P \\Delta V', desc: 'Trabajo que hace el gas a presión constante; en general es el área bajo la curva en el diagrama P–V.', simbolos: [['W', 'trabajo hecho por el gas', 'J']] },
        { expr: '\\Delta U = Q - W', desc: 'Primera ley (Q es el calor que recibe el gas y W el trabajo que hace).', simbolos: [['\\Delta U', 'cambio de energía interna', 'J'], ['Q', 'calor recibido', 'J']] },
        { expr: 'e = \\frac{W}{Q_c} = 1 - \\frac{Q_f}{Q_c} \\quad e_{Carnot} = 1 - \\frac{T_f}{T_c}', desc: 'Eficiencia de una máquina térmica y su límite (temperaturas en kelvin).', simbolos: [['Q_c', 'calor tomado del foco caliente', 'J'], ['Q_f', 'calor cedido al foco frío', 'J']] },
        { expr: '\\Delta S = \\frac{Q}{T}', desc: 'Cambio de entropía en un proceso reversible a temperatura constante.', simbolos: [['\\Delta S', 'cambio de entropía', 'J/K']] }
      ],
      diagrama: 'ciclo',
      ejemplo: {
        enunciado: 'Una máquina de Carnot trabaja entre focos a 500 K y 300 K y toma 2.00 kJ de calor del foco caliente en cada ciclo. Halla su eficiencia, el trabajo por ciclo y el calor que cede al foco frío.',
        pasos: ['e = 1 - \\frac{300}{500} = 0.400', 'W = e Q_c = 0.400 (2.00 kJ) = 0.800 kJ', 'Q_f = Q_c - W = 2.00 - 0.800 = 1.20 kJ']
      },
      errores: ['Usar grados Celsius en P V = n R T o en la eficiencia de Carnot.', 'Confundir el signo del trabajo: aquí W es el que hace el gas.', 'Creer que una máquina real puede superar la eficiencia de Carnot.', 'Pensar que en un proceso isotérmico de un gas ideal no hay calor: allí Q = W.'],
      simulaciones: [], estado: 'publicado'
    },
  ];

  const simulaciones = [
    { id: 'parabolico', titulo: 'Movimiento parabólico', unidad: 'u2', temas: ['plano'], resumen: 'Cambia rapidez, ángulo y altura de lanzamiento; observa trayectoria, alcance, altura máxima y tiempo de vuelo.' },
    { id: 'cinematica', titulo: 'Gráficas del movimiento rectilíneo', unidad: 'u2', temas: ['rectilineo'], resumen: 'Ajusta posición, velocidad y aceleración iniciales y mira cómo se construyen las gráficas x–t, v–t y a–t.' },
    { id: 'newton', titulo: 'Segunda ley y fricción', unidad: 'u3', temas: ['newton', 'friccion'], resumen: 'Varía masa, fuerza aplicada y coeficientes de fricción; observa el diagrama de cuerpo libre y la aceleración.' },
    { id: 'energia', titulo: 'Conservación de la energía', unidad: 'u4', temas: ['trabajo', 'conservacion'], resumen: 'Un bloque en una pista con rampas: compara energía cinética, potencial y la disipada por fricción.' },
    { id: 'choques', titulo: 'Choques en una dimensión', unidad: 'u5', temas: ['impulso', 'choques'], resumen: 'Dos carritos con masas y velocidades a elección: compara choques elásticos, inelásticos y perfectamente inelásticos.' },
  ];

  // Documentos de ejemplo: sus metadatos se leen del índice generado junto con los PDF.
  const lib = M['libro-apuntes-demo.pdf'] || { capitulos: [], paginas: 0 };
  const documentos = [
    {
      id: 'd-libro', titulo: lib.titulo || 'Apuntes de Física 1 (libro de ejemplo)', autor: lib.autor || '', anio: 2026, tipo: 'Libro',
      descripcion: 'Resumen en seis capítulos con fórmulas, ejemplos y ejercicios propuestos. Archivo de ejemplo con marcadores y numeración impresa.',
      unidad: '', tema: '', archivo: 'muestras/libro-apuntes-demo.pdf', origen: 'muestra', paginas: lib.paginas,
      // El libro de ejemplo tiene seis capítulos: magnitudes y vectores, cinemática, dinámica, energía, cantidad de movimiento y rotación.
      capitulos: lib.capitulos.map((c, i) => ({ ...c, unidad: ['u1', 'u2', 'u3', 'u4', 'u4', 'u6'][i] || '', tema: '', origen: 'marcador' })),
      acceso: 'publico', descarga: true, estado: 'publicado', portada: '', version: 1, historial: [], creado: '2026-03-02'
    },
    {
      id: 'd-guia', titulo: (M['guia-laboratorio-demo.pdf'] || {}).titulo || 'Guía de laboratorio (ejemplo)', autor: (M['guia-laboratorio-demo.pdf'] || {}).autor || '', anio: 2026, tipo: 'Guía',
      descripcion: 'Guía de laboratorio de ejemplo sin marcadores: sus capítulos se detectaron en el texto y el editor los revisó.',
      unidad: '', tema: '', archivo: 'muestras/guia-laboratorio-demo.pdf', origen: 'muestra', paginas: (M['guia-laboratorio-demo.pdf'] || {}).paginas || 8,
      capitulos: [
        { titulo: 'Capítulo 1. Medición e incertidumbre', inicio: 3, fin: 4, impresoInicio: '1', impresoFin: '2', unidad: 'u1', tema: 'magnitudes', origen: 'texto' },
        { titulo: 'Capítulo 2. Movimiento rectilíneo en riel de aire', inicio: 5, fin: 6, impresoInicio: '3', impresoFin: '4', unidad: 'u2', tema: 'rectilineo', origen: 'texto' },
        { titulo: 'Capítulo 3. Segunda ley de Newton', inicio: 7, fin: 8, impresoInicio: '5', impresoFin: '6', unidad: 'u3', tema: 'newton', origen: 'texto' },
      ],
      acceso: 'publico', descarga: false, estado: 'publicado', portada: '', version: 1, historial: [], creado: '2026-03-09'
    },
    {
      id: 'd-formulario', titulo: 'Formulario de Física 1 (ejemplo)', autor: (M['formulario-demo.pdf'] || {}).autor || '', anio: 2026, tipo: 'Formulario',
      descripcion: 'Hoja de fórmulas de todas las unidades para repasar antes de las evaluaciones.',
      unidad: '', tema: '', archivo: 'muestras/formulario-demo.pdf', origen: 'muestra', paginas: 2, capitulos: [],
      acceso: 'publico', descarga: true, estado: 'publicado', portada: '', version: 1, historial: [], creado: '2026-03-16'
    },
    {
      id: 'd-ppt-newton', titulo: (O['clase-leyes-newton-demo.pptx'] || {}).titulo || 'Leyes de Newton (diapositivas de ejemplo)', autor: (O['clase-leyes-newton-demo.pptx'] || {}).autor || '', anio: 2026, tipo: 'Presentación',
      descripcion: 'Diapositivas de clase de la unidad 3. Archivo PowerPoint de ejemplo: la página muestra el texto de cada diapositiva y permite descargar el original.',
      unidad: 'u3', tema: 'newton', archivo: 'muestras/clase-leyes-newton-demo.pptx', formato: 'pptx', origen: 'muestra', paginas: (O['clase-leyes-newton-demo.pptx'] || {}).paginas || 0, capitulos: [],
      acceso: 'publico', descarga: true, estado: 'publicado', portada: '', version: 1, historial: [], creado: '2026-03-23'
    },
  ];
  documentos.forEach(x => { x.formato = x.formato || 'pdf'; x.historial = [{ fecha: x.creado + 'T09:00', usuario: 'Prof. Carmen Rojas', accion: 'Subió el material', detalle: 'Versión 1 (ejemplo)' }]; });

  /* Materiales reales del Drive del curso («Física 1 - BFI01»). Se enlazan, no se copian.
     Título, autor, año y contenido salen de lo que dice cada archivo; lo que el archivo no dice queda vacío
     y se anota en «porConfirmar». Las carpetas se nombran como en el Drive. */
  const deDrive = (x) => ({ origen: 'drive', descarga: true, acceso: 'publico', estado: 'publicado', portada: '', version: 1, capitulos: [], paginas: 0, creado: '2026-12-18',
    historial: [{ fecha: '2026-12-18T10:00', usuario: 'Carga inicial', accion: 'Enlazó el material desde Google Drive', detalle: x.nombreArchivo }], ...x });
  const driveDocs = [
    deDrive({
      id: 'd-u1-vectores', titulo: 'Introducción y vectores (1.ª unidad)', autor: 'Lic. Hector Valdivia Mendoza', anio: '', tipo: 'Presentación',
      descripcion: 'Diapositivas de la primera unidad del curso: física y método científico, medición, vectores y cálculo vectorial.',
      contenidos: ['Introducción a la física y método científico', 'Magnitudes físicas, unidades y sistemas de unidades', 'Medición, errores y cifras significativas', 'Vectores: suma, producto escalar, producto vectorial y triple producto', 'Derivación de vectores y derivadas parciales', 'Operador nabla: gradiente, divergencia y rotacional; teoremas de Gauss y Stokes', 'Simetrías y leyes de conservación'],
      bibliografia: ['Burbano (1993)', 'Hernández Sampieri (2017)', 'Serway y Jewett (2010), 7.ª edición', 'Feynman (1987)', 'Valdivia (2010)'],
      porConfirmar: ['El archivo no indica el año ni el ciclo.', 'Duración indicada en el archivo: 5 horas.'],
      unidad: 'u1', tema: 'vectores', archivo: 'drive:1lR_WMGyjjXxQLPF5lp7KzeloofWbQm0C', formato: 'pdf', carpeta: 'Teoría › Valdivia › PPTs de Valdivia', nombreArchivo: '01BFI01-unidad1-vectores-1.pdf'
    }),
    deDrive({
      id: 'd-sesion1-cinematica', titulo: 'Sesión 1. Cinemática I (2026-1)', autor: '', anio: 2026, tipo: 'Teoría y apuntes',
      descripcion: 'Diapositivas de clase sobre la descripción del movimiento de una partícula.',
      contenidos: ['Sistemas de referencia, posición, velocidad y aceleración', 'Movimiento rectilíneo uniforme y uniformemente variado; caída libre', 'Movimiento con aceleración variable', 'Movimiento parabólico', 'Componentes tangencial y normal; movimiento circular', 'Componentes radial y transversal; movimiento en el espacio', 'Movimiento relativo'],
      porConfirmar: ['El archivo no indica autor; está en la carpeta «Sovero».', 'Las diapositivas llevan una marca de agua de otra institución (UTP, 2021): conviene confirmar su origen.'],
      unidad: 'u2', tema: 'rectilineo', archivo: 'drive:1dbYXI7vS1Zq9g94uav9zVSIIE4UD5r1c', formato: 'pdf', carpeta: 'Teoría › Sovero', nombreArchivo: 'SESION 1-CINEMATICA I-2026-1-UNI.pdf'
    }),
    deDrive({
      id: 'd-sesion2-cinematica', titulo: 'Sesión 2. Cinemática I (2026-1)', autor: '', anio: 2026, tipo: 'Teoría y apuntes',
      descripcion: 'Continuación de cinemática: aceleración variable, movimiento en el plano y coordenadas polares.',
      contenidos: ['Aceleración como función del tiempo, de la velocidad y de la posición', 'MRUV y caída libre', 'Movimiento en dos dimensiones y proyectiles', 'Componentes tangencial y normal', 'Movimiento circular', 'Coordenadas polares; movimiento circular en tres dimensiones'],
      porConfirmar: ['El archivo no indica autor; está en la carpeta «Sovero».'],
      unidad: 'u2', tema: 'plano', archivo: 'drive:179O5Lu4X6U-g7hI99dWOCj_1x-W0slt-', formato: 'pdf', carpeta: 'Teoría › Sovero', nombreArchivo: 'SESION 2-CINEMATICA I-2026-1-UNI.pdf'
    }),
    deDrive({
      id: 'd-sesion4-conservacion', titulo: 'Sesión IV. Teoremas de conservación de un punto material (2026-1)', autor: '', anio: 2026, tipo: 'Teoría y apuntes',
      descripcion: 'Trabajo y energía, cantidad de movimiento, impulso, momento angular y gravitación.',
      contenidos: ['Trabajo y potencia', 'Energía cinética y potencial; fuerzas conservativas', 'Conservación de la energía', 'Cantidad de movimiento lineal e impulso', 'Momento angular y torque', 'Gravitación'],
      porConfirmar: ['El archivo no indica autor; está en la carpeta «Sovero».', 'La carpeta no tiene una Sesión 3.'],
      unidad: 'u4', tema: 'conservacion', archivo: 'drive:1RCaxsQepHoHMEyrzHXTx1ecc9Tkb9R08', formato: 'pdf', carpeta: 'Teoría › Sovero', nombreArchivo: 'SESION 4-TRABAJO Y ENERGIA-2026-1-UNI.pdf'
    }),
    deDrive({
      id: 'd-apuntes-cuaderno', titulo: 'Apuntes de Física 1 (Cañote, 2024-2)', autor: '', anio: '', tipo: 'Teoría y apuntes',
      descripcion: 'Cuaderno de apuntes de clase en PDF (archivo grande: puede tardar en abrir).',
      porConfirmar: ['No se pudo revisar el archivo (161 MB): faltan autor, contenido y número de páginas.', 'El nombre del archivo dice «Cañote 24-2»; no se sabe si es el docente o el autor de los apuntes.'],
      unidad: '', tema: '', archivo: 'drive:1KuNMzS_p94KMz61OFWL_ayhIC7ItdnT-', formato: 'pdf', carpeta: 'Cuadernos', nombreArchivo: 'Apuntes Física 1 (Cañote 24-2).pdf'
    }),
    deDrive({
      id: 'd-guia-densidad', titulo: 'Densidad y tensión superficial (guía de laboratorio)', autor: 'Facultad de Ciencias, UNI', anio: 2009, tipo: 'Guía',
      descripcion: 'Guía del experimento de densidad por el principio de Arquímedes y de tensión superficial.',
      fuenteBib: 'Manual de Laboratorio de Física General, Facultad de Ciencias-UNI, 2009 · Experimento 17',
      contenidos: ['Densidad de sólidos y líquidos con el principio de Arquímedes (balanza y jinetillos)', 'Tensión superficial por el método del anillo', 'Tensión superficial con dos tubos y un hilo'],
      porConfirmar: ['El nombre del archivo lo numera como guía 4; dentro figura como «Experimento 17» del manual.'],
      unidad: 'u9', tema: 'hidrostatica', archivo: 'drive:1wioJY5M9iSsPMtJlvDEGB0fiVDzUors1', formato: 'pdf', carpeta: 'Laboratorios › Guías', nombreArchivo: '4-DENSIDAD Y TENSION SUPERFICIAL.pdf'
    }),
    deDrive({
      id: 'd-hoja-lab2', titulo: 'Laboratorio N.° 2: Cinemática y segunda ley de Newton (hoja de cálculo)', autor: 'Totti (Centro Cultural Núcleo)', anio: '', tipo: 'Hoja de cálculo',
      descripcion: 'Hoja de cálculo de apoyo para procesar los datos del laboratorio 2.',
      contenidos: ['Experiencia 1: posiciones marcadas por el chispero (ticks) y velocidades por diferencias finitas', 'Experiencia 2: constantes de dos resortes a partir del peso colgado y el estiramiento'],
      porConfirmar: ['El archivo no indica el ciclo.'],
      unidad: 'u3', tema: 'newton', archivo: 'gsheet:1MdX6jqq888z0ZXahG5hS1iORYi70qF9acchvDQ3Y2hU', formato: 'gsheet', carpeta: 'Laboratorios › Hojas de cálculo de apoyo', nombreArchivo: 'Laboratorio N°2'
    }),
    deDrive({
      id: 'd-temperatura', titulo: '3. Temperatura', autor: '', anio: '', tipo: 'Presentación',
      descripcion: 'Presentación de la semana 15 sobre temperatura.',
      porConfirmar: ['No se pudo leer el archivo (formato .pps): faltan autor, año y contenido.'],
      unidad: 'u10', tema: 'temperatura', archivo: 'drive:1TvRRsfoREH8of-1pgzr9YDvlax1ll2c6', formato: 'pps', carpeta: 'Semana 15', nombreArchivo: '3. temperatura.pps'
    }),
  ];
  documentos.unshift(...driveDocs);
  // Sílabo oficial (PDF entregado por el equipo del curso). Las secciones y sus páginas son las del archivo.
  const sec = (titulo, inicio, fin) => ({ titulo, inicio, fin, impresoInicio: String(inicio), impresoFin: String(fin), unidad: '', tema: '', origen: 'marcador' });
  documentos.unshift({
    id: 'd-silabo', titulo: 'Sílabo de Física I (BFI01), ciclo 2026-1', autor: 'FIIS-UNI, Departamento de Ciencias Básicas', anio: 2026, tipo: 'Sílabo',
    descripcion: 'Sílabo oficial del curso: datos generales, sumilla, competencias, las diez unidades, distribución semanal, laboratorios, sistema de evaluación y bibliografía.',
    unidad: '', tema: '', archivo: silabo.archivo, formato: 'pdf', origen: 'curso', paginas: 10,
    capitulos: [sec('I. Información general y II. Sumilla', 1, 1), sec('III. Competencias y IV. Unidades de aprendizaje', 2, 3), sec('V. Distribución semanal del aprendizaje', 3, 6), sec('VI. Metodología y VII. Laboratorios', 6, 6), sec('VIII. Sistema de evaluación y IX. Bibliografía', 7, 8), sec('X y XI. Contribución a los resultados del estudiante', 8, 10)],
    acceso: 'publico', descarga: true, estado: 'publicado', portada: '', version: 1, creado: '2026-12-18',
    historial: [{ fecha: '2026-12-18T12:00', usuario: 'Carga inicial', accion: 'Subió el material', detalle: 'Silabo 2026 1.pdf' }]
  });

  /* Carpeta «Teoría (Temas Generales)» del curso: los 15 PDF copiados a muestras/teoria/ con nombres claros.
     Título, autor y año salen de lo que dice cada archivo; lo dudoso va a «porConfirmar». Los capítulos se armaron
     con los encabezados del texto (págs. del archivo) y quedan marcados para revisión del editor.
     «pendulo.pdf» es una descarga de Studocu: se publica una copia sin el nombre, el correo ni el código de rastreo
     de quien la descargó (herramientas/redactar_descarga_studocu.py). Los originales íntegros están en
     originales-no-publicar/, que no se sube a internet. */
  const capT = (titulo, inicio, fin, unidad = '', tema = '', origen = 'texto') => ({ titulo, inicio, fin, impresoInicio: '', impresoFin: '', unidad, tema, origen });
  const deTeoria = (carpeta, nombreArchivo, x) => ({ origen: 'curso', formato: 'pdf', acceso: 'publico', descarga: true, estado: 'publicado', portada: '', version: 1, creado: '2026-12-18',
    coleccion: 'Teoría (Temas Generales)', carpeta: 'Teoría (Temas Generales) › ' + carpeta, nombreArchivo, capitulos: [], autor: '', anio: '',
    historial: [{ fecha: '2026-12-18T15:00', usuario: 'Carga inicial', accion: 'Subió el material', detalle: nombreArchivo }], ...x });
  const teoriaDocs = [
    deTeoria('Elasticidad', 'Teóricas elasticidad 1.pdf', {
      id: 't-elasticidad-lamina', titulo: 'Preguntas teóricas de elasticidad y MAS: lámina de respuestas', tipo: 'Teoría y apuntes',
      descripcion: 'Una sola lámina grande con preguntas teóricas de elasticidad y de movimiento armónico simple, sus respuestas en recuadros y anotaciones a mano. Amplía el visor para leerla.',
      unidad: 'u7', tema: 'elasticidad', archivo: 'muestras/teoria/elasticidad-preguntas-teoricas-lamina.pdf', paginas: 1,
      porConfirmar: ['El archivo no indica autor ni año.', 'Mezcla preguntas de elasticidad y de MAS en la misma lámina.'] }),
    deTeoria('Elasticidad', 'Teóricas elasticidad 2.pdf', {
      id: 't-elasticidad-preguntas', titulo: 'Preguntas teóricas de elasticidad resueltas', tipo: 'Teoría y apuntes',
      descripcion: 'Respuestas a preguntas conceptuales de elasticidad: el accidente del Challenger, la energía almacenada en la deformación, el régimen elástico no lineal, esfuerzo y deformación, y los módulos elásticos.',
      unidad: 'u7', tema: 'elasticidad', archivo: 'muestras/teoria/elasticidad-preguntas-teoricas-resueltas.pdf', paginas: 5,
      capitulos: [capT('Solución de preguntas del capítulo 6 (elasticidad)', 1, 1, 'u7', 'elasticidad'), capT('Preguntas teóricas: grupos «17-2 V» y «20-2 V»', 2, 3, 'u7', 'elasticidad'), capT('Preguntas teóricas: grupos «21-1 V», «21-2 V» y «22-1 V»', 4, 5, 'u7', 'elasticidad')],
      porConfirmar: ['El archivo no indica autor ni año.', 'Agrupa las preguntas con rótulos como «17-2 V» o «21-1 V»; podrían ser ciclo y sección de evaluaciones anteriores.'] }),
    deTeoria('Fluidos', 'Mecánica de fluidos.pdf', {
      id: 't-fluidos-medina', titulo: 'Mecánica de fluidos (capítulo 4)', autor: 'Hugo Medina Guzmán', tipo: 'Teoría y apuntes',
      descripcion: 'Capítulo de libro con teoría, ejemplos resueltos y problemas propuestos: hidrostática, flotación, fuerzas sobre compuertas, tensión superficial, dinámica de fluidos y viscosidad.',
      unidad: 'u9', tema: 'hidrostatica', archivo: 'muestras/teoria/fluidos-medina-capitulo-4-mecanica-de-fluidos.pdf', paginas: 48,
      capitulos: [capT('Introducción, densidad y peso específico', 1, 1, 'u9', 'hidrostatica'), capT('Hidrostática: presión, paradoja hidrostática, Pascal y medida de la presión', 2, 6, 'u9', 'hidrostatica'),
        capT('Principio de Arquímedes, centro de empuje y flotación', 7, 14, 'u9', 'hidrostatica'), capT('Fuerzas sobre paredes y compuertas', 15, 18, 'u9', 'hidrostatica'),
        capT('Traslación y rotación de fluidos', 19, 21, 'u9', 'hidrostatica'), capT('Tensión superficial y capilaridad', 22, 29, 'u9', 'hidrostatica'),
        capT('Dinámica de fluidos: continuidad, Bernoulli y aplicaciones', 30, 40, 'u9', 'hidrostatica'), capT('Viscosidad, flujo en tuberías y fórmula de Stokes', 41, 43, 'u9', 'hidrostatica'),
        capT('Preguntas y problemas propuestos (1–40)', 44, 48, 'u9', 'hidrostatica')],
      porConfirmar: ['El archivo no indica el año ni el libro completo del que forma parte.'] }),
    deTeoria('Fluidos', 'problemas-resueltos-fluidos.pdf', {
      id: 't-fluidos-quintero', titulo: 'Mecánica de fluidos: problemas resueltos (Serway y Sears-Zemansky)', autor: 'Erving Quintero Gil', anio: 2010, tipo: 'Problemas resueltos',
      descripcion: 'Ejemplos y problemas resueltos paso a paso de los capítulos de fluidos de Serway y de Sears-Zemansky: presión, prensa hidráulica, densidad, empuje y Bernoulli.',
      unidad: 'u9', tema: 'hidrostatica', archivo: 'muestras/teoria/fluidos-quintero-problemas-resueltos.pdf', paginas: 43,
      capitulos: [capT('Ejemplos de Serway (cama de agua, elevador hidráulico, Eureka)', 2, 5, 'u9', 'hidrostatica'), capT('Problemas 14.1 a 14.27 de Serway (6.ª edición)', 6, 16, 'u9', 'hidrostatica'),
        capT('Problemas 1 a 12', 16, 25, 'u9', 'hidrostatica'), capT('Ejemplos de densidad (13.1 a 13.5)', 26, 30, 'u9', 'hidrostatica'), capT('Problemas de Sears-Zemansky (14.1 a 14.35)', 31, 43, 'u9', 'hidrostatica')],
      porConfirmar: ['La página 42 mezcla una explicación en inglés con su traducción.'] }),
    deTeoria('Fluidos', 'problemas-resueltos-mecanicadefluidos.pdf', {
      id: 't-fluidos-quintero-escaneado', titulo: 'Mecánica de fluidos: problemas resueltos del capítulo 14 de Serway (escaneado)', autor: 'Erving Quintero Gil', anio: 2010, tipo: 'Problemas resueltos',
      descripcion: 'Otra colección del mismo autor, escaneada: problemas de presión, Arquímedes, dinámica de fluidos y Bernoulli de la 6.ª y 7.ª edición de Serway, con figuras.',
      unidad: 'u9', tema: 'hidrostatica', archivo: 'muestras/teoria/fluidos-quintero-problemas-resueltos-escaneado.pdf', paginas: 40,
      contenidos: ['14.1 Presión', '14.2 Variación de la presión con la profundidad', '14.3 Mediciones de presión', '14.4 Fuerzas de flotación y principio de Arquímedes', '14.5 Dinámica de fluidos', '14.6 Ecuación de Bernoulli', '14.7 Otras aplicaciones de la dinámica de fluidos'],
      porConfirmar: ['Es un escaneo sin texto: se ve en el visor, pero la búsqueda por contenido no lo encuentra.', 'Comparte autor con la colección en texto, pero incluye otros problemas (por ejemplo 14.49 a 14.52).'] }),
    deTeoria('Fluidos', 'principio-de-bernoulli-3.pdf', {
      id: 't-bernoulli-teoria', titulo: 'Hidrodinámica: teorema de Bernoulli y aplicaciones', tipo: 'Teoría y apuntes',
      descripcion: 'Deducción del teorema de Bernoulli y sus aplicaciones (Torricelli, efecto en el gol olímpico, aerógrafo, presión lateral), tipos de flujo, viscosidad y ejercicios resueltos.',
      unidad: 'u9', tema: 'hidrostatica', archivo: 'muestras/teoria/fluidos-bernoulli-teoria-y-aplicaciones.pdf', paginas: 9,
      capitulos: [capT('Teorema de Bernoulli', 1, 1, 'u9', 'hidrostatica'), capT('Aplicaciones: Torricelli, gol olímpico, aerógrafo y presión lateral', 2, 4, 'u9', 'hidrostatica'),
        capT('Tipos de flujo, flujo laminar y turbulento, viscosidad', 5, 6, 'u9', 'hidrostatica'), capT('Ejercicios de aplicación resueltos', 7, 9, 'u9', 'hidrostatica')],
      porConfirmar: ['El documento no indica autor ni año.'] }),
    deTeoria('Hidroestática', 'Hidrostatica.pdf', {
      id: 't-bernoulli-problemas', titulo: 'Bernoulli, continuidad e hidrostática: problemas resueltos', tipo: 'Problemas resueltos',
      descripcion: 'Problemas resueltos a mano y en Word: velocidad de salida y caudal por un orificio, tubería con cambio de sección y un manómetro (ley de la hidrostática).',
      unidad: 'u9', tema: 'hidrostatica', archivo: 'muestras/teoria/fluidos-bernoulli-problemas-resueltos.pdf', paginas: 5,
      porConfirmar: ['El documento no indica autor ni año; los datos internos del PDF nombran a una persona, que no se muestra sin confirmar.', 'El nombre original dice «Hidrostática», pero la mayoría de problemas son de Bernoulli y continuidad.'] }),
    deTeoria('M.A.S', 'MAS y ondas.pdf', {
      id: 't-mas-ondas-moreno', titulo: 'Vibraciones y ondas: MAS, movimiento ondulatorio y propiedades de las ondas', autor: 'Felipe Moreno Romero', anio: 2010, tipo: 'Teoría y apuntes',
      descripcion: 'Apuntes en tres partes con teoría y problemas resueltos. Son de nivel preuniversitario (2.º de Bachillerato, España): sirven como introducción antes de los textos del curso.',
      unidad: 'u8', tema: 'mas', archivo: 'muestras/teoria/mas-y-ondas-moreno-apuntes.pdf', paginas: 76,
      capitulos: [capT('Parte 1. Movimiento armónico simple', 1, 28, 'u8', 'mas', 'marcador'), capT('Movimiento periódico, oscilatorio y vibratorio', 1, 3, 'u8', 'mas'), capT('MAS: cinemática y problemas', 4, 15, 'u8', 'mas'),
        capT('Oscilador armónico: dinámica y energía', 16, 22, 'u8', 'mas'), capT('Amortiguamiento', 23, 23, 'u8', 'mas'), capT('Resorte vertical y péndulo simple', 24, 28, 'u8', 'mas'),
        capT('Parte 2. Movimiento ondulatorio', 29, 51, 'u8', 'ondas', 'marcador'), capT('Definiciones, clases de ondas y magnitudes', 29, 34, 'u8', 'ondas'), capT('Ecuación de una onda', 35, 43, 'u8', 'ondas'),
        capT('Energía, atenuación e intensidad', 44, 47, 'u8', 'ondas'), capT('Ondas sonoras y cualidades del sonido', 48, 51, 'u8', 'ondas'),
        capT('Parte 3. Propiedades de las ondas', 52, 76, 'u8', 'ondas', 'marcador'), capT('Huygens, reflexión y refracción', 52, 56, 'u8', 'ondas'), capT('Polarización y difracción', 57, 58, 'u8', 'ondas'),
        capT('Superposición e interferencias', 59, 66, 'u8', 'ondas'), capT('Ondas estacionarias', 67, 76, 'u8', 'ondas')],
      porConfirmar: ['El año sale de la nota final («apuntes finalizados en diciembre de 2010»); no se sabe si vale para las tres partes.'] }),
    deTeoria('M.A.S', 'MAS-Aplicaciones-SA0306231416.pdf', {
      id: 't-mas-aplicaciones', titulo: 'MAS: aplicaciones (problemas resueltos)', autor: 'Percy Cañote Fajardo', tipo: 'Problemas resueltos',
      descripcion: 'Diapositivas con problemas de MAS resueltos: bloque unido a un resorte, muelle helicoidal y péndulo simple.',
      unidad: 'u8', tema: 'mas', archivo: 'muestras/teoria/mas-aplicaciones-canote.pdf', paginas: 10,
      capitulos: [capT('Problema 3: bloque unido a un resorte ideal', 2, 5, 'u8', 'mas'), capT('Problema 6: muelle helicoidal', 6, 7, 'u8', 'mas'), capT('Problema 4: bloque con resorte', 8, 9, 'u8', 'mas'), capT('Problema 5: péndulo simple (sin solución)', 10, 10, 'u8', 'mas')],
      porConfirmar: ['El autor sale de los datos internos del PDF («Docente - Percy Victor Cañote Fajardo»); las diapositivas no lo dicen.', 'El problema 5 trae el enunciado pero no la solución.', 'Los problemas no siguen el orden numérico (3, 6, 4, 5).'] }),
    deTeoria('M.A.S', 'mas_amortiguado.pdf', {
      id: 't-mas-amortiguado', titulo: 'MAS amortiguado: problemas resueltos', autor: 'Francisco Javier Junquera', tipo: 'Problemas resueltos',
      descripcion: 'Problemas de oscilaciones amortiguadas con solución: disminución de la amplitud, constante de amortiguamiento, energía perdida y amortiguamiento crítico.',
      unidad: 'u8', tema: 'mas', archivo: 'muestras/teoria/mas-amortiguado-problemas-resueltos.pdf', paginas: 6,
      porConfirmar: ['El autor aparece solo en una marca de edición de la última página («Eliminado»); el año no se indica.'] }),
    deTeoria('M.A.S', 'SOLUCIÓN MAS.pdf', {
      id: 't-mas-preguntas', titulo: 'Preguntas teóricas de MAS resueltas', tipo: 'Teoría y apuntes',
      descripcion: 'Respuestas a preguntas conceptuales de MAS: parámetros, periodicidad, gráficas v–x, resonancia, relación con el movimiento circular y aplicaciones.',
      unidad: 'u8', tema: 'mas', archivo: 'muestras/teoria/mas-preguntas-teoricas-resueltas.pdf', paginas: 4,
      capitulos: [capT('Grupos «17-II V» y «20-I V»', 1, 1, 'u8', 'mas'), capT('Grupo «20-II V»', 2, 2, 'u8', 'mas'), capT('Grupo «21-I V»', 3, 3, 'u8', 'mas'), capT('Grupo «22-1 V»', 4, 4, 'u8', 'mas')],
      porConfirmar: ['El archivo no indica autor ni año.', 'Los rótulos como «17-II V» podrían ser ciclo y sección de evaluaciones anteriores.'] }),
    deTeoria('General Problemas', 'boletin_problemas_tema_3.pdf', {
      id: 't-mas-boletin3', titulo: 'Movimiento armónico simple: ejercicios resueltos (boletín 3)', tipo: 'Problemas resueltos',
      descripcion: 'Ejercicios 2 a 11 de MAS con solución: constantes del movimiento, relación entre velocidad y elongación, energía y gráficas.',
      unidad: 'u8', tema: 'mas', archivo: 'muestras/teoria/mas-boletin-3-ejercicios-resueltos.pdf', paginas: 7,
      porConfirmar: ['El archivo no indica autor, año ni institución.', 'Empieza en el ejercicio 2: el ejercicio 1 no está.'] }),
    deTeoria('General Problemas', 'boletin_problemas_4.pdf', {
      id: 't-ondas-boletin4', titulo: 'Movimiento ondulatorio: 17 ejercicios resueltos (boletín 4)', tipo: 'Problemas resueltos',
      descripcion: 'Ejercicios de ondas con solución: longitud de onda, ecuación de una onda, velocidad y aceleración de vibración, desfase, energía e intensidad y ondas estacionarias. Errata: en el ejercicio 1 se divide entre 400 Hz en vez de 440 Hz; la longitud de onda en el agua es 1400/440 ≈ 3.18 m (el boletín dice 3,27 m).',
      unidad: 'u8', tema: 'ondas', archivo: 'muestras/teoria/ondas-boletin-4-ejercicios-resueltos.pdf', paginas: 15,
      capitulos: [capT('Ejercicios 1 a 6', 1, 5, 'u8', 'ondas'), capT('Ejercicios 7 a 12', 6, 11, 'u8', 'ondas'), capT('Ejercicios 13 a 17 (incluye ondas estacionarias)', 12, 15, 'u8', 'ondas')],
      porConfirmar: ['El archivo no indica autor, año ni institución.'] }),
    deTeoria('Péndulo', 'pendulo.pdf', {
      id: 't-pendulo-informe', titulo: 'Péndulo simple: informe de laboratorio (MAS y cálculo de g)', autor: 'Christian Renato Sosa Ramírez', anio: 2023, tipo: 'Informe de laboratorio',
      descripcion: 'Informe del Laboratorio de Física I (sección V) con el profesor Percy Cañote: objetivo, fundamento teórico, materiales, procedimiento, 15 mediciones del periodo con L = 0.35 m, cálculo de la gravedad y conclusiones. Sirve como modelo de estructura de un informe.',
      unidad: 'u8', tema: 'mas', archivo: 'muestras/teoria/pendulo-informe-laboratorio-mas.pdf', paginas: 9,
      capitulos: [capT('Carátula e índice', 2, 3, 'u8', 'mas'), capT('Objetivo, fundamento teórico y materiales', 4, 6, 'u8', 'mas', 'marcador'),
        capT('Procedimiento, datos experimentales y cálculo de la gravedad', 7, 8, 'u8', 'mas', 'marcador'), capT('Conclusiones', 8, 9, 'u8', 'mas', 'marcador')],
      porConfirmar: ['Copia descargada de Studocu (la página 1 es su portada). En la copia publicada se eliminaron, en todas las páginas, la línea con el nombre y el correo de quien la descargó y el código de rastreo de la descarga; el original se guarda aparte, sin publicar.',
        'Es el informe de un estudiante: confirmar con su autor que autoriza publicarlo.',
        'Varios resultados se presentan con más cifras de las que permite la medición (por ejemplo, un promedio de g con 7 decimales); úsalo como modelo de procedimiento, no de presentación de resultados.'] }),
    deTeoria('Termodinámica', 'PROBLEMAS_RESUELTOS_PRIMERA_LEY_DE_LA_TE.pdf', {      id: 't-termo-quintero', titulo: 'Primera ley de la termodinámica: problemas resueltos (capítulo 20 de Serway)', autor: 'Erving Quintero Gil', anio: 2010, tipo: 'Problemas resueltos',
      descripcion: '56 problemas resueltos del capítulo 20 de Serway (4.ª a 7.ª edición): calorimetría, calor latente, trabajo en procesos termodinámicos, primera ley y transferencia de calor.',
      unidad: 'u10', tema: 'termodinamica', archivo: 'muestras/teoria/termodinamica-primera-ley-problemas-resueltos.pdf', paginas: 26,
      capitulos: [capT('20.1–20.2 Calor, energía interna y calorimetría (problemas 1–14)', 2, 6, 'u10', 'temperatura'), capT('20.3 Calor latente (problemas 15–22)', 6, 9, 'u10', 'temperatura'),
        capT('20.4 Trabajo y calor en procesos termodinámicos (problemas 23–27)', 9, 11, 'u10', 'termodinamica'), capT('20.5 Primera ley de la termodinámica (problemas 28–33)', 11, 14, 'u10', 'termodinamica'),
        capT('20.6 Aplicaciones de la primera ley (problemas 34–40)', 15, 17, 'u10', 'termodinamica'), capT('20.7 Mecanismos de transferencia de energía (problemas 41–56)', 18, 26, 'u10', 'temperatura')] }),
  ];
  documentos.splice(1, 0, ...teoriaDocs); // después del sílabo

  // Preguntas de cada evaluación: número, puntaje y extracto tal como aparecen en el PDF del enunciado;
  // el tema lo asignó el editor. Se usan para el índice «Preguntas por tema».
  const preg = (archivo, temas) => {
    const det = F1.detectarPreguntas ? F1.detectarPreguntas((M[archivo] || {}).texto || []) : [];
    return det.map((p, i) => ({ ...p, tema: temas[i] || '', origen: 'texto', revisado: true }));
  };
  const evaluaciones = [
    { id: 'e-pc1', codigo: 'PC1', nombre: 'Práctica calificada 1 (ejemplo)', ciclo: '2026-I', fecha: '2026-04-17', tipo: 'Práctica calificada', temas: ['vectores', 'rectilineo', 'plano'], etiquetas: ['componentes', 'parabólico', 'MRUV'], dificultad: 'básico', enunciado: 'muestras/pc1-enunciado-demo.pdf', solucion: 'muestras/pc1-solucion-demo.pdf', visibilidad: 'publica', estado: 'publicado', origen: 'muestra',
      preguntas: preg('pc1-enunciado-demo.pdf', ['vectores', 'plano', 'rectilineo']) },
    { id: 'e-pc2', codigo: 'PC2', nombre: 'Práctica calificada 2 (ejemplo)', ciclo: '2025-II', fecha: '2025-10-03', tipo: 'Práctica calificada', temas: ['newton', 'friccion', 'conservacion'], etiquetas: ['plano inclinado', 'poleas', 'fricción'], dificultad: 'intermedio', enunciado: 'muestras/pc2-enunciado-demo.pdf', solucion: 'muestras/pc2-solucion-demo.pdf', visibilidad: 'tras-intento', estado: 'publicado', origen: 'muestra',
      preguntas: preg('pc2-enunciado-demo.pdf', ['friccion', 'newton', 'conservacion']) },
    // Exámenes reales del Drive (Planchas › EP). Cada archivo trae enunciados y soluciones juntos.
    // Los extractos resumen cada problema con otras palabras (no copian el examen); las páginas quedan por revisar.
    { id: 'e-ep-2026-1', codigo: 'EP', nombre: 'Examen parcial 2026-I (solucionario)', ciclo: '2026-I', fecha: '2026-05-11', tipo: 'Examen parcial',
      curso: 'Física I · BFI01', secciones: 'A, U, V, W, X, Y, Z', duracion: '1 h 50 min', docentes: 'P. Cañote, H. Valdivia, M. Mosquera, L. Sánchez y J. Romero',
      temas: ['magnitudes', 'vectores', 'plano', 'equilibrio', 'friccion', 'conservacion', 'torque'], etiquetas: ['gradiente', 'mesa de aire', 'equilibrio', 'poleas', 'momento angular'], dificultad: '',
      enunciado: 'drive:1h2gk1Q8Cyzh7QzKa6uLg7bEcU-1hrfL9', solucion: '', solucionJunta: true, visibilidad: 'tras-intento', estado: 'publicado', origen: 'drive', carpeta: 'Planchas › EP', nombreArchivo: 'EP 26-1 con solu.pdf',
      preguntas: [
        { n: 1, puntos: '4', tema: 'magnitudes', extracto: 'Cuatro preguntas conceptuales: qué es la ciencia, diferencia entre velocidad media y rapidez media, la segunda ley vista en términos de energía y las leyes de conservación.' },
        { n: 2, puntos: '3', tema: 'vectores', extracto: 'Gradiente de un campo escalar calculado en coordenadas cartesianas y en coordenadas polares.' },
        { n: 3, puntos: '3', tema: 'plano', extracto: 'Un disco se mueve sobre una mesa de aire: trayectoria, ángulo entre la velocidad y la aceleración, tiempo y velocidad media.' },
        { n: 4, puntos: '3', tema: 'equilibrio', extracto: 'Un carro en reposo sobre un carril inclinado 25° sujeto por un cable: tensión y reacciones.' },
        { n: 5, puntos: '4', tema: 'friccion', extracto: 'Bloques unidos por una cuerda que pasa por una polea, con coeficiente de fricción 0.2: movimiento del sistema y cambio de energía cinética.' },
        { n: 6, puntos: '3', tema: 'torque', extracto: 'Una barra que gira con cuentas que deslizan hacia sus extremos: conservación del momento angular.' },
      ] },
    { id: 'e-ep-2025-2', codigo: 'EP', nombre: 'Examen parcial 2025-II (solucionario)', ciclo: '2025-II', fecha: '2025-10-13', tipo: 'Examen parcial',
      curso: 'Física I · FB-401', secciones: 'U, V, W, X, Y, Z', duracion: '', docentes: 'H. Valdivia, P. Cañote, M. Mosquera y J. Romero',
      temas: ['magnitudes', 'vectores', 'plano', 'friccion', 'rotacion', 'elasticidad', 'conservacion'], etiquetas: ['medición y error', 'producto vectorial', 'proyectiles', 'fricción', 'momento de inercia', 'resortes'], dificultad: '',
      enunciado: 'drive:1gDho551xm3u6VJXRnWW1ApLQc7OoEeHV', solucion: '', solucionJunta: true, visibilidad: 'tras-intento', estado: 'publicado', origen: 'drive', carpeta: 'Planchas › EP', nombreArchivo: 'EP 25-II con solu.pdf',
      preguntas: [
        { n: 1, puntos: '4', tema: 'magnitudes', extracto: 'Cuatro preguntas cortas: error al medir un área, cinemática por componentes y simetría, deformación de una barra y energía potencial de un borrador que cae.' },
        { n: 2, puntos: '3', tema: 'vectores', extracto: 'Producto vectorial entre un vector de posición y la tensión de un cable.' },
        { n: 3, puntos: '3', tema: 'plano', extracto: 'Un cohete pirotécnico lanzado desde lo alto de un edificio de 15 m: movimiento de proyectil.' },
        { n: 4, puntos: '3', tema: 'friccion', extracto: 'Un bloque empujado contra una pared: ángulo de la fuerza y coeficiente de fricción.' },
        { n: 5, puntos: '4', tema: 'rotacion', extracto: 'Dos partes: un bloque de 80 kg con fricción cinética y una rueda de 150 kg con su momento de inercia.' },
        { n: 6, puntos: '3', tema: 'conservacion', extracto: 'Un paquete en una pendiente que comprime un resorte.' },
      ] },
    { id: 'e-ef', codigo: 'EF', nombre: 'Examen final (ejemplo)', ciclo: '2025-II', fecha: '2025-12-12', tipo: 'Examen final', temas: ['choques', 'torque'], etiquetas: ['péndulo balístico', 'polea con masa'], dificultad: 'avanzado', enunciado: 'muestras/ef-enunciado-demo.pdf', solucion: 'muestras/ef-solucion-demo.pdf', visibilidad: 'docentes', estado: 'publicado', origen: 'muestra',
      preguntas: preg('ef-enunciado-demo.pdf', ['choques', 'torque', 'choques']) },
  ];
  evaluaciones.forEach(e => {
    e.historial = e.origen === 'drive'
      ? [{ fecha: '2026-12-18T10:00', usuario: 'Carga inicial', accion: 'Enlazó la evaluación desde Google Drive', detalle: e.nombreArchivo }]
      : [{ fecha: e.fecha + 'T18:00', usuario: 'Prof. Carmen Rojas', accion: 'Subió la evaluación', detalle: e.solucion ? 'Enunciado y solución (ejemplo)' : 'Enunciado (ejemplo)' }];
    e.preguntas.forEach(p => { if (e.origen === 'drive') Object.assign(p, { pagina: null, origen: 'manual', revisado: false }); });
  });

  F1.semilla = () => ({
    version: 9,
    config: {
      curso: 'Física 1', codigo: 'BFI01', facultad: 'Facultad de Ingeniería Industrial y de Sistemas', siglas: 'FIIS', universidad: 'Universidad Nacional de Ingeniería',
      ciclo: '2026-II', contacto: 'Coordinación del curso (correo institucional)', descargaPorDefecto: true, visibilidadPorDefecto: 'tras-intento',
      registroAbierto: true, mostrarAvisoDemo: true
    },
    categorias: {
      tiposMaterial: ['Sílabo', 'Libro', 'Teoría y apuntes', 'Problemas resueltos', 'Informe de laboratorio', 'Presentación', 'Separata', 'Guía', 'Hoja de cálculo', 'Formulario', 'Otro'],
      tiposEvaluacion: ['Práctica calificada', 'Práctica dirigida', 'Examen parcial', 'Examen final', 'Examen sustitutorio'],
      ciclos: ['2025-I', '2025-II', '2026-I', '2026-II'],
      niveles: ['básico', 'intermedio', 'avanzado'],
      etiquetas: ['componentes', 'parabólico', 'MRUV', 'plano inclinado', 'poleas', 'fricción', 'producto vectorial', 'curva peraltada', 'resortes', 'péndulo balístico', 'polea con masa', 'gradiente', 'mesa de aire', 'equilibrio', 'momento angular', 'medición y error', 'proyectiles', 'momento de inercia'],
    },
    silabo: JSON.parse(JSON.stringify(silabo)),
    unidades: JSON.parse(JSON.stringify(unidades)),
    temas: JSON.parse(JSON.stringify(temas)),
    problemas: JSON.parse(JSON.stringify(F1.PROBLEMAS || [])),
    simulaciones: JSON.parse(JSON.stringify(simulaciones)),
    documentos: JSON.parse(JSON.stringify(documentos)),
    evaluaciones: JSON.parse(JSON.stringify(evaluaciones)),
    avisos: [
      { id: 'a1', titulo: 'Asesoría de problemas (ejemplo)', fecha: F1.masDias(3), tipo: 'Aviso', texto: 'Sesión abierta para resolver dudas del banco de problemas de dinámica.' },
      { id: 'a2', titulo: 'Práctica calificada de dinámica (ejemplo)', fecha: F1.masDias(7), tipo: 'Evaluación', texto: 'Temas: leyes de Newton, fricción y dinámica circular. Trae calculadora científica.' },
      { id: 'a3', titulo: 'Entrega del informe de laboratorio (ejemplo)', fecha: F1.masDias(13), tipo: 'Entrega', texto: 'Sube el informe de la experiencia de segunda ley de Newton.' },
      { id: 'a4', titulo: 'Nuevo formulario en la biblioteca (ejemplo)', fecha: F1.masDias(-2), tipo: 'Material', texto: 'Ya está disponible el formulario de todas las unidades.' },
    ],
    // Solo el equipo docente tiene cuenta: los estudiantes usan todo sin iniciar sesión.
    usuarios: [
      { id: 'usr-doc', nombre: 'Prof. Carmen Rojas', correo: 'docente@ejemplo.pe', rol: 'docente', activo: true },
      { id: 'usr-col', nombre: 'Jorge Paredes (jefe de práctica)', correo: 'colaborador@ejemplo.pe', rol: 'colaborador', activo: true },
      { id: 'usr-doc2', nombre: 'Prof. Luis Mendoza', correo: 'luis.mendoza@ejemplo.pe', rol: 'docente', activo: false },
      { id: 'usr-adm', nombre: 'Administración del curso', correo: 'admin@ejemplo.pe', rol: 'admin', activo: true },
    ],
    permisos: {
      colaborador: ['materiales', 'contenidos', 'problemas', 'evaluaciones', 'reportes'],
      docente: ['ver-docentes', 'materiales', 'publicar', 'contenidos', 'problemas', 'evaluaciones', 'avisos', 'estadisticas', 'reportes'],
      admin: ['ver-docentes', 'materiales', 'publicar', 'contenidos', 'problemas', 'evaluaciones', 'avisos', 'estadisticas', 'reportes', 'usuarios', 'permisos', 'categorias', 'configuracion'],
    },
    reportes: [
      { id: 'r1', fecha: F1.masDias(-1), tipo: 'evaluacion', ref: 'e-pc2', motivo: 'Clasificación equivocada', detalle: 'La pregunta 3 es de energía; falta la etiqueta correspondiente. (ejemplo)', usuario: '', estado: 'abierto' },
    ],
    metricas: { vistas: {}, intentos: {}, resueltos: {}, descargas: {} },
    metricasEjemplo: {
      vistas: { 'tema:plano': 412, 'tema:newton': 388, 'tema:rectilineo': 351, 'tema:friccion': 297, 'tema:conservacion': 264, 'tema:vectores': 240, 'tema:choques': 198, 'tema:torque': 151 },
      intentos: { 'p-proyectil-acantilado': 143, 'p-plano-inclinado': 131, 'p-mesa-polea': 118, 'p-rampa-friccion': 96, 'p-componentes': 172 },
      resueltos: { 'p-proyectil-acantilado': 88, 'p-plano-inclinado': 92, 'p-mesa-polea': 85, 'p-rampa-friccion': 71, 'p-componentes': 160 },
      descargas: { 'd-libro': 205, 'd-formulario': 318 }
    }
  });

  // Guardar avance y reportar errores no figuran aquí: cualquier visitante puede hacerlo, sin cuenta.
  F1.CAPACIDADES = [
    ['ver-docentes', 'Ver soluciones ocultas (solo docentes)'],
    ['materiales', 'Subir y editar materiales (como borrador)'],
    ['publicar', 'Publicar, archivar y eliminar materiales y evaluaciones'],
    ['contenidos', 'Editar temas y unidades'],
    ['problemas', 'Crear y editar problemas'],
    ['evaluaciones', 'Gestionar evaluaciones pasadas'],
    ['avisos', 'Publicar avisos y fechas'],
    ['estadisticas', 'Ver estadísticas'],
    ['reportes', 'Atender reportes'],
    ['usuarios', 'Gestionar usuarios'],
    ['permisos', 'Gestionar permisos'],
    ['categorias', 'Gestionar categorías'],
    ['configuracion', 'Configuración general'],
  ];
  // Autores de la página (se muestran en el pie y en «Cómo usar esta página»).
  F1.AUTORES = ['Isaías Richard Josué Ticona Espíritu', 'Jerome Santiago Silva Juro', 'Franco Stefano Jhosmel Obregón Alvarado', 'Carlos Nemecio Torvisco Contreras'];
  F1.ROLES = [['colaborador', 'Colaborador (prepara borradores)'], ['docente', 'Docente o editor'], ['admin', 'Administrador']];
  // Sin cuentas de estudiante, «solo ciertos usuarios» se reduce a «solo docentes».
  F1.VISIBILIDAD = [
    ['publica', 'Visible para todos'],
    ['tras-intento', 'Visible después de marcar «Ya la intenté»'],
    ['docentes', 'Oculta: solo docentes'],
  ];
  F1.FORMATOS = {
    pdf: { nombre: 'PDF', ext: 'pdf', vista: 'completa' },
    pptx: { nombre: 'PowerPoint', ext: 'pptx', vista: 'texto' },
    docx: { nombre: 'Word', ext: 'docx', vista: 'texto' },
    ppt: { nombre: 'PowerPoint 97-2003', ext: 'ppt', vista: 'ninguna' },
    doc: { nombre: 'Word 97-2003', ext: 'doc', vista: 'ninguna' },
    xlsx: { nombre: 'Excel', ext: 'xlsx', vista: 'ninguna' },
    pps: { nombre: 'PowerPoint 97-2003 (presentación)', ext: 'pps', vista: 'ninguna' },
    gsheet: { nombre: 'Hoja de cálculo de Google', ext: '', vista: 'drive' },
    gdoc: { nombre: 'Documento de Google', ext: '', vista: 'drive' },
    gslides: { nombre: 'Presentación de Google', ext: '', vista: 'drive' },
  };
}
