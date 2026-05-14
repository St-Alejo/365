import type { Destination } from '@/lib/types';

const flat = (months: number[], val: number) =>
  months.reduce<Record<number, number>>((acc, m) => ({ ...acc, [m]: val }), {});

const merge = (...maps: Record<number, number>[]): Record<number, number> => {
  const out: Record<number, number> = {};
  for (let m = 1; m <= 12; m++) {
    out[m] = Math.max(...maps.map(x => x[m] ?? 0.4));
  }
  return out;
};

export const DESTINATIONS: Destination[] = [
  {
    id: 'dest-cartagena',
    city: 'Cartagena',
    country: 'Colombia',
    region: 'Caribe',
    lat: 10.3997,
    lng: -75.5144,
    imageUrl: 'https://picsum.photos/seed/cartagena/1200/900',
    seasonalRelevance: merge(flat([12, 1, 2, 3], 1.0), flat([4, 5, 6, 7, 8, 9, 10, 11], 0.7)),
    events: [
      { name: 'Hay Festival', month: 1, description: 'Festival literario internacional' },
      { name: 'Festival de Música', month: 1, description: 'Música clásica en la ciudad amurallada' },
    ],
  },
  {
    id: 'dest-san-andres',
    city: 'San Andrés',
    country: 'Colombia',
    region: 'Caribe Insular',
    lat: 12.5847,
    lng: -81.7006,
    imageUrl: 'https://picsum.photos/seed/sanandres/1200/900',
    seasonalRelevance: merge(flat([12, 1, 2], 1.0), flat([6, 7], 0.9), flat([3, 4, 5, 8, 9, 10, 11], 0.6)),
    events: [
      { name: 'Temporada alta playa', month: 12, description: 'Mejor clima y mar de siete colores' },
    ],
  },
  {
    id: 'dest-medellin',
    city: 'Medellín',
    country: 'Colombia',
    region: 'Antioquia',
    lat: 6.2442,
    lng: -75.5812,
    imageUrl: 'https://picsum.photos/seed/medellin/1200/900',
    seasonalRelevance: merge(flat([7, 8], 1.0), flat([1, 2, 3, 4, 5, 6, 9, 10, 11, 12], 0.75)),
    events: [
      { name: 'Feria de las Flores', month: 8, description: 'La fiesta más emblemática de Antioquia' },
    ],
  },
  {
    id: 'dest-cali',
    city: 'Cali',
    country: 'Colombia',
    region: 'Valle del Cauca',
    lat: 3.4516,
    lng: -76.5320,
    imageUrl: 'https://picsum.photos/seed/cali/1200/900',
    seasonalRelevance: merge(flat([12], 1.0), flat([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], 0.65)),
    events: [
      { name: 'Feria de Cali', month: 12, description: 'Salsa, cabalgata y eventos taurinos' },
    ],
  },
  {
    id: 'dest-pasto',
    city: 'Pasto',
    country: 'Colombia',
    region: 'Nariño',
    lat: 1.2136,
    lng: -77.2811,
    imageUrl: 'https://picsum.photos/seed/pasto/1200/900',
    seasonalRelevance: merge(flat([1], 1.0), flat([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 0.55)),
    events: [
      { name: 'Carnaval de Negros y Blancos', month: 1, description: 'Patrimonio Inmaterial UNESCO' },
    ],
  },
  {
    id: 'dest-barranquilla',
    city: 'Barranquilla',
    country: 'Colombia',
    region: 'Atlántico',
    lat: 10.9685,
    lng: -74.7813,
    imageUrl: 'https://picsum.photos/seed/barranquilla/1200/900',
    seasonalRelevance: merge(flat([2], 1.0), flat([1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 0.55)),
    events: [
      { name: 'Carnaval de Barranquilla', month: 2, description: 'Segundo carnaval más grande del mundo' },
    ],
  },
  {
    id: 'dest-popayan',
    city: 'Popayán',
    country: 'Colombia',
    region: 'Cauca',
    lat: 2.4448,
    lng: -76.6147,
    imageUrl: 'https://picsum.photos/seed/popayan/1200/900',
    seasonalRelevance: merge(flat([3, 4], 1.0), flat([1, 2, 5, 6, 7, 8, 9, 10, 11, 12], 0.55)),
    events: [
      { name: 'Semana Santa', month: 4, description: 'Procesiones declaradas Patrimonio UNESCO' },
    ],
  },
  {
    id: 'dest-bahia-malaga',
    city: 'Bahía Málaga',
    country: 'Colombia',
    region: 'Pacífico',
    lat: 3.9667,
    lng: -77.3333,
    imageUrl: 'https://picsum.photos/seed/bahiamalaga/1200/900',
    seasonalRelevance: merge(flat([7, 8, 9, 10], 1.0), flat([1, 2, 3, 4, 5, 6, 11, 12], 0.45)),
    events: [
      { name: 'Avistamiento de Ballenas', month: 8, description: 'Yubartas viajan desde la Antártida' },
    ],
  },
  {
    id: 'dest-ibague',
    city: 'Ibagué',
    country: 'Colombia',
    region: 'Tolima',
    lat: 4.4389,
    lng: -75.2322,
    imageUrl: 'https://picsum.photos/seed/ibague/1200/900',
    seasonalRelevance: merge(flat([6], 1.0), flat([1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12], 0.5)),
    events: [
      { name: 'Festival Folclórico Colombiano', month: 6, description: 'Capital musical de Colombia' },
    ],
  },
  {
    id: 'dest-eje-cafetero',
    city: 'Eje Cafetero',
    country: 'Colombia',
    region: 'Quindío',
    lat: 4.5341,
    lng: -75.6811,
    imageUrl: 'https://picsum.photos/seed/ejecafetero/1200/900',
    seasonalRelevance: flat([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 0.85),
    events: [],
  },
  {
    id: 'dest-santa-marta',
    city: 'Santa Marta',
    country: 'Colombia',
    region: 'Magdalena',
    lat: 11.2408,
    lng: -74.1990,
    imageUrl: 'https://picsum.photos/seed/santamarta/1200/900',
    seasonalRelevance: merge(flat([12, 1, 2, 7], 0.95), flat([3, 4, 5, 6, 8, 9, 10, 11], 0.7)),
    events: [],
  },
  {
    id: 'dest-villa-de-leyva',
    city: 'Villa de Leyva',
    country: 'Colombia',
    region: 'Boyacá',
    lat: 5.6325,
    lng: -73.5253,
    imageUrl: 'https://picsum.photos/seed/villadeleyva/1200/900',
    seasonalRelevance: flat([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 0.7),
    events: [
      { name: 'Festival de las Cometas', month: 8, description: 'Cometas en el cielo del altiplano' },
    ],
  },
  {
    id: 'dest-amazonas',
    city: 'Leticia',
    country: 'Colombia',
    region: 'Amazonas',
    lat: -4.2150,
    lng: -69.9406,
    imageUrl: 'https://picsum.photos/seed/amazonas/1200/900',
    seasonalRelevance: merge(flat([6, 7, 8, 9], 0.9), flat([1, 2, 3, 4, 5, 10, 11, 12], 0.6)),
    events: [],
  },
  {
    id: 'dest-cancun',
    city: 'Cancún',
    country: 'México',
    region: 'Caribe',
    lat: 21.1619,
    lng: -86.8515,
    imageUrl: 'https://picsum.photos/seed/cancun/1200/900',
    seasonalRelevance: merge(flat([12, 1, 2, 3], 1.0), flat([4, 5, 6, 7, 8, 9, 10, 11], 0.75)),
    events: [],
  },
  {
    id: 'dest-cusco',
    city: 'Cusco',
    country: 'Perú',
    region: 'Andes',
    lat: -13.5319,
    lng: -71.9675,
    imageUrl: 'https://picsum.photos/seed/cusco/1200/900',
    seasonalRelevance: merge(flat([5, 6, 7, 8, 9], 1.0), flat([1, 2, 3, 4, 10, 11, 12], 0.65)),
    events: [
      { name: 'Inti Raymi', month: 6, description: 'Fiesta del Sol Inca' },
    ],
  },
];

export const getDestinationById = (id: string) => DESTINATIONS.find(d => d.id === id);
