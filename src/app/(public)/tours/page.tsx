import { Suspense } from 'react';
import { TourCard } from '@/components/public/TourCard';
import { FilterSidebar } from '@/components/public/FilterSidebar';
import { SortSelect } from '@/components/public/SortSelect';
import { Skeleton } from '@/components/ui/skeleton';
import { getTrips } from '@/lib/api/trips';
import type { TripCategory, TripFilters } from '@/lib/types';

type SearchParams = {
  q?: string;
  destinationId?: string;
  maxPrice?: string;
  duration?: string;
  cats?: string;
  sort?: string;
};

function parseFilters(sp: SearchParams): TripFilters {
  const f: TripFilters = {};
  if (sp.q) f.query = sp.q;
  if (sp.destinationId) f.destinationId = sp.destinationId;
  if (sp.maxPrice) f.maxPrice = Number(sp.maxPrice);
  if (sp.duration === 'short') { f.minDuration = 2; f.maxDuration = 3; }
  else if (sp.duration === 'medium') { f.minDuration = 4; f.maxDuration = 5; }
  else if (sp.duration === 'long') { f.minDuration = 6; }
  if (sp.cats) f.categories = sp.cats.split(',') as TripCategory[];
  if (sp.sort) f.sort = sp.sort as TripFilters['sort'];
  return f;
}

async function Results({ searchParams }: { searchParams: SearchParams }) {
  const trips = await getTrips(parseFilters(searchParams));
  if (trips.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
        <p className="text-lg font-semibold">No encontramos tours con esos filtros</p>
        <p className="mt-1 text-sm text-muted-foreground">Prueba relajando alguno o limpiando los filtros.</p>
      </div>
    );
  }
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {trips.map(t => <TourCard key={t.id} trip={t} />)}
    </div>
  );
}

function ResultsSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <Skeleton key={i} className="aspect-[4/5] w-full rounded-xl" />
      ))}
    </div>
  );
}

export default async function ToursPage({ searchParams }: { searchParams: SearchParams }) {
  const trips = await getTrips(parseFilters(searchParams));

  return (
    <div className="container py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold md:text-4xl">Todos los tours</h1>
          <p className="mt-1 text-muted-foreground">
            {trips.length} {trips.length === 1 ? 'paquete encontrado' : 'paquetes encontrados'}
          </p>
        </div>
        <SortSelect />
      </div>

      <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
        <aside className="lg:block">
          <FilterSidebar />
        </aside>
        <div>
          <Suspense fallback={<ResultsSkeleton />}>
            <Results searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
