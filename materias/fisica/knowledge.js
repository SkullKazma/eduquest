var FISICA_KNOWLEDGE = [

  // ── SONIDO Y ONDAS ───────────────────────────────────────────────
  {id:'onda',cat:'sonido',title:'¿Qué es una Onda?',icon:'〰️',content:'Una onda es una perturbación que transporta energía de un lugar a otro sin transportar materia. Las ondas se clasifican según su naturaleza y según la dirección de vibración:\n\nSegún su naturaleza:\n▸ Ondas mecánicas: necesitan un medio material para propagarse (aire, agua, sólidos). Ej: sonido, ondas sísmicas.\n▸ Ondas electromagnéticas: no necesitan medio, pueden propagarse en el vacío. Ej: luz, rayos X, microondas.\n\nSegún la dirección de vibración:\n▸ Ondas transversales: la vibración es perpendicular a la dirección de propagación. Ej: ondas de una cuerda.\n▸ Ondas longitudinales: la vibración es paralela a la dirección de propagación. Ej: el sonido.',
    links:[
      {label:'〰️ Onda — Wikipedia', url:'https://es.wikipedia.org/wiki/Onda'},
      {label:'🔊 Onda mecánica — Wikipedia', url:'https://es.wikipedia.org/wiki/Onda_mec%C3%A1nica'},
      {label:'📡 Onda electromagnética — Wikipedia', url:'https://es.wikipedia.org/wiki/Onda_electromagn%C3%A9tica'},
    ]},
  {id:'propiedadesonda',cat:'sonido',title:'Propiedades de las Ondas',icon:'📏',content:'Toda onda se describe mediante las siguientes propiedades:\n\n▸ Amplitud (A): la altura máxima de la onda desde la posición de equilibrio. Determina la intensidad o energía de la onda. A mayor amplitud, más energía.\n▸ Longitud de onda (λ): la distancia entre dos puntos idénticos consecutivos de la onda (de cresta a cresta, o de valle a valle). Se mide en metros.\n▸ Período (T): el tiempo que tarda la onda en completar un ciclo completo. Se mide en segundos.\n▸ Frecuencia (f): el número de ciclos completos por segundo. Se mide en hercios (Hz). Frecuencia y período son inversos: f = 1/T.\n▸ Velocidad (v): la rapidez con que se propaga la onda. Depende del medio. v = f × λ.',
    links:[
      {label:'📏 Longitud de onda — Wikipedia', url:'https://es.wikipedia.org/wiki/Longitud_de_onda'},
      {label:'🔢 Frecuencia — Wikipedia', url:'https://es.wikipedia.org/wiki/Frecuencia'},
    ]},
  {id:'sonido',cat:'sonido',title:'El Sonido',icon:'🔊',content:'El sonido es una onda mecánica longitudinal que se propaga mediante la compresión y expansión del medio (aire, agua, sólidos). Necesita un medio material: no existe en el vacío.\n\nCaracterísticas del sonido:\n▸ Tono (altura): depende de la frecuencia. Sonidos de alta frecuencia son agudos; los de baja frecuencia son graves. Los humanos oímos entre 20 Hz y 20.000 Hz (20 kHz).\n▸ Intensidad (volumen): depende de la amplitud de la onda. Se mide en decibeles (dB).\n▸ Timbre: permite distinguir la fuente del sonido (voz humana, instrumento musical) aunque tengan el mismo tono e intensidad.\n\nVelocidad del sonido: en el aire a 20 °C es de ~340 m/s. En el agua (~1.500 m/s) y en sólidos es mayor que en el aire.',
    links:[
      {label:'🔊 Sonido — Wikipedia', url:'https://es.wikipedia.org/wiki/Sonido'},
      {label:'🎵 Frecuencia audible — Wikipedia', url:'https://es.wikipedia.org/wiki/Rango_de_audici%C3%B3n_humana'},
      {label:'📢 Decibel — Wikipedia', url:'https://es.wikipedia.org/wiki/Decibel'},
    ]},
  {id:'efecto_doppler',cat:'sonido',title:'Efecto Doppler y Ultrasonido',icon:'🚑',content:'El efecto Doppler es el cambio de frecuencia percibida de una onda cuando la fuente y el observador están en movimiento relativo.\n\n▸ Si la fuente se acerca al observador, la frecuencia percibida es mayor (tono más agudo).\n▸ Si la fuente se aleja, la frecuencia percibida es menor (tono más grave).\n▸ Ejemplo cotidiano: la sirena de una ambulancia suena más aguda cuando se acerca y más grave cuando se aleja.\n\nEl ultrasonido son ondas sonoras de frecuencia superior a 20.000 Hz, inaudibles para los humanos. Aplicaciones:\n▸ Ecografías médicas: imágenes del interior del cuerpo.\n▸ Sonar submarino: detección de profundidades y objetos bajo el agua.\n▸ Control de plagas y limpieza industrial.',
    links:[
      {label:'🚑 Efecto Doppler — Wikipedia', url:'https://es.wikipedia.org/wiki/Efecto_Doppler'},
      {label:'🔬 Ultrasonido — Wikipedia', url:'https://es.wikipedia.org/wiki/Ultrasonido'},
    ]},

  // ── LUZ Y ÓPTICA ─────────────────────────────────────────────────
  {id:'luz',cat:'luz',title:'La Luz y el Espectro Electromagnético',icon:'💡',content:'La luz visible es una pequeña porción del espectro electromagnético: ondas con longitudes de onda entre ~380 nm (violeta) y ~700 nm (rojo). Las ondas electromagnéticas van desde las de menor longitud (rayos gamma y rayos X) hasta las de mayor longitud (microondas y ondas de radio).\n\nOrden del espectro electromagnético (de mayor a menor energía):\nRayos gamma → Rayos X → Ultravioleta → Luz visible → Infrarrojo → Microondas → Ondas de radio.\n\nLa luz blanca es la combinación de todos los colores del espectro visible. Isaac Newton demostró que un prisma descompone la luz blanca en sus colores (ROYGBIV: rojo, naranja, amarillo, verde, azul, índigo, violeta). Este fenómeno se llama dispersión. El arcoíris es un ejemplo natural de dispersión de la luz por las gotas de lluvia.',
    links:[
      {label:'💡 Luz — Wikipedia', url:'https://es.wikipedia.org/wiki/Luz'},
      {label:'🌈 Espectro electromagnético — Wikipedia', url:'https://es.wikipedia.org/wiki/Espectro_electromagn%C3%A9tico'},
      {label:'🔭 Espectro visible — Wikipedia', url:'https://es.wikipedia.org/wiki/Espectro_visible'},
    ]},
  {id:'reflexion_refraccion',cat:'luz',title:'Reflexión y Refracción',icon:'🪞',content:'La reflexión ocurre cuando la luz rebota al encontrar una superficie. En espejos planos, el ángulo de incidencia es igual al ángulo de reflexión. Los espejos curvos (cóncavos y convexos) convergen o divergen los rayos de luz y se usan en telescopios, faros y retrovisores.\n\nLa refracción ocurre cuando la luz pasa de un medio a otro y cambia de velocidad, lo que provoca un cambio de dirección. Por ejemplo, al pasar del aire al agua, la luz se curva. Esto explica:\n▸ Por qué un lápiz parece doblado en un vaso de agua.\n▸ El funcionamiento de las lentes (lupas, anteojos, cámaras fotográficas).\n\nEl índice de refracción (n) indica cuánto se reduce la velocidad de la luz en un medio. En el vacío, la luz viaja a ~300.000 km/s; en el vidrio, es más lenta.',
    links:[
      {label:'🪞 Reflexión (física) — Wikipedia', url:'https://es.wikipedia.org/wiki/Reflexi%C3%B3n_(f%C3%ADsica)'},
      {label:'💧 Refracción — Wikipedia', url:'https://es.wikipedia.org/wiki/Refracci%C3%B3n'},
      {label:'🔍 Lente — Wikipedia', url:'https://es.wikipedia.org/wiki/Lente'},
    ]},
  {id:'color',cat:'luz',title:'El Color y la Visión',icon:'🎨',content:'El color de un objeto depende de qué longitudes de onda de luz refleja. Un objeto rojo absorbe todos los colores y refleja solo el rojo. Un objeto negro absorbe toda la luz; uno blanco la refleja toda.\n\nColores de la luz (síntesis aditiva): rojo + verde + azul (RGB) combinados producen luz blanca. Se usa en pantallas y monitores.\n\nColores de pigmento (síntesis sustractiva): cian + magenta + amarillo producen negro (o gris oscuro). Se usa en impresión.\n\nEl ojo humano tiene células especializadas:\n▸ Conos: detectan colores (rojo, verde, azul). Funcionan con buena iluminación.\n▸ Bastones: detectan blanco/negro y funcionan con poca luz.\n\nEl daltonismo es la dificultad para distinguir ciertos colores, generalmente rojo y verde, causada por ausencia o malformación de conos.',
    links:[
      {label:'🎨 Color — Wikipedia', url:'https://es.wikipedia.org/wiki/Color'},
      {label:'👁️ Ojo humano — Wikipedia', url:'https://es.wikipedia.org/wiki/Ojo_humano'},
      {label:'🔴 Síntesis aditiva — Wikipedia', url:'https://es.wikipedia.org/wiki/S%C3%ADntesis_aditiva_de_color'},
    ]},

  // ── SISTEMA SOLAR Y ASTRONOMÍA ───────────────────────────────────
  {id:'sistemasolar',cat:'astro',title:'El Sistema Solar',icon:'🌍',content:'El Sistema Solar está formado por el Sol y todos los cuerpos celestes que orbitan a su alrededor atraídos por su gravedad: 8 planetas, planetas enanos, lunas, asteroides, cometas y polvo interplanetario.\n\nLos 8 planetas en orden desde el Sol:\nMercurio → Venus → Tierra → Marte → Júpiter → Saturno → Urano → Neptuno.\n\n▸ Planetas interiores (rocosos): Mercurio, Venus, Tierra, Marte. Pequeños y densos.\n▸ Planetas exteriores (gaseosos o helados): Júpiter, Saturno, Urano, Neptuno. Mucho más grandes, con atmósferas de gas.\n▸ El cinturón de asteroides separa los planetas interiores de los exteriores.\n▸ Plutón fue reclasificado como planeta enano en 2006 por la Unión Astronómica Internacional.',
    links:[
      {label:'🌍 Sistema Solar — Wikipedia', url:'https://es.wikipedia.org/wiki/Sistema_solar'},
      {label:'☀️ Sol — Wikipedia', url:'https://es.wikipedia.org/wiki/Sol'},
      {label:'🪐 Planetas del Sistema Solar — Wikipedia', url:'https://es.wikipedia.org/wiki/Planeta'},
    ]},
  {id:'sol',cat:'astro',title:'El Sol y las Estrellas',icon:'☀️',content:'El Sol es una estrella de tipo G (enana amarilla) ubicada en el centro del Sistema Solar. Su energía proviene de la fusión nuclear: en su núcleo, átomos de hidrógeno se fusionan para formar helio, liberando cantidades enormes de energía.\n\nEstructura del Sol: núcleo → zona radiativa → zona convectiva → fotosfera (superficie visible) → cromosfera → corona solar.\n\nLas estrellas se clasifican por su temperatura, tamaño y luminosidad:\n▸ Enanas rojas: las más pequeñas y frías, pero las más numerosas.\n▸ Enanas amarillas: como el Sol, tamaño y temperatura medias.\n▸ Gigantes rojas: estrellas viejas y frías pero muy grandes (etapa final del Sol).\n▸ Supergigantes: las más masivas, que terminan explotando en supernovas.\n\nEl ciclo de vida de una estrella depende de su masa inicial.',
    links:[
      {label:'☀️ Sol — Wikipedia', url:'https://es.wikipedia.org/wiki/Sol'},
      {label:'⭐ Estrella — Wikipedia', url:'https://es.wikipedia.org/wiki/Estrella'},
      {label:'💥 Supernova — Wikipedia', url:'https://es.wikipedia.org/wiki/Supernova'},
    ]},
  {id:'universo',cat:'astro',title:'El Universo y su Origen',icon:'🌌',content:'El universo es todo lo que existe: materia, energía, espacio y tiempo. Se formó hace aproximadamente 13.800 millones de años en el Big Bang: una expansión extraordinariamente rápida desde un estado inicial de densidad y temperatura infinitas.\n\nEvidencias del Big Bang:\n▸ Expansión del universo: las galaxias se alejan entre sí (descubierto por Edwin Hubble).\n▸ Radiación de fondo de microondas: el "eco" térmico del Big Bang, detectado en 1965.\n▸ Abundancia de elementos: la proporción de hidrógeno y helio en el universo coincide con las predicciones del modelo.\n\nEl universo se organiza en estrellas → sistemas planetarios → galaxias → cúmulos de galaxias → supercúmulos → filamentos cósmicos. La Vía Láctea es nuestra galaxia, una espiral con ~200.000 millones de estrellas.',
    links:[
      {label:'🌌 Universo — Wikipedia', url:'https://es.wikipedia.org/wiki/Universo'},
      {label:'💥 Big Bang — Wikipedia', url:'https://es.wikipedia.org/wiki/Big_Bang'},
      {label:'🌠 Vía Láctea — Wikipedia', url:'https://es.wikipedia.org/wiki/V%C3%ADa_L%C3%A1ctea'},
    ]},
  {id:'movimientostierras',cat:'astro',title:'Movimientos de la Tierra y la Luna',icon:'🔄',content:'La Tierra tiene dos movimientos principales:\n\n▸ Rotación: gira sobre su propio eje de oeste a este. Un día completo dura ~24 horas. Explica la sucesión del día y la noche.\n▸ Traslación: orbita alrededor del Sol en una trayectoria elíptica. Un año completo dura ~365,25 días. La inclinación del eje terrestre (23,5°) causa las estaciones del año: en verano el hemisferio norte recibe luz solar más directa; en invierno, más oblicua.\n\nLa Luna también tiene dos movimientos relevantes:\n▸ Rotación y traslación sincrónicas: siempre vemos la misma cara de la Luna.\n▸ Las fases lunares (nueva, creciente, llena, menguante) se deben al ángulo cambiante entre la Luna, la Tierra y el Sol.\n\nLos eclipses ocurren cuando el Sol, la Tierra y la Luna se alinean perfectamente.',
    links:[
      {label:'🔄 Rotación de la Tierra — Wikipedia', url:'https://es.wikipedia.org/wiki/Rotaci%C3%B3n_terrestre'},
      {label:'🌙 Luna — Wikipedia', url:'https://es.wikipedia.org/wiki/Luna'},
      {label:'🌑 Fases lunares — Wikipedia', url:'https://es.wikipedia.org/wiki/Fases_lunares'},
    ]},

];

