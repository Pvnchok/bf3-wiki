export type Bf3Character = {
  id: string;
  nombre: string;
  bando: string;
  rol: string;
  descripcion: string;
  modo: 'Campaña' | 'Multijugador';
  imagen?: string;
};

export const BF3_CHARACTERS: Bf3Character[] = [
  // === CAMPAÑA ===
  {
    id: 'henry-blackburn',
    nombre: 'Sargento Henry Blackburn',
    bando: 'USMC (1st Reconnaissance Battalion)',
    rol: 'Protagonista / Punto de infantería',
    descripcion: 'Protagonista principal de la campaña. Su interrogatorio por parte de la CIA enmarca toda la narrativa. Veterano con experiencia en combate urbano e infiltración.',
    modo: 'Campaña',
    imagen: 'placeholders/character.svg'
  },
  {
    id: 'dima-mayakovsky',
    nombre: 'Dmitri "Dima" Mayakovsky',
    bando: 'Spetsnaz GRU (Rusia)',
    rol: 'Operativo de fuerzas especiales',
    descripcion: 'Personaje clave que conecta eventos entre facciones. Ex-agente de inteligencia rusa que descubre la conspiración terrorista y se alía con Blackburn para evitar el desastre.',
    modo: 'Campaña',
    imagen: 'placeholders/character.svg'
  },
  {
    id: 'solomon',
    nombre: 'Solomon',
    bando: 'Terrorista independiente / PLR',
    rol: 'Antagonista principal',
    descripcion: 'Villano principal del juego. Ex-agente de inteligencia que planea detonar dispositivos nucleares en París y Nueva York para desencadenar una guerra mundial.',
    modo: 'Campaña',
    imagen: 'placeholders/character.svg'
  },
  {
    id: 'david-montes',
    nombre: 'David "Dave" Montes',
    bando: 'USMC',
    rol: 'Fusilero / Compañero de escuadrón',
    descripcion: 'Miembro del escuadrón de Blackburn. Soldado leal y con sentido del humor que acompaña al protagonista en misiones clave de la campaña.',
    modo: 'Campaña',
    imagen: 'placeholders/character.svg'
  },
  {
    id: 'chris-matkovic',
    nombre: 'Christian "Chris" Matkovic',
    bando: 'USMC',
    rol: 'Especialista en demolición',
    descripcion: 'Miembro del escuadrón de Blackburn. Experto en explosivos y demolición. Participa en operaciones de combate urbano en Irak e Irán.',
    modo: 'Campaña',
    imagen: 'placeholders/character.svg'
  },
  {
    id: 'quinton-cole',
    nombre: 'Capitán Quinton Cole',
    bando: 'USMC',
    rol: 'Oficial al mando',
    descripcion: 'Oficial superior que dirige operaciones clave. Su liderazgo es puesto a prueba cuando la situación en Irán se complica más allá de lo previsto.',
    modo: 'Campaña',
    imagen: 'placeholders/character.svg'
  },
  {
    id: 'jonathan-miller',
    nombre: 'Sargento Jonathan Miller',
    bando: 'USMC (MARSOC)',
    rol: 'Operativo de fuerzas especiales',
    descripcion: 'Sargento que lidera una misión de rescate en Irán. Capturado y ejecutado por Al-Bashir, su sacrificio es uno de los momentos más impactantes de la campaña.',
    modo: 'Campaña',
    imagen: 'placeholders/character.svg'
  },
  {
    id: 'jennifer-hawkins',
    nombre: 'Teniente Jennifer Hawkins',
    bando: 'US Navy',
    rol: 'Piloto de F/A-18F Super Hornet',
    descripcion: 'Piloto de combate que participa en la misión aérea sobre Irán. Su perspectiva muestra los combates aéreos y el apoyo cercano a las tropas terrestres.',
    modo: 'Campaña',
    imagen: 'placeholders/character.svg'
  },
  {
    id: 'vladimir-kamarovsky',
    nombre: 'Vladimir Kamarovsky',
    bando: 'Spetsnaz GRU (Rusia)',
    rol: 'Compañero de Dima',
    descripcion: 'Compañero de operaciones de Dima en las misiones de Spetsnaz. Apoyo táctico durante las infiltraciones clave en la trama principal.',
    modo: 'Campaña',
    imagen: 'placeholders/character.svg'
  },
  {
    id: 'amir-kaffarov',
    nombre: 'Amir Kaffarov',
    bando: 'Tráfico de armas ruso',
    rol: 'Armero ilegal / Científico',
    descripcion: 'Tráfico de armas que vende tecnología nuclear a Solomon. Ubicado en una villa en las montañas del Caspio, es objetivo clave de la operación conjunta.',
    modo: 'Campaña',
    imagen: 'placeholders/character.svg'
  },
  {
    id: 'faruk-al-bashir',
    nombre: 'Faruk Al-Bashir',
    bando: 'Fuerzas Armadas Iranies / PLR',
    rol: 'Líder militar iraní',
    descripcion: 'Oficial iraní que secuestra a Miller y sus hombres. Figura política que busca aprovechar el caos para sus propios fines. Ejecutado por Solomon.',
    modo: 'Campaña',
    imagen: 'placeholders/character.svg'
  },
  {
    id: 'abdul-rahman',
    nombre: 'Abdul Rahman',
    bando: "PLR (People's Liberation and Resistance)",
    rol: 'Líder del PLR',
    descripcion: 'Líder de la organización paramilitar PLR. Comandante de las fuerzas irregulares que operan en Irak e Irán durante la campaña.',
    modo: 'Campaña',
    imagen: 'placeholders/character.svg'
  },

  // === MULTIJUGADOR - FACTIONS ===
  {
    id: 'usmc-assault',
    nombre: 'USMC - Asalto',
    bando: 'USMC (Estados Unidos)',
    rol: 'Clase jugable',
    descripcion: 'Infantería principal del Cuerpo de Marines. Equipada con rifles de asalto, desfibriladores para revivir compañeros y lanzagranadas M320. Fuerza de choque del equipo.',
    modo: 'Multijugador',
    imagen: 'placeholders/character.svg'
  },
  {
    id: 'usmc-engineer',
    nombre: 'USMC - Ingeniero',
    bando: 'USMC (Estados Unidos)',
    rol: 'Clase jugable',
    descripcion: 'Especialista en vehículos y destrucción. Usa carbines, lanzacohetes (SMAW/Stinger), minas antitanque y reparaciones con la llave inglesa. Esencial para contrarrestar blindados.',
    modo: 'Multijugador',
    imagen: 'placeholders/character.svg'
  },
  {
    id: 'usmc-support',
    nombre: 'USMC - Soporte',
    bando: 'USMC (Estados Unidos)',
    rol: 'Clase jugable',
    descripcion: 'Ametrallador con capacidad de supresión masiva. Equipada con LMGs, C4, claymores y cajas de munición. Brinda fuego de cobertura y suministros al equipo.',
    modo: 'Multijugador',
    imagen: 'placeholders/character.svg'
  },
  {
    id: 'usmc-recon',
    nombre: 'USMC - Recon',
    bando: 'USMC (Estados Unidos)',
    rol: 'Clase jugable',
    descripcion: 'Francotirador y explorador. Usa rifles de precisión, balizas de spawn (T-UGS), MAV y balizas de movimiento. Provee inteligencia y eliminaciones a distancia.',
    modo: 'Multijugador',
    imagen: 'placeholders/character.svg'
  },
  {
    id: 'ru-assault',
    nombre: 'Fuerzas Rusas - Asalto',
    bando: 'Fuerzas Armadas de Rusia',
    rol: 'Clase jugable',
    descripcion: 'Infantería principal rusa equipada con AK-74M y rifles de asalto. Función idéntica al Asalto USMC: revivir, curar y liderar el asalto. Skins y armas iniciales distintas.',
    modo: 'Multijugador',
    imagen: 'placeholders/character.svg'
  },
  {
    id: 'ru-engineer',
    nombre: 'Fuerzas Rusas - Ingeniero',
    bando: 'Fuerzas Armadas de Rusia',
    rol: 'Clase jugable',
    descripcion: 'Especialista ruso en vehículos. Usa RPG-7V2 e Igla en lugar de SMAW/Stinger. Mismo rol destructivo y de soporte a blindados que su contraparte USMC.',
    modo: 'Multijugador',
    imagen: 'placeholders/character.svg'
  },
  {
    id: 'ru-support',
    nombre: 'Fuerzas Rusas - Soporte',
    bando: 'Fuerzas Armadas de Rusia',
    rol: 'Clase jugable',
    descripcion: 'Ametrallador ruso con RPK-74M inicial. Misma capacidad de supresión, C4 y suministros que el Soporte USMC, con skins y equipamiento estético diferente.',
    modo: 'Multijugador',
    imagen: 'placeholders/character.svg'
  },
  {
    id: 'ru-recon',
    nombre: 'Fuerzas Rusas - Recon',
    bando: 'Fuerzas Armadas de Rusia',
    rol: 'Clase jugable',
    descripcion: 'Francotirador ruso con SV98 inicial. Mismo rol táctico que el Recon USMC: eliminaciones a distancia, inteligencia y posicionamiento de spawn beacons.',
    modo: 'Multijugador',
    imagen: 'placeholders/character.svg'
  }
];
