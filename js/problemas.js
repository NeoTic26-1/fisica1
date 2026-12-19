/* Banco de problemas inicial. Formato de cada problema:
   - enunciado, pistas, razonamiento y respuesta: texto; las fórmulas van entre $…$.
   - ecuaciones y sustitucion: una fórmula por línea (texto entre $…$ si se mezcla prosa).
   - respuestas: valores para la verificación numérica, en la unidad indicada, con tolerancia en %.
   Todos los resultados usan g = 9.81 m/s² y se informan con tres cifras significativas. */
window.F1 = window.F1 || {};
window.F1.PROBLEMAS = [
  {
    id: 'p-componentes', tema: 'vectores', nivel: 'básico', titulo: 'Componentes de un desplazamiento', diagrama: 'vectores',
    enunciado: 'Un dron se desplaza 12.0 m en una dirección que forma 30.0° con el eje +x, medido en sentido antihorario. Calcula las componentes $A_x$ y $A_y$ del desplazamiento.',
    datos: [['A', '12.0', 'm', 'módulo del desplazamiento'], ['\\theta', '30.0', '°', 'ángulo con el eje +x']],
    respuestas: [{ etiqueta: 'A_x', valor: 10.392, unidad: 'm', tol: 2 }, { etiqueta: 'A_y', valor: 6.0, unidad: 'm', tol: 2 }],
    pistas: ['Dibuja el vector desde el origen y proyecta su punta sobre cada eje.', 'La componente adyacente al ángulo usa coseno y la opuesta usa seno.', '$A_x = A cos \\theta$ y $A_y = A sen \\theta$. Verifica que la calculadora esté en grados.'],
    solucion: {
      razonamiento: ['El ángulo se mide desde el eje +x, así que la proyección sobre x es adyacente al ángulo y la proyección sobre y es opuesta.'],
      ecuaciones: ['A_x = A cos \\theta', 'A_y = A sen \\theta'],
      sustitucion: ['A_x = 12.0 cos 30.0\\deg = 12.0 (0.866) = 10.4 m', 'A_y = 12.0 sen 30.0\\deg = 12.0 (0.500) = 6.00 m'],
      respuesta: '$A_x = 10.4$ m y $A_y = 6.00$ m.'
    }, etiquetas: ['componentes'], estado: 'publicado'
  },
  {
    id: 'p-dimensional', tema: 'magnitudes', nivel: 'básico', titulo: 'Análisis dimensional del péndulo', diagrama: 'pendulo',
    enunciado: 'Se propone que el periodo de un péndulo simple es $T = k L^a g^b$, donde $L$ es la longitud, $g$ la aceleración de la gravedad y $k$ una constante adimensional. Halla los exponentes $a$ y $b$.',
    datos: [['L', '—', 'm', 'longitud del péndulo'], ['g', '—', 'm/s^2', 'aceleración de la gravedad'], ['T', '—', 's', 'periodo']],
    respuestas: [{ etiqueta: 'a', valor: 0.5, unidad: '', tol: 1 }, { etiqueta: 'b', valor: -0.5, unidad: '', tol: 1 }],
    pistas: ['Escribe las dimensiones de cada magnitud: $[T] = T$, $[L] = L$ y $[g] = L T^{-2}$.', 'Sustituye en la ecuación y agrupa las potencias de L y de T.', 'Iguala exponentes: para L, $a + b = 0$; para T, $-2b = 1$.'],
    solucion: {
      razonamiento: ['Para que la ecuación sea dimensionalmente homogénea, ambos lados deben tener las mismas dimensiones. Como $k$ es adimensional, no aporta dimensiones.'],
      ecuaciones: ['T^1 L^0 = L^a (L T^{-2})^b = L^{a+b} T^{-2b}'],
      sustitucion: ['Exponente de L: $0 = a + b$', 'Exponente de T: $1 = -2b \\to b = -\\frac{1}{2}$', '$a = -b = \\frac{1}{2}$'],
      respuesta: '$a = 1/2$ y $b = -1/2$, es decir, $T = k \\sqrt{L/g}$.'
    }, etiquetas: [], estado: 'publicado'
  },
  {
    id: 'p-escalar', tema: 'vectores', nivel: 'intermedio', titulo: 'Ángulo entre dos vectores', diagrama: '',
    enunciado: 'Dados $\\vec{A} = (3, 4, -2)$ m y $\\vec{B} = (-1, 2, 5)$ m, calcula el producto escalar $\\vec{A} \\cdot \\vec{B}$ y el ángulo entre ambos vectores.',
    datos: [['\\vec{A}', '(3, 4, −2)', 'm', 'vector A'], ['\\vec{B}', '(−1, 2, 5)', 'm', 'vector B']],
    respuestas: [{ etiqueta: '\\vec{A} \\cdot \\vec{B}', valor: -5, unidad: 'm^2', tol: 1 }, { etiqueta: '\\varphi', valor: 99.76, unidad: '°', tol: 1 }],
    pistas: ['El producto escalar se calcula multiplicando componente a componente y sumando.', 'Calcula los módulos: $A = \\sqrt{29}$ m y $B = \\sqrt{30}$ m.', 'Despeja el ángulo de $\\vec{A} \\cdot \\vec{B} = A B cos \\varphi$. Un producto escalar negativo indica un ángulo mayor que 90°.'],
    solucion: {
      razonamiento: ['Con las componentes, el producto escalar sale directo. Luego, la definición geométrica $A B cos \\varphi$ permite despejar el ángulo.'],
      ecuaciones: ['\\vec{A} \\cdot \\vec{B} = A_x B_x + A_y B_y + A_z B_z', 'cos \\varphi = \\frac{\\vec{A} \\cdot \\vec{B}}{A B}'],
      sustitucion: ['\\vec{A} \\cdot \\vec{B} = (3)(-1) + (4)(2) + (-2)(5) = -5 m^2', 'A = \\sqrt{29} = 5.385 m \\quad B = \\sqrt{30} = 5.477 m', 'cos \\varphi = \\frac{-5}{(5.385)(5.477)} = -0.1695 \\to \\varphi = 99.8\\deg'],
      respuesta: '$\\vec{A} \\cdot \\vec{B} = -5$ m² y $\\varphi = 99.8$°.'
    }, etiquetas: ['producto escalar'], estado: 'publicado'
  },
  {
    id: 'p-vectorial', tema: 'vectores', nivel: 'avanzado', titulo: 'Área de un paralelogramo', diagrama: '',
    enunciado: 'Con los vectores $\\vec{A} = (3, 4, -2)$ m y $\\vec{B} = (-1, 2, 5)$ m, calcula $\\vec{A} \\times \\vec{B}$ y el área del paralelogramo que forman.',
    datos: [['\\vec{A}', '(3, 4, −2)', 'm', 'vector A'], ['\\vec{B}', '(−1, 2, 5)', 'm', 'vector B']],
    respuestas: [{ etiqueta: '\\text{Área}', valor: 29.069, unidad: 'm^2', tol: 1 }],
    pistas: ['Usa el determinante con los vectores unitarios en la primera fila y las componentes de A y B en las siguientes.', 'Componente x: $A_y B_z - A_z B_y$; componente y: $A_z B_x - A_x B_z$; componente z: $A_x B_y - A_y B_x$.', 'El área es el módulo del producto vectorial. Puedes verificarla con $|\\vec{A} \\times \\vec{B}|^2 = A^2 B^2 - (\\vec{A} \\cdot \\vec{B})^2$.'],
    solucion: {
      razonamiento: ['El módulo del producto vectorial es $A B sen \\varphi$, que equivale a base por altura del paralelogramo formado por los dos vectores.'],
      ecuaciones: ['\\vec{A} \\times \\vec{B} = (A_y B_z - A_z B_y, A_z B_x - A_x B_z, A_x B_y - A_y B_x)'],
      sustitucion: ['\\vec{A} \\times \\vec{B} = (4 \\cdot 5 - (-2)(2), (-2)(-1) - 3 \\cdot 5, 3 \\cdot 2 - 4(-1)) = (24, -13, 10) m^2', '|\\vec{A} \\times \\vec{B}| = \\sqrt{24^2 + 13^2 + 10^2} = \\sqrt{845} = 29.1 m^2', 'Comprobación: $A^2 B^2 - (\\vec{A} \\cdot \\vec{B})^2 = 29 (30) - 25 = 845$'],
      respuesta: '$\\vec{A} \\times \\vec{B} = (24, -13, 10)$ m² y el área es 29.1 m².'
    }, etiquetas: ['producto vectorial'], estado: 'publicado'
  },
  {
    id: 'p-auto-acelera', tema: 'rectilineo', nivel: 'básico', titulo: 'Auto que acelera', diagrama: 'graficas',
    enunciado: 'Un auto aumenta su rapidez de manera uniforme de 5.0 m/s a 25 m/s en 8.0 s. Calcula su aceleración y la distancia que recorre en ese intervalo.',
    datos: [['v_0', '5.0', 'm/s', 'rapidez inicial'], ['v', '25', 'm/s', 'rapidez final'], ['t', '8.0', 's', 'intervalo de tiempo']],
    respuestas: [{ etiqueta: 'a', valor: 2.5, unidad: 'm/s^2', tol: 2 }, { etiqueta: 'd', valor: 120, unidad: 'm', tol: 2 }],
    pistas: ['La aceleración es constante: usa la definición $a = (v - v_0)/t$.', 'Para la distancia puedes usar la velocidad media, que en el MRUV es $(v_0 + v)/2$.', 'También puedes usar $d = v_0 t + \\frac{1}{2} a t^2$ y comparar.'],
    solucion: {
      razonamiento: ['Con aceleración constante, la velocidad media es el promedio de las velocidades inicial y final; multiplicada por el tiempo da la distancia.'],
      ecuaciones: ['a = \\frac{v - v_0}{t}', 'd = \\frac{v_0 + v}{2} t'],
      sustitucion: ['a = \\frac{25 - 5.0}{8.0} = 2.50 m/s^2', 'd = \\frac{5.0 + 25}{2} (8.0) = 120 m'],
      respuesta: '$a = 2.50$ m/s² y $d = 120$ m.'
    }, etiquetas: ['MRUV'], estado: 'publicado'
  },
  {
    id: 'p-caida-libre', tema: 'rectilineo', nivel: 'básico', titulo: 'Piedra desde un puente', diagrama: '',
    enunciado: 'Se suelta una piedra desde un puente y llega al agua 2.40 s después. Despreciando la resistencia del aire, calcula la altura del puente sobre el agua y la rapidez de la piedra al llegar.',
    datos: [['t', '2.40', 's', 'tiempo de caída'], ['v_0', '0', 'm/s', 'parte del reposo'], ['g', '9.81', 'm/s^2', 'aceleración de la gravedad']],
    respuestas: [{ etiqueta: 'h', valor: 28.253, unidad: 'm', tol: 2 }, { etiqueta: 'v', valor: 23.544, unidad: 'm/s', tol: 2 }],
    pistas: ['«Se suelta» significa que la velocidad inicial es cero.', 'Toma positivo hacia abajo para trabajar con números positivos: $h = \\frac{1}{2} g t^2$.', 'La rapidez final es $v = g t$.'],
    solucion: {
      razonamiento: ['Es un MRUV con $v_0 = 0$ y aceleración $g$ hacia abajo. Tomando positivo hacia abajo, la distancia recorrida es la altura del puente.'],
      ecuaciones: ['h = \\frac{1}{2} g t^2', 'v = g t'],
      sustitucion: ['h = \\frac{1}{2} (9.81) (2.40)^2 = 28.3 m', 'v = (9.81)(2.40) = 23.5 m/s'],
      respuesta: 'El puente tiene 28.3 m de altura y la piedra llega a 23.5 m/s.'
    }, etiquetas: ['caída libre'], estado: 'publicado'
  },
  {
    id: 'p-persecucion', tema: 'rectilineo', nivel: 'intermedio', titulo: 'Persecución en la avenida', diagrama: '',
    enunciado: 'Una patrulla en reposo arranca con aceleración constante de 2.00 m/s² justo cuando un camión pasa a su lado con velocidad constante de 20.0 m/s. ¿Cuánto tarda la patrulla en alcanzarlo y qué distancia recorre hasta ese momento?',
    datos: [['a', '2.00', 'm/s^2', 'aceleración de la patrulla'], ['v_c', '20.0', 'm/s', 'velocidad del camión']],
    respuestas: [{ etiqueta: 't', valor: 20, unidad: 's', tol: 2 }, { etiqueta: 'd', valor: 400, unidad: 'm', tol: 2 }],
    pistas: ['Escribe la posición de cada vehículo en función del tiempo, con el mismo origen y el mismo instante inicial.', 'Patrulla: $x_p = \\frac{1}{2} a t^2$; camión: $x_c = v_c t$.', 'Iguala las posiciones y descarta la solución $t = 0$.'],
    solucion: {
      razonamiento: ['La patrulla alcanza al camión cuando ambos están en la misma posición en el mismo instante.'],
      ecuaciones: ['\\frac{1}{2} a t^2 = v_c t'],
      sustitucion: ['t = \\frac{2 v_c}{a} = \\frac{2 (20.0)}{2.00} = 20.0 s', 'd = v_c t = 20.0 (20.0) = 400 m'],
      respuesta: 'La alcanza a los 20.0 s, después de recorrer 400 m.'
    }, etiquetas: ['MRUV'], estado: 'publicado'
  },
  {
    id: 'p-proyectil-acantilado', tema: 'plano', nivel: 'intermedio', titulo: 'Proyectil desde un acantilado', diagrama: 'parabolico',
    enunciado: 'Desde lo alto de un acantilado de 20.0 m se lanza una piedra con 15.0 m/s a 35.0° sobre la horizontal. Calcula el tiempo de vuelo y el alcance horizontal hasta que llega al suelo.',
    datos: [['h_0', '20.0', 'm', 'altura del acantilado'], ['v_0', '15.0', 'm/s', 'rapidez inicial'], ['\\theta', '35.0', '°', 'ángulo de lanzamiento'], ['g', '9.81', 'm/s^2', 'aceleración de la gravedad']],
    respuestas: [{ etiqueta: 't', valor: 3.0785, unidad: 's', tol: 2 }, { etiqueta: 'x', valor: 37.83, unidad: 'm', tol: 2 }],
    pistas: ['Descompón la velocidad inicial: $v_{0x} = v_0 cos \\theta$ y $v_{0y} = v_0 sen \\theta$.', 'Plantea $y(t) = h_0 + v_{0y} t - \\frac{1}{2} g t^2 = 0$: es una ecuación cuadrática en $t$.', 'Quédate con la raíz positiva y úsala en $x = v_{0x} t$. No uses $R = v_0^2 sen 2\\theta / g$: el lanzamiento no es desde el suelo.'],
    solucion: {
      razonamiento: ['El movimiento horizontal es uniforme y el vertical es uniformemente variado. La piedra llega al suelo cuando $y = 0$; ese mismo tiempo sirve para el movimiento horizontal.'],
      ecuaciones: ['y = h_0 + v_0 sen \\theta \\, t - \\frac{1}{2} g t^2 = 0', 'x = v_0 cos \\theta \\, t'],
      sustitucion: ['v_{0x} = 15.0 cos 35.0\\deg = 12.29 m/s \\quad v_{0y} = 15.0 sen 35.0\\deg = 8.604 m/s', '4.905 t^2 - 8.604 t - 20.0 = 0 \\to t = \\frac{8.604 + \\sqrt{8.604^2 + 4 (4.905)(20.0)}}{2 (4.905)} = 3.08 s', 'x = 12.29 (3.08) = 37.8 m'],
      respuesta: 'Tiempo de vuelo: 3.08 s. Alcance horizontal: 37.8 m.'
    }, etiquetas: ['parabólico'], estado: 'publicado'
  },
  {
    id: 'p-muro', tema: 'plano', nivel: 'avanzado', titulo: 'Pasar sobre un muro', diagrama: 'muro',
    enunciado: 'Un balón se patea desde el suelo con un ángulo de 45.0°. A 30.0 m de distancia hay un muro de 10.0 m de altura. ¿Cuál es la rapidez inicial mínima para que el balón pase justo por encima del muro?',
    datos: [['\\theta', '45.0', '°', 'ángulo de lanzamiento'], ['x', '30.0', 'm', 'distancia al muro'], ['y', '10.0', 'm', 'altura del muro'], ['g', '9.81', 'm/s^2', 'aceleración de la gravedad']],
    respuestas: [{ etiqueta: 'v_0', valor: 21.011, unidad: 'm/s', tol: 2 }],
    pistas: ['Elimina el tiempo: de $x = v_0 cos \\theta \\, t$ despeja $t$ y sustitúyelo en $y(t)$.', 'Obtendrás la ecuación de la trayectoria: $y = x tan \\theta - \\frac{g x^2}{2 v_0^2 cos^2 \\theta}$.', 'Impón que la trayectoria pase por el borde del muro (30.0 m; 10.0 m) y despeja $v_0$.'],
    solucion: {
      razonamiento: ['La condición mínima es que la trayectoria pase exactamente por el borde superior del muro. La ecuación de la trayectoria relaciona $x$ e $y$ sin el tiempo.'],
      ecuaciones: ['y = x tan \\theta - \\frac{g x^2}{2 v_0^2 cos^2 \\theta}', 'v_0^2 = \\frac{g x^2}{2 cos^2 \\theta (x tan \\theta - y)}'],
      sustitucion: ['v_0^2 = \\frac{9.81 (30.0)^2}{2 (0.500)(30.0 - 10.0)} = 441 \\text{ m}^2/\\text{s}^2', 'v_0 = 21.0 m/s'],
      respuesta: 'La rapidez mínima es 21.0 m/s.'
    }, etiquetas: ['parabólico'], estado: 'publicado'
  },
  {
    id: 'p-caja-friccion', tema: 'newton', nivel: 'básico', titulo: 'Caja jalada sobre el piso', diagrama: 'dcl',
    enunciado: 'Una caja de 5.00 kg se jala con una fuerza horizontal de 30.0 N sobre un piso con coeficiente de fricción cinética 0.200. Calcula la aceleración de la caja.',
    datos: [['m', '5.00', 'kg', 'masa de la caja'], ['F', '30.0', 'N', 'fuerza horizontal'], ['\\mu_k', '0.200', '', 'coeficiente de fricción cinética'], ['g', '9.81', 'm/s^2', 'aceleración de la gravedad']],
    respuestas: [{ etiqueta: 'a', valor: 4.038, unidad: 'm/s^2', tol: 2 }],
    pistas: ['Dibuja el DCL: peso, normal, fuerza aplicada y fricción.', 'En el eje vertical no hay aceleración: $N = m g$.', 'En el eje horizontal: $F - \\mu_k N = m a$.'],
    solucion: {
      razonamiento: ['La caja se mueve, así que actúa la fricción cinética. Como la fuerza es horizontal, la normal equilibra al peso.'],
      ecuaciones: ['N = m g', 'F - \\mu_k N = m a'],
      sustitucion: ['f_k = 0.200 (5.00)(9.81) = 9.81 N', 'a = \\frac{30.0 - 9.81}{5.00} = 4.04 m/s^2'],
      respuesta: 'La aceleración es 4.04 m/s².'
    }, etiquetas: ['fricción'], estado: 'publicado'
  },
  {
    id: 'p-mesa-polea', tema: 'newton', nivel: 'intermedio', titulo: 'Bloques unidos por una polea', diagrama: 'mesa-polea',
    enunciado: 'Un bloque de 4.00 kg está sobre una mesa horizontal lisa y se une, mediante una cuerda que pasa por una polea ideal, a un bloque de 2.00 kg que cuelga. Calcula la aceleración del sistema y la tensión de la cuerda.',
    datos: [['m_1', '4.00', 'kg', 'bloque sobre la mesa'], ['m_2', '2.00', 'kg', 'bloque colgante'], ['g', '9.81', 'm/s^2', 'aceleración de la gravedad']],
    respuestas: [{ etiqueta: 'a', valor: 3.27, unidad: 'm/s^2', tol: 2 }, { etiqueta: 'T', valor: 13.08, unidad: 'N', tol: 2 }],
    pistas: ['Haz un DCL para cada bloque. La tensión es la misma en toda la cuerda.', 'Bloque sobre la mesa: $T = m_1 a$. Bloque colgante: $m_2 g - T = m_2 a$.', 'Suma ambas ecuaciones para eliminar $T$.'],
    solucion: {
      razonamiento: ['Con cuerda y polea ideales, ambos bloques tienen la misma magnitud de aceleración y la tensión es igual en toda la cuerda.'],
      ecuaciones: ['T = m_1 a', 'm_2 g - T = m_2 a', 'a = \\frac{m_2 g}{m_1 + m_2}'],
      sustitucion: ['a = \\frac{2.00 (9.81)}{6.00} = 3.27 m/s^2', 'T = 4.00 (3.27) = 13.1 N'],
      respuesta: '$a = 3.27$ m/s² y $T = 13.1$ N.'
    }, etiquetas: ['poleas'], estado: 'publicado'
  },
  {
    id: 'p-plano-inclinado', tema: 'friccion', nivel: 'intermedio', titulo: 'Bloque en un plano inclinado', diagrama: 'inclinado',
    enunciado: 'Un bloque desliza hacia abajo por un plano inclinado 30.0° respecto a la horizontal. El coeficiente de fricción cinética es 0.250. Calcula la aceleración del bloque.',
    datos: [['\\theta', '30.0', '°', 'inclinación del plano'], ['\\mu_k', '0.250', '', 'coeficiente de fricción cinética'], ['g', '9.81', 'm/s^2', 'aceleración de la gravedad']],
    respuestas: [{ etiqueta: 'a', valor: 2.781, unidad: 'm/s^2', tol: 2 }],
    pistas: ['Usa ejes paralelo y perpendicular al plano.', 'Perpendicular al plano: $N = m g cos \\theta$. La fricción apunta hacia arriba del plano porque el bloque baja.', 'Paralelo al plano: $m g sen \\theta - \\mu_k m g cos \\theta = m a$. La masa se cancela.'],
    solucion: {
      razonamiento: ['El bloque acelera a lo largo del plano, por eso conviene un eje paralelo a él. No hay aceleración perpendicular al plano, así que allí las fuerzas se equilibran.'],
      ecuaciones: ['N = m g cos \\theta', 'm a = m g sen \\theta - \\mu_k m g cos \\theta'],
      sustitucion: ['a = g (sen \\theta - \\mu_k cos \\theta)', 'a = 9.81 (0.500 - 0.250 \\cdot 0.866) = 2.78 m/s^2'],
      respuesta: 'La aceleración es 2.78 m/s², dirigida hacia abajo del plano.'
    }, etiquetas: ['plano inclinado', 'fricción'], estado: 'publicado'
  },
  {
    id: 'p-curva-plana', tema: 'friccion', nivel: 'intermedio', titulo: 'Rapidez máxima en una curva plana', diagrama: 'curva',
    enunciado: 'Un auto toma una curva plana, sin peralte, de 50.0 m de radio. Si el coeficiente de fricción estática entre las llantas y la pista es 0.800, ¿cuál es la rapidez máxima con la que puede tomar la curva sin derrapar?',
    datos: [['r', '50.0', 'm', 'radio de la curva'], ['\\mu_s', '0.800', '', 'coeficiente de fricción estática'], ['g', '9.81', 'm/s^2', 'aceleración de la gravedad']],
    respuestas: [{ etiqueta: 'v_{max}', valor: 19.809, unidad: 'm/s', tol: 2 }],
    pistas: ['¿Qué fuerza apunta hacia el centro de la curva? Es la fricción estática entre llantas y pista.', 'A rapidez máxima, la fricción estática alcanza su valor límite $\\mu_s N$, con $N = m g$.', 'Iguala $\\mu_s m g = m v^2 / r$ y despeja $v$.'],
    solucion: {
      razonamiento: ['La fricción estática es la única fuerza horizontal y actúa como fuerza centrípeta. Las llantas no deslizan respecto a la pista, por eso la fricción es estática y no cinética.'],
      ecuaciones: ['\\mu_s m g = m \\frac{v_{max}^2}{r}', 'v_{max} = \\sqrt{\\mu_s g r}'],
      sustitucion: ['v_{max} = \\sqrt{0.800 (9.81)(50.0)} = \\sqrt{392} = 19.8 m/s'],
      respuesta: '19.8 m/s, unos 71 km/h.'
    }, etiquetas: ['dinámica circular'], estado: 'publicado'
  },
  {
    id: 'p-peralte', tema: 'friccion', nivel: 'avanzado', titulo: 'Curva peraltada con fricción', diagrama: 'peralte',
    enunciado: 'Una curva de 80.0 m de radio tiene un peralte de 15.0°. El coeficiente de fricción estática es 0.400. Calcula la rapidez máxima con que un auto puede tomar la curva sin derrapar hacia afuera.',
    datos: [['r', '80.0', 'm', 'radio de la curva'], ['\\theta', '15.0', '°', 'ángulo de peralte'], ['\\mu_s', '0.400', '', 'coeficiente de fricción estática'], ['g', '9.81', 'm/s^2', 'aceleración de la gravedad']],
    respuestas: [{ etiqueta: 'v_{max}', valor: 24.231, unidad: 'm/s', tol: 2 }],
    pistas: ['A rapidez máxima el auto tiende a deslizar hacia afuera, así que la fricción apunta hacia abajo del peralte.', 'Usa ejes horizontal (hacia el centro) y vertical, no paralelos al plano: la aceleración es horizontal.', 'Vertical: $N cos \\theta - f sen \\theta = m g$. Horizontal: $N sen \\theta + f cos \\theta = m v^2 / r$, con $f = \\mu_s N$.'],
    solucion: {
      razonamiento: ['La aceleración centrípeta es horizontal, por eso conviene descomponer las fuerzas en ejes horizontal y vertical. En el límite, $f = \\mu_s N$ y apunta hacia abajo del peralte.'],
      ecuaciones: ['N (cos \\theta - \\mu_s sen \\theta) = m g', 'N (sen \\theta + \\mu_s cos \\theta) = m \\frac{v^2}{r}', 'v^2 = r g \\frac{sen \\theta + \\mu_s cos \\theta}{cos \\theta - \\mu_s sen \\theta}'],
      sustitucion: ['v^2 = 80.0 (9.81) \\frac{0.2588 + 0.400 (0.9659)}{0.9659 - 0.400 (0.2588)} = 784.8 (0.7481) = 587 \\text{ m}^2/\\text{s}^2', 'v = 24.2 m/s'],
      respuesta: 'La rapidez máxima es 24.2 m/s, unos 87 km/h.'
    }, etiquetas: ['curva peraltada'], estado: 'publicado'
  },
  {
    id: 'p-trabajo-fuerza', tema: 'trabajo', nivel: 'básico', titulo: 'Trabajo de una fuerza inclinada', diagrama: 'trabajo',
    enunciado: 'Se arrastra un baúl 8.00 m sobre el piso tirando de una cuerda con una fuerza de 50.0 N que forma 37.0° con la horizontal. ¿Cuánto trabajo realiza la fuerza de la cuerda?',
    datos: [['F', '50.0', 'N', 'fuerza de la cuerda'], ['d', '8.00', 'm', 'desplazamiento'], ['\\theta', '37.0', '°', 'ángulo entre la fuerza y el desplazamiento']],
    respuestas: [{ etiqueta: 'W', valor: 319.45, unidad: 'J', tol: 2 }],
    pistas: ['Solo la componente de la fuerza paralela al desplazamiento realiza trabajo.', '$W = F d cos \\theta$, con θ el ángulo entre la fuerza y el desplazamiento.'],
    solucion: {
      razonamiento: ['El desplazamiento es horizontal y la fuerza forma 37.0° con él, así que solo su componente horizontal $F cos \\theta$ realiza trabajo.'],
      ecuaciones: ['W = F d cos \\theta'],
      sustitucion: ['W = 50.0 (8.00) cos 37.0\\deg = 400 (0.7986) = 319 J'],
      respuesta: 'La cuerda realiza 319 J de trabajo.'
    }, etiquetas: [], estado: 'publicado'
  },
  {
    id: 'p-caida-energia', tema: 'conservacion', nivel: 'básico', titulo: 'Rapidez al caer', diagrama: '',
    enunciado: 'Una pelota de 2.00 kg se suelta desde 5.00 m de altura. Usando conservación de la energía y despreciando el aire, calcula su rapidez justo antes de tocar el suelo.',
    datos: [['m', '2.00', 'kg', 'masa'], ['h', '5.00', 'm', 'altura inicial'], ['g', '9.81', 'm/s^2', 'aceleración de la gravedad']],
    respuestas: [{ etiqueta: 'v', valor: 9.9045, unidad: 'm/s', tol: 2 }],
    pistas: ['Toma el suelo como nivel de referencia ($U = 0$).', 'Arriba toda la energía es potencial; abajo, toda es cinética.', '$m g h = \\frac{1}{2} m v^2$: ¿qué pasa con la masa?'],
    solucion: {
      razonamiento: ['Solo el peso realiza trabajo, así que la energía mecánica se conserva. La masa se cancela: el dato de 2.00 kg no es necesario.'],
      ecuaciones: ['m g h = \\frac{1}{2} m v^2', 'v = \\sqrt{2 g h}'],
      sustitucion: ['v = \\sqrt{2 (9.81)(5.00)} = \\sqrt{98.1} = 9.90 m/s'],
      respuesta: '9.90 m/s, sin importar la masa.'
    }, etiquetas: [], estado: 'publicado'
  },
  {
    id: 'p-rampa-friccion', tema: 'conservacion', nivel: 'intermedio', titulo: 'Rampa lisa y piso rugoso', diagrama: 'energia',
    enunciado: 'Un bloque de 1.50 kg parte del reposo a 2.00 m de altura en una rampa lisa. Al llegar abajo recorre un piso horizontal con coeficiente de fricción cinética 0.300. ¿Qué distancia recorre en el piso hasta detenerse?',
    datos: [['m', '1.50', 'kg', 'masa'], ['h', '2.00', 'm', 'altura inicial'], ['\\mu_k', '0.300', '', 'coeficiente de fricción cinética del piso'], ['g', '9.81', 'm/s^2', 'aceleración de la gravedad']],
    respuestas: [{ etiqueta: 'd', valor: 6.667, unidad: 'm', tol: 2 }],
    pistas: ['En la rampa no hay fricción: la energía potencial se convierte en cinética.', 'En el piso, la fricción hace un trabajo $-\\mu_k m g d$ hasta que la energía cinética se anula.', 'Plantea el balance entre el punto inicial y el final: $m g h - \\mu_k m g d = 0$.'],
    solucion: {
      razonamiento: ['Conviene un solo balance de energía entre el inicio (reposo, a altura h) y el final (reposo, en el piso). Toda la energía potencial inicial termina disipada por la fricción.'],
      ecuaciones: ['K_i + U_i + W_{nc} = K_f + U_f', '0 + m g h - \\mu_k m g d = 0'],
      sustitucion: ['d = \\frac{h}{\\mu_k} = \\frac{2.00}{0.300} = 6.67 m'],
      respuesta: 'Recorre 6.67 m; el resultado no depende de la masa.'
    }, etiquetas: ['fricción'], estado: 'publicado'
  },
  {
    id: 'p-resorte', tema: 'conservacion', nivel: 'avanzado', titulo: 'Resorte, tramo rugoso y rampa', diagrama: 'resorte',
    enunciado: 'Un resorte de constante 400 N/m está comprimido 0.150 m contra un bloque de 0.500 kg. Al soltarlo, el bloque cruza un tramo horizontal de 0.500 m con coeficiente de fricción cinética 0.200 y luego sube por una rampa lisa. ¿Qué altura máxima alcanza?',
    datos: [['k', '400', 'N/m', 'constante del resorte'], ['x', '0.150', 'm', 'compresión'], ['m', '0.500', 'kg', 'masa del bloque'], ['L', '0.500', 'm', 'longitud del tramo rugoso'], ['\\mu_k', '0.200', '', 'coeficiente de fricción cinética'], ['g', '9.81', 'm/s^2', 'aceleración de la gravedad']],
    respuestas: [{ etiqueta: 'h', valor: 0.8174, unidad: 'm', tol: 2 }],
    pistas: ['La energía inicial está almacenada en el resorte: $U_e = \\frac{1}{2} k x^2$.', 'La fricción solo actúa en el tramo de 0.500 m: disipa $\\mu_k m g L$.', 'Lo que queda se convierte en energía potencial gravitatoria en el punto más alto: $m g h$.'],
    solucion: {
      razonamiento: ['Balance de energía entre la compresión máxima (reposo) y el punto más alto de la rampa (reposo momentáneo).'],
      ecuaciones: ['\\frac{1}{2} k x^2 - \\mu_k m g L = m g h'],
      sustitucion: ['\\frac{1}{2} (400)(0.150)^2 = 4.50 J', '\\mu_k m g L = 0.200 (0.500)(9.81)(0.500) = 0.491 J', 'h = \\frac{4.50 - 0.491}{0.500 (9.81)} = 0.817 m'],
      respuesta: 'La altura máxima es 0.817 m.'
    }, etiquetas: ['resortes'], estado: 'publicado'
  },
  {
    id: 'p-impulso-pelota', tema: 'impulso', nivel: 'básico', titulo: 'Golpe a una pelota', diagrama: 'impulso',
    enunciado: 'Una pelota de béisbol de 0.145 kg llega al bate a 38.0 m/s y sale en sentido opuesto a 45.0 m/s. El contacto dura 1.20 ms. Calcula el módulo del impulso y la fuerza promedio sobre la pelota.',
    datos: [['m', '0.145', 'kg', 'masa de la pelota'], ['v_i', '38.0', 'm/s', 'rapidez de llegada'], ['v_f', '45.0', 'm/s', 'rapidez de salida, en sentido opuesto'], ['\\Delta t', '1.20', 'ms', 'tiempo de contacto']],
    respuestas: [{ etiqueta: 'J', valor: 12.035, unidad: 'N·s', tol: 2 }, { etiqueta: 'F_{prom}', valor: 10029, unidad: 'N', tol: 2 }],
    pistas: ['Elige un sentido positivo: las velocidades antes y después tienen signos opuestos.', '$J = m (v_f - v_i)$: al restar un número negativo, los módulos se suman.', 'La fuerza promedio es $J / \\Delta t$. Convierte 1.20 ms a segundos.'],
    solucion: {
      razonamiento: ['Tomamos positivo el sentido en que sale la pelota. Entonces $v_i = -38.0$ m/s y $v_f = +45.0$ m/s.'],
      ecuaciones: ['J = \\Delta p = m (v_f - v_i)', 'F_{prom} = \\frac{J}{\\Delta t}'],
      sustitucion: ['J = 0.145 (45.0 - (-38.0)) = 0.145 (83.0) = 12.0 N\\cdot s', 'F_{prom} = \\frac{12.0}{1.20 \\times 10^{-3}} = 1.00 \\times 10^4 N'],
      respuesta: 'Impulso: 12.0 N·s. Fuerza promedio: 1.00 × 10⁴ N.'
    }, etiquetas: [], estado: 'publicado'
  },
  {
    id: 'p-choque-inelastico', tema: 'choques', nivel: 'intermedio', titulo: 'Choque de autos que quedan unidos', diagrama: 'choque',
    enunciado: 'Un auto de 1200 kg que viaja a 15.0 m/s choca contra otro de 800 kg detenido y ambos quedan unidos. Calcula la rapidez justo después del choque y la energía cinética disipada.',
    datos: [['m_1', '1200', 'kg', 'auto en movimiento'], ['v_1', '15.0', 'm/s', 'velocidad inicial'], ['m_2', '800', 'kg', 'auto detenido']],
    respuestas: [{ etiqueta: 'v′', valor: 9.0, unidad: 'm/s', tol: 2 }, { etiqueta: '\\Delta K', valor: 54.0, unidad: 'kJ', tol: 2 }],
    pistas: ['Durante el choque las fuerzas externas horizontales son despreciables: se conserva la cantidad de movimiento.', 'Quedan unidos: es un choque perfectamente inelástico, con una sola velocidad final.', 'Compara $\\frac{1}{2} m_1 v_1^2$ con $\\frac{1}{2} (m_1 + m_2) v′^2$.'],
    solucion: {
      razonamiento: ['La cantidad de movimiento se conserva en el choque; la energía cinética no, porque parte se transforma en deformación, calor y sonido.'],
      ecuaciones: ['m_1 v_1 = (m_1 + m_2) v′', '\\Delta K = K_i - K_f'],
      sustitucion: ['v′ = \\frac{1200 (15.0)}{2000} = 9.00 m/s', 'K_i = \\frac{1}{2} (1200)(15.0)^2 = 135 kJ \\quad K_f = \\frac{1}{2} (2000)(9.00)^2 = 81.0 kJ', '$\\Delta K = 54.0$ kJ, el 40.0 % de la energía inicial'],
      respuesta: '$v′ = 9.00$ m/s y se disipan 54.0 kJ.'
    }, etiquetas: [], estado: 'publicado'
  },
  {
    id: 'p-choque-elastico', tema: 'choques', nivel: 'intermedio', titulo: 'Choque elástico frontal', diagrama: 'choque',
    enunciado: 'Un carrito de 2.00 kg que se mueve a 6.00 m/s choca elásticamente con otro de 3.00 kg en reposo. Calcula la velocidad de cada carrito después del choque, tomando como positivo el sentido inicial del primero.',
    datos: [['m_1', '2.00', 'kg', 'carrito 1'], ['v_1', '6.00', 'm/s', 'velocidad inicial del carrito 1'], ['m_2', '3.00', 'kg', 'carrito 2, en reposo']],
    respuestas: [{ etiqueta: 'v_1′', valor: -1.2, unidad: 'm/s', tol: 2 }, { etiqueta: 'v_2′', valor: 4.8, unidad: 'm/s', tol: 2 }],
    pistas: ['Se conservan la cantidad de movimiento y la energía cinética.', 'En un choque elástico frontal la velocidad relativa se invierte: $v_2′ - v_1′ = v_1 - v_2$.', 'Resuelve el sistema junto con $m_1 v_1 = m_1 v_1′ + m_2 v_2′$.'],
    solucion: {
      razonamiento: ['Combinando la conservación de la cantidad de movimiento con la de la energía cinética (o con $e = 1$) se obtienen las expresiones generales para un blanco en reposo.'],
      ecuaciones: ['v_1′ = \\frac{m_1 - m_2}{m_1 + m_2} v_1', 'v_2′ = \\frac{2 m_1}{m_1 + m_2} v_1'],
      sustitucion: ['v_1′ = \\frac{2.00 - 3.00}{5.00} (6.00) = -1.20 m/s', 'v_2′ = \\frac{2 (2.00)}{5.00} (6.00) = 4.80 m/s'],
      respuesta: 'El primer carrito rebota con $v_1′ = -1.20$ m/s y el segundo sale con $v_2′ = 4.80$ m/s.'
    }, etiquetas: [], estado: 'publicado'
  },
  {
    id: 'p-balistico', tema: 'choques', nivel: 'avanzado', titulo: 'Péndulo balístico', diagrama: 'balistico',
    enunciado: 'Una bala de 10.0 g se incrusta en un bloque de 2.00 kg que cuelga de cuerdas. El conjunto sube 0.120 m. Calcula la rapidez de la bala antes del impacto.',
    datos: [['m', '0.0100', 'kg', 'masa de la bala (10.0 g)'], ['M', '2.00', 'kg', 'masa del bloque'], ['h', '0.120', 'm', 'altura que sube el conjunto'], ['g', '9.81', 'm/s^2', 'aceleración de la gravedad']],
    respuestas: [{ etiqueta: 'v', valor: 308.42, unidad: 'm/s', tol: 2 }],
    pistas: ['Divide el problema en dos etapas: el choque y la subida.', 'Choque (perfectamente inelástico): se conserva la cantidad de movimiento, no la energía.', 'Subida: se conserva la energía mecánica, $\\frac{1}{2} (m + M) V^2 = (m + M) g h$.'],
    solucion: {
      razonamiento: ['En el choque la energía no se conserva, pero la cantidad de movimiento sí. Después del choque, durante la subida, solo el peso hace trabajo y la energía mecánica se conserva.'],
      ecuaciones: ['V = \\sqrt{2 g h}', 'm v = (m + M) V'],
      sustitucion: ['V = \\sqrt{2 (9.81)(0.120)} = 1.534 m/s', 'v = \\frac{2.01}{0.0100} (1.534) = 308 m/s'],
      respuesta: 'La bala iba a 308 m/s.'
    }, etiquetas: ['péndulo balístico'], estado: 'publicado'
  },
  {
    id: 'p-rueda', tema: 'rotacion', nivel: 'básico', titulo: 'Rueda que acelera', diagrama: 'rotacion',
    enunciado: 'Una rueda parte del reposo y gira con aceleración angular constante de 3.00 rad/s². Calcula su velocidad angular a los 4.00 s y cuántas vueltas completa en ese tiempo.',
    datos: [['\\alpha', '3.00', 'rad/s^2', 'aceleración angular'], ['t', '4.00', 's', 'tiempo'], ['\\omega_0', '0', 'rad/s', 'parte del reposo']],
    respuestas: [{ etiqueta: '\\omega', valor: 12, unidad: 'rad/s', tol: 2 }, { etiqueta: 'n', valor: 3.8197, unidad: 'vueltas', tol: 2 }],
    pistas: ['Usa las ecuaciones de rotación con α constante, análogas al MRUV.', '$\\omega = \\omega_0 + \\alpha t$ y $\\theta = \\frac{1}{2} \\alpha t^2$ porque parte del reposo.', 'Una vuelta equivale a $2\\pi$ rad.'],
    solucion: {
      razonamiento: ['Con aceleración angular constante y partiendo del reposo, las ecuaciones son las mismas del MRUV con variables angulares.'],
      ecuaciones: ['\\omega = \\omega_0 + \\alpha t', '\\theta = \\theta_0 + \\omega_0 t + \\frac{1}{2} \\alpha t^2'],
      sustitucion: ['\\omega = 3.00 (4.00) = 12.0 rad/s', '\\theta = \\frac{1}{2} (3.00)(4.00)^2 = 24.0 rad', 'n = \\frac{24.0}{2\\pi} = 3.82 \\text{ vueltas}'],
      respuesta: '$\\omega = 12.0$ rad/s y la rueda completa 3.82 vueltas.'
    }, etiquetas: [], estado: 'publicado'
  },
  {
    id: 'p-disco-cuerda', tema: 'torque', nivel: 'intermedio', titulo: 'Disco jalado por una cuerda', diagrama: 'disco',
    enunciado: 'Una cuerda está enrollada en un disco sólido de 4.00 kg y 0.200 m de radio que gira libremente alrededor de su eje. Se jala la cuerda con una fuerza tangencial constante de 10.0 N. Calcula la aceleración angular del disco.',
    datos: [['M', '4.00', 'kg', 'masa del disco'], ['R', '0.200', 'm', 'radio del disco'], ['F', '10.0', 'N', 'fuerza tangencial']],
    respuestas: [{ etiqueta: '\\alpha', valor: 25, unidad: 'rad/s^2', tol: 2 }],
    pistas: ['El torque de la fuerza es $\\tau = F R$, pues actúa tangente al borde.', 'El momento de inercia de un disco sólido es $\\frac{1}{2} M R^2$.', 'Despeja α de $\\tau = I \\alpha$.'],
    solucion: {
      razonamiento: ['La fuerza es tangencial, así que su brazo de palanca es el radio. La segunda ley de la rotación relaciona el torque con la aceleración angular.'],
      ecuaciones: ['\\tau = F R', 'I = \\frac{1}{2} M R^2', '\\alpha = \\frac{\\tau}{I}'],
      sustitucion: ['\\tau = 10.0 (0.200) = 2.00 N\\cdot m', 'I = \\frac{1}{2} (4.00)(0.200)^2 = 0.0800 \\text{ kg·m}^2', '\\alpha = \\frac{2.00}{0.0800} = 25.0 rad/s^2'],
      respuesta: '$\\alpha = 25.0$ rad/s².'
    }, etiquetas: [], estado: 'publicado'
  },
  {
    id: 'p-polea-masa', tema: 'torque', nivel: 'avanzado', titulo: 'Bloque colgado de una polea con masa', diagrama: 'polea',
    enunciado: 'Un bloque de 2.00 kg cuelga de una cuerda enrollada en una polea que es un disco sólido de 3.00 kg y 0.100 m de radio. La polea gira sin fricción. Calcula la aceleración del bloque y la tensión de la cuerda.',
    datos: [['m', '2.00', 'kg', 'masa del bloque'], ['M', '3.00', 'kg', 'masa de la polea'], ['R', '0.100', 'm', 'radio de la polea'], ['g', '9.81', 'm/s^2', 'aceleración de la gravedad']],
    respuestas: [{ etiqueta: 'a', valor: 5.6057, unidad: 'm/s^2', tol: 2 }, { etiqueta: 'T', valor: 8.4086, unidad: 'N', tol: 2 }],
    pistas: ['Plantea la segunda ley para el bloque (traslación) y para la polea (rotación).', 'Bloque: $m g - T = m a$. Polea: $T R = I \\alpha$, con $\\alpha = a / R$.', 'Con $I = \\frac{1}{2} M R^2$ se obtiene $T = \\frac{1}{2} M a$: el radio se cancela.'],
    solucion: {
      razonamiento: ['La polea tiene masa, así que necesita un torque neto para acelerar: por eso la tensión es menor que el peso del bloque. La cuerda no desliza, de modo que $a = \\alpha R$.'],
      ecuaciones: ['m g - T = m a', 'T R = \\frac{1}{2} M R^2 \\frac{a}{R}', 'a = \\frac{m g}{m + M/2}'],
      sustitucion: ['a = \\frac{2.00 (9.81)}{2.00 + 1.50} = 5.61 m/s^2', 'T = \\frac{1}{2} (3.00)(5.61) = 8.41 N'],
      respuesta: '$a = 5.61$ m/s² y $T = 8.41$ N.'
    }, etiquetas: ['polea con masa'], estado: 'publicado'
  },
];
