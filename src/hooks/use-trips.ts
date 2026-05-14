'use client';

import { useQuery } from '@tanstack/react-query';
import { getTrips, getTripBySlug, getFeaturedTrips, getDestinations } from '@/lib/api/trips';
import type { TripFilters } from '@/lib/types';

export const tripsKeys = {
  all: ['trips'] as const,
  list: (f?: TripFilters) => ['trips', 'list', f ?? {}] as const,
  detail: (slug: string) => ['trips', 'detail', slug] as const,
  featured: (limit: number) => ['trips', 'featured', limit] as const,
  destinations: ['destinations'] as const,
};

export function useTrips(filters?: TripFilters) {
  return useQuery({
    queryKey: tripsKeys.list(filters),
    queryFn: () => getTrips(filters),
  });
}

export function useTrip(slug: string) {
  return useQuery({
    queryKey: tripsKeys.detail(slug),
    queryFn: () => getTripBySlug(slug),
    enabled: !!slug,
  });
}

export function useFeaturedTrips(limit = 6) {
  return useQuery({
    queryKey: tripsKeys.featured(limit),
    queryFn: () => getFeaturedTrips(limit),
  });
}

export function useDestinations() {
  return useQuery({
    queryKey: tripsKeys.destinations,
    queryFn: () => getDestinations(),
  });
}
