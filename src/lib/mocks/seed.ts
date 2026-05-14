/**
 * Seed central — re-exporta los datasets ya construidos en /lib/mocks/data/*.
 * Toda la generación con Faker queda determinista gracias a faker.seed(360).
 */

export { DESTINATIONS, getDestinationById } from './data/destinations';
export { ADVISORS, getAdvisorById } from './data/advisors';
export { TRIPS, getTripById, getTripBySlugLocal } from './data/trips';
export { COLOMBIAN_EVENTS, getEventsByMonth, getEventsByDestination } from './data/events';
