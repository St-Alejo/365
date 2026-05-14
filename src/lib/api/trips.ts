import type { Trip, TripFilters, TripInput, Destination } from '@/lib/types';
import { TRIPS } from '@/lib/mocks/data/trips';
import { DESTINATIONS } from '@/lib/mocks/data/destinations';

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

// Mutable in-memory store
let _trips: Trip[] = [...TRIPS];

function filterAndSort(trips: Trip[], filters?: TripFilters): Trip[] {
  let out = trips.filter(t => t.isActive);
  if (filters?.destinationId) {
    out = out.filter(t => t.destination.id === filters.destinationId);
  }
  if (typeof filters?.minPrice === 'number') {
    out = out.filter(t => t.basePricePerPerson >= filters.minPrice!);
  }
  if (typeof filters?.maxPrice === 'number') {
    out = out.filter(t => t.basePricePerPerson <= filters.maxPrice!);
  }
  if (typeof filters?.minDuration === 'number') {
    out = out.filter(t => t.durationDays >= filters.minDuration!);
  }
  if (typeof filters?.maxDuration === 'number') {
    out = out.filter(t => t.durationDays <= filters.maxDuration!);
  }
  if (filters?.categories?.length) {
    out = out.filter(t => filters.categories!.includes(t.category));
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    out = out.filter(t =>
      t.title.toLowerCase().includes(q) ||
      t.destination.city.toLowerCase().includes(q) ||
      t.shortDescription.toLowerCase().includes(q)
    );
  }
  switch (filters?.sort) {
    case 'price_asc': out.sort((a, b) => a.basePricePerPerson - b.basePricePerPerson); break;
    case 'price_desc': out.sort((a, b) => b.basePricePerPerson - a.basePricePerPerson); break;
    case 'rating': out.sort((a, b) => b.rating - a.rating); break;
    case 'popularity':
    default: out.sort((a, b) => b.reviewsCount - a.reviewsCount); break;
  }
  return out;
}

export async function getTrips(filters?: TripFilters): Promise<Trip[]> {
  await delay(120);
  return filterAndSort(_trips, filters);
}

export async function getTripBySlug(slug: string): Promise<Trip | null> {
  await delay(80);
  return _trips.find(t => t.slug === slug) ?? null;
}

export async function getTripById(id: string): Promise<Trip | null> {
  await delay(60);
  return _trips.find(t => t.id === id) ?? null;
}

export async function getFeaturedTrips(limit = 6): Promise<Trip[]> {
  await delay(100);
  return [..._trips]
    .filter(t => t.isActive)
    .sort((a, b) => b.rating * b.reviewsCount - a.rating * a.reviewsCount)
    .slice(0, limit);
}

export async function getDestinations(): Promise<Destination[]> {
  await delay(50);
  return DESTINATIONS;
}

function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export async function createTrip(input: TripInput): Promise<Trip> {
  await delay(200);
  const dest = DESTINATIONS.find(d => d.id === input.destinationId);
  if (!dest) throw new Error(`Destination not found: ${input.destinationId}`);
  const id = `trip-custom-${Date.now()}`;
  const newTrip: Trip = {
    ...input,
    id,
    slug: slugify(`${input.title}-${id.slice(-4)}`),
    destination: dest,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  _trips = [newTrip, ..._trips];
  return newTrip;
}

export async function updateTrip(id: string, input: Partial<TripInput>): Promise<Trip> {
  await delay(180);
  const idx = _trips.findIndex(t => t.id === id);
  if (idx === -1) throw new Error(`Trip not found: ${id}`);
  const current = _trips[idx];
  const dest = input.destinationId
    ? DESTINATIONS.find(d => d.id === input.destinationId) ?? current.destination
    : current.destination;
  const { destinationId: _omit, ...rest } = input as TripInput;
  const updated: Trip = {
    ...current,
    ...rest,
    destination: dest,
    updatedAt: new Date().toISOString(),
  };
  _trips[idx] = updated;
  return updated;
}

export async function deleteTrip(id: string): Promise<void> {
  await delay(120);
  _trips = _trips.map(t => (t.id === id ? { ...t, isActive: false } : t));
}
