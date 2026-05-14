export type CalendarEvent = {
  destinationId: string;
  month: number;
  name: string;
  description: string;
};

export const COLOMBIAN_EVENTS: CalendarEvent[] = [
  { destinationId: 'dest-pasto', month: 1, name: 'Carnaval de Negros y Blancos', description: 'Patrimonio Inmaterial UNESCO' },
  { destinationId: 'dest-barranquilla', month: 2, name: 'Carnaval de Barranquilla', description: 'Segundo carnaval más grande del mundo' },
  { destinationId: 'dest-popayan', month: 3, name: 'Semana Santa', description: 'Procesiones nocturnas centenarias' },
  { destinationId: 'dest-popayan', month: 4, name: 'Semana Santa', description: 'Procesiones nocturnas centenarias' },
  { destinationId: 'dest-ibague', month: 6, name: 'Festival Folclórico Colombiano', description: 'Capital musical de Colombia' },
  { destinationId: 'dest-medellin', month: 7, name: 'Feria de las Flores', description: 'Inicia el desfile de silleteros' },
  { destinationId: 'dest-medellin', month: 8, name: 'Feria de las Flores', description: 'La fiesta más emblemática de Antioquia' },
  { destinationId: 'dest-bahia-malaga', month: 7, name: 'Avistamiento de Ballenas', description: 'Yubartas en el Pacífico colombiano' },
  { destinationId: 'dest-bahia-malaga', month: 8, name: 'Avistamiento de Ballenas', description: 'Yubartas en el Pacífico colombiano' },
  { destinationId: 'dest-bahia-malaga', month: 9, name: 'Avistamiento de Ballenas', description: 'Yubartas en el Pacífico colombiano' },
  { destinationId: 'dest-bahia-malaga', month: 10, name: 'Avistamiento de Ballenas', description: 'Yubartas en el Pacífico colombiano' },
  { destinationId: 'dest-cali', month: 12, name: 'Feria de Cali', description: 'Salsa, cabalgata, festivales' },
  { destinationId: 'dest-san-andres', month: 12, name: 'Temporada alta playa', description: 'Mejor clima del Caribe insular' },
  { destinationId: 'dest-san-andres', month: 1, name: 'Temporada alta playa', description: 'Mejor clima del Caribe insular' },
  { destinationId: 'dest-san-andres', month: 2, name: 'Temporada alta playa', description: 'Mejor clima del Caribe insular' },
  { destinationId: 'dest-cartagena', month: 1, name: 'Hay Festival', description: 'Festival literario internacional' },
  { destinationId: 'dest-cusco', month: 6, name: 'Inti Raymi', description: 'Fiesta del Sol Inca' },
];

export const getEventsByMonth = (month: number) =>
  COLOMBIAN_EVENTS.filter(e => e.month === month);

export const getEventsByDestination = (destinationId: string) =>
  COLOMBIAN_EVENTS.filter(e => e.destinationId === destinationId);
