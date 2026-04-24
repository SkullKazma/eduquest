var MATEMATICAS_KNOWLEDGE = [

  // ── NÚMEROS Y POTENCIAS ──────────────────────────────────────────
  {id:'conjuntos_numericos',cat:'numeros',title:'Conjuntos Numéricos',icon:'🔢',content:'Los números se organizan en conjuntos anidados, cada uno más amplio que el anterior:\n\n▸ Naturales (ℕ): 1, 2, 3, 4… Los usamos para contar. (Según la convención, el 0 a veces se incluye).\n▸ Enteros (ℤ): incluyen los naturales, el cero y los negativos: …-2, -1, 0, 1, 2…\n▸ Racionales (ℚ): todos los que se pueden expresar como fracción p/q donde p y q son enteros y q ≠ 0. Incluyen los decimales finitos (0,5) y los periódicos (0,333…).\n▸ Irracionales: no se pueden expresar como fracción; su decimal es infinito y no periódico. Ej: √2, π, e.\n▸ Reales (ℝ): la unión de racionales e irracionales. Corresponde a todos los puntos de la recta numérica.\n\nCada conjunto está contenido en el siguiente: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ.',
    links:[
      {label:'🔢 Número real — Wikipedia', url:'https://es.wikipedia.org/wiki/N%C3%BAmero_real'},
      {label:'📊 Número racional — Wikipedia', url:'https://es.wikipedia.org/wiki/N%C3%BAmero_racional'},
      {label:'∞ Número irracional — Wikipedia', url:'https://es.wikipedia.org/wiki/N%C3%BAmero_irracional'},
    ]},
  {id:'potencias',cat:'numeros',title:'Potencias y Exponentes',icon:'⬆️',content:'Una potencia aⁿ indica que la base (a) se multiplica por sí misma n veces (n es el exponente).\n\nPropiedades de las potencias (base real, exponentes enteros):\n▸ Producto de potencias de igual base: aᵐ · aⁿ = aᵐ⁺ⁿ (se suman los exponentes).\n▸ Cociente de potencias de igual base: aᵐ / aⁿ = aᵐ⁻ⁿ (se restan los exponentes).\n▸ Potencia de una potencia: (aᵐ)ⁿ = aᵐⁿ (se multiplican los exponentes).\n▸ Exponente cero: a⁰ = 1 (para a ≠ 0).\n▸ Exponente negativo: a⁻ⁿ = 1/aⁿ (es el recíproco).\n▸ Exponente fraccionario: a^(1/n) = ⁿ√a (es una raíz).\n\nLa notación científica expresa números muy grandes o muy pequeños como a × 10ⁿ donde 1 ≤ a < 10. Ej: 6.022 × 10²³.',
    links:[
      {label:'⬆️ Potencia matemática — Wikipedia', url:'https://es.wikipedia.org/wiki/Potenciaci%C3%B3n'},
      {label:'🔬 Notación científica — Wikipedia', url:'https://es.wikipedia.org/wiki/Notaci%C3%B3n_cient%C3%ADfica'},
    ]},
  {id:'jerarquia',cat:'numeros',title:'Jerarquía de Operaciones',icon:'📋',content:'Cuando una expresión tiene varias operaciones, existe un orden estricto para resolverlas correctamente:\n\n1. Paréntesis (y corchetes y llaves): se resuelven primero, de adentro hacia afuera.\n2. Potencias y raíces: se calculan después de vaciar los paréntesis.\n3. Multiplicación y división: se resuelven de izquierda a derecha.\n4. Suma y resta: se resuelven de izquierda a derecha.\n\nEjemplo: 2 + 3 × 4² = 2 + 3 × 16 = 2 + 48 = 50 (primero la potencia, luego la multiplicación, finalmente la suma).\n\nSin esta jerarquía, el mismo enunciado podría tener múltiples resultados diferentes. La jerarquía fue acordada internacionalmente para que las expresiones matemáticas tengan un único valor.',
    links:[
      {label:'📋 Orden de las operaciones — Wikipedia', url:'https://es.wikipedia.org/wiki/Orden_de_las_operaciones'},
    ]},

  // ── ÁLGEBRA Y ECUACIONES ─────────────────────────────────────────
  {id:'algebra_intro',cat:'algebra',title:'Variables y Expresiones Algebraicas',icon:'🔣',content:'El álgebra es la rama de las matemáticas que usa letras (variables) para representar cantidades desconocidas o generales. Una variable puede tomar distintos valores.\n\nTérminos y expresiones:\n▸ Monomio: un solo término (ej: 3x², −7ab).\n▸ Polinomio: suma de monomios (ej: 2x² + 3x − 5).\n▸ El grado de un polinomio es el mayor exponente de la variable.\n\nProductos notables son factorizaciones algebraicas de uso frecuente que conviene memorizar:\n▸ Cuadrado de una suma: (a + b)² = a² + 2ab + b².\n▸ Cuadrado de una diferencia: (a − b)² = a² − 2ab + b².\n▸ Diferencia de cuadrados: (a + b)(a − b) = a² − b².\n\nFactorizar (descomponer en factores) un polinomio es el proceso inverso: hallar qué expresiones multiplicadas dan el polinomio.',
    links:[
      {label:'🔣 Álgebra — Wikipedia', url:'https://es.wikipedia.org/wiki/%C3%81lgebra'},
      {label:'📐 Producto notable — Wikipedia', url:'https://es.wikipedia.org/wiki/Productos_notables'},
    ]},
  {id:'ecuaciones',cat:'algebra',title:'Ecuaciones e Inecuaciones',icon:'⚖️',content:'Una ecuación es una igualdad que contiene una o más incógnitas. Resolver una ecuación significa encontrar el valor de la incógnita que hace verdadera la igualdad.\n\nTipos de ecuaciones:\n▸ Ecuación de primer grado (lineal): la incógnita aparece con exponente 1. Ej: 2x + 3 = 7 → x = 2.\n▸ Ecuación de segundo grado (cuadrática): la incógnita aparece al cuadrado. Se resuelve por factorización, completando el cuadrado o con la fórmula cuadrática: x = (−b ± √(b²−4ac)) / 2a.\n\nUna inecuación es una desigualdad con incógnita: ej. 2x + 1 > 7. Su solución es un conjunto de valores (un intervalo), no un valor único.\n\nPrincipios para resolver ecuaciones: lo que se hace a un lado de la igualdad también se hace al otro. Al multiplicar o dividir por un número negativo, el signo de la desigualdad cambia de dirección.',
    links:[
      {label:'⚖️ Ecuación — Wikipedia', url:'https://es.wikipedia.org/wiki/Ecuaci%C3%B3n'},
      {label:'🔢 Ecuación cuadrática — Wikipedia', url:'https://es.wikipedia.org/wiki/Ecuaci%C3%B3n_de_segundo_grado'},
    ]},
  {id:'sistemas',cat:'algebra',title:'Sistemas de Ecuaciones',icon:'🔗',content:'Un sistema de ecuaciones es un conjunto de dos o más ecuaciones que comparten las mismas incógnitas. La solución es el par (o conjunto) de valores que satisface todas las ecuaciones a la vez.\n\nMétodos de resolución de sistemas 2×2:\n▸ Sustitución: se despeja una incógnita de una ecuación y se reemplaza en la otra.\n▸ Eliminación (o igualación): se suman o restan las ecuaciones para eliminar una incógnita.\n▸ Gráfico: cada ecuación lineal es una recta; la solución es el punto de intersección.\n\nInterpretación geométrica:\n▸ Un punto de intersección: el sistema tiene solución única.\n▸ Rectas paralelas (sin intersección): sistema sin solución (incompatible).\n▸ Rectas coincidentes: infinitas soluciones (sistema compatible indeterminado).',
    links:[
      {label:'🔗 Sistema de ecuaciones — Wikipedia', url:'https://es.wikipedia.org/wiki/Sistema_de_ecuaciones_lineales'},
      {label:'📐 Método de sustitución — Wikipedia', url:'https://es.wikipedia.org/wiki/M%C3%A9todo_de_sustituci%C3%B3n'},
    ]},

  // ── GEOMETRÍA ────────────────────────────────────────────────────
  {id:'triangulos',cat:'geometria',title:'Triángulos y Semejanza',icon:'📐',content:'Un triángulo es un polígono de tres lados. Clasificación por lados: equilátero (3 lados iguales), isósceles (2 lados iguales), escaleno (todos distintos). Clasificación por ángulos: acutángulo (todos menores a 90°), rectángulo (un ángulo de 90°), obtusángulo (un ángulo mayor a 90°). La suma de los ángulos interiores de todo triángulo es 180°.\n\nDos figuras son semejantes si tienen la misma forma pero distinto tamaño: los ángulos son iguales y los lados son proporcionales.\n\nEl Teorema de Tales establece que si líneas paralelas cortan a dos transversales, los segmentos resultantes son proporcionales. Es la base de la semejanza de triángulos y tiene aplicaciones en escalas, mapas y fotografía.',
    links:[
      {label:'📐 Triángulo — Wikipedia', url:'https://es.wikipedia.org/wiki/Tri%C3%A1ngulo'},
      {label:'🔍 Semejanza (geometría) — Wikipedia', url:'https://es.wikipedia.org/wiki/Semejanza_(geometr%C3%ADa)'},
      {label:'📏 Teorema de Tales — Wikipedia', url:'https://es.wikipedia.org/wiki/Teorema_de_Tales'},
    ]},
  {id:'homotecia',cat:'geometria',title:'Homotecia y Transformaciones',icon:'🔍',content:'Una transformación geométrica es una operación que cambia la posición, tamaño u orientación de una figura. Tipos principales:\n\n▸ Traslación: mueve la figura sin rotar ni escalar.\n▸ Rotación: gira la figura alrededor de un punto.\n▸ Reflexión: "voltea" la figura respecto a un eje (imagen especular).\n▸ Homotecia: amplía o reduce la figura de forma proporcional desde un punto fijo llamado centro de homotecia. La razón de homotecia (k) indica cuántas veces se amplía o reduce. Si k > 1, la figura crece; si 0 < k < 1, se reduce; si k < 0, además se invierte.\n\nLa homotecia preserva los ángulos y la forma, pero no las distancias: la figura resultante es semejante a la original. Se aplica en fotografía, mapas, arquitectura y diseño gráfico.',
    links:[
      {label:'🔍 Homotecia — Wikipedia', url:'https://es.wikipedia.org/wiki/Homotecia'},
      {label:'🔄 Transformación geométrica — Wikipedia', url:'https://es.wikipedia.org/wiki/Transformaci%C3%B3n_geom%C3%A9trica'},
    ]},

  // ── PROBABILIDAD ─────────────────────────────────────────────────
  {id:'probabilidad_intro',cat:'probabilidad',title:'Conceptos de Probabilidad',icon:'🎲',content:'La probabilidad mide la posibilidad de que ocurra un evento, expresada como un número entre 0 (imposible) y 1 (seguro). También se expresa en porcentaje (0% a 100%).\n\nConceptos fundamentales:\n▸ Experimento aleatorio: aquel cuyo resultado no puede predecirse con certeza. Ej: lanzar un dado.\n▸ Espacio muestral (Ω o S): el conjunto de todos los resultados posibles. Ej: al lanzar un dado, Ω = {1, 2, 3, 4, 5, 6}.\n▸ Evento: un subconjunto del espacio muestral. Ej: "sacar un número par" = {2, 4, 6}.\n\nProbabilidad clásica (Laplace): si todos los resultados son igualmente probables, P(A) = (casos favorables) / (casos totales).',
    links:[
      {label:'🎲 Probabilidad — Wikipedia', url:'https://es.wikipedia.org/wiki/Probabilidad'},
      {label:'📊 Espacio muestral — Wikipedia', url:'https://es.wikipedia.org/wiki/Espacio_muestral'},
    ]},
  {id:'eventos',cat:'probabilidad',title:'Tipos de Eventos',icon:'🔀',content:'Los eventos pueden relacionarse entre sí de distintas formas:\n\n▸ Eventos mutuamente excluyentes: no pueden ocurrir al mismo tiempo. Ej: al lanzar una moneda, no puede salir cara y sello simultáneamente. P(A ∪ B) = P(A) + P(B).\n▸ Eventos complementarios: uno ocurre si y solo si el otro no ocurre. P(A) + P(Aᶜ) = 1. Ej: P(no sacar 6) = 1 − P(sacar 6).\n▸ Eventos independientes: la ocurrencia de uno no afecta la probabilidad del otro. Ej: lanzar dos monedas. P(A ∩ B) = P(A) × P(B).\n▸ Eventos dependientes: la ocurrencia de uno cambia la probabilidad del otro. Ej: sacar cartas sin reposición.\n\nPrincipio de multiplicación: si un proceso tiene k₁ formas de ocurrir el primer paso y k₂ el segundo, el total es k₁ × k₂.',
    links:[
      {label:'🔀 Probabilidad condicional — Wikipedia', url:'https://es.wikipedia.org/wiki/Probabilidad_condicionada'},
      {label:'📐 Principio de multiplicación — Wikipedia', url:'https://es.wikipedia.org/wiki/Principio_multiplicativo'},
    ]},
];

