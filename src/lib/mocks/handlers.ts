/**
 * MSW handlers.
 *
 * NOTA: Para esta entrega, los mocks viven directamente en /lib/api/* (cada
 * función async devuelve datos del seed). MSW está habilitado por completitud
 * pero no es la fuente primaria. Cuando se conecte un backend real, basta con
 * reemplazar cada función en /lib/api/* con un fetch() y los handlers de aquí
 * pueden eliminarse o convertirse en stubs E2E.
 */
import { http, HttpResponse } from 'msw';
import { TRIPS } from './data/trips';

export const handlers = [
  http.get('/api/trips', () => HttpResponse.json(TRIPS)),
];
