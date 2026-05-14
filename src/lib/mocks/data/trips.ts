import { faker } from '@faker-js/faker';
import type { Trip, TripCategory, AvailableDate, ItineraryDay } from '@/lib/types';
import { DESTINATIONS } from './destinations';
import { ADVISORS } from './advisors';

faker.seed(360);

const CATEGORIES: TripCategory[] = [
  'beach', 'mountain', 'cultural', 'adventure', 'urban', 'eco', 'romantic', 'family',
];

const TRIP_TITLES: Record<string, string[]> = {
  'dest-cartagena': [
    'Cartagena Romántica · 3 días',
    'Cartagena + Islas del Rosario',
    'Escapada Caribeña a Cartagena',
  ],
  'dest-san-andres': [
    'San Andrés All-Inclusive · 4 días',
    'San Andrés y Providencia · 5 días',
  ],
  'dest-medellin': [
    'Feria de las Flores · Medellín',
    'Medellín Urbano y Cultural',
    'Comuna 13 + Guatapé',
  ],
  'dest-cali': [
    'Feria de Cali · Salsa y Sabor',
    'Cali Salsera · Fin de Semana',
  ],
  'dest-pasto': [
    'Carnaval de Negros y Blancos · Pasto',
    'Pasto y Laguna de la Cocha',
  ],
  'dest-barranquilla': [
    'Carnaval de Barranquilla · 4 días',
    'Barranquilla y Bocas de Ceniza',
  ],
  'dest-popayan': [
    'Semana Santa en Popayán',
    'Popayán Patrimonial · 3 días',
  ],
  'dest-bahia-malaga': [
    'Avistamiento de Ballenas · Bahía Málaga',
    'Pacífico Mágico · 4 días',
  ],
  'dest-ibague': [
    'Festival Folclórico · Ibagué',
  ],
  'dest-eje-cafetero': [
    'Eje Cafetero · 3 días',
    'Ruta del Café Premium',
    'Quindío Encantado',
  ],
  'dest-santa-marta': [
    'Tayrona y Santa Marta · 4 días',
    'Ciudad Perdida · Trek 5 días',
  ],
  'dest-villa-de-leyva': [
    'Villa de Leyva Colonial',
  ],
  'dest-amazonas': [
    'Amazonas Salvaje · 5 días',
    'Leticia y Puerto Nariño',
  ],
  'dest-cancun': [
    'Cancún All-Inclusive · 5 días',
    'Riviera Maya Premium',
  ],
  'dest-cusco': [
    'Machu Picchu y Cusco · 5 días',
    'Valle Sagrado e Inti Raymi',
  ],
};

const INCLUDES_POOL = [
  'Tiquetes aéreos ida y vuelta',
  'Alojamiento en hotel 4 estrellas',
  'Desayuno diario',
  'Almuerzo de bienvenida',
  'Traslados aeropuerto-hotel-aeropuerto',
  'Tour por la ciudad',
  'Guía bilingüe certificado',
  'Seguro de asistencia médica',
  'Tarjeta de asistencia turística',
  'Impuestos hoteleros',
];

const EXCLUDES_POOL = [
  'Gastos personales',
  'Propinas',
  'Comidas no especificadas',
  'Tours opcionales',
  'Bebidas alcohólicas',
];

function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function buildItinerary(days: number, city: string): ItineraryDay[] {
  const dayTitles = [
    `Bienvenida y city tour por ${city}`,
    'Excursión principal y almuerzo típico',
    'Día libre o actividad opcional',
    'Tour temático y atardecer',
    'Despedida y traslado al aeropuerto',
  ];
  return Array.from({ length: days }, (_, i) => ({
    day: i + 1,
    title: dayTitles[i] ?? `Día ${i + 1} en ${city}`,
    description: faker.lorem.paragraph(2),
    meals: i === 0
      ? ['breakfast', 'lunch']
      : i === days - 1
        ? ['breakfast']
        : ['breakfast', 'lunch'],
  }));
}

function buildAvailableDates(): AvailableDate[] {
  const now = new Date();
  return Array.from({ length: 6 }, (_, i) => {
    const from = new Date(now);
    from.setDate(from.getDate() + 14 + i * 21);
    const days = faker.number.int({ min: 3, max: 7 });
    const to = new Date(from);
    to.setDate(from.getDate() + days);
    return {
      id: `date-${i}-${faker.string.alphanumeric(6)}`,
      from: from.toISOString(),
      to: to.toISOString(),
      seatsLeft: faker.number.int({ min: 2, max: 14 }),
      priceModifier: faker.helpers.arrayElement([1.0, 1.0, 1.1, 1.15, 1.2]),
    };
  });
}

