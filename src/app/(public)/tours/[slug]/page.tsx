import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Clock, MapPin, Star, Users, Check, X, CalendarDays } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card } from '@/components/ui/card';
import { TripSidebar } from '@/components/public/TripSidebar';
import { ChatOnTripTrigger } from '@/components/public/ChatOnTripTrigger';
import { getTripBySlug } from '@/lib/api/trips';
import { formatRangeES } from '@/lib/utils/dates';

export default async function TripDetailPage({ params }: { params: { slug: string } }) {
  const trip = await getTripBySlug(params.slug);
  if (!trip) notFound();

  return (
    <div className="container py-8">
      <ChatOnTripTrigger tripId={trip.id} />

      {/* Hero gallery */}
      <div className="grid gap-3 md:grid-cols-3 md:grid-rows-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl md:col-span-2 md:row-span-2 md:aspect-auto">
          <Image src={trip.images[0]} alt={trip.title} fill className="object-cover" priority />
        </div>
        {trip.images.slice(1, 3).map((src, i) => (
          <div key={i} className="relative hidden aspect-[4/3] overflow-hidden rounded-xl md:block">
            <Image src={src} alt={`${trip.title} ${i + 2}`} fill className="object-cover" />
          </div>
        ))}
      </div>

      {/* Title + meta */}
      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_400px]">
        <div className="space-y-8">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">{trip.category}</Badge>
              {trip.promotion && <Badge variant="destructive">-{trip.promotion.discountPct}% código {trip.promotion.code}</Badge>}
            </div>
            <h1 className="font-display text-3xl font-bold md:text-4xl">{trip.title}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-4 w-4" /> {trip.destination.city}, {trip.destination.country}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-4 w-4" /> {trip.durationDays} días / {trip.durationNights} noches
              </span>
              <span className="inline-flex items-center gap-1">
                <Star className="h-4 w-4 fill-brand-yellow-400 text-brand-yellow-400" />
                {trip.rating} · {trip.reviewsCount} reseñas
              </span>
              <span className="inline-flex items-center gap-1">
                <Users className="h-4 w-4" /> Grupos pequeños
              </span>
            </div>
          </div>

          <section>
            <h2 className="mb-2 font-display text-xl font-semibold">Sobre este viaje</h2>
            <p className="whitespace-pre-line text-muted-foreground">{trip.longDescription}</p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-semibold">Itinerario día a día</h2>
            <Accordion type="single" collapsible defaultValue="day-1">
              {trip.itinerary.map(d => (
                <AccordionItem key={d.day} value={`day-${d.day}`}>
                  <AccordionTrigger className="text-left">
                    <span className="flex items-center gap-3">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-yellow-500 text-xs font-bold text-slate-950">
                        {d.day}
                      </span>
                      <span>{d.title}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-muted-foreground">{d.description}</p>
                    {d.meals.length > 0 && (
                      <p className="mt-2 text-xs text-muted-foreground">
                        <strong>Comidas:</strong>{' '}
                        {d.meals.map(m => ({ breakfast: 'Desayuno', lunch: 'Almuerzo', dinner: 'Cena' }[m])).join(' · ')}
                      </p>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          <section className="grid gap-4 md:grid-cols-2">
            <Card className="p-5">
              <h3 className="mb-3 inline-flex items-center gap-2 font-semibold text-emerald-700 dark:text-emerald-400">
                <Check className="h-5 w-5" /> Incluye
              </h3>
              <ul className="space-y-1.5 text-sm">
                {trip.includes.map(i => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </Card>
            <Card className="p-5">
              <h3 className="mb-3 inline-flex items-center gap-2 font-semibold text-rose-700 dark:text-rose-400">
                <X className="h-5 w-5" /> No incluye
              </h3>
              <ul className="space-y-1.5 text-sm">
                {trip.excludes.map(i => (
                  <li key={i} className="flex items-start gap-2">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-semibold">Próximas salidas</h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {trip.availableDates.map(d => (
                <Card key={d.id} className="flex items-center justify-between p-3 text-sm">
                  <div className="inline-flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-muted-foreground" />
                    {formatRangeES(d.from, d.to)}
                  </div>
                  <span className="text-xs text-muted-foreground">{d.seatsLeft} cupos</span>
                </Card>
              ))}
            </div>
          </section>
        </div>

        <aside>
          <TripSidebar trip={trip} />
        </aside>
      </div>
    </div>
  );
}
