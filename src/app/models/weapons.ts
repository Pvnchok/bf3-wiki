export type Bf3Weapon = {
  id: string;
  nombre: string;
  clase: 'Asalto' | 'Ingeniero' | 'Soporte' | 'Recon' | 'Todas';
  categoria: 'Rifle de asalto' | 'Carabina' | 'LMG' | 'Sniper' | 'PDW' | 'Escopeta' | 'Pistola' | 'Lanzacohetes';
  descripcion: string;
  imagen?: string;
};

export const BF3_WEAPONS: Bf3Weapon[] = [
  // === RIFLES DE ASALTO (Clase: Asalto) ===
  {
    id: 'm16a3',
    nombre: 'M16A3',
    clase: 'Asalto',
    categoria: 'Rifle de asalto',
    descripcion: 'Rifle de ráfagas/burst del USMC. Muy versátil, excelente para aprender control de retroceso y jugar a media distancia. Arma inicial estadounidense.',
    imagen: 'images/weapons/m16a3.webp'
  },
  {
    id: 'ak-74m',
    nombre: 'AK-74M',
    clase: 'Asalto',
    categoria: 'Rifle de asalto',
    descripcion: 'Fusil de asalto ruso con bajo retroceso y alta cadencia. Preciso y confiable en distancias medias. Arma inicial rusa.',
    imagen: 'images/weapons/ak-74m.webp'
  },
  {
    id: 'm416',
    nombre: 'M416',
    clase: 'Asalto',
    categoria: 'Rifle de asalto',
    descripcion: 'Versión mejorada del HK416. Retroceso predecible, buen daño y excelente rendimiento general. Favorito de muchos jugadores.',
    imagen: 'images/weapons/m416.webp'
  },
  {
    id: 'aek-971',
    nombre: 'AEK-971',
    clase: 'Asalto',
    categoria: 'Rifle de asalto',
    descripcion: 'Fusil ruso con sistema de equilibrio de retroceso. Cadencia de fuego extremadamente alta (900 RPM), ideal para CQB.',
    imagen: 'images/weapons/aek-971.webp'
  },
  {
    id: 'f2000',
    nombre: 'F2000',
    clase: 'Asalto',
    categoria: 'Rifle de asalto',
    descripcion: 'Bullpup belga con mira integrada y diseño futurista. Retroceso bajo y buena movilidad, aunque con recarga lenta.',
    imagen: 'images/weapons/f2000.webp'
  },
  {
    id: 'an-94',
    nombre: 'AN-94',
    clase: 'Asalto',
    categoria: 'Rifle de asalto',
    descripcion: 'Fusil ruso con mecanismo de "disparo desfasado" (2 ráfagas superrápidas). Precisión excepcional en burst, ideal para jugadores precisos.',
    imagen: 'images/weapons/an-94.webp'
  },
  {
    id: 'kh2002',
    nombre: 'KH2002',
    clase: 'Asalto',
    categoria: 'Rifle de asalto',
    descripcion: 'Bullpup iraní basado en el M16. Funciona solo en modo burst. Buen daño pero requiere precisión por la cadencia.',
    imagen: 'images/weapons/kh2002.webp'
  },
  {
    id: 'g3a3',
    nombre: 'G3A3',
    clase: 'Asalto',
    categoria: 'Rifle de asalto',
    descripcion: 'Fusil de batalla alemán con alto daño por disparo pero baja cadencia. Excelente a larga distancia, letal en manos expertas.',
    imagen: 'images/weapons/g3a3.webp'
  },
  {
    id: 'famas',
    nombre: 'FAMAS',
    clase: 'Asalto',
    categoria: 'Rifle de asalto',
    descripcion: 'Bullpup francés con la cadencia más alta del juego (1000 RPM). Devasta en CQB pero el retroceso es difícil de controlar.',
    imagen: 'images/weapons/famas.webp'
  },
  {
    id: 'l85a2',
    nombre: 'L85A2',
    clase: 'Asalto',
    categoria: 'Rifle de asalto',
    descripcion: 'Bullpup británico con excelente precisión y bajo retroceso. Muy estable para combates a media-larga distancia.',
    imagen: 'images/weapons/l85a2.webp'
  },
  {
    id: 'aug-a3',
    nombre: 'AUG A3',
    clase: 'Asalto',
    categoria: 'Rifle de asalto',
    descripcion: 'Bullpup austriaco con buen equilibrio entre precisión, daño y cadencia. Versátil en cualquier situación.',
    imagen: 'images/weapons/aug-a3.webp'
  },
  {
    id: 'scar-l',
    nombre: 'SCAR-L',
    clase: 'Asalto',
    categoria: 'Rifle de asalto',
    descripcion: 'Fusil de combate ligero de FN Herstal. Alto daño, baja cadencia, muy preciso. Ideal para jugadores que prefieren disparos controlados.',
    imagen: 'images/weapons/scar-l.webp'
  },

  // === CARABINAS (Todas las clases) ===
  {
    id: 'm4a1',
    nombre: 'M4A1',
    clase: 'Todas',
    categoria: 'Carabina',
    descripcion: 'Carabina estadounidense equilibrada para distancias cortas/medias. Excelente movilidad y versátil en cualquier clase.',
    imagen: 'images/weapons/m4a1.webp'
  },
  {
    id: 'aks-74u',
    nombre: 'AKS-74U',
    clase: 'Todas',
    categoria: 'Carabina',
    descripcion: 'Versión compacta del AK-74. Alto daño, buen rendimiento cercano, favorita de la comunidad para clases no-Asalto.',
    imagen: 'images/weapons/aks-74u.webp'
  },
  {
    id: 'g36c',
    nombre: 'G36C',
    clase: 'Todas',
    categoria: 'Carabina',
    descripcion: 'Carabina alemana con bajo retroceso y buena precisión. Estable y confiable en combates medios.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'sg553',
    nombre: 'SG553',
    clase: 'Todas',
    categoria: 'Carabina',
    descripcion: 'Carabina suiza con excelente precisión y cadencia moderada. Muy subestimada por su estabilidad.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'g53',
    nombre: 'G53',
    clase: 'Todas',
    categoria: 'Carabina',
    descripcion: 'Versión compacta del G3. Alto daño por disparo, baja cadencia. Similar al G3A3 pero en formato carabina.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'mtar-21',
    nombre: 'MTAR-21',
    clase: 'Todas',
    categoria: 'Carabina',
    descripcion: 'Micro Tavor israelí con cadencia muy alta. Excelente para CQB, aunque el retroceso requiere control.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'qbz-95b',
    nombre: 'QBZ-95B',
    clase: 'Todas',
    categoria: 'Carabina',
    descripcion: 'Carabina bullpup china. Bajo retroceso, buena precisión y versátil para cualquier clase de combate.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'acw-r',
    nombre: 'ACW-R',
    clase: 'Todas',
    categoria: 'Carabina',
    descripcion: 'Carabina moderna de Remington con retroceso extremadamente bajo. Precisa y fácil de usar a cualquier distancia.',
    imagen: 'placeholders/weapon.svg'
  },

  // === LMGs (Clase: Soporte) ===
  {
    id: 'm249',
    nombre: 'M249',
    clase: 'Soporte',
    categoria: 'LMG',
    descripcion: 'Ametralladora ligera del USMC. Gran capacidad de supresión y daño sostenido. Ideal para cubrir avances y defender posiciones.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'rpk-74m',
    nombre: 'RPK-74M',
    clase: 'Soporte',
    categoria: 'LMG',
    descripcion: 'Versión ametralladora del AK-74. Bajo retroceso, precisa y con buen daño. Manejable como un rifle de asalto.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'm60e4',
    nombre: 'M60E4',
    clase: 'Soporte',
    categoria: 'LMG',
    descripcion: 'La legendaria "Pig" del Vietnam. Alto daño por bala pero retroceso considerable. Letal en manos entrenadas.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'pkp-pecheneg',
    nombre: 'PKP Pecheneg',
    clase: 'Soporte',
    categoria: 'LMG',
    descripcion: 'Ametralladora rusa con cadencia moderada pero gran potencia. Excelente para supresión a larga distancia.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'm240b',
    nombre: 'M240B',
    clase: 'Soporte',
    categoria: 'LMG',
    descripcion: 'Ametralladora media estadounidense con alto daño y buena penetración. Muy efectiva contra vehículos ligeros.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'type-88',
    nombre: 'Type 88 LMG',
    clase: 'Soporte',
    categoria: 'LMG',
    descripcion: 'Ametralladora china con cargador de 200 balas. Bajo daño por bala pero enorme capacidad de fuego continuo.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'qbb-95',
    nombre: 'QBB-95',
    clase: 'Soporte',
    categoria: 'LMG',
    descripcion: 'Ametralladora bullpup china. Precisa con bajo retroceso, ideal para jugadores que prefieren puntería sobre cadencia.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'mg36',
    nombre: 'MG36',
    clase: 'Soporte',
    categoria: 'LMG',
    descripcion: 'Versión ametralladora del G36. Cargador de tambor de 100 balas. Versátil y equilibrada para cualquier rango.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'l86a2',
    nombre: 'L86A2',
    clase: 'Soporte',
    categoria: 'LMG',
    descripcion: 'Ametralladora ligera británica con precisión de rifle. Baja cadencia pero muy precisa a distancia.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'lsat',
    nombre: 'LSAT',
    clase: 'Soporte',
    categoria: 'LMG',
    descripcion: 'Ametralladora de próxima generación del US Army. Bajo peso, bajo retroceso y excelente manejo.',
    imagen: 'placeholders/weapon.svg'
  },

  // === SNIPER RIFLES (Clase: Recon) ===
  {
    id: 'sv98',
    nombre: 'SV98',
    clase: 'Recon',
    categoria: 'Sniper',
    descripcion: 'Rifle de cerrojo ruso. Equilibrado entre daño, cadencia de fuego y manejo. Buena opción para principiantes en Recon.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'm40a5',
    nombre: 'M40A5',
    clase: 'Recon',
    categoria: 'Sniper',
    descripcion: 'Rifle de cerrojo del USMC. Retroceso manejable, buena cadencia y letal con headshots. Clásico de la franquicia.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'm98b',
    nombre: 'M98B',
    clase: 'Recon',
    categoria: 'Sniper',
    descripcion: 'Rifle de cerrojo .338 Lapua Magnum. Daño extremo a cualquier distancia. One-shot kill a la cabeza siempre.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'svd',
    nombre: 'SVD',
    clase: 'Recon',
    categoria: 'Sniper',
    descripcion: 'Fusil de tirador designado ruso (DMR). Semi-automático, buena cadencia y daño decente. Versátil para combate agresivo.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'l96',
    nombre: 'L96',
    clase: 'Recon',
    categoria: 'Sniper',
    descripcion: 'Rifle de cerrojo británico. Precisión excepcional con velocidad de bala alta. Favorito de sniper competitivos.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'jng-90',
    nombre: 'JNG-90',
    clase: 'Recon',
    categoria: 'Sniper',
    descripcion: 'Rifle de cerrojo turco. Muy alto daño, velocidad de bala rápida. Ideal para eliminaciones a larga distancia.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'm39-emr',
    nombre: 'M39 EMR',
    clase: 'Recon',
    categoria: 'Sniper',
    descripcion: 'Fusil de tirador designado del USMC. Semi-automático con buen daño y precisión. Excelente para recons agresivos.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'sks',
    nombre: 'SKS',
    clase: 'Recon',
    categoria: 'Sniper',
    descripcion: 'Carabina soviética semi-automática. Bajo daño pero alta cadencia y manejo. Ideal para combate a media distancia.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'mk11-mod-0',
    nombre: 'MK11 Mod 0',
    clase: 'Recon',
    categoria: 'Sniper',
    descripcion: 'Fusil de tirador designado de la Marina. Semi-automático preciso con buen daño. Manejable para combate cercano.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'qbu-88',
    nombre: 'QBU-88',
    clase: 'Recon',
    categoria: 'Sniper',
    descripcion: 'Fusil de tirador designado chino. Semi-automático bullpup con precisión decente y buen manejo.',
    imagen: 'placeholders/weapon.svg'
  },

  // === PDWs (Todas las clases / principalmente Recon) ===
  {
    id: 'pp-2000',
    nombre: 'PP-2000',
    clase: 'Todas',
    categoria: 'PDW',
    descripcion: 'Subfusil ruso compacto. Bajo retroceso y buena precisión. Efectivo solo a muy corta distancia.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'ump-45',
    nombre: 'UMP-45',
    clase: 'Todas',
    categoria: 'PDW',
    descripcion: 'Subfusil alemán de .45 ACP. Alto daño por disparo pero baja cadencia. Letal en CQB con munición pesada.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'pdw-r',
    nombre: 'PDW-R',
    clase: 'Todas',
    categoria: 'PDW',
    descripcion: 'Personal Defense Weapon británico con buen equilibrio de precisión, daño y cadencia. Versátil para cualquier clase.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'mp7',
    nombre: 'MP7',
    clase: 'Todas',
    categoria: 'PDW',
    descripcion: 'Subfusil alemán con cadencia extremadamente alta (950 RPM). Destruye a corta distancia pero consume munición rápido.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'as-val',
    nombre: 'AS Val',
    clase: 'Todas',
    categoria: 'PDW',
    descripcion: 'Subfusil silenciado integrado ruso. Daño decente, muy silencioso. Ideal para flanqueos tácticos.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'p90',
    nombre: 'P90',
    clase: 'Todas',
    categoria: 'PDW',
    descripcion: 'Subfusil belga con cargador de 50 balas en forma horizontal. Cadencia alta, excelente para eliminar múltiples objetivos.',
    imagen: 'placeholders/weapon.svg'
  },

  // === ESCOPETAS (Todas las clases) ===
  {
    id: '870-mcs',
    nombre: '870 MCS',
    clase: 'Todas',
    categoria: 'Escopeta',
    descripcion: 'Escopeta de corredera estadounidense. Letal a corta distancia, con buen alcance para escopeta. La clásica pump-action.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'm1014',
    nombre: 'M1014',
    clase: 'Todas',
    categoria: 'Escopeta',
    descripcion: 'Escopeta semi-automática italiana. Cadencia rápida, ideal para eliminar múltiples enemigos en espacios cerrados.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'saiga-12k',
    nombre: 'Saiga 12K',
    clase: 'Todas',
    categoria: 'Escopeta',
    descripcion: 'Escopeta semi-automática rusa con cargador de tambor. Cadencia alta y devastadora en CQB.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'dao-12',
    nombre: 'DAO-12',
    clase: 'Todas',
    categoria: 'Escopeta',
    descripcion: 'Escopeta revólver con cilindro rotativo. No necesita recarga entre disparos, ideal para combates sostenidos.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'usas-12',
    nombre: 'USAS-12',
    clase: 'Todas',
    categoria: 'Escopeta',
    descripcion: 'Escopeta totalmente automática. Con munición flechette era infame por su letalidad. Nerfeda varias veces.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'spas-12',
    nombre: 'SPAS-12',
    clase: 'Todas',
    categoria: 'Escopeta',
    descripcion: 'Escopeta italiana icónica que puede alternar entre pump y semi-auto. Potente y con buen alcance efectivo.',
    imagen: 'placeholders/weapon.svg'
  },

  // === PISTOLAS (Todas las clases - sidearms) ===
  {
    id: 'm9',
    nombre: 'M9',
    clase: 'Todas',
    categoria: 'Pistola',
    descripcion: 'Pistola semi-automática estándar del USMC. 15 balas, precisa y confiable. Arma secundaria inicial.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'mp443',
    nombre: 'MP443 Grach',
    clase: 'Todas',
    categoria: 'Pistola',
    descripcion: 'Pistola rusa con 17 balas. Similar al M9 pero con ligeramente más capacidad. Precisa y equilibrada.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'g17c',
    nombre: 'G17C',
    clase: 'Todas',
    categoria: 'Pistola',
    descripcion: 'Pistola austriaca Glock 17. 17 balas, bajo retroceso y muy precisa. Favorita para respaldo confiable.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'm1911',
    nombre: 'M1911',
    clase: 'Todas',
    categoria: 'Pistola',
    descripcion: 'La legendaria .45 ACP estadounidense. Alto daño por disparo, baja capacidad (8 balas). Dos tiros para matar a corta distancia.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: '93r',
    nombre: '93R',
    clase: 'Todas',
    categoria: 'Pistola',
    descripcion: 'Pistola ráfaga de 3 disparos. Cadencia explosiva a corta distancia. Devastadora en manos rápidas.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'g18',
    nombre: 'G18',
    clase: 'Todas',
    categoria: 'Pistola',
    descripcion: 'Glock 18 totalmente automática. Cadencia extrema (1100 RPM), ideal para emergencias cercanas. Control de ráfagas clave.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: '44-magnum',
    nombre: '.44 Magnum',
    clase: 'Todas',
    categoria: 'Pistola',
    descripcion: 'Revólver de gran calibre. Muy alto daño, letal a corta-media distancia. Precisión de hierro excelente.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'mp412-rex',
    nombre: 'MP412 REX',
    clase: 'Todas',
    categoria: 'Pistola',
    descripcion: 'Revólver ruso con diseño de carga rápida. Alto daño, buena precisión y manejo mejorado.',
    imagen: 'placeholders/weapon.svg'
  },

  // === LANZACOHETES (Clase: Ingeniero) ===
  {
    id: 'smaw',
    nombre: 'SMAW',
    clase: 'Ingeniero',
    categoria: 'Lanzacohetes',
    descripcion: 'Lanzacohetes ligero estadounidense. Velocidad de proyectil rápida, recarga ágil. Ideal contra tanques y vehículos blindados.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'rpg-7v2',
    nombre: 'RPG-7V2',
    clase: 'Ingeniero',
    categoria: 'Lanzacohetes',
    descripcion: 'Lanzacohetes ruso clásico. Mayor daño que el SMAW pero proyectil más lento con caída. Letal contra infantería también.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'fim-92-stinger',
    nombre: 'FIM-92 Stinger',
    clase: 'Ingeniero',
    categoria: 'Lanzacohetes',
    descripcion: 'Lanzador antiaéreo portátil del USMC. Busca blancos aéreos con guía por infrarrojos. Esencial contra helicópteros y jets.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'sa-18-igla',
    nombre: 'SA-18 Igla',
    clase: 'Ingeniero',
    categoria: 'Lanzacohetes',
    descripcion: 'Lanzador antiaéreo ruso. Similar al Stinger pero con ligero retraso en el seguimiento. Destruye cualquier amenaza aérea.',
    imagen: 'placeholders/weapon.svg'
  },
  {
    id: 'javelin',
    nombre: 'FGM-148 Javelin',
    clase: 'Ingeniero',
    categoria: 'Lanzacohetes',
    descripcion: 'Lanzador antitanque avanzado con guiado por infrarrojos. Dispara en arco descendente sobre el blanco. Necesita marcado láser para máximo daño.',
    imagen: 'placeholders/weapon.svg'
  }
];
