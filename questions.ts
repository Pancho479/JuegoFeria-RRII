export type Difficulty = 'easy' | 'hard';

export interface Option {
  id: number;
  text: string;
  isCorrect?: boolean;
}

export interface Question {
  id: number;
  categoryId: string;
  difficulty: Difficulty;
  text: string;
  options: Option[];
}

export const QUESTIONS: Question[] = [
  // 🌍 Globalización - Fáciles
  {
    id: 1, categoryId: 'globalization', difficulty: 'easy',
    text: '¿Cómo se llama la conexión total entre países hoy en día?',
    options: [
      { id: 0, text: 'Aislamiento' },
      { id: 1, text: 'Globalización', isCorrect: true },
      { id: 2, text: 'Nacionalismo' },
      { id: 3, text: 'Regionalismo' }
    ]
  },
  {
    id: 2, categoryId: 'globalization', difficulty: 'easy',
    text: '¿Cuál es el idioma que más se usa para hacer negocios en todo el mundo?',
    options: [
      { id: 0, text: 'Español' },
      { id: 1, text: 'Mandarín' },
      { id: 2, text: 'Francés' },
      { id: 3, text: 'Inglés', isCorrect: true }
    ]
  },
  {
    id: 3, categoryId: 'globalization', difficulty: 'easy',
    text: '¿Qué red social es clave para enterarse de noticias mundiales al instante?',
    options: [
      { id: 0, text: 'X / Twitter', isCorrect: true },
      { id: 1, text: 'Instagram' },
      { id: 2, text: 'TikTok' },
      { id: 3, text: 'LinkedIn' }
    ]
  },
  {
    id: 4, categoryId: 'globalization', difficulty: 'easy',
    text: '¿Cómo se llama cuando una marca está en casi todo el mundo?',
    options: [
      { id: 0, text: 'Local' },
      { id: 1, text: 'Nacional' },
      { id: 2, text: 'Transnacional', isCorrect: true },
      { id: 3, text: 'Provincial' }
    ]
  },
  {
    id: 5, categoryId: 'globalization', difficulty: 'easy',
    text: '¿Qué gran avance permitió que hoy podamos comprar algo de China desde el celular?',
    options: [
      { id: 0, text: 'La televisión' },
      { id: 1, text: 'Internet', isCorrect: true },
      { id: 2, text: 'El telégrafo' },
      { id: 3, text: 'La imprenta' }
    ]
  },
  // 🌍 Globalización - Difíciles
  {
    id: 6, categoryId: 'globalization', difficulty: 'hard',
    text: '¿Cómo se llama la mezcla de culturas que genera la globalización?',
    options: [
      { id: 0, text: 'Purismo cultural' },
      { id: 1, text: 'Singularidad' },
      { id: 2, text: 'Apropiación' },
      { id: 3, text: 'Hibridación cultural', isCorrect: true }
    ]
  },
  {
    id: 7, categoryId: 'globalization', difficulty: 'hard',
    text: '¿Qué término define cuando una crisis en un país afecta rápidamente al resto?',
    options: [
      { id: 0, text: 'Efecto mariposa' },
      { id: 1, text: 'Efecto dominó' },
      { id: 2, text: 'Efecto contagio', isCorrect: true },
      { id: 3, text: 'Efecto rebote' }
    ]
  },
  {
    id: 8, categoryId: 'globalization', difficulty: 'hard',
    text: '¿Cómo se llama el rechazo a lo extranjero o a la globalización?',
    options: [
      { id: 0, text: 'Xenofobia / Proteccionismo', isCorrect: true },
      { id: 1, text: 'Cosmopolitismo' },
      { id: 2, text: 'Antropocentrismo' },
      { id: 3, text: 'Pluralismo' }
    ]
  },
  {
    id: 9, categoryId: 'globalization', difficulty: 'hard',
    text: '¿Qué es la "brecha digital"?',
    options: [
      { id: 0, text: 'Un error en la matriz' },
      { id: 1, text: 'La separación de cables submarinos' },
      { id: 2, text: 'La diferencia de acceso a tecnología', isCorrect: true },
      { id: 3, text: 'Un firewall gubernamental' }
    ]
  },
  {
    id: 10, categoryId: 'globalization', difficulty: 'hard',
    text: '¿Cómo se llama el proceso de llevar una fábrica a otro país para bajar costos?',
    options: [
      { id: 0, text: 'Deslocalización', isCorrect: true },
      { id: 1, text: 'Industrialización' },
      { id: 2, text: 'Nacionalización' },
      { id: 3, text: 'Privatización' }
    ]
  },

  // 💰 Economía - Fáciles
  {
    id: 11, categoryId: 'economy', difficulty: 'easy',
    text: '¿Cuál es la moneda más usada para el comercio internacional?',
    options: [
      { id: 0, text: 'Euro' },
      { id: 1, text: 'Yuan' },
      { id: 2, text: 'Dólar', isCorrect: true },
      { id: 3, text: 'Libra esterlina' }
    ]
  },
  {
    id: 12, categoryId: 'economy', difficulty: 'easy',
    text: '¿Cómo se llama cuando los precios suben sin parar?',
    options: [
      { id: 0, text: 'Deflación' },
      { id: 1, text: 'Devaluación' },
      { id: 2, text: 'Inflación', isCorrect: true },
      { id: 3, text: 'Recesión' }
    ]
  },
  {
    id: 13, categoryId: 'economy', difficulty: 'easy',
    text: '¿Qué país es el principal socio comercial de Argentina?',
    options: [
      { id: 0, text: 'Estados Unidos' },
      { id: 1, text: 'Uruguay' },
      { id: 2, text: 'Chile' },
      { id: 3, text: 'Brasil / China', isCorrect: true }
    ]
  },
  {
    id: 14, categoryId: 'economy', difficulty: 'easy',
    text: '¿Cómo se llama vender productos de tu país a otro?',
    options: [
      { id: 0, text: 'Comprar' },
      { id: 1, text: 'Importar' },
      { id: 2, text: 'Exportar', isCorrect: true },
      { id: 3, text: 'Distribuir' }
    ]
  },
  {
    id: 15, categoryId: 'economy', difficulty: 'easy',
    text: '¿Qué recurso natural es conocido como "oro negro"?',
    options: [
      { id: 0, text: 'Carbón' },
      { id: 1, text: 'Petróleo', isCorrect: true },
      { id: 2, text: 'Café' },
      { id: 3, text: 'Gas natural' }
    ]
  },
  // 💰 Economía - Difíciles
  {
    id: 16, categoryId: 'economy', difficulty: 'hard',
    text: '¿Qué significan las siglas PBI?',
    options: [
      { id: 0, text: 'Precio Básico Internacional' },
      { id: 1, text: 'Producto Bruto Interno', isCorrect: true },
      { id: 2, text: 'Poder Bancario Integrado' },
      { id: 3, text: 'Promedio de Bienes Importados' }
    ]
  },
  {
    id: 17, categoryId: 'economy', difficulty: 'hard',
    text: '¿Cómo se llama cuando un país compra más de lo que vende al exterior?',
    options: [
      { id: 0, text: 'Déficit comercial', isCorrect: true },
      { id: 1, text: 'Superávit comercial' },
      { id: 2, text: 'Equilibrio comercial' },
      { id: 3, text: 'Balcanización' }
    ]
  },
  {
    id: 18, categoryId: 'economy', difficulty: 'hard',
    text: '¿Qué es un "Arancel"?',
    options: [
      { id: 0, text: 'Un subsidio del estado' },
      { id: 1, text: 'Un tipo de moneda local' },
      { id: 2, text: 'Un límite de compra' },
      { id: 3, text: 'Un impuesto por importar', isCorrect: true }
    ]
  },
  {
    id: 19, categoryId: 'economy', difficulty: 'hard',
    text: '¿Cómo se llama el grupo de países emergentes como Brasil, Rusia, India, China y Sudáfrica?',
    options: [
      { id: 0, text: 'G20' },
      { id: 1, text: 'OPEP' },
      { id: 2, text: 'BRICS', isCorrect: true },
      { id: 3, text: 'MERCOSUR' }
    ]
  },
  {
    id: 20, categoryId: 'economy', difficulty: 'hard',
    text: '¿Qué organismo presta dinero a países con problemas económicos?',
    options: [
      { id: 0, text: 'FMI', isCorrect: true },
      { id: 1, text: 'ONG' },
      { id: 2, text: 'ONU' },
      { id: 3, text: 'OMC' }
    ]
  },

  // 🤝 Diplomacia - Fáciles
  {
    id: 21, categoryId: 'diplomacy', difficulty: 'easy',
    text: '¿Cómo se llama el representante de un país que vive en otro país?',
    options: [
      { id: 0, text: 'Cónsul' },
      { id: 1, text: 'Presidente' },
      { id: 2, text: 'Ministro' },
      { id: 3, text: 'Embajador', isCorrect: true }
    ]
  },
  {
    id: 22, categoryId: 'diplomacy', difficulty: 'easy',
    text: '¿Dónde queda la oficina principal de un país en el extranjero?',
    options: [
      { id: 0, text: 'Aduana' },
      { id: 1, text: 'Embajada', isCorrect: true },
      { id: 2, text: 'Aeropuerto' },
      { id: 3, text: 'Ministerio' }
    ]
  },
  {
    id: 23, categoryId: 'diplomacy', difficulty: 'easy',
    text: '¿Cuál es la organización mundial que busca evitar guerras?',
    options: [
      { id: 0, text: 'OTAN' },
      { id: 1, text: 'Unión Europea' },
      { id: 2, text: 'Organización de Estados Americanos' },
      { id: 3, text: 'ONU', isCorrect: true }
    ]
  },
  {
    id: 24, categoryId: 'diplomacy', difficulty: 'easy',
    text: '¿Cómo se llama el permiso que algunos países piden para dejarte entrar?',
    options: [
      { id: 0, text: 'DNI' },
      { id: 1, text: 'Pasaporte' },
      { id: 2, text: 'Visa', isCorrect: true },
      { id: 3, text: 'Permiso de turista' }
    ]
  },
  {
    id: 25, categoryId: 'diplomacy', difficulty: 'easy',
    text: '¿Qué documento es indispensable para viajar por el mundo?',
    options: [
      { id: 0, text: 'Licencia de conducir' },
      { id: 1, text: 'Pasaporte', isCorrect: true },
      { id: 2, text: 'Partida de nacimiento' },
      { id: 3, text: 'Certificado médico' }
    ]
  },
  // 🤝 Diplomacia - Difíciles
  {
    id: 26, categoryId: 'diplomacy', difficulty: 'hard',
    text: '¿Cómo se llama el derecho de algunos países de la ONU para frenar una decisión?',
    options: [
      { id: 0, text: 'Poder de censura' },
      { id: 1, text: 'Derecho a Veto', isCorrect: true },
      { id: 2, text: 'Voto unánime' },
      { id: 3, text: 'Derecho de admisión' }
    ]
  },
  {
    id: 27, categoryId: 'diplomacy', difficulty: 'hard',
    text: '¿Qué es un "Tratado"?',
    options: [
      { id: 0, text: 'Una conversación informal' },
      { id: 1, text: 'Una ley interna del país' },
      { id: 2, text: 'Un acuerdo formal entre países', isCorrect: true },
      { id: 3, text: 'Una declaración de guerra' }
    ]
  },
  {
    id: 28, categoryId: 'diplomacy', difficulty: 'hard',
    text: '¿Cómo se llama la diplomacia que usa la cultura o el deporte para caer bien?',
    options: [
      { id: 0, text: 'Poder Duro (Hard Power)' },
      { id: 1, text: 'Poder Blando (Soft Power)', isCorrect: true },
      { id: 2, text: 'Diplomacia coercitiva' },
      { id: 3, text: 'Poder Inteligente (Smart Power)' }
    ]
  },
  {
    id: 29, categoryId: 'diplomacy', difficulty: 'hard',
    text: '¿Qué significa que un diplomático sea "Persona non grata"?',
    options: [
      { id: 0, text: 'Que es muy popular' },
      { id: 1, text: 'Que no pagó impuestos' },
      { id: 2, text: 'Que el país ya no lo acepta y debe irse', isCorrect: true },
      { id: 3, text: 'Que perdió su pasaporte' }
    ]
  },
  {
    id: 30, categoryId: 'diplomacy', difficulty: 'hard',
    text: '¿Qué es el "Protocolo" en una reunión de presidentes?',
    options: [
      { id: 0, text: 'Las reglas de comportamiento y orden', isCorrect: true },
      { id: 1, text: 'El menú del almuerzo' },
      { id: 2, text: 'El tratado a firmar' },
      { id: 3, text: 'La seguridad del evento' }
    ]
  },

  // 📜 Historia - Fáciles
  {
    id: 31, categoryId: 'history', difficulty: 'easy',
    text: '¿Qué famoso muro cayó en 1989?',
    options: [
      { id: 0, text: 'La Gran Muralla China' },
      { id: 1, text: 'El Muro de los Lamentos' },
      { id: 2, text: 'El Muro de Berlín', isCorrect: true },
      { id: 3, text: 'El Muro de Adriano' }
    ]
  },
  {
    id: 32, categoryId: 'history', difficulty: 'easy',
    text: '¿En qué continente ocurrió la Revolución Francesa?',
    options: [
      { id: 0, text: 'América' },
      { id: 1, text: 'Europa', isCorrect: true },
      { id: 2, text: 'África' },
      { id: 3, text: 'Asia' }
    ]
  },
  {
    id: 33, categoryId: 'history', difficulty: 'easy',
    text: '¿Qué país fue el principal rival de EE.UU. en la Guerra Fría?',
    options: [
      { id: 0, text: 'Alemania' },
      { id: 1, text: 'Japón' },
      { id: 2, text: 'La Unión Soviética / URSS', isCorrect: true },
      { id: 3, text: 'China' }
    ]
  },
  {
    id: 34, categoryId: 'history', difficulty: 'easy',
    text: '¿Quién fue el primer hombre en llegar a la Luna?',
    options: [
      { id: 0, text: 'Yuri Gagarin' },
      { id: 1, text: 'Buzz Aldrin' },
      { id: 2, text: 'Neil Armstrong', isCorrect: true },
      { id: 3, text: 'Michael Collins' }
    ]
  },
  {
    id: 35, categoryId: 'history', difficulty: 'easy',
    text: '¿Qué pasó el 9 de julio de 1816 en Argentina?',
    options: [
      { id: 0, text: 'Revolución de Mayo' },
      { id: 1, text: 'Creación de la Bandera' },
      { id: 2, text: 'Cruce de los Andes' },
      { id: 3, text: 'Declaración de la Independencia', isCorrect: true }
    ]
  },
  // 📜 Historia - Difíciles
  {
    id: 36, categoryId: 'history', difficulty: 'hard',
    text: '¿Qué plan usó EE.UU. para reconstruir Europa tras la 2da Guerra Mundial?',
    options: [
      { id: 0, text: 'Plan Cóndor' },
      { id: 1, text: 'Plan Marshall', isCorrect: true },
      { id: 2, text: 'New Deal' },
      { id: 3, text: 'Doctrina Truman' }
    ]
  },
  {
    id: 37, categoryId: 'history', difficulty: 'hard',
    text: '¿Cómo se llamó el sistema de segregación racial en Sudáfrica?',
    options: [
      { id: 0, text: 'Holocausto' },
      { id: 1, text: 'Jim Crow' },
      { id: 2, text: 'Apartheid', isCorrect: true },
      { id: 3, text: 'Castas' }
    ]
  },
  {
    id: 38, categoryId: 'history', difficulty: 'hard',
    text: '¿Qué fue la "Crisis de los Misiles" en 1962?',
    options: [
      { id: 0, text: 'Un conflicto entre EE.UU. y la URSS en Cuba', isCorrect: true },
      { id: 1, text: 'La invasión a Vietnam' },
      { id: 2, text: 'Una protesta estudiantil' },
      { id: 3, text: 'El lanzamiento del Sputnik' }
    ]
  },
  {
    id: 39, categoryId: 'history', difficulty: 'hard',
    text: '¿Qué ciudad japonesa recibió la primera bomba atómica?',
    options: [
      { id: 0, text: 'Tokio' },
      { id: 1, text: 'Kioto' },
      { id: 2, text: 'Nagasaki' },
      { id: 3, text: 'Hiroshima', isCorrect: true }
    ]
  },
  {
    id: 40, categoryId: 'history', difficulty: 'hard',
    text: '¿Cómo se llamaba la ruta comercial que unía China con Europa hace siglos?',
    options: [
      { id: 0, text: 'Ruta de las Especias' },
      { id: 1, text: 'Ruta del Té' },
      { id: 2, text: 'Ruta de Indias' },
      { id: 3, text: 'Ruta de la Seda', isCorrect: true }
    ]
  },

  // 🗺️ Geopolítica - Fáciles
  {
    id: 41, categoryId: 'geopolitics', difficulty: 'easy',
    text: '¿Qué país tiene forma de bota en Europa?',
    options: [
      { id: 0, text: 'España' },
      { id: 1, text: 'Grecia' },
      { id: 2, text: 'Italia', isCorrect: true },
      { id: 3, text: 'Francia' }
    ]
  },
  {
    id: 42, categoryId: 'geopolitics', difficulty: 'easy',
    text: '¿Cuál es el canal que une el Atlántico con el Pacífico en América?',
    options: [
      { id: 0, text: 'Canal de Suez' },
      { id: 1, text: 'Canal de la Mancha' },
      { id: 2, text: 'Canal Beagle' },
      { id: 3, text: 'Canal de Panamá', isCorrect: true }
    ]
  },
  {
    id: 43, categoryId: 'geopolitics', difficulty: 'easy',
    text: '¿Cómo se llama un país que no tiene salida al mar?',
    options: [
      { id: 0, text: 'País insular' },
      { id: 1, text: 'País mediterráneo', isCorrect: true },
      { id: 2, text: 'País peninsular' },
      { id: 3, text: 'País llano' }
    ]
  },
  {
    id: 44, categoryId: 'geopolitics', difficulty: 'easy',
    text: '¿Cuál es la capital de los Estados Unidos?',
    options: [
      { id: 0, text: 'Nueva York' },
      { id: 1, text: 'Los Ángeles' },
      { id: 2, text: 'Miami' },
      { id: 3, text: 'Washington D.C.', isCorrect: true }
    ]
  },
  {
    id: 45, categoryId: 'geopolitics', difficulty: 'easy',
    text: '¿Qué país es una isla gigante y continente a la vez?',
    options: [
      { id: 0, text: 'Groenlandia' },
      { id: 1, text: 'Madagascar' },
      { id: 2, text: 'Japón' },
      { id: 3, text: 'Australia', isCorrect: true }
    ]
  },
  // 🗺️ Geopolítica - Difíciles
  {
    id: 46, categoryId: 'geopolitics', difficulty: 'hard',
    text: '¿Qué es la Antártida?',
    options: [
      { id: 0, text: 'Un país libre' },
      { id: 1, text: 'Una base militar' },
      { id: 2, text: 'Un continente destinado a la paz y la ciencia', isCorrect: true },
      { id: 3, text: 'Un territorio de Rusia' }
    ]
  },
  {
    id: 47, categoryId: 'geopolitics', difficulty: 'hard',
    text: '¿Cómo se llama el poder que tiene un país sobre su propio territorio?',
    options: [
      { id: 0, text: 'Hegemonía' },
      { id: 1, text: 'Imperialismo' },
      { id: 2, text: 'Soberanía', isCorrect: true },
      { id: 3, text: 'Autarquía' }
    ]
  },
  {
    id: 48, categoryId: 'geopolitics', difficulty: 'hard',
    text: '¿Qué estrecho es clave para el petróleo en Medio Oriente?',
    options: [
      { id: 0, text: 'Estrecho de Gibraltar' },
      { id: 1, text: 'Estrecho de Magallanes' },
      { id: 2, text: 'Estrecho de Ormuz', isCorrect: true },
      { id: 3, text: 'Estrecho de Bering' }
    ]
  },
  {
    id: 49, categoryId: 'geopolitics', difficulty: 'hard',
    text: '¿Qué significa que un país sea una "Potencia Emergente"?',
    options: [
      { id: 0, text: 'Que está perdiendo poder' },
      { id: 1, text: 'Que está creciendo mucho en poder y economía', isCorrect: true },
      { id: 2, text: 'Que acaba de independizarse' },
      { id: 3, text: 'Que no tiene ejército' }
    ]
  },
  {
    id: 50, categoryId: 'geopolitics', difficulty: 'hard',
    text: '¿Qué es un enclave?',
    options: [
      { id: 0, text: 'Un país sin salida al mar' },
      { id: 1, text: 'Una isla volcánica' },
      { id: 2, text: 'Una base militar secreta' },
      { id: 3, text: 'Un territorio rodeado por otro país, como el Vaticano', isCorrect: true }
    ]
  }
];
