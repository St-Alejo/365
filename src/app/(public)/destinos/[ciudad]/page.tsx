import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { CalendarDays, MapPin } from 'lucide-react';
import { TourCard } from '@/components/public/TourCard';
import { SectionTitle } from '@/components/public/SectionTitle';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { DESTINATIONS } from '@/lib/mocks/data/destinations';
import { getTrips } from '@/lib/api/trips';
import { MONTHS_ES } from '@/lib/utils/dates';

function slugCity(c: string) {
  return c
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\s+/g, '-');
}

export default async function DestinationPage({ params }: { params: { ciudad: string } }) {
  const dest = DESTINATIONS.find(d => slugCity(d.city) === params.ciudad);
  if (!dest) notFound();

  const trips = await getTrips({ destinationId: dest.id });
  const bestMonths = Object.entries(dest.seasonalRelevance)
    .map(([m, v]) => ({ m: Number(m), v }))
    .sort((a, b) => b.v - a.v)
    .slice(0, 3);

  return (
    <div>
      <div className="relative h-[40vh] min-h-[300px] overflow-hidden">
        <Image src={dest.imageUrl} alt={dest.city} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
        <div className="container relative flex h-full flex-col justify-end pb-10 text-white">
          <Badge variant="secondary" className="mb-3 w-fit">
            <MapPin className="mr-1 h-3 w-3" /> {dest.region} · {dest.country}
          </Badge>
          <h1 className="font-display text-4xl font-bold md:text-6xl">{dest.city}</h1>
        </div>
      </div>

      <div className="container py-10">
        <div className="grid gap-8 lg:grid-cols-3">
          {dest.events.length > 0 && (
            <Card className="p-5">
              <h3 className="mb-3 inline-flex items-center gap-2 font-semibold">
                <CalendarDays className="h-5 w-5 text-brand-blue-700" /> Eventos del año
              </h3>
              <ul className="space-y-2 text-sm">
                {dest.events.map(e => (
                  <li key={e.name}>
                    <p className="font-medium">{e.name} <span className="text-xs text-muted-foreground">· {MONTHS_ES[e.month - 1]}</span></p>
                    <p className="text-xs text-muted-foreground">{e.description}</p>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          <Card className="p-5">
            <h3 className="mb-3 font-semibold">Mejor temporada</h3>
            <ul className="space-y-2 text-sm">
              {bestMonths.map(({ m, v }) => (
                <li key={m} className="flex items-center justify-between">
                  <span>{MONTHS_ES[m - 1]}</span>
                  <span className="text-xs text-muted-foreground">{Math.round(v * 100)}% demanda</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-5">
            <h3 className="mb-3 font-semibold">Datos rápidos</h3>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-muted-foreground">Tours disponibles</dt><dd className="font-medium">{trips.length}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Región</dt><dd className="font-medium">{dest.region}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">País</dt><dd className="font-medium">{dest.country}</dd></div>
            </dl>
          </Card>
        </div>

        <div className="mt-12">
          <SectionTitle eyebrow={`Paquetes en ${dest.city}`} title="Tours disponibles" />
          {trips.length === 0 ? (
            <p className="text-muted-foreground">
              Aún no tenemos paquetes para este destino.{' '}
              <Link href="/tours" className="underline">Ver todos los tours</Link>
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {trips.map(t => <TourCard key={t.id} trip={t} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
