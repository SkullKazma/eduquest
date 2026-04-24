var QUIMICA_QUESTIONS = [[
  // SÍMBOLOS - FÁCIL
  {id:1,cat:'simbolos',dif:'facil',q:'¿Cuál es el símbolo del Oxígeno?',ops:['O','O2','Ox','Or'],ans:0,exp:'El símbolo O representa el oxígeno, es muy importante para la respiración.'},
  {id:2,cat:'simbolos',dif:'facil',q:'¿Cuál es el símbolo del Hidrógeno?',ops:['H','Hi','H2','Hr'],ans:0,exp:'El símbolo H es para el Hidrógeno, el elemento más ligero.'},
  {id:3,cat:'simbolos',dif:'facil',q:'¿Cuál es el símbolo del Carbono?',ops:['C','Ca','Co','Cb'],ans:0,exp:'C es Carbono, la base de toda la vida en la Tierra.'},
  {id:4,cat:'simbolos',dif:'facil',q:'¿Cuál es el símbolo del Nitrógeno?',ops:['N','Ni','Nr','Ng'],ans:0,exp:'N es Nitrógeno, forma el 78% del aire que respiramos.'},
  {id:5,cat:'simbolos',dif:'facil',q:'¿Cuál es el símbolo del Sodio?',ops:['So','S','Na','Nd'],ans:2,exp:'Na es Sodio, viene del latín Natrium.'},
  {id:6,cat:'simbolos',dif:'facil',q:'¿Cuál es el símbolo del Hierro?',ops:['Fe','Ir','Hr','Hi'],ans:0,exp:'Fe es Hierro, viene del latín Ferrum.'},
  {id:7,cat:'simbolos',dif:'facil',q:'¿Cuál es el símbolo del Oro?',ops:['Or','Ar','Au','Ag'],ans:2,exp:'Au es Oro, comes en latín Aurum, muy valioso.'},
  {id:8,cat:'simbolos',dif:'facil',q:'¿Cuál es el símbolo del Plata?',ops:['Pl','Ag','Sr','Au'],ans:1,exp:'Ag es Plata, viene del latín Argentum.'},
  {id:9,cat:'simbolos',dif:'facil',q:'¿Cuál es el símbolo del Cloro?',ops:['Cl','Cr','Co','Cc'],ans:0,exp:'Cl es Cloro, se usa para limpiar piscinas.'},
  {id:10,cat:'simbolos',dif:'facil',q:'¿Cuál es el símbolo del Neón?',ops:['Ne','N','Nn','No'],ans:0,exp:'Ne es Neón, brilla en los letreros luminosos.'},

  // SÍMBOLOS - MEDIO
  {id:11,cat:'simbolos',dif:'medio',q:'¿Cuál es el símbolo del Potasio?',ops:['Po','K','Kt','Kp'],ans:1,exp:'K es Potasio, viene del latín Kalium, en los plátanos.'},
  {id:12,cat:'simbolos',dif:'medio',q:'¿Cuál es el símbolo del Cobre?',ops:['Co','C','Cu','Cp'],ans:2,exp:'Cu es Cobre, buen conductor de electricidad.'},
  {id:13,cat:'simbolos',dif:'medio',q:'¿Cuál es el símbolo del Mercurio?',ops:['Mr','M','Hg','Mc'],ans:2,exp:'Hg es Mercurio, el único metal líquido a temperatura normal.'},
  {id:14,cat:'simbolos',dif:'medio',q:'¿Cuál es el símbolo del Flúor?',ops:['Fl','F','Fr','Fn'],ans:1,exp:'F es Flúor, se usa en pasta de dientes.'},
  {id:15,cat:'simbolos',dif:'medio',q:'¿Cuál es el símbolo del Yodo?',ops:['Io','Y','I','Yn'],ans:2,exp:'I es Yodo, importante para la tiroides.'},
  {id:16,cat:'simbolos',dif:'medio',q:'¿Cuál es el símbolo del Azufre?',ops:['Su','S','Sf','Sz'],ans:1,exp:'S es Azufre, huele a huevo podrido cuando quema.'},
  {id:17,cat:'simbolos',dif:'medio',q:'¿Cuál es el símbolo del Aluminio?',ops:['Al','A','Am','An'],ans:0,exp:'Al es Aluminio, ligero y resistente.'},
  {id:18,cat:'simbolos',dif:'medio',q:'¿Cuál es el símbolo del Silicio?',ops:['Si','S','Sl','Sm'],ans:0,exp:'Si es Silicio, base de la arena y la electrónica.'},
  {id:19,cat:'simbolos',dif:'medio',q:'¿Cuál es el símbolo del Calcio?',ops:['Ca','C','Cl','Cm'],ans:0,exp:'Ca es Calcio, importante para huesos fuertes.'},
  {id:20,cat:'simbolos',dif:'medio',q:'¿Cuál es el símbolo del Titanio?',ops:['Ti','T','Tm','Tn'],ans:0,exp:'Ti es Titanio, fuerte y ligero como la roca.'},

  // SÍMBOLOS - DIFÍCIL
  {id:21,cat:'simbolos',dif:'dificil',q:'¿Cuál es el símbolo del Tungsteno?',ops:['Tu','Ws','W','Wg'],ans:2,exp:'W es Tungsteno, tiene el punto de fusión más alto.'},
  {id:22,cat:'simbolos',dif:'dificil',q:'¿Cuál es el símbolo del Molibdeno?',ops:['Mo','M','Ml','Mb'],ans:0,exp:'Mo es Molibdeno, hace que el acero sea más fuerte.'},
  {id:23,cat:'simbolos',dif:'dificil',q:'¿Cuál es el símbolo del Vanadio?',ops:['V','Va','Vn','Vm'],ans:0,exp:'V es Vanadio, resiste la corrosión.'},
  {id:24,cat:'simbolos',dif:'dificil',q:'¿Cuál es el símbolo del Manganeso?',ops:['Mn','M','Mg','Ma'],ans:0,exp:'Mn es Manganeso, importante para los huesos.'},
  {id:25,cat:'simbolos',dif:'dificil',q:'¿Cuál es el símbolo del Platino?',ops:['Pl','Pt','P','Pn'],ans:1,exp:'Pt es Platino, más valioso que el oro.'},
  {id:26,cat:'simbolos',dif:'dificil',q:'¿Cuál es el símbolo del Tantalio?',ops:['Ta','T','Tn','Tl'],ans:0,exp:'Ta es Tantalio, en celulares y computadoras.'},
  {id:27,cat:'simbolos',dif:'dificil',q:'¿Cuál es el símbolo del Cromo?',ops:['Cr','C','Cg','Cm'],ans:0,exp:'Cr es Cromo, brillo en acero inoxidable.'},
  {id:28,cat:'simbolos',dif:'dificil',q:'¿Cuál es el símbolo del Cobalto?',ops:['Co','C','Cb','Cm'],ans:0,exp:'Co es Cobalto, da color azul al vidrio.'},
  {id:29,cat:'simbolos',dif:'dificil',q:'¿Cuál es el símbolo del Níquel?',ops:['Ni','N','Nk','Nm'],ans:0,exp:'Ni es Níquel, en monedas y aleaciones.'},
  {id:30,cat:'simbolos',dif:'dificil',q:'¿Cuál es el símbolo del Cerio?',ops:['Ce','C','Cr','Cm'],ans:0,exp:'Ce es Cerio, en encendedores de cigarrillos.'},

  // GRUPOS - FÁCIL
  {id:31,cat:'grupos',dif:'facil',q:'¿Qué grupo es el Hidrógeno?',ops:['18','1','8','2'],ans:1,exp:'El Hidrógeno está en el grupo 1, los metales alcalinos.'},
  {id:32,cat:'grupos',dif:'facil',q:'¿Qué grupo son los Gases Nobles?',ops:['1','8','17','18'],ans:3,exp:'Los Gases Nobles están en el grupo 18, muy estables.'},
  {id:33,cat:'grupos',dif:'facil',q:'¿Qué grupo son los Halógenos?',ops:['1','14','17','18'],ans:2,exp:'Los Halógenos están en el grupo 17, muy reactivos.'},
  {id:34,cat:'grupos',dif:'facil',q:'¿En qué grupo está el Sodio?',ops:['1','2','13','14'],ans:0,exp:'El Sodio está en el grupo 1 con los metales alcalinos.'},
  {id:35,cat:'grupos',dif:'facil',q:'¿En qué grupo está el Calcio?',ops:['1','2','13','18'],ans:1,exp:'El Calcio está en el grupo 2, metales alcalino-térreos.'},
  {id:36,cat:'grupos',dif:'facil',q:'¿En qué grupo está el Oxígeno?',ops:['14','15','16','17'],ans:2,exp:'El Oxígeno está en el grupo 16, anfígenos o calcógenos.'},
  {id:37,cat:'grupos',dif:'facil',q:'¿En qué grupo está el Cloro?',ops:['14','16','17','18'],ans:2,exp:'El Cloro está en el grupo 17 con los halógenos.'},
  {id:38,cat:'grupos',dif:'facil',q:'¿En qué grupo está el Nitrógeno?',ops:['14','15','16','17'],ans:1,exp:'El Nitrógeno está en el grupo 15, los nitrogenoides.'},
  {id:39,cat:'grupos',dif:'facil',q:'¿En qué grupo está el Carbono?',ops:['13','14','15','16'],ans:1,exp:'El Carbono está en el grupo 14, los carbonoides.'},
  {id:40,cat:'grupos',dif:'facil',q:'¿En qué grupo está el Boro?',ops:['12','13','14','15'],ans:1,exp:'El Boro está en el grupo 13, los boroides.'},

  // GRUPOS - MEDIO
  {id:41,cat:'grupos',dif:'medio',q:'¿En qué grupo está el Hierro?',ops:['4','6','8','10'],ans:2,exp:'El Hierro está en el grupo 8, metal de transición.'},
  {id:42,cat:'grupos',dif:'medio',q:'¿En qué grupo está el Cobre?',ops:['9','11','12','13'],ans:1,exp:'El Cobre está en el grupo 11, buen conductor.'},
  {id:43,cat:'grupos',dif:'medio',q:'¿En qué grupo está el Zinc?',ops:['10','11','12','13'],ans:2,exp:'El Zinc está en el grupo 12.'},
  {id:44,cat:'grupos',dif:'medio',q:'¿En qué grupo está el Aluminio?',ops:['11','12','13','14'],ans:2,exp:'El Aluminio está en el grupo 13.'},
  {id:45,cat:'grupos',dif:'medio',q:'¿En qué grupo está el Silicio?',ops:['13','14','15','16'],ans:1,exp:'El Silicio está en el grupo 14.'},
  {id:46,cat:'grupos',dif:'medio',q:'¿En qué grupo está el Fósforo?',ops:['14','15','16','17'],ans:1,exp:'El Fósforo está en el grupo 15.'},
  {id:47,cat:'grupos',dif:'medio',q:'¿En qué grupo está el Azufre?',ops:['15','16','17','18'],ans:1,exp:'El Azufre está en el grupo 16.'},
  {id:48,cat:'grupos',dif:'medio',q:'¿En qué grupo está el Flúor?',ops:['16','17','18','1'],ans:1,exp:'El Flúor está en el grupo 17 con los halógenos.'},
  {id:49,cat:'grupos',dif:'medio',q:'¿En qué grupo está el Potasio?',ops:['1','2','3','4'],ans:0,exp:'El Potasio está en el grupo 1.'},
  {id:50,cat:'grupos',dif:'medio',q:'¿En qué grupo está el Bromo?',ops:['15','16','17','18'],ans:2,exp:'El Bromo está en el grupo 17 con los halógenos.'},

  // PROPIEDADES - FÁCIL
  {id:51,cat:'propiedades',dif:'facil',q:'¿El Hierro es conductor de electricidad?',ops:['Sí','No','A veces','No sé'],ans:0,exp:'Sí, el Hierro es buen conductor de electricidad.'},
  {id:52,cat:'propiedades',dif:'facil',q:'¿El Oxígeno es un gas a temperatura ambiente?',ops:['Sí','No','Es líquido','Es sólido'],ans:0,exp:'Sí, el Oxígeno es un gas que respiramos.'},
  {id:53,cat:'propiedades',dif:'facil',q:'¿El Mercurio es un metal?',ops:['Sí','No','Es un gas','Es un metaloide'],ans:0,exp:'Sí, el Mercurio es un metal, pero líquido.'},
  {id:54,cat:'propiedades',dif:'facil',q:'¿El Carbono forma diamantes?',ops:['Sí','No','Solo con presión','Solo sintético'],ans:0,exp:'Sí, con mucha presión el Carbono forma diamantes.'},
  {id:55,cat:'propiedades',dif:'facil',q:'¿El Aluminio es más ligero que el acero?',ops:['Sí','No','Es igual','Depende'],ans:0,exp:'Sí, el Aluminio es más ligero que el acero.'},
  {id:56,cat:'propiedades',dif:'facil',q:'¿El Hidrógeno quema en el aire?',ops:['Sí','No','A veces','En el agua'],ans:0,exp:'Sí, el Hidrógeno quema en el aire con una llama azul.'},
  {id:57,cat:'propiedades',dif:'facil',q:'¿El Oro es muy denso?',ops:['Sí','No','Es muy ligero','Es lo más ligero'],ans:0,exp:'Sí, el Oro es muy denso y pesado.'},
  {id:58,cat:'propiedades',dif:'facil',q:'¿El Sodio reacciona con el agua?',ops:['Sí','No','Muy lentamente','No reacciona'],ans:0,exp:'Sí, el Sodio reacciona violentamente con el agua.'},
  {id:59,cat:'propiedades',dif:'facil',q:'¿Los Gases Nobles son muy reactivos?',ops:['Sí','No','Muy poco','Depende'],ans:1,exp:'No, los Gases Nobles no reaccionan casi nunca.'},
  {id:60,cat:'propiedades',dif:'facil',q:'¿El Azufre es un sólido amarillo?',ops:['Sí','No','Es amarillo verdoso','Es gris'],ans:0,exp:'Sí, el Azufre es un sólido amarillo.'},

  // ── SÍMBOLOS EXTRA – FÁCIL (61-70) ──
  {id:61,cat:'simbolos',dif:'facil',q:'¿Cuál es el símbolo del Helio?',ops:['H','He','Hi','Hn'],ans:1,exp:'He es Helio, gas noble que hace volar los globos.'},
  {id:62,cat:'simbolos',dif:'facil',q:'¿Cuál es el símbolo del Litio?',ops:['Li','L','Lt','Ln'],ans:0,exp:'Li es Litio, metal alcalino usado en baterías de celular.'},
  {id:63,cat:'simbolos',dif:'facil',q:'¿Cuál es el símbolo del Magnesio?',ops:['Ma','Mg','Mn','Mi'],ans:1,exp:'Mg es Magnesio, esencial para la fotosíntesis de las plantas.'},
  {id:64,cat:'simbolos',dif:'facil',q:'¿Cuál es el símbolo del Fósforo?',ops:['Fo','Ph','Fs','P'],ans:3,exp:'P es Fósforo, esencial para el ADN y los huesos.'},
  {id:65,cat:'simbolos',dif:'facil',q:'¿Cuál es el símbolo del Argón?',ops:['A','Ag','Ar','An'],ans:2,exp:'Ar es Argón, el gas noble más abundante en la atmósfera.'},
  {id:66,cat:'simbolos',dif:'facil',q:'¿Cuál es el símbolo del Bromo?',ops:['B','Br','Bm','Bo'],ans:1,exp:'Br es Bromo, el único no metal líquido a temperatura ambiente.'},
  {id:67,cat:'simbolos',dif:'facil',q:'¿Cuál es el símbolo del Zinc?',ops:['Z','Zn','Zi','Zm'],ans:1,exp:'Zn es Zinc, protege el hierro de la oxidación (galvanizado).'},
  {id:68,cat:'simbolos',dif:'facil',q:'¿Cuál es el símbolo del Plomo?',ops:['Pb','Pl','Pm','Pd'],ans:0,exp:'Pb viene del latín Plumbum; se usaba en tuberías antiguas.'},
  {id:69,cat:'simbolos',dif:'facil',q:'¿Cuál es el símbolo del Estaño?',ops:['Et','Sn','St','En'],ans:1,exp:'Sn es Estaño, del latín Stannum; forma el bronce con el cobre.'},
  {id:70,cat:'simbolos',dif:'facil',q:'¿Cuál es el símbolo del Titanio?',ops:['Ti','T','Tn','Tm'],ans:0,exp:'Ti es Titanio, tan fuerte como el acero pero mucho más ligero.'},

  // ── SÍMBOLOS EXTRA – MEDIO (71-80) ──
  {id:71,cat:'simbolos',dif:'medio',q:'¿Cuál es el símbolo del Cromo?',ops:['Cr','Cm','Ch','Co'],ans:0,exp:'Cr es Cromo, da brillo al acero inoxidable y colores a gemas.'},
  {id:72,cat:'simbolos',dif:'medio',q:'¿Cuál es el símbolo del Níquel?',ops:['Ni','N','Nm','Nk'],ans:0,exp:'Ni es Níquel, en monedas, baterías y aleaciones resistentes.'},
  {id:73,cat:'simbolos',dif:'medio',q:'¿Cuál es el símbolo del Cobalto?',ops:['Co','Cb','Ct','Cn'],ans:0,exp:'Co es Cobalto, da el color azul al vidrio y a la cerámica.'},
  {id:74,cat:'simbolos',dif:'medio',q:'¿Cuál es el símbolo del Vanadio?',ops:['Va','V','Vd','Vm'],ans:1,exp:'V es Vanadio, endurece el acero de herramientas.'},
  {id:75,cat:'simbolos',dif:'medio',q:'¿Cuál es el símbolo del Estroncio?',ops:['Es','Sr','St','Sm'],ans:1,exp:'Sr es Estroncio, da el color rojo brillante a los fuegos artificiales.'},
  {id:76,cat:'simbolos',dif:'medio',q:'¿Cuál es el símbolo del Bario?',ops:['Ba','Br','B','Bn'],ans:0,exp:'Ba es Bario, se usa como contraste en radiografías digestivas.'},
  {id:77,cat:'simbolos',dif:'medio',q:'¿Cuál es el símbolo del Xenón?',ops:['Xn','X','Xe','Xo'],ans:2,exp:'Xe es Xenón, se usa en faros de autos y como anestésico.'},
  {id:78,cat:'simbolos',dif:'medio',q:'¿Cuál es el símbolo del Cesio?',ops:['Ce','Cs','C','Cn'],ans:1,exp:'Cs es Cesio, metal alcalino casi líquido a temperatura ambiente.'},
  {id:79,cat:'simbolos',dif:'medio',q:'¿Cuál es el símbolo del Germanio?',ops:['Ge','Gr','Gm','Gn'],ans:0,exp:'Ge es Germanio, metaloide semiconductor predicho por Mendeleev.'},
  {id:80,cat:'simbolos',dif:'medio',q:'¿Cuál es el símbolo del Manganeso?',ops:['Mn','M','Mg','Ma'],ans:0,exp:'Mn es Manganeso, importante en la fabricación del acero.'},

  // ── SÍMBOLOS EXTRA – DIFÍCIL (81-90) ──
  {id:81,cat:'simbolos',dif:'dificil',q:'¿Cuál es el símbolo del Disprosio?',ops:['Di','Ds','Dy','Dp'],ans:2,exp:'Dy es Disprosio, tierra rara esencial para imanes de motores eléctricos.'},
  {id:82,cat:'simbolos',dif:'dificil',q:'¿Cuál es el símbolo del Neodimio?',ops:['Nd','Ne','Nm','Ng'],ans:0,exp:'Nd es Neodimio, forma los imanes más potentes del mundo.'},
  {id:83,cat:'simbolos',dif:'dificil',q:'¿Cuál es el símbolo del Hafnio?',ops:['Hf','Ha','Hm','Hn'],ans:0,exp:'Hf es Hafnio, se usa en los transistores de chips modernos.'},
  {id:84,cat:'simbolos',dif:'dificil',q:'¿Cuál es el símbolo del Osmio?',ops:['Os','Om','O','Ot'],ans:0,exp:'Os es Osmio, el elemento más denso de la tabla periódica.'},
  {id:85,cat:'simbolos',dif:'dificil',q:'¿Cuál es el símbolo del Iridio?',ops:['Ir','Id','Ii','Im'],ans:0,exp:'Ir es Iridio, muy resistente a la corrosión, en bujías y plumas.'},
  {id:86,cat:'simbolos',dif:'dificil',q:'¿Cuál es el símbolo del Rodio?',ops:['Ro','Rh','Rd','Rm'],ans:1,exp:'Rh es Rodio, uno de los metales más caros del mundo.'},
  {id:87,cat:'simbolos',dif:'dificil',q:'¿Cuál es el símbolo del Paladio?',ops:['Pa','Pd','Pl','Pm'],ans:1,exp:'Pd es Paladio, en catalizadores de autos y electrónica.'},
  {id:88,cat:'simbolos',dif:'dificil',q:'¿Cuál es el símbolo del Bismuto?',ops:['Bi','Bs','Bm','Bn'],ans:0,exp:'Bi es Bismuto, forma cristales iridiscentes y está en el Pepto-Bismol.'},
  {id:89,cat:'simbolos',dif:'dificil',q:'¿Cuál es el símbolo del Antimonio?',ops:['An','Sb','At','Am'],ans:1,exp:'Sb es Antimonio, del latín Stibium, usado como retardante de llamas.'},
  {id:90,cat:'simbolos',dif:'dificil',q:'¿Cuál es el símbolo del Rubidio?',ops:['Ru','Rb','Rd','Rm'],ans:1,exp:'Rb es Rubidio, metal alcalino que se inflama espontáneamente en el aire.'},

  // ── GRUPOS EXTRA – FÁCIL (91-100) ──
  {id:91,cat:'grupos',dif:'facil',q:'¿Cuántos períodos tiene la tabla periódica?',ops:['5','6','7','8'],ans:2,exp:'La tabla periódica tiene 7 períodos (las filas horizontales).'},
  {id:92,cat:'grupos',dif:'facil',q:'¿Cuántos grupos tiene la tabla periódica?',ops:['14','16','17','18'],ans:3,exp:'La tabla periódica tiene 18 grupos (las columnas verticales).'},
  {id:93,cat:'grupos',dif:'facil',q:'¿Qué son los grupos en la tabla periódica?',ops:['Las filas','Las columnas','Los colores','Los períodos'],ans:1,exp:'Los grupos son las columnas verticales; los elementos de un mismo grupo tienen propiedades similares.'},
  {id:94,cat:'grupos',dif:'facil',q:'¿El Helio está en el grupo 18?',ops:['Sí','No','Está en el 1','Está en el 2'],ans:0,exp:'Sí, el Helio está en el grupo 18 de los gases nobles.'},
  {id:95,cat:'grupos',dif:'facil',q:'¿El Litio está en el grupo 1?',ops:['Sí','No','Está en el 2','Está en el 17'],ans:0,exp:'Sí, el Litio es un metal alcalino del grupo 1.'},
  {id:96,cat:'grupos',dif:'facil',q:'¿El Magnesio está en el grupo 2?',ops:['Sí','No','Está en el 1','Está en el 3'],ans:0,exp:'Sí, el Magnesio es un metal alcalino-térreo del grupo 2.'},
  {id:97,cat:'grupos',dif:'facil',q:'¿En qué período está el Hidrógeno?',ops:['Período 1','Período 2','Período 3','Período 4'],ans:0,exp:'El Hidrógeno está en el período 1, el más corto con solo 2 elementos.'},
  {id:98,cat:'grupos',dif:'facil',q:'¿En qué período está el Sodio?',ops:['Período 1','Período 2','Período 3','Período 4'],ans:2,exp:'El Sodio está en el período 3.'},
  {id:99,cat:'grupos',dif:'facil',q:'¿El Flúor está en el grupo 17?',ops:['Sí, con los halógenos','No','Está en el 16','Está en el 18'],ans:0,exp:'Sí, el Flúor es el primer halógeno del grupo 17.'},
  {id:100,cat:'grupos',dif:'facil',q:'¿Cuántos elementos tiene el período 1?',ops:['1','2','3','4'],ans:1,exp:'El período 1 solo tiene 2 elementos: Hidrógeno y Helio.'},

  // ── GRUPOS EXTRA – MEDIO (101-110) ──
  {id:101,cat:'grupos',dif:'medio',q:'¿En qué período está el Potasio?',ops:['Período 2','Período 3','Período 4','Período 5'],ans:2,exp:'El Potasio está en el período 4.'},
  {id:102,cat:'grupos',dif:'medio',q:'¿En qué período está el Oro?',ops:['Período 4','Período 5','Período 6','Período 7'],ans:2,exp:'El Oro está en el período 6.'},
  {id:103,cat:'grupos',dif:'medio',q:'¿Qué elemento NO es halógeno?',ops:['Flúor','Cloro','Bromo','Oxígeno'],ans:3,exp:'El Oxígeno no es halógeno; pertenece al grupo 16 (calcógenos).'},
  {id:104,cat:'grupos',dif:'medio',q:'¿Qué elemento NO es gas noble?',ops:['Neón','Argón','Nitrógeno','Xenón'],ans:2,exp:'El Nitrógeno pertenece al grupo 15, no al 18 de los gases nobles.'},
  {id:105,cat:'grupos',dif:'medio',q:'¿Qué elemento NO es metal alcalino?',ops:['Litio','Sodio','Calcio','Potasio'],ans:2,exp:'El Calcio es metal alcalino-térreo (grupo 2), no alcalino (grupo 1).'},
  {id:106,cat:'grupos',dif:'medio',q:'¿En qué grupo está el Oro?',ops:['10','11','12','13'],ans:1,exp:'El Oro está en el grupo 11, junto al Cobre y la Plata.'},
  {id:107,cat:'grupos',dif:'medio',q:'¿Qué tienen en común los elementos de un mismo grupo?',ops:['Misma masa atómica','Mismos electrones externos','Mismo número atómico','Mismo período'],ans:1,exp:'Los elementos del mismo grupo tienen igual número de electrones en su capa más externa.'},
  {id:108,cat:'grupos',dif:'medio',q:'Los lantánidos y actínidos se ubican en...',ops:['La parte superior','Dos filas separadas debajo','El centro','La derecha'],ans:1,exp:'Los lantánidos y actínidos se muestran en dos filas separadas debajo de la tabla principal.'},
  {id:109,cat:'grupos',dif:'medio',q:'¿Cuántos elementos tiene el período 2?',ops:['2','6','8','10'],ans:2,exp:'El período 2 tiene 8 elementos: del Litio al Neón.'},
  {id:110,cat:'grupos',dif:'medio',q:'¿Cuántos elementos tiene el período 4?',ops:['8','12','18','20'],ans:2,exp:'El período 4 tiene 18 elementos, incluyendo los primeros metales de transición.'},

  // ── GRUPOS EXTRA – DIFÍCIL (111-120) ──
  {id:111,cat:'grupos',dif:'dificil',q:'¿En qué grupo está el Escandio?',ops:['2','3','4','5'],ans:1,exp:'El Escandio está en el grupo 3, el primer metal de transición.'},
  {id:112,cat:'grupos',dif:'dificil',q:'¿En qué grupo está el Manganeso?',ops:['6','7','8','9'],ans:1,exp:'El Manganeso está en el grupo 7.'},
  {id:113,cat:'grupos',dif:'dificil',q:'¿En qué grupo está el Cobalto?',ops:['8','9','10','11'],ans:1,exp:'El Cobalto está en el grupo 9.'},
  {id:114,cat:'grupos',dif:'dificil',q:'¿En qué grupo está el Níquel?',ops:['9','10','11','12'],ans:1,exp:'El Níquel está en el grupo 10.'},
  {id:115,cat:'grupos',dif:'dificil',q:'¿En qué grupo está la Plata?',ops:['10','11','12','13'],ans:1,exp:'La Plata está en el grupo 11, junto al Cobre y el Oro.'},
  {id:116,cat:'grupos',dif:'dificil',q:'¿En qué grupo está el Mercurio?',ops:['11','12','13','14'],ans:1,exp:'El Mercurio está en el grupo 12.'},
  {id:117,cat:'grupos',dif:'dificil',q:'¿En qué grupo está el Germanio?',ops:['13','14','15','16'],ans:1,exp:'El Germanio está en el grupo 14, es un metaloide semiconductor.'},
  {id:118,cat:'grupos',dif:'dificil',q:'¿En qué grupo está el Plomo?',ops:['13','14','15','16'],ans:1,exp:'El Plomo está en el grupo 14, metal post-transición.'},
  {id:119,cat:'grupos',dif:'dificil',q:'¿Cuántos grupos tienen los metales de transición?',ops:['8','10','12','18'],ans:1,exp:'Los metales de transición ocupan los grupos 3 al 12, es decir, 10 grupos.'},
  {id:120,cat:'grupos',dif:'dificil',q:'¿En qué grupo están los calcógenos (anfígenos)?',ops:['14','15','16','17'],ans:2,exp:'Los calcógenos son el grupo 16: Oxígeno, Azufre, Selenio, Teluro, Polonio, Livermorio.'},

  // ── PROPIEDADES EXTRA – FÁCIL (121-130) ──
  {id:121,cat:'propiedades',dif:'facil',q:'¿El Cobre es buen conductor de electricidad?',ops:['Sí','No','Regular','Muy poco'],ans:0,exp:'Sí, el Cobre es uno de los mejores conductores, por eso está en los cables.'},
  {id:122,cat:'propiedades',dif:'facil',q:'¿El Diamante está hecho de qué elemento?',ops:['Silicio','Carbono','Platino','Hidrógeno'],ans:1,exp:'El Diamante es la forma más dura del Carbono puro.'},
  {id:123,cat:'propiedades',dif:'facil',q:'¿El Hierro se oxida formando herrumbre?',ops:['Sí','No','Solo en agua de mar','Solo caliente'],ans:0,exp:'Sí, el Hierro se oxida con oxígeno y agua formando óxido de hierro (herrumbre).'},
  {id:124,cat:'propiedades',dif:'facil',q:'¿El Helio es más pesado que el aire?',ops:['Sí','No','Es igual','Depende'],ans:1,exp:'No, el Helio es más ligero que el aire, por eso los globos suben.'},
  {id:125,cat:'propiedades',dif:'facil',q:'¿El Oxígeno es necesario para que algo arda?',ops:['Sí','No','Solo para metales','Solo en líquidos'],ans:0,exp:'Sí, el Oxígeno es esencial para la combustión.'},
  {id:126,cat:'propiedades',dif:'facil',q:'¿Cuál es el metal más ligero de todos?',ops:['Aluminio','Sodio','Litio','Magnesio'],ans:2,exp:'El Litio es el metal más ligero, con densidad de solo 0.53 g/cm³.'},
  {id:127,cat:'propiedades',dif:'facil',q:'¿El Agua (H₂O) contiene Oxígeno e...?',ops:['Helio','Hidrógeno','Nitrógeno','Carbono'],ans:1,exp:'El Agua tiene 2 átomos de Hidrógeno y 1 de Oxígeno por molécula.'},
  {id:128,cat:'propiedades',dif:'facil',q:'¿El Hierro se atrae con un imán?',ops:['Sí','No','Solo caliente','Solo puro'],ans:0,exp:'Sí, el Hierro es ferromagnético y es atraído por los imanes.'},
  {id:129,cat:'propiedades',dif:'facil',q:'¿Cuál de estos es un gas a temperatura ambiente?',ops:['Hierro','Mercurio','Cloro','Aluminio'],ans:2,exp:'El Cloro (Cl) es un gas amarillo-verdoso a temperatura ambiente.'},
  {id:130,cat:'propiedades',dif:'facil',q:'¿El Plomo es tóxico para los humanos?',ops:['Sí','No','Solo en grandes dosis','Solo si se toca'],ans:0,exp:'Sí, el Plomo es muy tóxico, especialmente para el desarrollo cerebral de los niños.'},

  // ── PROPIEDADES EXTRA – MEDIO (131-140) ──
  {id:131,cat:'propiedades',dif:'medio',q:'¿Cuál es el elemento más electronegativo?',ops:['Oxígeno','Cloro','Nitrógeno','Flúor'],ans:3,exp:'El Flúor es el elemento más electronegativo (3.98 en la escala de Pauling).'},
  {id:132,cat:'propiedades',dif:'medio',q:'¿Cuántos elementos hay en la tabla periódica?',ops:['100','108','118','120'],ans:2,exp:'Hay 118 elementos confirmados, del Hidrógeno al Oganesón.'},
  {id:133,cat:'propiedades',dif:'medio',q:'¿El número atómico indica cuántos…?',ops:['Neutrones','Protones','Electrones externos','Isótopos'],ans:1,exp:'El número atómico es el número de protones en el núcleo del átomo.'},
  {id:134,cat:'propiedades',dif:'medio',q:'¿Qué partícula tiene carga negativa?',ops:['Protón','Neutrón','Electrón','Núcleo'],ans:2,exp:'Los electrones tienen carga negativa y orbitan alrededor del núcleo.'},
  {id:135,cat:'propiedades',dif:'medio',q:'¿La masa atómica se mide en…?',ops:['Gramos','Kilogramos','UMA','Libras'],ans:2,exp:'La masa atómica se mide en Unidades de Masa Atómica (UMA o uma).'},
  {id:136,cat:'propiedades',dif:'medio',q:'¿Cuál es el elemento más abundante en el universo?',ops:['Oxígeno','Helio','Carbono','Hidrógeno'],ans:3,exp:'El Hidrógeno forma el 75% de toda la materia del universo.'},
  {id:137,cat:'propiedades',dif:'medio',q:'¿Cuál es el elemento más abundante en la corteza terrestre?',ops:['Silicio','Hierro','Aluminio','Oxígeno'],ans:3,exp:'El Oxígeno es el elemento más abundante en la corteza terrestre (46%).'},
  {id:138,cat:'propiedades',dif:'medio',q:'¿El Oro es buen conductor de electricidad?',ops:['Sí','No','Regular','Solo a altas temperaturas'],ans:0,exp:'Sí, el Oro es excelente conductor y resistente a la oxidación, por eso se usa en electrónica.'},
  {id:139,cat:'propiedades',dif:'medio',q:'¿Cuál de estos es un metaloide?',ops:['Aluminio','Silicio','Fósforo','Azufre'],ans:1,exp:'El Silicio es un metaloide con propiedades intermedias entre metal y no metal.'},
  {id:140,cat:'propiedades',dif:'medio',q:'¿Quién creó la tabla periódica moderna?',ops:['Einstein','Newton','Mendeleev','Curie'],ans:2,exp:'Dmitri Mendeleev propuso la tabla periódica en 1869 ordenando los elementos por peso atómico.'},

  // ── PROPIEDADES EXTRA – DIFÍCIL (141-150) ──
  {id:141,cat:'propiedades',dif:'dificil',q:'¿Cuál es el elemento con mayor punto de fusión?',ops:['Hierro','Carbono','Wolframio','Osmio'],ans:2,exp:'El Wolframio (W) tiene el punto de fusión más alto: 3422 °C.'},
  {id:142,cat:'propiedades',dif:'dificil',q:'¿Cuál es el elemento más denso?',ops:['Oro','Platino','Osmio','Iridio'],ans:2,exp:'El Osmio es el elemento más denso: 22.59 g/cm³.'},
  {id:143,cat:'propiedades',dif:'dificil',q:'¿Cuántos electrones tiene el Carbono?',ops:['4','6','8','12'],ans:1,exp:'El Carbono tiene número atómico 6, por tanto tiene 6 protones y 6 electrones.'},
  {id:144,cat:'propiedades',dif:'dificil',q:'¿Cuántos protones tiene el Uranio?',ops:['88','90','92','94'],ans:2,exp:'El Uranio tiene número atómico 92, es decir, 92 protones.'},
  {id:145,cat:'propiedades',dif:'dificil',q:'¿Qué propiedad aumenta de izquierda a derecha en un período?',ops:['Radio atómico','Electronegatividad','Carácter metálico','Reactividad'],ans:1,exp:'La electronegatividad aumenta de izquierda a derecha porque el núcleo atrae más a los electrones.'},
  {id:146,cat:'propiedades',dif:'dificil',q:'¿El radio atómico aumenta o disminuye al bajar en un grupo?',ops:['Aumenta','Disminuye','Se mantiene igual','Varía sin patrón'],ans:0,exp:'El radio atómico aumenta al bajar en un grupo porque se añaden más capas de electrones.'},
  {id:147,cat:'propiedades',dif:'dificil',q:'¿Cuántos electrones caben en la primera capa del átomo?',ops:['2','4','6','8'],ans:0,exp:'La primera capa (nivel 1) puede contener un máximo de 2 electrones.'},
  {id:148,cat:'propiedades',dif:'dificil',q:'¿El Carbono-14 se usa para…?',ops:['Energía nuclear','Fechar fósiles','Medicina general','Construcción'],ans:1,exp:'El Carbono-14 es un isótopo radiactivo usado para datar restos orgánicos y fósiles.'},
  {id:149,cat:'propiedades',dif:'dificil',q:'¿Qué elemento es el combustible principal de los reactores nucleares?',ops:['Plutonio','Uranio','Radio','Torio'],ans:1,exp:'El Uranio-235 es el combustible más usado en los reactores nucleares del mundo.'},
  {id:150,cat:'propiedades',dif:'dificil',q:'¿Cuál tiene la mayor energía de ionización de todos los elementos?',ops:['Sodio','Helio','Argón','Flúor'],ans:1,exp:'El Helio tiene la mayor energía de ionización porque sus electrones están muy unidos al núcleo pequeño.'},

  // ── ADIVINA EL ELEMENTO – FÁCIL (151-160) ──
  {id:151,cat:'adivina',dif:'facil',q:'¿Qué elemento hace que los globos floten y hace tu voz más aguda?',ops:['Hidrógeno','Nitrógeno','Helio','Neón'],ans:2,exp:'El Helio (He) es más ligero que el aire y sus moléculas vibran rápido, cambiando el sonido de tu voz.'},
  {id:152,cat:'adivina',dif:'facil',q:'¿Qué elemento forman los huesos y los dientes junto con el fósforo?',ops:['Magnesio','Calcio','Sodio','Potasio'],ans:1,exp:'El Calcio (Ca) en forma de fosfato de calcio es el material principal de huesos y dientes.'},
  {id:153,cat:'adivina',dif:'facil',q:'¿Qué elemento está en el agua y también lo respiramos?',ops:['Nitrógeno','Hidrógeno','Carbono','Oxígeno'],ans:3,exp:'El Oxígeno (O) forma parte del agua (H₂O) y es esencial para la respiración.'},
  {id:154,cat:'adivina',dif:'facil',q:'¿Qué elemento amarillo con olor desagradable abunda cerca de los volcanes?',ops:['Fósforo','Azufre','Cloro','Arsénico'],ans:1,exp:'El Azufre (S) es amarillo y huele a huevos podridos; es abundante en zonas volcánicas.'},
  {id:155,cat:'adivina',dif:'facil',q:'¿Qué metal precioso amarillo se usa en joyería y nunca se oxida?',ops:['Plata','Cobre','Hierro','Oro'],ans:3,exp:'El Oro (Au) es un metal precioso que no se oxida ni corroe con el tiempo.'},
  {id:156,cat:'adivina',dif:'facil',q:'¿Qué elemento se usa para desinfectar el agua de las piscinas?',ops:['Flúor','Yodo','Cloro','Bromo'],ans:2,exp:'El Cloro (Cl) mata bacterias y gérmenes, por eso se usa en piscinas y agua potable.'},
  {id:157,cat:'adivina',dif:'facil',q:'¿Qué metal líquido a temperatura normal se usaba en termómetros?',ops:['Galio','Mercurio','Cesio','Sodio'],ans:1,exp:'El Mercurio (Hg) era el metal líquido de los termómetros clásicos. Hoy se evita por su toxicidad.'},
  {id:158,cat:'adivina',dif:'facil',q:'¿Qué elemento forma el grafito de los lápices?',ops:['Plomo','Grafito','Carbono','Silicio'],ans:2,exp:'El grafito es una forma de Carbono puro (C) con átomos en capas deslizantes.'},
  {id:159,cat:'adivina',dif:'facil',q:'¿Qué metal rojizo está en los cables eléctricos de tu casa?',ops:['Hierro','Aluminio','Cobre','Plata'],ans:2,exp:'El Cobre (Cu) es un excelente conductor y su color rojizo lo hace inconfundible.'},
  {id:160,cat:'adivina',dif:'facil',q:'¿Qué metal ligero y resistente se usa en latas de refresco y aviones?',ops:['Titanio','Aluminio','Magnesio','Estaño'],ans:1,exp:'El Aluminio (Al) es ligero, resistente a la corrosión y fácil de moldear.'},

  // ── ADIVINA EL ELEMENTO – MEDIO (161-170) ──
  {id:161,cat:'adivina',dif:'medio',q:'Soy un gas noble que brilla con luz roja-naranja en los anuncios luminosos. ¿Quién soy?',ops:['Argón','Xenón','Neón','Kriptón'],ans:2,exp:'El Neón (Ne) emite la característica luz roja-naranja de los letreros de neón.'},
  {id:162,cat:'adivina',dif:'medio',q:'Soy el metal alcalino que forma la sal de mesa al unirme con el Cloro. ¿Quién soy?',ops:['Potasio','Litio','Cesio','Sodio'],ans:3,exp:'Sodio (Na) + Cloro (Cl) = NaCl, la sal de mesa común.'},
  {id:163,cat:'adivina',dif:'medio',q:'Soy un metaloide semiconductor, la base de los chips y los paneles solares. ¿Quién soy?',ops:['Germanio','Silicio','Arsénico','Boro'],ans:1,exp:'El Silicio (Si) es el semiconductor más importante de la tecnología moderna.'},
  {id:164,cat:'adivina',dif:'medio',q:'Soy el único no metal líquido a temperatura ambiente. ¿Quién soy?',ops:['Mercurio','Yodo','Bromo','Cloro'],ans:2,exp:'El Bromo (Br) es el único no metal que es líquido a temperatura ambiente (25 °C).'},
  {id:165,cat:'adivina',dif:'medio',q:'Soy el halógeno que se usa en la pasta de dientes para proteger el esmalte. ¿Quién soy?',ops:['Cloro','Yodo','Flúor','Bromo'],ans:2,exp:'El Flúor (F) fortalece el esmalte y previene las caries; está en la pasta dental.'},
  {id:166,cat:'adivina',dif:'medio',q:'Soy esencial para la tiroides y me uso como antiséptico. Soy de color violeta. ¿Quién soy?',ops:['Bromo','Cloro','Flúor','Yodo'],ans:3,exp:'El Yodo (I) es un sólido violeta-negro que se usa como antiséptico y es vital para la tiroides.'},
  {id:167,cat:'adivina',dif:'medio',q:'Soy el metal de transición rojizo, excelente conductor de calor y electricidad. ¿Quién soy?',ops:['Zinc','Hierro','Cobre','Níquel'],ans:2,exp:'El Cobre (Cu) tiene un color rojizo característico y es el segundo mejor conductor metálico.'},
  {id:168,cat:'adivina',dif:'medio',q:'Soy un gas inerte que se usa en bombillas y soldadura para evitar la oxidación. ¿Quién soy?',ops:['Neón','Helio','Xenón','Argón'],ans:3,exp:'El Argón (Ar) es el gas noble más barato y abundante; protege metales en soldadura y bombillas.'},
  {id:169,cat:'adivina',dif:'medio',q:'Soy el metal que da el rojo brillante a los fuegos artificiales. ¿Quién soy?',ops:['Bario','Litio','Estroncio','Calcio'],ans:2,exp:'El Estroncio (Sr) produce el color rojo intenso que ves en los fuegos artificiales.'},
  {id:170,cat:'adivina',dif:'medio',q:'Soy el metal alcalino-térreo esencial para los músculos y los nervios. Estoy en los plátanos. ¿Quién soy?',ops:['Calcio','Magnesio','Potasio','Sodio'],ans:2,exp:'El Potasio (K) es vital para el sistema nervioso y muscular; los plátanos son ricos en él.'},

  // ── ADIVINA EL ELEMENTO – DIFÍCIL (171-180) ──
  {id:171,cat:'adivina',dif:'dificil',q:'Soy la tierra rara que está en los imanes de tus auriculares. Número atómico 60. ¿Quién soy?',ops:['Samario','Gadolinio','Neodimio','Disprosio'],ans:2,exp:'El Neodimio (Nd, Z=60) forma los imanes permanentes más potentes del mundo.'},
  {id:172,cat:'adivina',dif:'dificil',q:'Soy el primer elemento transuránico creado artificialmente. ¿Quién soy?',ops:['Plutonio','Americio','Neptunio','Curio'],ans:2,exp:'El Neptunio (Np) fue el primer elemento más pesado que el Uranio sintetizado en laboratorio (1940).'},
  {id:173,cat:'adivina',dif:'dificil',q:'Soy el actínido radiactivo dentro de los detectores de humo de tu casa. ¿Quién soy?',ops:['Curio','Torio','Americio','Californio'],ans:2,exp:'El Americio-241 (Am) ioniza el aire dentro del detector; cualquier humo interrumpe esa corriente.'},
  {id:174,cat:'adivina',dif:'dificil',q:'Soy el metal con el punto de fusión más alto de todos: 3422 °C. ¿Quién soy?',ops:['Iridio','Osmio','Platino','Wolframio'],ans:3,exp:'El Wolframio (W) aguanta temperaturas extremas; por eso se usaba en los filamentos de las bombillas.'},
  {id:175,cat:'adivina',dif:'dificil',q:'Soy el elemento más denso de la tabla periódica. ¿Quién soy?',ops:['Oro','Platino','Iridio','Osmio'],ans:3,exp:'El Osmio (Os) es el más denso de todos los elementos: 22.59 g/cm³.'},
  {id:176,cat:'adivina',dif:'dificil',q:'Marie Curie me descubrió y me nombró por su país natal. ¿Quién soy?',ops:['Radio','Curio','Polonio','Actinio'],ans:2,exp:'El Polonio (Po) fue nombrado por Polonia, el país natal de Marie Curie.'},
  {id:177,cat:'adivina',dif:'dificil',q:'Soy el metal alcalino que define la duración del segundo en los relojes atómicos. ¿Quién soy?',ops:['Rubidio','Litio','Francio','Cesio'],ans:3,exp:'El Cesio-133 (Cs) es la base del reloj atómico; su vibración define el segundo con máxima precisión.'},
  {id:178,cat:'adivina',dif:'dificil',q:'Soy el gas noble usado como anestesia en algunas cirugías especiales. ¿Quién soy?',ops:['Argón','Kriptón','Xenón','Radón'],ans:2,exp:'El Xenón (Xe) tiene propiedades anestésicas y es usado en medicina como alternativa natural.'},
  {id:179,cat:'adivina',dif:'dificil',q:'Soy un metal de transición muy raro y caro, en los catalizadores de los tubos de escape. ¿Quién soy?',ops:['Paladio','Iridio','Rodio','Platino'],ans:2,exp:'El Rodio (Rh) es uno de los metales más caros y es clave en los catalizadores de automóviles.'},
  {id:180,cat:'adivina',dif:'dificil',q:'Soy el primer lantánido de la tabla y le doy nombre a toda mi familia. ¿Quién soy?',ops:['Cerio','Lantano','Praseodimio','Neodimio'],ans:1,exp:'El Lantano (La, Z=57) es el primer lantánido y da nombre al grupo de las "tierras raras".'},

  // ══════════════════════════════════════════════════════════════
  // REACCIONES QUÍMICAS – 1° MEDIO
  // ══════════════════════════════════════════════════════════════

  // REACCIONES – FÁCIL
  {id:201,cat:'reacciones',dif:'facil',q:'¿Cómo se llama al proceso por el cual el hierro se oxida en presencia de oxígeno y agua?',ops:['Combustión','Fotosíntesis','Oxidación (herrumbre)','Fermentación'],ans:2,exp:'La oxidación del hierro (herrumbre) es una reacción química cotidiana: el hierro reacciona lentamente con el oxígeno y la humedad formando óxido de hierro (III), de color rojizo.'},
  {id:202,cat:'reacciones',dif:'facil',q:'¿Qué tipo de reacción química ocurre cuando quemas una vela?',ops:['Fermentación','Combustión','Precipitación','Descomposición'],ans:1,exp:'La combustión es la reacción del combustible (cera de parafina) con el oxígeno del aire, produciendo calor, luz, CO₂ y agua.'},
  {id:203,cat:'reacciones',dif:'facil',q:'¿Cuál es una evidencia de que está ocurriendo una reacción química?',ops:['El agua se congela','Se produce un gas, hay cambio de color, se forma un precipitado o hay cambio de temperatura','El azúcar se disuelve en agua','El hielo se derrite'],ans:1,exp:'Los cambios físicos no generan nuevas sustancias. Las reacciones químicas producen nuevas sustancias, evidenciadas por: producción de gas, cambio de color, formación de precipitado sólido, cambio de temperatura o emisión de luz.'},
  {id:204,cat:'reacciones',dif:'facil',q:'En una ecuación química, ¿qué son los reactantes?',ops:['Las sustancias que se producen al final','Las sustancias que reaccionan al inicio','Los números que equilibran la ecuación','Las condiciones de temperatura'],ans:1,exp:'Los reactantes son las sustancias que participan al inicio de la reacción y se transforman. Los productos son las nuevas sustancias que se forman al final.'},
  {id:205,cat:'reacciones',dif:'facil',q:'¿Qué establece la Ley de Conservación de la Masa?',ops:['La masa de los productos siempre es mayor que la de los reactantes','La masa total de los reactantes es igual a la masa total de los productos','La masa de los reactantes desaparece en la reacción','La masa solo se conserva en las combustiones'],ans:1,exp:'La Ley de Conservación de la Masa (Lavoisier) establece que en una reacción química, la materia ni se crea ni se destruye: la suma de las masas de los reactantes es igual a la suma de las masas de los productos.'},
  {id:206,cat:'reacciones',dif:'facil',q:'¿Qué tipo de reacción ocurre en la fermentación del pan?',ops:['Combustión','Descomposición','Fermentación (reacción bioquímica)','Oxidación'],ans:2,exp:'La fermentación es una reacción bioquímica en la que microorganismos (levaduras) descomponen azúcares produciendo CO₂ y etanol. El CO₂ es el que hace crecer la masa del pan.'},
  {id:207,cat:'reacciones',dif:'facil',q:'¿Qué pasa con el número de átomos en una reacción química?',ops:['El número de átomos disminuye','El número de átomos aumenta','El número de átomos se conserva, aunque se reorganizan para formar nuevas sustancias','Los átomos desaparecen y se crean otros nuevos'],ans:2,exp:'En una reacción química, los átomos no se crean ni destruyen: simplemente se reorganizan para formar nuevas moléculas. Por eso las ecuaciones químicas deben balancearse (mismo número de átomos de cada elemento en ambos lados).'},
  {id:208,cat:'reacciones',dif:'facil',q:'¿Cuál es la diferencia entre un cambio físico y un cambio químico?',ops:['No hay diferencia','En el cambio físico la sustancia cambia de forma pero no de composición; en el cambio químico se forman nuevas sustancias con diferente composición','El cambio físico siempre es reversible y el químico nunca','El cambio físico requiere calor y el químico no'],ans:1,exp:'Un cambio físico (disolver sal, fundir hielo) no altera la composición química de la sustancia. Un cambio químico (quemar papel, oxidar hierro) produce nuevas sustancias con propiedades diferentes.'},

  // REACCIONES – MEDIO
  {id:211,cat:'reacciones',dif:'medio',q:'¿Cuáles son los cuatro tipos principales de reacciones químicas?',ops:['Combustión, fusión, congelación y evaporación','Síntesis, descomposición, sustitución simple y doble sustitución (o combinación, descomposición, desplazamiento y doble desplazamiento)','Oxidación, fermentación, fotosíntesis y respiración','Física, química, biológica y nuclear'],ans:1,exp:'Las reacciones se clasifican en: síntesis (A+B→AB), descomposición (AB→A+B), sustitución o desplazamiento (A+BC→AC+B) y doble sustitución (AB+CD→AD+CB). Cada tipo tiene características y aplicaciones específicas.'},
  {id:212,cat:'reacciones',dif:'medio',q:'¿Cómo influye la temperatura en la velocidad de una reacción química?',ops:['No influye','A mayor temperatura, las partículas tienen más energía cinética, chocan con más frecuencia e intensidad, aumentando la velocidad de reacción','A mayor temperatura, las reacciones se hacen más lentas','Solo influye en las combustiones'],ans:1,exp:'Al aumentar la temperatura, las moléculas se mueven más rápido y tienen más energía. Esto aumenta la frecuencia e intensidad de los choques entre partículas, haciendo que más colisiones superen la energía de activación y la reacción ocurra más rápido.'},
  {id:213,cat:'reacciones',dif:'medio',q:'¿Cuáles son las evidencias de una reacción química en la fermentación del vino?',ops:['Solo el cambio de color','Producción de gas (CO₂ burbujas), cambio de olor y sabor (se produce etanol), y cambio de temperatura','Solo el cambio de temperatura','No hay evidencias observables'],ans:1,exp:'La fermentación alcohólica produce evidencias observables: burbujas de CO₂, cambio de olor y sabor (el azúcar se transforma en alcohol), y a veces leve aumento de temperatura (es una reacción exotérmica).'},
  {id:214,cat:'reacciones',dif:'medio',q:'¿Por qué la combustión del carbón en un motor contamina el aire?',ops:['Porque produce agua','Porque al oxidarse el carbono y otros elementos produce CO₂ y monóxido de carbono (CO), óxidos de nitrógeno y partículas sólidas','Porque consume oxígeno del aire','Porque produce nitrógeno'],ans:1,exp:'La combustión incompleta de gasolina y diésel produce CO (tóxico), NO₂ (lluvia ácida), hidrocarburos no quemados y partículas finas (MP2.5). Estos son los principales contaminantes del smog urbano.'},
  {id:215,cat:'reacciones',dif:'medio',q:'¿Cuál es un ejemplo de reacción de descomposición?',ops:['2H₂ + O₂ → 2H₂O','2H₂O → 2H₂ + O₂ (electrólisis)','CH₄ + 2O₂ → CO₂ + 2H₂O','NaCl + H₂O → NaOH + HCl'],ans:1,exp:'La electrólisis del agua (2H₂O→2H₂+O₂) es un ejemplo de reacción de descomposición: un solo compuesto se separa en dos o más sustancias más simples usando energía eléctrica.'},

  // REACCIONES – DIFÍCIL
  {id:221,cat:'reacciones',dif:'dificil',q:'¿Por qué la lluvia ácida es una consecuencia de reacciones químicas de combustión industriales?',ops:['Porque la lluvia absorbe el calor de las fábricas','Porque los óxidos de azufre (SO₂) y nitrógeno (NO₂) emitidos en la combustión de carbón y petróleo reaccionan con el agua en la atmósfera formando ácido sulfúrico y nítrico','Porque las fábricas emiten vapor ácido directamente','Porque el CO₂ forma ácido carbónico que es demasiado fuerte'],ans:1,exp:'SO₂ + H₂O → H₂SO₃ (ácido sulfuroso) y NO₂ + H₂O → HNO₃ (ácido nítrico). Estas reacciones en la atmósfera producen lluvia con pH muy bajo que destruye ecosistemas, corroe monumentos y daña cosechas.'},
  {id:222,cat:'reacciones',dif:'dificil',q:'¿Por qué la reacción de la fotosíntesis es fundamental para los ciclos biogeoquímicos?',ops:['Solo produce glucosa para las plantas','Convierte CO₂ inorgánico (carbono atmosférico) en materia orgánica (glucosa), siendo el principal mecanismo que incorpora carbono al ciclo biológico y produce el O₂ que respiramos','Solo ocurre en condiciones de laboratorio','No tiene relación con los ciclos de la materia'],ans:1,exp:'La fotosíntesis (6CO₂ + 6H₂O + luz → C₆H₁₂O₆ + 6O₂) es la reacción que "fija" el carbono atmosférico en biomasa. Sin ella, no habría materia orgánica ni oxígeno libre en la atmósfera. Es el punto de entrada del carbono a las cadenas tróficas.'},

  // ══════════════════════════════════════════════════════════════
  // ESTEQUIOMETRÍA – 1° MEDIO
  // ══════════════════════════════════════════════════════════════

  // ESTEQUIOMETRÍA – FÁCIL
  {id:301,cat:'estequiometria',dif:'facil',q:'¿Qué es la estequiometría?',ops:['El estudio de las formas de los cristales','El cálculo de las relaciones cuantitativas entre reactantes y productos en una reacción química','La clasificación de los elementos en la tabla periódica','El estudio de las propiedades físicas de los compuestos'],ans:1,exp:'La estequiometría estudia las relaciones cuantitativas (masas, moles, volúmenes) entre los reactantes y productos de una reacción química, basándose en la ley de conservación de la masa.'},
  {id:302,cat:'estequiometria',dif:'facil',q:'¿Qué es el mol en química?',ops:['Una unidad de temperatura','Una unidad de cantidad de sustancia equivalente a 6,022×10²³ partículas (átomos, moléculas, iones)','Una unidad de masa equivalente a 1 gramo','Una medida de volumen'],ans:1,exp:'El mol es la unidad de cantidad de sustancia del Sistema Internacional. Un mol de cualquier sustancia contiene 6,022×10²³ partículas (Número de Avogadro). Es el "puente" entre la escala atómica y la escala macroscópica.'},
  {id:303,cat:'estequiometria',dif:'facil',q:'¿Qué información nos entregan los coeficientes de una ecuación química balanceada?',ops:['Solo el número de átomos de cada elemento','La proporción en moles de reactantes y productos que participan en la reacción','Solo la temperatura a la que ocurre la reacción','El tiempo que dura la reacción'],ans:1,exp:'Los coeficientes estequiométricos indican la proporción molar de cada sustancia. En 2H₂ + O₂ → 2H₂O: 2 moles de H₂ reaccionan con 1 mol de O₂ para producir 2 moles de H₂O. Permiten calcular cuánta cantidad de cada sustancia se necesita o produce.'},
  {id:304,cat:'estequiometria',dif:'facil',q:'¿Por qué es importante balancear una ecuación química?',ops:['Para que sea más fácil de leer','Porque la ley de conservación de la masa exige que el número de átomos de cada elemento sea igual en reactantes y productos','Para que los coeficientes sean siempre mayores que 1','Solo por convención científica'],ans:1,exp:'Una ecuación balanceada garantiza que el número de átomos de cada elemento es igual a ambos lados. Sin balancear, la ecuación violaría la ley de Lavoisier y no reflejaría correctamente las cantidades reales de reactantes y productos.'},
  {id:305,cat:'estequiometria',dif:'facil',q:'¿Cómo se usa una ecuación balanceada para establecer relaciones entre cantidades de reactantes y productos?',ops:['Se toma siempre 1 mol de cada sustancia','Los coeficientes dan la razón molar: la proporción en que las sustancias reaccionan y se producen','Se mide experimentalmente en cada caso','Solo sirve para ecuaciones con dos reactantes'],ans:1,exp:'Una ecuación balanceada es como una "receta": CH₄ + 2O₂ → CO₂ + 2H₂O indica que por cada mol de metano se consumen 2 moles de O₂ y se producen 1 mol de CO₂ y 2 moles de H₂O. La razón entre coeficientes es la razón entre moles.'},
  {id:306,cat:'estequiometria',dif:'facil',q:'¿Qué es la masa molar de un elemento?',ops:['La masa de un solo átomo del elemento','La masa en gramos de un mol del elemento, numéricamente igual a su masa atómica en u.m.a.','La masa total del elemento en un compuesto','La densidad del elemento'],ans:1,exp:'La masa molar es la masa de 1 mol de una sustancia expresada en g/mol. Numéricamente es igual a la masa atómica en u.m.a. (unidades de masa atómica). Por ejemplo, 1 mol de carbono (C) pesa 12 g.'},

  // ESTEQUIOMETRÍA – MEDIO
  {id:311,cat:'estequiometria',dif:'medio',q:'¿Qué es el Número de Avogadro y qué representa en química?',ops:['Es el número de gramos de cualquier elemento','Es la cantidad de partículas (átomos, moléculas o iones) que contiene 1 mol de sustancia: 6,022×10²³','Es la temperatura en la que todos los gases se comportan igual','Es la masa en gramos del protón'],ans:1,exp:'El Número de Avogadro (NA = 6,022×10²³) define cuántas partículas hay en un mol de cualquier sustancia. Es el "puente" entre la escala atómica (inaccesible) y la escala macroscópica de laboratorio. Lo propuso Amedeo Avogadro en el siglo XIX.'},
  {id:312,cat:'estequiometria',dif:'medio',q:'¿Para qué sirve la masa molar en los cálculos estequiométricos?',ops:['Para saber el color de la sustancia','Para convertir entre moles (escala atómica) y gramos (escala de laboratorio)','Para calcular el volumen de los gases','Solo para elementos metálicos'],ans:1,exp:'La masa molar es la "tasa de conversión" entre moles y gramos: masa (g) = moles × masa molar (g/mol). Permite pasar de una ecuación en moles a masas reales que se pueden medir en una balanza de laboratorio.'},
  {id:313,cat:'estequiometria',dif:'medio',q:'¿Cuál es la diferencia entre masa atómica y masa molar?',ops:['Son sinónimos exactos','La masa atómica se mide en unidades de masa atómica (u.m.a.) para un átomo; la masa molar es la masa de un mol de esa sustancia, numéricamente igual pero en g/mol','La masa molar es siempre mayor que la atómica','La masa atómica solo aplica a elementos, la molar a compuestos'],ans:1,exp:'La masa atómica (en u.m.a.) indica la masa de un solo átomo. La masa molar (en g/mol) es la masa de un mol (6,022×10²³ partículas) de esa sustancia. Numéricamente son iguales: el carbono tiene masa atómica 12 u.m.a. y masa molar 12 g/mol.'},
  {id:314,cat:'estequiometria',dif:'medio',q:'¿Qué es el reactivo limitante en una reacción química?',ops:['El reactivo más peligroso','El reactivo que se agota primero y determina la cantidad máxima de producto que se puede obtener','El reactivo que se agrega en menor volumen','El reactivo de menor masa molar'],ans:1,exp:'El reactivo limitante es el que se consume completamente primero, deteniendo la reacción. Como una receta donde te quedas sin harina antes que huevos: la harina limita cuántos pasteles puedes hacer. Determina el rendimiento máximo de la reacción.'},
  {id:315,cat:'estequiometria',dif:'medio',q:'¿Cómo se calcula la masa de un reactante necesario para producir una cantidad determinada de producto?',ops:['Se estima al ojo','Se usan los coeficientes estequiométricos de la ecuación balanceada para establecer la proporción y se calcula con la masa molar','Solo se puede calcular experimentalmente','Se divide la masa del producto por 2'],ans:1,exp:'El proceso: 1) escribir la ecuación balanceada; 2) determinar la relación molar entre reactante y producto; 3) convertir la masa del producto a moles; 4) usar la proporción para calcular moles del reactante; 5) convertir moles a gramos.'},

  // ESTEQUIOMETRÍA – DIFÍCIL
  {id:321,cat:'estequiometria',dif:'dificil',q:'¿Cómo se verifica experimentalmente la Ley de Conservación de la Masa en una reacción química?',ops:['Es imposible de verificar experimentalmente','Midiendo la masa total de los reactantes antes de la reacción y la masa total de los productos al finalizar: deben ser iguales si el sistema es cerrado','Solo se puede verificar en laboratorios de alto nivel','Midiendo el volumen de los gases producidos'],ans:1,exp:'Lavoisier lo verificó en el siglo XVIII pesando los reactantes antes y los productos después en recipientes cerrados. La masa se conserva porque los átomos no se crean ni destruyen, solo se reorganizan. En sistemas abiertos puede parecer que la masa cambia (ej. combustión en aire), pero si se capturan todos los productos, se conserva.'},
  {id:322,cat:'estequiometria',dif:'dificil',q:'¿Por qué en la producción industrial del amoníaco (proceso Haber-Bosch) las condiciones de temperatura y presión son críticas?',ops:['Solo por ahorro de energía','Porque la temperatura y presión afectan la velocidad de reacción y el equilibrio: alta presión favorece el NH₃ (menos moles de gas); temperatura moderada equilibra velocidad vs rendimiento','Porque el N₂ solo reacciona a temperaturas muy altas','Porque el H₂ es inestable a temperatura ambiente'],ans:1,exp:'El proceso Haber-Bosch (N₂+3H₂⇌2NH₃) es reversible. Según Le Chatelier: alta presión favorece el lado de menor número de moles de gas (NH₃). La temperatura alta aumenta la velocidad pero reduce el rendimiento, por lo que se busca un compromiso (~450°C, ~200 atm).'},
]];
