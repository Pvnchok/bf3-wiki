export type Bf3Map = {
  id: string;
  nombre: string;
  ubicacion: string;
  tipo: 'Urbano' | 'Desierto' | 'Bosque' | 'Costa' | 'Montaña' | 'Mixto' | 'Industrial' | 'Isla';
  dlc: 'Base' | 'Back to Karkand' | 'Close Quarters' | 'Armored Kill' | 'Aftermath' | 'End Game';
  descripcion: string;
  modosRecomendados: string[];
  imagen?: string;
};

export const BF3_MAPS: Bf3Map[] = [
  // === JUEGO BASE (9 mapas) ===
  {
    id: 'operation-metro',
    nombre: 'Operation Metro',
    ubicacion: 'París, Francia',
    tipo: 'Urbano',
    dlc: 'Base',
    descripcion: 'Combates cerrados con puntos de estrangulamiento y cambios de ritmo entre interior/exterior. Uno de los mapas más intensos del juego.',
    modosRecomendados: ['Conquest', 'Rush', 'Team Deathmatch'],
    imagen: 'placeholders/map.svg'
  },
  {
    id: 'caspian-border',
    nombre: 'Caspian Border',
    ubicacion: 'Franja fronteriza Irán-Turkmenistán',
    tipo: 'Bosque',
    dlc: 'Base',
    descripcion: 'Mapa amplio con vehículos y combates de larga distancia; ideal para coordinación en escuadra. Cuenta con una torre de comunicaciones destructible.',
    modosRecomendados: ['Conquest', 'Rush', 'Conquest Large'],
    imagen: 'placeholders/map.svg'
  },
  {
    id: 'operation-firestorm',
    nombre: 'Operation Firestorm',
    ubicacion: 'Irán',
    tipo: 'Desierto',
    dlc: 'Base',
    descripcion: 'Inmenso mapa desértico con una refinería en el centro. Combina combates a distancia con zonas de CQB en las instalaciones.',
    modosRecomendados: ['Conquest', 'Rush', 'Conquest Large'],
    imagen: 'placeholders/map.svg'
  },
  {
    id: 'tehran-highway',
    nombre: 'Tehran Highway',
    ubicacion: 'Teherán, Irán',
    tipo: 'Urbano',
    dlc: 'Base',
    descripcion: 'Carreteras iluminadas de noche con combates entre edificios y cobertura urbana. Requiere uso de linternas y miras con visión nocturna.',
    modosRecomendados: ['Conquest', 'Rush', 'Team Deathmatch'],
    imagen: 'placeholders/map.svg'
  },
  {
    id: 'damavand-peak',
    nombre: 'Damavand Peak',
    ubicacion: 'Montañas Elburz, Irán',
    tipo: 'Montaña',
    dlc: 'Base',
    descripcion: 'Mapa montañoso con un túnel central como punto de estrangulamiento. La fase final de Rush culmina en un salto en paracaídas épico.',
    modosRecomendados: ['Rush', 'Conquest'],
    imagen: 'placeholders/map.svg'
  },
  {
    id: 'grand-bazaar',
    nombre: 'Grand Bazaar',
    ubicacion: 'Irán',
    tipo: 'Urbano',
    dlc: 'Base',
    descripcion: 'Mercado urbano denso con callejuelas estrechas, vehículos destrozados y múltiples rutas flanqueadoras. Intenso combate cercano.',
    modosRecomendados: ['Conquest', 'Rush', 'Team Deathmatch'],
    imagen: 'placeholders/map.svg'
  },
  {
    id: 'kharg-island',
    nombre: 'Kharg Island',
    ubicacion: 'Golfo Pérsico, Irán',
    tipo: 'Costa',
    dlc: 'Base',
    descripcion: 'Isla petrolera con rutas abiertas, zonas industriales y fuerte presencia de vehículos. Combates navales con RHIB boats y jet skis.',
    modosRecomendados: ['Conquest', 'Rush', 'Conquest Large'],
    imagen: 'placeholders/map.svg'
  },
  {
    id: 'seine-crossing',
    nombre: 'Seine Crossing',
    ubicacion: 'París, Francia',
    tipo: 'Urbano',
    dlc: 'Base',
    descripcion: 'Calles parisinas con puentes sobre el Sena, edificios destruibles y combates urbanos de ritmo variable. Excelente para francotiradores.',
    modosRecomendados: ['Conquest', 'Rush'],
    imagen: 'placeholders/map.svg'
  },
  {
    id: 'noshahr-canals',
    nombre: 'Noshahr Canals',
    ubicacion: 'Irán',
    tipo: 'Industrial',
    dlc: 'Base',
    descripcion: 'Zona portuaria con canales, grúas, contenedores y muelles. Combates verticales en grúas y combate naval con lanchas rápidas.',
    modosRecomendados: ['Conquest', 'Team Deathmatch', 'Conquest Large'],
    imagen: 'placeholders/map.svg'
  },

  // === BACK TO KARKAND (4 mapas - remakes de BF2) ===
  {
    id: 'strike-at-karkand',
    nombre: 'Strike at Karkand',
    ubicacion: 'Karkand (ficticio), Medio Oriente',
    tipo: 'Urbano',
    dlc: 'Back to Karkand',
    descripcion: 'Remake legendario de Battlefield 2. Ciudad devastada por la guerra con callejuelas, edificios destruibles y combates urbanos intensos.',
    modosRecomendados: ['Conquest Assault', 'Rush'],
    imagen: 'placeholders/map.svg'
  },
  {
    id: 'gulf-of-oman',
    nombre: 'Gulf of Oman',
    ubicacion: 'Golfo Pérsico',
    tipo: 'Costa',
    dlc: 'Back to Karkand',
    descripcion: 'Mapa costero con playa amplia, desembarco con vehículos anfibios, y combates aéreos dominados por el portaaviones.',
    modosRecomendados: ['Conquest', 'Rush', 'Conquest Large'],
    imagen: 'placeholders/map.svg'
  },
  {
    id: 'sharqi-peninsula',
    nombre: 'Sharqi Peninsula',
    ubicacion: 'Península Sharqi (ficticio), Medio Oriente',
    tipo: 'Urbano',
    dlc: 'Back to Karkand',
    descripcion: 'Península con zona urbana densa, una torre de TV icónica y playas. Mezcla de combate urbano y aperturas para francotiradores.',
    modosRecomendados: ['Conquest', 'Rush'],
    imagen: 'placeholders/map.svg'
  },
  {
    id: 'wake-island-btk',
    nombre: 'Wake Island',
    ubicacion: 'Océano Pacífico',
    tipo: 'Isla',
    dlc: 'Back to Karkand',
    descripcion: 'Remake del clásico de Battlefield 1942. Isla en forma de herradura con combates circulares, dominio aéreo y rotaciones rápidas entre banderas.',
    modosRecomendados: ['Conquest', 'Conquest Assault'],
    imagen: 'placeholders/map.svg'
  },

  // === CLOSE QUARTERS (4 mapas - CQB) ===
  {
    id: 'operation-925',
    nombre: 'Operation 925',
    ubicacion: 'Teherán, Irán',
    tipo: 'Urbano',
    dlc: 'Close Quarters',
    descripcion: 'Edificio de oficinas destruido con múltiples pisos, atrios y pasillos. Combate ultra-cercano con granadas y escopetas.',
    modosRecomendados: ['Conquest Domination', 'Team Deathmatch', 'Gun Master'],
    imagen: 'placeholders/map.svg'
  },
  {
    id: 'scrapmetal',
    nombre: 'Scrapmetal',
    ubicacion: 'Irán',
    tipo: 'Industrial',
    dlc: 'Close Quarters',
    descripcion: 'Desguace industrial con contenedores apilados, grúas y pasarelas elevadas. Diseñado para combates frenéticos a corta distancia.',
    modosRecomendados: ['Conquest Domination', 'Team Deathmatch', 'Gun Master'],
    imagen: 'placeholders/map.svg'
  },
  {
    id: 'ziba-tower',
    nombre: 'Ziba Tower',
    ubicacion: 'Teherán, Irán',
    tipo: 'Urbano',
    dlc: 'Close Quarters',
    descripcion: 'Centro comercial lujoso con atrios abiertos, escaleras mecánicas, vitrinas y pasillos. El CQB más vertical del juego.',
    modosRecomendados: ['Conquest Domination', 'Team Deathmatch', 'Gun Master'],
    imagen: 'placeholders/map.svg'
  },
  {
    id: 'donya-fortress',
    nombre: 'Donya Fortress',
    ubicacion: 'Irán',
    tipo: 'Urbano',
    dlc: 'Close Quarters',
    descripcion: 'Fortaleza histórica con patios amurallados, pasillos estrechos y balaustradas. Combate medieval modernizado con armas de fuego.',
    modosRecomendados: ['Conquest Domination', 'Team Deathmatch', 'Gun Master'],
    imagen: 'placeholders/map.svg'
  },

  // === ARMORED KILL (4 mapas - vehículos) ===
  {
    id: 'alborz-mountain',
    nombre: 'Alborz Mountain',
    ubicacion: 'Montañas Elburz, Irán',
    tipo: 'Montaña',
    dlc: 'Armored Kill',
    descripcion: 'Mapa montañoso nevado con picos escarpados, pasos estrechos y valles abiertos. Dominado por tanques y vehículos blindados.',
    modosRecomendados: ['Conquest', 'Tank Superiority', 'Conquest Large'],
    imagen: 'placeholders/map.svg'
  },
  {
    id: 'armored-shield',
    nombre: 'Armored Shield',
    ubicacion: 'Irán',
    tipo: 'Mixto',
    dlc: 'Armored Kill',
    descripcion: 'Campo abierto con estructuras defensivas, bunkers y obstáculos anti-tanque. Diseñado específicamente para combates de vehículos pesados.',
    modosRecomendados: ['Conquest', 'Tank Superiority'],
    imagen: 'placeholders/map.svg'
  },
  {
    id: 'bandar-desert',
    nombre: 'Bandar Desert',
    ubicacion: 'Desierto de Dasht-e Kavir, Irán',
    tipo: 'Desierto',
    dlc: 'Armored Kill',
    descripcion: 'El mapa más grande de Battlefield 3. Desierto inmenso con una autopista central, pueblos abandonados y combates aéreos a gran escala.',
    modosRecomendados: ['Conquest', 'Tank Superiority', 'Conquest Large'],
    imagen: 'placeholders/map.svg'
  },
  {
    id: 'death-valley',
    nombre: 'Death Valley',
    ubicacion: 'Irán',
    tipo: 'Montaña',
    dlc: 'Armored Kill',
    descripcion: 'Valle estrecho con laderas boscosas y un pueblo en el fondo. Combates de tanques en terreno cerrado con múltiples rutas de flanqueo.',
    modosRecomendados: ['Conquest', 'Tank Superiority'],
    imagen: 'placeholders/map.svg'
  },

  // === AFTERMATH (4 mapas) ===
  {
    id: 'epicenter',
    nombre: 'Epicenter',
    ubicacion: 'Teherán, Irán',
    tipo: 'Urbano',
    dlc: 'Aftermath',
    descripcion: 'Ciudad devastada por un terremoto. Calles llenas de escombros, edificios derrumbados y vehículos destrozados. Nuevo modo Scavenger.',
    modosRecomendados: ['Conquest', 'Scavenger', 'Team Deathmatch'],
    imagen: 'placeholders/map.svg'
  },
  {
    id: 'markaz-monolith',
    nombre: 'Markaz Monolith',
    ubicacion: 'Irán',
    tipo: 'Urbano',
    dlc: 'Aftermath',
    descripcion: 'Zona financiera con rascacielos inclinados por el terremoto, atrios derrumbados y rutas improvisadas entre los escombros.',
    modosRecomendados: ['Conquest', 'Scavenger', 'Team Deathmatch'],
    imagen: 'placeholders/map.svg'
  },
  {
    id: 'azadi-palace',
    nombre: 'Azadi Palace',
    ubicacion: 'Teherán, Irán',
    tipo: 'Urbano',
    dlc: 'Aftermath',
    descripcion: 'Palacio histórico destruido con jardines, fuentes rotas y salones derrumbados. Combates elegantes entre la ruina de un ícono iraní.',
    modosRecomendados: ['Conquest', 'Scavenger'],
    imagen: 'placeholders/map.svg'
  },
  {
    id: 'talah-market',
    nombre: 'Talah Market',
    ubicacion: 'Irán',
    tipo: 'Urbano',
    dlc: 'Aftermath',
    descripcion: 'Mercado cubierto destruido con puestos colapsados, techos caídos y pasillos llenos de escombros. Combate cerrado y caótico.',
    modosRecomendados: ['Conquest', 'Scavenger', 'Team Deathmatch'],
    imagen: 'placeholders/map.svg'
  },

  // === END GAME (4 mapas) ===
  {
    id: 'operation-riverside',
    nombre: 'Operation Riverside',
    ubicacion: 'Irán',
    tipo: 'Bosque',
    dlc: 'End Game',
    descripcion: 'Bosque denso con un río serpenteante, puentes destruibles y rutas de motos de nieve (dirt bikes). Combinación de CQB y combate aéreo.',
    modosRecomendados: ['Conquest', 'Capture the Flag', 'Air Superiority'],
    imagen: 'placeholders/map.svg'
  },
  {
    id: 'nebandan-flats',
    nombre: 'Nebandan Flats',
    ubicacion: 'Irán',
    tipo: 'Desierto',
    dlc: 'End Game',
    descripcion: 'Llanura desértica con un antiguo aeródromo, hangares y torres de control. Nuevo modo Capture the Flag con dirt bikes.',
    modosRecomendados: ['Conquest', 'Capture the Flag', 'Air Superiority'],
    imagen: 'placeholders/map.svg'
  },
  {
    id: 'kiasar-railroad',
    nombre: 'Kiasar Railroad',
    ubicacion: 'Irán',
    tipo: 'Bosque',
    dlc: 'End Game',
    descripcion: 'Línea férrea a través de un bosque con túneles, puentes y estaciones abandonadas. Combates en movimiento con vehículos ligeros.',
    modosRecomendados: ['Conquest', 'Capture the Flag'],
    imagen: 'placeholders/map.svg'
  },
  {
    id: 'sabalan-pipeline',
    nombre: 'Sabalan Pipeline',
    ubicacion: 'Monte Sabalan, Irán',
    tipo: 'Montaña',
    dlc: 'End Game',
    descripcion: 'Oleoducto en las montañas nevadas con refugios, túneles y pasos elevados. Combates de infantería y aéreos con el nuevo modo Air Superiority.',
    modosRecomendados: ['Conquest', 'Capture the Flag', 'Air Superiority'],
    imagen: 'placeholders/map.svg'
  }
];
