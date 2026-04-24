var QUIMICA_KNOWLEDGE = [

  // ── BASE ─────────────────────────────────────────────────────────
  {id:'atomo',cat:'base',title:'¿Qué es un Átomo?',icon:'⚛️',content:'Un átomo es la unidad más pequeña de la materia. Es tan pequeño que no puedes verlo ni siquiera con un microscopio normal. Está compuesto por un núcleo en el centro con protones y neutrones, y electrones orbitando alrededor como planetas alrededor del sol.\n\nTodos los objetos que ves están hechos de átomos. Las sillas, el aire, el agua, tu cuerpo... ¡todo! Los átomos se juntan para formar moléculas, y las moléculas forman los materiales que tocas todos los días.',
    links:[
      {label:'⚛️ Átomo — Wikipedia', url:'https://es.wikipedia.org/wiki/%C3%81tomo'},
      {label:'📘 Átomo — Britannica ES', url:'https://www.britannica.com/es/ciencia/atomo'},
    ]},
  {id:'proton',cat:'base',title:'Protones y Neutrones',icon:'🎯',content:'Los protones son partículas con carga positiva que se encuentran en el núcleo del átomo. Tienen una masa casi igual a la de los neutrones, que no tienen carga eléctrica. Juntos, protones y neutrones forman el núcleo, que es como el centro de un átomo.\n\nEl número de protones determina qué elemento es el átomo. Si tiene 6 protones, es Carbono. Si tiene 8 protones, es Oxígeno. Los neutrones simplemente hacen el núcleo más pesado pero no cambian el tipo de elemento.',
    links:[
      {label:'🔴 Protón — Wikipedia', url:'https://es.wikipedia.org/wiki/Prot%C3%B3n'},
      {label:'⚪ Neutrón — Wikipedia', url:'https://es.wikipedia.org/wiki/Neutr%C3%B3n'},
      {label:'🧱 Núcleo atómico — Wikipedia', url:'https://es.wikipedia.org/wiki/N%C3%BAcleo_at%C3%B3mico'},
    ]},
  {id:'electron',cat:'base',title:'Electrones',icon:'💫',content:'Los electrones son partículas muy pequeñas con carga negativa que orbitan alrededor del núcleo. Son miles de veces más ligeros que los protones. Los electrones se organizan en capas alrededor del núcleo, como los anillos de Saturno.\n\nNormalmente, el número de electrones es igual al número de protones, lo que hace el átomo neutral. Pero los electrones pueden moverse de un átomo a otro, creando una reacción química.',
    links:[
      {label:'💫 Electrón — Wikipedia', url:'https://es.wikipedia.org/wiki/Electr%C3%B3n'},
      {label:'🔵 Capa electrónica — Wikipedia', url:'https://es.wikipedia.org/wiki/Capa_electr%C3%B3nica'},
    ]},

  // ── TABLA ────────────────────────────────────────────────────────
  {id:'numeroatomico',cat:'tabla',title:'Número Atómico',icon:'🔢',content:'El número atómico es el número de protones en el núcleo de un átomo. Es lo que define qué elemento es. El número atómico es siempre el mismo para un elemento: todos los átomos de Oxígeno tienen 8 protones, todos los de Hierro tienen 26.\n\nEn la tabla periódica, el número atómico aparece arriba del símbolo del elemento. Los elementos están ordenados por número atómico de menor a mayor, comenzando con el Hidrógeno (1) hasta el Oganesón (118).',
    links:[
      {label:'🔢 Número atómico — Wikipedia', url:'https://es.wikipedia.org/wiki/N%C3%BAmero_at%C3%B3mico'},
    ]},
  {id:'masatomica',cat:'tabla',title:'Masa Atómica y Masa Molar',icon:'⚖️',content:'La masa atómica es el peso promedio de un átomo de un elemento, medida en unidades de masa atómica (u.m.a.). La masa molar es la masa de un mol de esa sustancia, expresada en g/mol, y numéricamente es igual a la masa atómica.\n\nEn la tabla periódica, la masa atómica aparece debajo del símbolo del elemento. Generalmente es un número decimal porque los elementos naturales tienen isótopos (distintos números de neutrones) y la masa es un promedio ponderado. La masa molar conecta la escala atómica con la escala de laboratorio.',
    links:[
      {label:'⚖️ Masa atómica — Wikipedia', url:'https://es.wikipedia.org/wiki/Masa_at%C3%B3mica'},
      {label:'🔍 Masa molar — Wikipedia', url:'https://es.wikipedia.org/wiki/Masa_molar'},
      {label:'📐 Unidad de masa atómica — Wikipedia', url:'https://es.wikipedia.org/wiki/Unidad_de_masa_at%C3%B3mica'},
    ]},
  {id:'grupos',cat:'tabla',title:'Grupos de la Tabla Periódica',icon:'📊',content:'Los grupos son las columnas verticales de la tabla periódica. Hay 18 grupos en total. Los elementos en el mismo grupo tienen propiedades similares porque tienen el mismo número de electrones en su capa externa.\n\nPor ejemplo, el Grupo 1 (metales alcalinos) incluye Sodio, Potasio y Litio, todos muy reactivos. El Grupo 18 (gases nobles) incluye Helio, Neón y Argón, todos muy estables y no reactivos.',
    links:[
      {label:'📊 Grupos — Wikipedia', url:'https://es.wikipedia.org/wiki/Grupo_(tabla_peri%C3%B3dica)'},
      {label:'🗂️ Tabla periódica completa — Wikipedia', url:'https://es.wikipedia.org/wiki/Tabla_peri%C3%B3dica_de_los_elementos'},
    ]},
  {id:'periodos',cat:'tabla',title:'Períodos de la Tabla Periódica',icon:'➡️',content:'Los períodos son las filas horizontales de la tabla periódica. Hay 7 períodos en total. El período nos dice cuántas capas de electrones tiene un átomo.\n\nLos elementos del período 1 tienen 1 capa de electrones, los del período 2 tienen 2 capas, y así sucesivamente. Conforme se baja en la tabla, los elementos tienen más capas de electrones y generalmente son más grandes.',
    links:[
      {label:'➡️ Período — Wikipedia', url:'https://es.wikipedia.org/wiki/Per%C3%ADodo_(tabla_peri%C3%B3dica)'},
      {label:'🗂️ Tabla periódica completa — Wikipedia', url:'https://es.wikipedia.org/wiki/Tabla_peri%C3%B3dica_de_los_elementos'},
    ]},

  // ── TIPOS ────────────────────────────────────────────────────────
  {id:'metales',cat:'tipos',title:'Metales vs No Metales',icon:'🪨',content:'Los metales son elementos que generalmente son sólidos, brillantes, buenos conductores de electricidad y calor, y pueden ser moldeados. Ejemplos: Hierro, Oro, Cobre, Plata.\n\nLos no metales son elementos que generalmente son malos conductores, pueden ser sólidos, líquidos o gases, y son frágiles. Ejemplos: Oxígeno, Nitrógeno, Carbono, Azufre. Los metaloides son una mezcla: tienen propiedades de metales y no metales.',
    links:[
      {label:'🔩 Metal — Wikipedia', url:'https://es.wikipedia.org/wiki/Metal'},
      {label:'💧 No metal — Wikipedia', url:'https://es.wikipedia.org/wiki/No_metal'},
      {label:'🔬 Metaloide — Wikipedia', url:'https://es.wikipedia.org/wiki/Metaloide'},
    ]},
  {id:'gasesnobles',cat:'tipos',title:'Gases Nobles',icon:'🎈',content:'Los gases nobles son elementos del grupo 18 que casi no reaccionan con otros elementos. Tienen sus capas de electrones llenas, lo que los hace muy estables.\n\nIncluyen: Helio, Neón, Argón, Kriptón, Xenón y Radón. El Helio se usa en globos, el Neón en letreros brillantes, y el Argón en soldadura. Son elementos muy especiales porque no quieren compartir electrones con otros átomos.',
    links:[
      {label:'🎈 Gas noble — Wikipedia', url:'https://es.wikipedia.org/wiki/Gas_noble'},
      {label:'💡 Neón — Wikipedia', url:'https://es.wikipedia.org/wiki/Ne%C3%B3n'},
    ]},
  {id:'metalescalinos',cat:'tipos',title:'Metales Alcalinos',icon:'🔥',content:'Los metales alcalinos son elementos del grupo 1 (excepto el Hidrógeno) que son muy reactivos. Tienen un electrón en su capa externa que quieren perder fácilmente.\n\nIncluyen: Litio, Sodio, Potasio, Rubidio, Cesio y Francio. Son blandos y ligeros, y reaccionan violentamente con el agua. El Sodio (Na) se guarda bajo aceite porque reacciona tan fácilmente con el aire. Son metales peligrosos pero muy útiles.',
    links:[
      {label:'🔥 Metal alcalino — Wikipedia', url:'https://es.wikipedia.org/wiki/Metal_alcalino'},
      {label:'🧂 Sodio — Wikipedia', url:'https://es.wikipedia.org/wiki/Sodio'},
    ]},
  {id:'halogenos',cat:'tipos',title:'Halógenos',icon:'⚡',content:'Los halógenos son elementos del grupo 17 que son muy reactivos. Les falta un electrón para llenar su capa externa, así que buscan capturarlo de otros elementos.\n\nIncluyen: Flúor, Cloro, Bromo, Yodo y Ástato. El Cloro se usa para desinfectar piscinas, el Yodo es importante para la salud, el Bromo es un líquido rojo tóxico. Son elementos peligrosos pero muy importantes para la vida.',
    links:[
      {label:'⚡ Halógeno — Wikipedia', url:'https://es.wikipedia.org/wiki/Hal%C3%B3geno'},
      {label:'🟢 Cloro — Wikipedia', url:'https://es.wikipedia.org/wiki/Cloro'},
      {label:'🟣 Yodo — Wikipedia', url:'https://es.wikipedia.org/wiki/Yodo'},
    ]},
  {id:'metalestransicion',cat:'tipos',title:'Metales de Transición',icon:'🌟',content:'Los metales de transición son elementos de los grupos 3 al 12. Tienen propiedades similares: son duros, brillantes, buenos conductores de electricidad y calor, y pueden tener múltiples cargas eléctricas.\n\nIncluyen: Hierro, Cobre, Zinc, Plata, Oro, Platino y muchos otros. Son muy útiles en tecnología, construcción y joyería. El Hierro es esencial para la sangre, el Cobre para circuitos, el Oro para joyas.',
    links:[
      {label:'🌟 Metal de transición — Wikipedia', url:'https://es.wikipedia.org/wiki/Metal_de_transici%C3%B3n'},
      {label:'🥇 Oro — Wikipedia', url:'https://es.wikipedia.org/wiki/Oro'},
      {label:'🔴 Cobre — Wikipedia', url:'https://es.wikipedia.org/wiki/Cobre'},
    ]},

  // ── AVANZADO ─────────────────────────────────────────────────────
  {id:'isotopos',cat:'avanzado',title:'Isótopos',icon:'🔀',content:'Los isótopos son átomos del mismo elemento que tienen diferente número de neutrones. Tienen el mismo número de protones (por eso son del mismo elemento) pero diferente número de neutrones (por eso tienen diferente masa).\n\nPor ejemplo, el Carbono-12 tiene 6 neutrones, el Carbono-13 tiene 7 neutrones, y el Carbono-14 tiene 8 neutrones. Algunos isótopos son radiactivos y se descomponen con el tiempo. Este es el principio de la datación radiactiva para saber la edad de las cosas.',
    links:[
      {label:'🔀 Isótopo — Wikipedia', url:'https://es.wikipedia.org/wiki/Is%C3%B3topo'},
      {label:'🗿 Datación radiactiva — Wikipedia', url:'https://es.wikipedia.org/wiki/Dataci%C3%B3n_radiom%C3%A9trica'},
    ]},
  {id:'acidosybases',cat:'avanzado',title:'Ácidos y Bases',icon:'🧪',content:'Los ácidos son sustancias que liberan iones de hidrógeno (H⁺) en solución acuosa. El limón y el vinagre son ácidos. Las bases (alcalinos) son sustancias que aceptan iones de hidrógeno o liberan OH⁻. El agua con jabón es una base.\n\nEn la escala de pH: ácidos tienen pH menor a 7, bases tienen pH mayor a 7, y el agua pura es neutral con pH 7. Los ácidos y bases pueden reaccionar entre sí en una reacción de neutralización, formando agua y sal.',
    links:[
      {label:'🍋 Ácido — Wikipedia', url:'https://es.wikipedia.org/wiki/%C3%81cido'},
      {label:'🧼 Base (química) — Wikipedia', url:'https://es.wikipedia.org/wiki/Base_(qu%C3%ADmica)'},
      {label:'📊 Escala pH — Wikipedia', url:'https://es.wikipedia.org/wiki/PH'},
    ]},
  {id:'electronegativity',cat:'avanzado',title:'Electronegatividad',icon:'🧲',content:'La electronegatividad es la tendencia de un átomo de atraer electrones hacia sí en un enlace químico. Algunos átomos son muy electronegativos (quieren los electrones), otros no tanto.\n\nEl Flúor es el elemento más electronegativo, muy codicioso con los electrones. El Hidrógeno no es muy electronegativo. Cuando dos átomos con electronegatividad muy diferente se unen, crean un enlace iónico fuerte.',
    links:[
      {label:'🧲 Electronegatividad — Wikipedia', url:'https://es.wikipedia.org/wiki/Electronegatividad'},
      {label:'🔍 Escala de Pauling — Wikipedia', url:'https://es.wikipedia.org/wiki/Escala_de_electronegatividad_de_Pauling'},
    ]},
  {id:'enlaces',cat:'avanzado',title:'Enlaces Químicos',icon:'🔗',content:'Los enlaces químicos son las fuerzas que mantienen unidos a los átomos en moléculas. Hay principalmente tres tipos: enlace iónico (transferencia de electrones), enlace covalente (compartir electrones), y enlace metálico (electrones compartidos en un metal).\n\nEn el agua (H₂O), hay enlaces covalentes entre el Hidrógeno y el Oxígeno. En la sal (NaCl), hay un enlace iónico entre el Sodio y el Cloro. Estos enlaces son lo que da a las sustancias sus propiedades únicas.',
    links:[
      {label:'🔗 Enlace químico — Wikipedia', url:'https://es.wikipedia.org/wiki/Enlace_qu%C3%ADmico'},
      {label:'➕ Enlace covalente — Wikipedia', url:'https://es.wikipedia.org/wiki/Enlace_covalente'},
      {label:'⚡ Enlace iónico — Wikipedia', url:'https://es.wikipedia.org/wiki/Enlace_i%C3%B3nico'},
    ]},
  {id:'radioactividad',cat:'avanzado',title:'Radioactividad',icon:'☢️',content:'La radioactividad es cuando un átomo inestable emite partículas o radiación para volverse más estable. Algunos elementos naturales son radiactivos, como el Uranio y el Radio.\n\nLa radiación puede ser peligrosa pero también útil: se usa para destruir células de cáncer en medicina, para generar electricidad en plantas nucleares, y para datar fósiles y objetos antiguos. El Americio radiactivo en los detectores de humo nos protege de incendios.',
    links:[
      {label:'☢️ Radiactividad — Wikipedia', url:'https://es.wikipedia.org/wiki/Radiactividad'},
      {label:'⚛️ Fisión nuclear — Wikipedia', url:'https://es.wikipedia.org/wiki/Fisi%C3%B3n_nuclear'},
      {label:'🏥 Medicina nuclear — Wikipedia', url:'https://es.wikipedia.org/wiki/Medicina_nuclear'},
    ]},

  // ── REACCIONES QUÍMICAS ──────────────────────────────────────────
  {id:'tiposreacciones',cat:'reacciones',title:'Tipos de Reacciones Químicas',icon:'🔥',content:'Las reacciones químicas se clasifican en cuatro tipos principales:\n\n▸ Síntesis (o combinación): A + B → AB. Dos o más sustancias se unen para formar una nueva. Ej: 2H₂ + O₂ → 2H₂O.\n▸ Descomposición: AB → A + B. Una sustancia se separa en dos o más. Ej: electrólisis del agua.\n▸ Sustitución simple: A + BC → AC + B. Un elemento desplaza a otro. Ej: Zn + H₂SO₄ → ZnSO₄ + H₂.\n▸ Doble sustitución: AB + CD → AD + CB. Dos compuestos intercambian partes. Ej: NaCl + AgNO₃ → AgCl↓ + NaNO₃.',
    links:[
      {label:'🔥 Tipos de reacciones — Wikipedia', url:'https://es.wikipedia.org/wiki/Reacci%C3%B3n_qu%C3%ADmica'},
      {label:'💥 Combustión — Wikipedia', url:'https://es.wikipedia.org/wiki/Combusti%C3%B3n'},
      {label:'🧫 Fermentación — Wikipedia', url:'https://es.wikipedia.org/wiki/Fermentaci%C3%B3n'},
    ]},
  {id:'evidenciasreaccion',cat:'reacciones',title:'Evidencias de una Reacción Química',icon:'🔬',content:'¿Cómo saber si ocurrió una reacción química? Se producen nuevas sustancias con propiedades distintas, y eso se detecta por evidencias observables:\n\n▸ Cambio de color (como la oxidación del hierro que forma herrumbre rojiza)\n▸ Producción de gas (burbujas al agregar vinagre al bicarbonato)\n▸ Formación de precipitado (sólido que aparece en una solución)\n▸ Cambio de temperatura (exotérmicas liberan calor; endotérmicas absorben calor)\n▸ Emisión de luz (como en las reacciones de combustión o bioluminiscencia)\n\nAl contrario, los cambios físicos (disolver sal, fundir hielo) NO forman nuevas sustancias.',
    links:[
      {label:'🔬 Reacción química — Wikipedia', url:'https://es.wikipedia.org/wiki/Reacci%C3%B3n_qu%C3%ADmica'},
      {label:'🌡️ Reacción exotérmica — Wikipedia', url:'https://es.wikipedia.org/wiki/Reacci%C3%B3n_exot%C3%A9rmica'},
    ]},
  {id:'lavoisier',cat:'reacciones',title:'Ley de Conservación de la Masa',icon:'⚗️',content:'La Ley de Conservación de la Masa fue formulada por Antoine Lavoisier en el siglo XVIII: "En una reacción química, la materia ni se crea ni se destruye, solo se transforma."\n\nEsto significa que la suma de las masas de los reactantes siempre es igual a la suma de las masas de los productos. Los átomos no desaparecen ni aparecen nuevos: solo se reorganizan en nuevas combinaciones.\n\nLavoisier lo verificó pesando cuidadosamente reactantes y productos en recipientes cerrados. Esta ley es la base del balanceo de ecuaciones químicas y de toda la estequiometría.',
    links:[
      {label:'⚗️ Ley de conservación de la masa — Wikipedia', url:'https://es.wikipedia.org/wiki/Ley_de_conservaci%C3%B3n_de_la_masa'},
      {label:'🧑‍🔬 Antoine Lavoisier — Wikipedia', url:'https://es.wikipedia.org/wiki/Antoine_Lavoisier'},
    ]},
  {id:'velocidadreaccion',cat:'reacciones',title:'Velocidad de Reacción y Catalizadores',icon:'⚡',content:'La velocidad de una reacción química depende de varios factores:\n\n▸ Temperatura: mayor temperatura → partículas con más energía → más colisiones efectivas → reacción más rápida.\n▸ Concentración: más moléculas por unidad de volumen → más colisiones → mayor velocidad.\n▸ Superficie de contacto: sólidos finamente divididos reaccionan más rápido que trozos grandes.\n▸ Catalizadores: sustancias que aceleran la reacción sin consumirse. Los enzimas del cuerpo son catalizadores biológicos que permiten que las reacciones ocurran a temperatura corporal.\n\nLa teoría de las colisiones explica todo esto: solo colisiones con suficiente energía y orientación correcta producen reacción.',
    links:[
      {label:'⚡ Velocidad de reacción — Wikipedia', url:'https://es.wikipedia.org/wiki/Cin%C3%A9tica_qu%C3%ADmica'},
      {label:'🔩 Catalizador — Wikipedia', url:'https://es.wikipedia.org/wiki/Cat%C3%A1lisis'},
      {label:'🧬 Enzimas — Wikipedia', url:'https://es.wikipedia.org/wiki/Enzima'},
    ]},
  {id:'combustion',cat:'reacciones',title:'Combustión y Contaminación',icon:'💨',content:'La combustión es la reacción de un combustible con oxígeno, liberando calor y luz. Hay dos tipos:\n\n▸ Combustión completa: hay suficiente O₂. Productos: CO₂ y H₂O. Ej: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O.\n▸ Combustión incompleta: poco O₂. Produce monóxido de carbono (CO), hollín y compuestos tóxicos. Es la causa del smog urbano.\n\nLas consecuencias ambientales de la combustión de combustibles fósiles incluyen:\n• Aumento del CO₂ atmosférico → calentamiento global.\n• Emisión de SO₂ y NO₂ → lluvia ácida.\n• Partículas finas (MP2.5) → problemas respiratorios.',
    links:[
      {label:'💨 Combustión — Wikipedia', url:'https://es.wikipedia.org/wiki/Combusti%C3%B3n'},
      {label:'🌍 Lluvia ácida — Wikipedia', url:'https://es.wikipedia.org/wiki/Lluvia_%C3%A1cida'},
      {label:'🏙️ Smog — Wikipedia', url:'https://es.wikipedia.org/wiki/Smog'},
    ]},

  // ── ESTEQUIOMETRÍA ───────────────────────────────────────────────
  {id:'estequiometria',cat:'estequiometria',title:'¿Qué es la Estequiometría?',icon:'⚖️',content:'La estequiometría estudia las relaciones cuantitativas entre reactantes y productos en una reacción química. La palabra viene del griego "stoicheion" (elemento) y "metron" (medida).\n\nSe basa en dos pilares:\n▸ La Ley de Conservación de la Masa (Lavoisier): la masa se conserva.\n▸ Las proporciones fijas de los compuestos (Proust): los compuestos siempre tienen la misma composición.\n\nPermite responder preguntas como: ¿Cuánto producto se puede obtener de cierta cantidad de reactante? ¿Cuánto reactivo se necesita para producir una cantidad determinada de producto? Es esencial en industria farmacéutica, alimentaria y química.',
    links:[
      {label:'⚖️ Estequiometría — Wikipedia', url:'https://es.wikipedia.org/wiki/Estequiometr%C3%ADa'},
      {label:'⚗️ Ley de Proust — Wikipedia', url:'https://es.wikipedia.org/wiki/Ley_de_las_proporciones_definidas'},
    ]},
  {id:'mol',cat:'estequiometria',title:'El Mol y el Número de Avogadro',icon:'🔢',content:'El mol es la unidad de cantidad de sustancia del Sistema Internacional. Un mol contiene exactamente 6,022 × 10²³ partículas (átomos, moléculas, iones). Este número se llama Número de Avogadro (NA).\n\n¿Por qué esta cifra tan enorme? Porque los átomos son diminutos. Un mol de carbono pesa solo 12 gramos, pero contiene más partículas que estrellas hay en el universo observable.\n\nEl mol es el "puente" entre la escala atómica (invisible) y la escala macroscópica (medible en laboratorio). Cuando una ecuación dice "2 moles de H₂", significa 2 × 6,022×10²³ moléculas de hidrógeno.',
    links:[
      {label:'🔢 Mol — Wikipedia', url:'https://es.wikipedia.org/wiki/Mol'},
      {label:'🏅 Número de Avogadro — Wikipedia', url:'https://es.wikipedia.org/wiki/N%C3%BAmero_de_Avogadro'},
    ]},
  {id:'masamolar',cat:'estequiometria',title:'Masa Molar y Balanceo',icon:'📐',content:'La masa molar es la masa en gramos de un mol de una sustancia (g/mol). Numéricamente es igual a la masa atómica (en u.m.a.) del elemento.\n\nEjemplos:\n• Carbono (C): masa molar = 12 g/mol\n• Agua (H₂O): 2×1 + 16 = 18 g/mol\n• CO₂: 12 + 2×16 = 44 g/mol\n\nEl balanceo de ecuaciones garantiza que el número de átomos de cada elemento sea igual en reactantes y productos (respetando la Ley de Lavoisier). Los coeficientes que se ajustan indican las proporciones molares. Por ejemplo: 2H₂ + O₂ → 2H₂O significa que 2 moles de H₂ reaccionan con 1 mol de O₂ para dar 2 moles de H₂O.',
    links:[
      {label:'📐 Masa molar — Wikipedia', url:'https://es.wikipedia.org/wiki/Masa_molar'},
      {label:'⚖️ Balanceo de ecuaciones — Wikipedia', url:'https://es.wikipedia.org/wiki/Ajuste_de_ecuaciones_qu%C3%ADmicas'},
    ]},
  {id:'reactivolimitante',cat:'estequiometria',title:'Reactivo Limitante',icon:'🚧',content:'El reactivo limitante es el reactivo que se agota primero en una reacción, determinando la cantidad máxima de producto que se puede obtener. El otro reactivo (en exceso) sobra al final.\n\nAnalogía: para hacer sándwiches necesitas 2 panes y 1 loncha de jamón. Si tienes 10 panes y 3 lonchas, solo puedes hacer 3 sándwiches: el jamón es el reactivo limitante.\n\nIdentificar el reactivo limitante es esencial para calcular el rendimiento de una reacción industrial. En la síntesis del amoníaco (proceso Haber-Bosch), se controla cuidadosamente la proporción N₂/H₂ para maximizar la producción.',
    links:[
      {label:'🚧 Reactivo limitante — Wikipedia', url:'https://es.wikipedia.org/wiki/Reactivo_limitante'},
      {label:'🏭 Proceso Haber-Bosch — Wikipedia', url:'https://es.wikipedia.org/wiki/Proceso_Haber'},
    ]},
  {id:'haberbosch',cat:'estequiometria',title:'El Proceso Haber-Bosch',icon:'🏭',content:'El proceso Haber-Bosch es la síntesis industrial del amoníaco: N₂ + 3H₂ ⇌ 2NH₃. Fue desarrollado por Fritz Haber y Carl Bosch a principios del siglo XX y es considerado uno de los inventos más importantes de la historia.\n\n¿Por qué es tan relevante?\n▸ El amoníaco se usa para fabricar fertilizantes que alimentan a más del 50% de la población mundial.\n▸ Sin él, no podríamos producir alimentos suficientes para 8 mil millones de personas.\n\nCondiciones del proceso: temperatura ~450°C, presión ~200 atm y catalizador de hierro. Estas condiciones son un compromiso entre velocidad de reacción y rendimiento (equilibrio químico). Haber ganó el Nobel de Química en 1918.',
    links:[
      {label:'🏭 Proceso Haber-Bosch — Wikipedia', url:'https://es.wikipedia.org/wiki/Proceso_Haber'},
      {label:'🧑‍🔬 Fritz Haber — Wikipedia', url:'https://es.wikipedia.org/wiki/Fritz_Haber'},
      {label:'🌾 Fertilizantes — Wikipedia', url:'https://es.wikipedia.org/wiki/Fertilizante'},
    ]},

  // ── HISTORIA ─────────────────────────────────────────────────────
  {id:'tablahist',cat:'historia',title:'Historia de la Tabla Periódica',icon:'📚',content:'La tabla periódica fue creada por el químico ruso Dmitri Mendeleev en 1869. Observó que si organizaba los elementos por peso atómico, aparecía un patrón: cada cierto número de elementos, las propiedades se repetían.\n\nMendeleev dejó espacios en blanco donde predijo que habría elementos aún no descubiertos. ¡Tenía razón! Sus predicciones fueron confirmadas cuando se descubrieron el Galio, el Escandio y el Germanio con las propiedades que él había predicho. Hoy en día la tabla tiene 118 elementos confirmados.',
    links:[
      {label:'📚 Tabla periódica — Wikipedia', url:'https://es.wikipedia.org/wiki/Tabla_peri%C3%B3dica_de_los_elementos'},
      {label:'🧑‍🔬 Dmitri Mendeléyev — Wikipedia', url:'https://es.wikipedia.org/wiki/Dmitri_Mend%C3%A9leyev'},
      {label:'🏆 Historia de la tabla — Wikipedia', url:'https://es.wikipedia.org/wiki/Historia_de_la_tabla_peri%C3%B3dica'},
    ]},
  {id:'curie',cat:'historia',title:'Marie Curie y la Radioactividad',icon:'👩‍🔬',content:'Marie Curie fue una científica polaca extraordinaria que descubrió dos elementos radiactivos: el Polonio y el Radio. Ganó dos premios Nobel (Física en 1903 y Química en 1911), siendo la primera persona en ganar el Nobel en dos disciplinas distintas.\n\nSu trabajo reveló la existencia de la radioactividad y sentó las bases de la energía nuclear. Desafortunadamente, la exposición prolongada a radiación dañó su salud y murió en 1934. Hoy es reconocida como una de las científicas más importantes de la historia, y su legado ayuda a salvar vidas en medicina.',
    links:[
      {label:'👩‍🔬 Marie Curie — Wikipedia', url:'https://es.wikipedia.org/wiki/Marie_Curie'},
      {label:'🇵🇱 Polonio — Wikipedia', url:'https://es.wikipedia.org/wiki/Polonio'},
      {label:'☢️ Radio (elemento) — Wikipedia', url:'https://es.wikipedia.org/wiki/Radio_(elemento_qu%C3%ADmico)'},
      {label:'🏅 Premio Nobel de Química — Wikipedia', url:'https://es.wikipedia.org/wiki/Premio_Nobel_de_Qu%C3%ADmica'},
    ]},

];