const TRIP_IMAGES: Record<string, string[]> = {
  beach:     ['https://picsum.photos/seed/beach1/1200/900',     'https://picsum.photos/seed/beach2/1200/900',     'https://picsum.photos/seed/beach3/1200/900'],
  mountain:  ['https://picsum.photos/seed/mountain1/1200/900',  'https://picsum.photos/seed/mountain2/1200/900',  'https://picsum.photos/seed/mountain3/1200/900'],
  cultural:  ['https://picsum.photos/seed/cultural1/1200/900',  'https://picsum.photos/seed/cultural2/1200/900',  'https://picsum.photos/seed/cultural3/1200/900'],
  adventure: ['https://picsum.photos/seed/adventure1/1200/900', 'https://picsum.photos/seed/adventure2/1200/900', 'https://picsum.photos/seed/adventure3/1200/900'],
  urban:     ['https://picsum.photos/seed/urban1/1200/900',     'https://picsum.photos/seed/urban2/1200/900',     'https://picsum.photos/seed/urban3/1200/900'],
  eco:       ['https://picsum.photos/seed/eco1/1200/900',       'https://picsum.photos/seed/eco2/1200/900',       'https://picsum.photos/seed/eco3/1200/900'],
  romantic:  ['https://picsum.photos/seed/romantic1/1200/900',  'https://picsum.photos/seed/romantic2/1200/900',  'https://picsum.photos/seed/romantic3/1200/900'],
  family:    ['https://picsum.photos/seed/family1/1200/900',    'https://picsum.photos/seed/family2/1200/900',    'https://picsum.photos/seed/family3/1200/900'],
};

function pickCategory(destId: string): TripCategory {
  const map: Record<string, TripCategory> = {
    'dest-cartagena': 'beach',
    'dest-san-andres': 'beach',
    'dest-medellin': 'urban',
    'dest-cali': 'cultural',
    'dest-pasto': 'cultural',
    'dest-barranquilla': 'cultural',
    'dest-popayan': 'cultural',
    'dest-bahia-malaga': 'eco',
    'dest-ibague': 'cultural',
    'dest-eje-cafetero': 'eco',
    'dest-santa-marta': 'adventure',
    'dest-villa-de-leyva': 'cultural',
    'dest-amazonas': 'eco',
    'dest-cancun': 'beach',
    'dest-cusco': 'adventure',
  };
  return map[destId] ?? faker.helpers.arrayElement(CATEGORIES);
}

function buildTripsForDestination(destId: string): Trip[] {
  const dest = DESTINATIONS.find(d => d.id === destId);
  if (!dest) return [];
  const titles = TRIP_TITLES[destId] ?? [`Viaje a ${dest.city}`];
  return titles.map((title, idx) => {
    const days = faker.number.int({ min: 3, max: 6 });
    const category = pickCategory(destId);
    const basePrice = dest.country === 'Colombia'
      ? faker.number.int({ min: 950000, max: 3800000 })
      : faker.number.int({ min: 2800000, max: 7500000 });
    const id = `trip-${destId.replace('dest-', '')}-${idx + 1}`;
    return {
      id,
      slug: slugify(`${title}-${id.slice(-3)}`),
      title,
      shortDescription: `Vive ${dest.city} en una experiencia de ${days} días con todo incluido.`,
      longDescription: faker.lorem.paragraphs(3, '\n\n'),
      destination: dest,
      category,
      durationDays: days,
      durationNights: days - 1,
      basePricePerPerson: basePrice,
      currency: 'COP',
      includes: faker.helpers.arrayElements(INCLUDES_POOL, { min: 5, max: 8 }),
      excludes: faker.helpers.arrayElements(EXCLUDES_POOL, { min: 2, max: 4 }),
      itinerary: buildItinerary(days, dest.city),
      images: TRIP_IMAGES[category] ?? TRIP_IMAGES.beach,
      rating: Number(faker.number.float({ min: 3.8, max: 5.0, fractionDigits: 1 }).toFixed(1)),
      reviewsCount: faker.number.int({ min: 12, max: 380 }),
      availableDates: buildAvailableDates(),
      promotion: faker.datatype.boolean({ probability: 0.35 })
        ? {
            id: `promo-${id}`,
            code: faker.helpers.arrayElement(['VERANO25', 'EARLY15', 'FAMILIA20', 'BLACK40']),
            discountPct: faker.helpers.arrayElement([10, 15, 20, 25]),
            validFrom: new Date().toISOString(),
            validTo: new Date(Date.now() + 60 * 24 * 3600 * 1000).toISOString(),
          }
        : undefined,
      assignedAdvisorIds: faker.helpers.arrayElements(
        ADVISORS.map(a => a.id),
        { min: 1, max: 3 }
      ),
      isActive: true,
      createdAt: faker.date.recent({ days: 60 }).toISOString(),
      updatedAt: faker.date.recent({ days: 10 }).toISOString(),
    };
  });
}

export const TRIPS: Trip[] = DESTINATIONS.flatMap(d => buildTripsForDestination(d.id)).slice(0, 30);

export const getTripById = (id: string) => TRIPS.find(t => t.id === id);
export const getTripBySlugLocal = (slug: string) => TRIPS.find(t => t.slug === slug);
