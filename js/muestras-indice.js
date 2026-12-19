// Generado por herramientas/generar_pdfs_demo.py. No editar a mano.
window.MUESTRAS_PDF = {
 "libro-apuntes-demo.pdf": {
  "titulo": "Apuntes de Física 1 (libro de ejemplo)",
  "autor": "Equipo docente de Física 1 (documento de ejemplo)",
  "paginas": 28,
  "capitulos": [
   {
    "titulo": "Capítulo 1. Magnitudes y vectores",
    "inicio": 5,
    "fin": 8,
    "impresoInicio": "1",
    "impresoFin": "4"
   },
   {
    "titulo": "Capítulo 2. Cinemática",
    "inicio": 9,
    "fin": 13,
    "impresoInicio": "5",
    "impresoFin": "9"
   },
   {
    "titulo": "Capítulo 3. Dinámica de la partícula",
    "inicio": 14,
    "fin": 18,
    "impresoInicio": "10",
    "impresoFin": "14"
   },
   {
    "titulo": "Capítulo 4. Trabajo y energía",
    "inicio": 19,
    "fin": 22,
    "impresoInicio": "15",
    "impresoFin": "18"
   },
   {
    "titulo": "Capítulo 5. Cantidad de movimiento",
    "inicio": 23,
    "fin": 25,
    "impresoInicio": "19",
    "impresoFin": "21"
   },
   {
    "titulo": "Capítulo 6. Rotación del cuerpo rígido",
    "inicio": 26,
    "fin": 28,
    "impresoInicio": "22",
    "impresoFin": "24"
   }
  ],
  "texto": [
   "Apuntes de Física 1 (libro de ejemplo) Documento de ejemplo para probar la biblioteca y la detección de capítulos. Equipo docente de Física 1 (documento de ejemplo) Versión de prueba, 2026",
   "Nota sobre este archivo Este archivo fue generado automáticamente para demostrar la biblioteca del curso. Sus contenidos son un resumen breve y no reemplazan la bibliografía oficial del curso. Tiene marcadores (outline) y etiquetas de página: las páginas preliminares se numeran i, ii, iii, iv y el cuerpo empieza en la página 1. ii",
   "Índice Capítulo 1. Magnitudes y vectores 1 Capítulo 2. Cinemática 5 Capítulo 3. Dinámica de la partícula 10 Capítulo 4. Trabajo y energía 15 Capítulo 5. Cantidad de movimiento 19 Capítulo 6. Rotación del cuerpo rígido 22 iii",
   "Prefacio Estos apuntes reúnen las ideas centrales de cada unidad del curso: definiciones, fórmulas con sus unidades, un ejemplo resuelto y ejercicios propuestos. Se recomienda leer cada capítulo junto con las simulaciones y el banco de problemas de la página del curso. iv",
   "Apuntes de Física 1 (libro de ejemplo) Capítulo 1. Magnitudes y vectores Las magnitudes físicas se expresan con un número y una unidad. En el Sistema Internacional (SI) las unidades base de la mecánica son el metro (m), el kilogramo (kg) y el segundo (s). Toda ecuación física debe ser dimensionalmente homogénea: cada término tiene las mismas dimensiones. 1.1 Magnitudes escalares y vectoriales Una magnitud escalar queda definida por su valor y su unidad (masa, tiempo, energía). Una magnitud vectorial requiere además dirección y sentido (desplazamiento, velocidad, fuerza). A = Ax i + Ay j + Az k |A| = (Ax² + Ay² + Az²)^½ 1",
   "Apuntes de Física 1 (libro de ejemplo) 1.2 Componentes rectangulares Si un vector de módulo A forma un ángulo theta con el eje +x, sus componentes son: Ax = A·cos(theta)        Ay = A·sen(theta) Para sumar vectores se suman componente a componente. El módulo y la dirección del resultado se obtienen con el teorema de Pitágoras y la función arcotangente, revisando siempre el cuadrante. Ejemplo resuelto Un vector de 12.0 m forma 30.0° con +x. Sus componentes son Ax = 12.0·cos 30.0° = 10.4 m y Ay = 12.0·sen 30.0° = 6.00 m. 2",
   "Apuntes de Física 1 (libro de ejemplo) 1.3 Producto escalar y producto vectorial A·B = AxBx + AyBy + AzBz = |A||B| cos(phi) A×B = (AyBz - AzBy) i + (AzBx - AxBz) j + (AxBy - AyBx) k |A×B| = |A||B| sen(phi) El producto escalar mide cuánto de un vector apunta en la dirección del otro y es cero si son perpendiculares. El producto vectorial es perpendicular a ambos vectores y su módulo es el área del paralelogramo que forman. 3",
   "Apuntes de Física 1 (libro de ejemplo) Ejercicios propuestos 1. Halle las componentes de un vector de 25.0 N que forma 120° con el eje +x. 2. Dados A = 3i + 4j - 2k y B = -i + 2j + 5k (en m), calcule A·B y el ángulo entre ellos. 3. Con los mismos vectores, calcule A×B y el área del paralelogramo que forman. 4. Verifique la homogeneidad dimensional de x = x0 + v0·t + ½·a·t². 4",
   "Apuntes de Física 1 (libro de ejemplo) Capítulo 2. Cinemática La cinemática describe el movimiento sin considerar sus causas. Se definen la posición x(t), la velocidad v = dx/dt y la aceleración a = dv/dt. 2.1 Movimiento rectilíneo uniformemente variado v = v0 + a·t x = x0 + v0·t + ½·a·t² v² = v0² + 2·a·(x - x0) 5",
   "Apuntes de Física 1 (libro de ejemplo) 2.2 Interpretación gráfica La pendiente de la gráfica x-t es la velocidad; la pendiente de la gráfica v-t es la aceleración. El área bajo la gráfica v-t entre dos instantes es el desplazamiento en ese intervalo. 2.3 Caída libre Cerca de la superficie terrestre y sin resistencia del aire, todo cuerpo cae con aceleración constante g = 9.81 m/s² dirigida hacia abajo. 6",
   "Apuntes de Física 1 (libro de ejemplo) 2.4 Movimiento parabólico El movimiento de un proyectil se descompone en un movimiento uniforme en x y un movimiento uniformemente variado en y. x = v0·cos(theta)·t y = h0 + v0·sen(theta)·t - ½·g·t² Con h0 = 0, el alcance es R = v0²·sen(2·theta)/g y es máximo para theta = 45°. 7",
   "Apuntes de Física 1 (libro de ejemplo) 2.5 Movimiento circular En un movimiento circular de radio r con rapidez v, la aceleración centrípeta tiene módulo ac = v²/r y apunta hacia el centro. Ejemplo resuelto Se lanza un proyectil desde un acantilado de 20.0 m con 15.0 m/s a 35.0° sobre la horizontal. Resolviendo y(t) = 0 se obtiene t = 3.08 s y un alcance horizontal de 37.8 m. 8",
   "Apuntes de Física 1 (libro de ejemplo) Ejercicios propuestos 1. Un auto pasa de 5.0 m/s a 25 m/s en 8.0 s. Halle su aceleración y la distancia recorrida. 2. Una piedra soltada desde un puente tarda 2.40 s en llegar al agua. ¿Cuál es la altura del puente? 3. ¿Con qué rapidez mínima debe lanzarse un balón a 45° para pasar sobre un muro de 10 m de altura situado a 30 m? 4. El borde de una rueda de 0.50 m de radio se mueve a 3.0 m/s. Halle su aceleración centrípeta. 9",
   "Apuntes de Física 1 (libro de ejemplo) Capítulo 3. Dinámica de la partícula La dinámica relaciona el movimiento con las fuerzas que lo producen. Las leyes de Newton son válidas en sistemas de referencia inerciales. 3.1 Leyes de Newton Primera ley: si la fuerza neta es cero, la velocidad es constante. Segunda ley: la suma de fuerzas es igual a m·a. Tercera ley: las fuerzas de interacción son iguales en módulo, opuestas en sentido y actúan sobre cuerpos distintos. 10",
   "Apuntes de Física 1 (libro de ejemplo) 3.2 Diagrama de cuerpo libre Antes de aplicar la segunda ley se aísla el cuerpo y se dibujan todas las fuerzas externas: peso, normal, tensiones, fricción y fuerzas aplicadas. Se elige un sistema de ejes y se escribe una ecuación por eje. 11",
   "Apuntes de Física 1 (libro de ejemplo) 3.3 Fricción fs <= µs·N          fk = µk·N La fricción estática se ajusta hasta un valor máximo µs·N; si la fuerza aplicada lo supera, el cuerpo se mueve y actúa la fricción cinética µk·N, normalmente menor. 12",
   "Apuntes de Física 1 (libro de ejemplo) 3.4 Dinámica del movimiento circular La fuerza neta hacia el centro produce la aceleración centrípeta: suma de fuerzas radiales = m·v²/r. En una curva peraltada sin fricción se cumple tan(theta) = v²/(r·g). Ejemplo resuelto Un bloque desliza por un plano inclinado de 30° con µk = 0.25. Su aceleración es a = g·(sen 30° - µk·cos 30°) = 2.78 m/s². 13",
   "Apuntes de Física 1 (libro de ejemplo) Ejercicios propuestos 1. Una caja de 5.0 kg es jalada con 30 N horizontalmente sobre un piso con µk = 0.20. Halle su aceleración. 2. Un bloque de 4.0 kg sobre una mesa lisa está unido mediante una polea a un bloque colgante de 2.0 kg. Halle la aceleración y la tensión. 3. Halle la rapidez máxima en una curva peraltada de 80 m de radio, 15° de peralte y µs = 0.40. 14",
   "Apuntes de Física 1 (libro de ejemplo) Capítulo 4. Trabajo y energía El trabajo de una fuerza constante es W = F·d·cos(theta), donde theta es el ángulo entre la fuerza y el desplazamiento. Se mide en joules (1 J = 1 N·m). 4.1 Teorema trabajo-energía W_neto = K_f - K_i        K = ½·m·v² 15",
   "Apuntes de Física 1 (libro de ejemplo) 4.2 Energía potencial U_g = m·g·y          U_e = ½·k·x² Las fuerzas conservativas (peso, fuerza elástica) tienen una energía potencial asociada. Si solo ellas realizan trabajo, la energía mecánica E = K + U se conserva. 16",
   "Apuntes de Física 1 (libro de ejemplo) 4.3 Fuerzas no conservativas y potencia K_i + U_i + W_nc = K_f + U_f La fricción convierte energía mecánica en energía térmica. La potencia es la rapidez con que se realiza trabajo, P = W/t = F·v, y se mide en watts (W). 17",
   "Apuntes de Física 1 (libro de ejemplo) Ejemplo resuelto Un bloque baja por una rampa lisa desde 2.0 m y luego recorre una superficie horizontal con µk = 0.30. Se detiene tras d = h/µk = 6.67 m, sin importar su masa. Ejercicios propuestos 1. Calcule el trabajo de una fuerza de 50 N que forma 37° con un desplazamiento de 8.0 m. 2. Un resorte (k = 400 N/m) comprimido 0.15 m lanza un bloque de 0.50 kg que cruza 0.50 m con µk = 0.20 y sube por una rampa lisa. Halle la altura máxima. 18",
   "Apuntes de Física 1 (libro de ejemplo) Capítulo 5. Cantidad de movimiento La cantidad de movimiento lineal es p = m·v. El impulso de una fuerza durante un contacto es igual al cambio de cantidad de movimiento: J = F_prom·t = p_f - p_i. 5.1 Conservación Si la fuerza externa neta sobre un sistema es cero, su cantidad de movimiento total se conserva. 19",
   "Apuntes de Física 1 (libro de ejemplo) 5.2 Choques En todo choque aislado se conserva la cantidad de movimiento. En un choque elástico también se conserva la energía cinética; en uno perfectamente inelástico los cuerpos quedan unidos. El coeficiente de restitución vale 1 en choques elásticos y 0 en perfectamente inelásticos. 20",
   "Apuntes de Física 1 (libro de ejemplo) 5.3 Centro de masa x_cm = (m1·x1 + m2·x2 + ...)/(m1 + m2 + ...) Ejercicios propuestos 1. Un auto de 1200 kg a 15 m/s choca con otro de 800 kg en reposo y quedan unidos. Halle la rapidez final y la energía disipada. 2. Una bala de 10 g se incrusta en un bloque de 2.0 kg que sube 0.12 m. Halle la rapidez de la bala. 21",
   "Apuntes de Física 1 (libro de ejemplo) Capítulo 6. Rotación del cuerpo rígido La rotación alrededor de un eje fijo se describe con la posición angular theta, la velocidad angular omega y la aceleración angular alfa. Con alfa constante, las ecuaciones son análogas a las del MRUV. omega = omega0 + alfa·t       theta = theta0 + omega0·t + ½·alfa·t² v = omega·r          a_t = alfa·r 22",
   "Apuntes de Física 1 (libro de ejemplo) 6.1 Momento de inercia y torque I = suma de m_i·r_i²          disco sólido: I = ½·M·R² tau = r·F·sen(phi)          suma de torques = I·alfa El torque mide la capacidad de una fuerza para producir rotación. Depende de la fuerza, de la distancia al eje y del ángulo entre ambos. 23",
   "Apuntes de Física 1 (libro de ejemplo) 6.2 Energía y momento angular K_rot = ½·I·omega²          L = I·omega Ejercicios propuestos 1. Una rueda parte del reposo con alfa = 3.0 rad/s². Halle omega y el número de vueltas tras 4.0 s. 2. Un bloque de 2.0 kg cuelga de una cuerda enrollada en una polea (disco sólido de 3.0 kg y 0.10 m de radio). Halle la aceleración del bloque y la tensión. 24"
  ]
 },
 "guia-laboratorio-demo.pdf": {
  "titulo": "Guía de laboratorio de Física 1 (ejemplo sin marcadores)",
  "autor": "Equipo docente de Física 1 (documento de ejemplo)",
  "paginas": 8,
  "texto": [
   "Guía de laboratorio Física 1 - ejemplo sin marcadores ni etiquetas de página Equipo docente de Física 1 (documento de ejemplo)",
   "Contenido Capítulo 1. Medición e incertidumbre 1 Capítulo 2. Movimiento rectilíneo en riel de aire 3 Capítulo 3. Segunda ley de Newton 5",
   "Capítulo 1. Medición e incertidumbre Toda medición tiene una incertidumbre. Reporte el resultado como x = x_mejor ± dx con el número de cifras significativas que permita el instrumento. incertidumbre relativa = dx / x_mejor 1",
   "Procedimiento 1. Mida cinco veces el diámetro de un cilindro con el vernier. 2. Calcule el promedio y la desviación estándar. 3. Exprese el volumen con su incertidumbre propagada. 2",
   "Capítulo 2. Movimiento rectilíneo en riel de aire Con un deslizador sobre un riel de aire inclinado se registran posiciones y tiempos para obtener la aceleración a partir de la gráfica x-t. x = x0 + v0·t + ½·a·t² 3",
   "Análisis Ajuste una parábola a los datos x-t y compare la aceleración obtenida con g·sen(theta). 4",
   "Capítulo 3. Segunda ley de Newton Un carrito unido a una masa colgante mediante una polea permite verificar que la aceleración es proporcional a la fuerza neta e inversamente proporcional a la masa total. a = m2·g / (m1 + m2) 5",
   "Preguntas 1. ¿Qué supuestos del modelo no se cumplen exactamente en el laboratorio? 2. ¿Cómo afecta la masa de la polea al resultado? 6"
  ]
 },
 "formulario-demo.pdf": {
  "titulo": "Formulario de Física 1 (ejemplo)",
  "autor": "Equipo docente de Física 1 (documento de ejemplo)",
  "paginas": 2,
  "texto": [
   "Formulario de Física 1 (ejemplo) Cinemática v = v0 + a·t          x = x0 + v0·t + ½·a·t²          v² = v0² + 2·a·Dx Proyectil: x = v0·cos(theta)·t     y = h0 + v0·sen(theta)·t - ½·g·t² Circular: ac = v²/r Dinámica suma F = m·a          fk = µk·N          fs <= µs·N Constantes g = 9.81 m/s² (valor usado en los problemas del curso) 1",
   "Trabajo y energía W = F·d·cos(theta)     K = ½·m·v²     U_g = m·g·y     U_e = ½·k·x² K_i + U_i + W_nc = K_f + U_f          P = W/t = F·v Cantidad de movimiento p = m·v          J = F_prom·t = p_f - p_i Rotación omega = omega0 + alfa·t     v = omega·r     I_disco = ½·M·R² suma tau = I·alfa     K_rot = ½·I·omega²     L = I·omega 2"
  ]
 },
 "pc1-enunciado-demo.pdf": {
  "titulo": "Práctica calificada 1 (ejemplo) - enunciado",
  "autor": "Equipo docente de Física 1 (documento de ejemplo)",
  "paginas": 1,
  "texto": [
   "Práctica calificada 1 (ejemplo) Duración: 110 minutos. Sin apuntes. Use g = 9.81 m/s². Documento de ejemplo. 1. Un vector A de 12.0 m forma 30.0° con el eje +x. Halle sus componentes Ax y Ay. (4 puntos) 2. Se lanza un proyectil desde un acantilado de 20.0 m de altura con 15.0 m/s a 35.0° sobre la horizontal. Halle el tiempo de vuelo y el alcance horizontal. (8 puntos) 3. Un auto acelera uniformemente de 5.0 m/s a 25 m/s en 8.0 s. Halle su aceleración y la distancia recorrida. (8 puntos) Enunciado"
  ]
 },
 "pc1-solucion-demo.pdf": {
  "titulo": "Práctica calificada 1 (ejemplo) - solución",
  "autor": "Equipo docente de Física 1 (documento de ejemplo)",
  "paginas": 1,
  "texto": [
   "Solución - Práctica calificada 1 (ejemplo) Resultados redondeados a tres cifras significativas. Documento de ejemplo. 1. Ax = 12.0·cos 30.0° = 10.4 m ;  Ay = 12.0·sen 30.0° = 6.00 m. 2. vx = 12.29 m/s ; vy0 = 8.604 m/s. De 0 = 20.0 + 8.604·t - 4.905·t² se obtiene t = 3.08 s (raíz positiva). Alcance x = 12.29·3.08 = 37.8 m. 3. a = (25 - 5.0)/8.0 = 2.5 m/s² ;  d = (5.0 + 25)/2 · 8.0 = 120 m. Solución"
  ]
 },
 "pc2-enunciado-demo.pdf": {
  "titulo": "Práctica calificada 2 (ejemplo) - enunciado",
  "autor": "Equipo docente de Física 1 (documento de ejemplo)",
  "paginas": 1,
  "texto": [
   "Práctica calificada 2 (ejemplo) Duración: 110 minutos. Sin apuntes. Use g = 9.81 m/s². Documento de ejemplo. 1. Un bloque desliza hacia abajo por un plano inclinado de 30° con µk = 0.25. Halle su aceleración. (6 puntos) 2. Un bloque de 4.0 kg sobre una mesa lisa está unido por una cuerda que pasa por una polea ideal a un bloque colgante de 2.0 kg. Halle la aceleración y la tensión. (7 puntos) 3. Un bloque parte del reposo a 2.0 m de altura en una rampa lisa y luego recorre un piso horizontal con µk = 0.30. ¿Qué distancia recorre en el piso hasta detenerse? (7 puntos) Enunciado"
  ]
 },
 "pc2-solucion-demo.pdf": {
  "titulo": "Práctica calificada 2 (ejemplo) - solución",
  "autor": "Equipo docente de Física 1 (documento de ejemplo)",
  "paginas": 1,
  "texto": [
   "Solución - Práctica calificada 2 (ejemplo) Resultados redondeados a tres cifras significativas. Documento de ejemplo. 1. a = g·(sen 30° - µk·cos 30°) = 9.81·(0.500 - 0.217) = 2.78 m/s². 2. a = m2·g/(m1 + m2) = 2.0·9.81/6.0 = 3.27 m/s² ;  T = m1·a = 13.1 N. 3. m·g·h = µk·m·g·d  =>  d = h/µk = 2.0/0.30 = 6.67 m. Solución"
  ]
 },
 "ep-enunciado-demo.pdf": {
  "titulo": "Examen parcial (ejemplo) - enunciado",
  "autor": "Equipo docente de Física 1 (documento de ejemplo)",
  "paginas": 1,
  "texto": [
   "Examen parcial (ejemplo) Duración: 110 minutos. Sin apuntes. Use g = 9.81 m/s². Documento de ejemplo. 1. Dados A = 3i + 4j - 2k y B = -i + 2j + 5k (en m), halle A·B, el ángulo entre ellos y el área del paralelogramo que forman. (6 puntos) 2. Halle la rapidez máxima con que un auto puede tomar una curva peraltada de 80 m de radio, peralte de 15° y µs = 0.40. (7 puntos) 3. Un resorte (k = 400 N/m) comprimido 0.15 m lanza un bloque de 0.50 kg que cruza un tramo de 0.50 m con µk = 0.20 y luego sube por una rampa lisa. Halle la altura máxima. (7 puntos) Enunciado"
  ]
 },
 "ep-solucion-demo.pdf": {
  "titulo": "Examen parcial (ejemplo) - solución",
  "autor": "Equipo docente de Física 1 (documento de ejemplo)",
  "paginas": 1,
  "texto": [
   "Solución - Examen parcial (ejemplo) Resultados redondeados a tres cifras significativas. Documento de ejemplo. 1. A·B = -5 m² ;  cos(phi) = -5/(5.385·5.477) => phi = 99.8° ;  |A×B| = |(24, -13, 10)| = 29.1 m². 2. v² = r·g·(sen 15° + µs·cos 15°)/(cos 15° - µs·sen 15°) = 587 m²/s²  =>  v = 24.2 m/s. 3. ½·k·x² = 4.50 J ; pérdida por fricción = 0.491 J ; h = 4.01 J / (0.50·9.81) = 0.817 m. Solución"
  ]
 },
 "ef-enunciado-demo.pdf": {
  "titulo": "Examen final (ejemplo) - enunciado",
  "autor": "Equipo docente de Física 1 (documento de ejemplo)",
  "paginas": 1,
  "texto": [
   "Examen final (ejemplo) Duración: 110 minutos. Sin apuntes. Use g = 9.81 m/s². Documento de ejemplo. 1. Una bala de 10 g se incrusta en un bloque de 2.0 kg suspendido que sube 0.12 m. Halle la rapidez de la bala. (7 puntos) 2. Un bloque de 2.0 kg cuelga de una cuerda enrollada en una polea que es un disco sólido de 3.0 kg y 0.10 m de radio. Halle la aceleración del bloque y la tensión. (7 puntos) 3. Un auto de 1200 kg a 15 m/s choca con otro de 800 kg en reposo y quedan unidos. Halle la rapidez final y la energía cinética disipada. (6 puntos) Enunciado"
  ]
 },
 "ef-solucion-demo.pdf": {
  "titulo": "Examen final (ejemplo) - solución",
  "autor": "Equipo docente de Física 1 (documento de ejemplo)",
  "paginas": 1,
  "texto": [
   "Solución - Examen final (ejemplo) Resultados redondeados a tres cifras significativas. Documento de ejemplo. 1. V = (2·9.81·0.12)^½ = 1.53 m/s ;  v = (2.010/0.010)·1.53 = 308 m/s. 2. a = m·g/(m + M/2) = 19.62/3.5 = 5.61 m/s² ;  T = m·(g - a) = 8.41 N. 3. v = 1200·15/2000 = 9.0 m/s ;  energía disipada = 135 kJ - 81 kJ = 54 kJ (40 %). Solución"
  ]
 }
};
