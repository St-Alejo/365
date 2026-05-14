import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Compass, Headphones, Sparkles, MapPin } from 'lucide-react';
import { Hero } from '@/components/public/Hero';
import { TourCard } from '@/components/public/TourCard';
import { SectionTitle } from '@/components/public/SectionTitle';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { getFeaturedTrips } from '@/lib/api/trips';
import { getSeasonalRecommendations } from '@/lib/api/recommendations';
import { currentMonth, MONTHS_ES } from '@/lib/utils/dates';

export default async function HomePage() {
  const [featured, recs] = await Promise.all([
    getFeaturedTrips(6),
    getSeasonalRecommendations(currentMonth(), { limit: 4 }),
  ]);
  const month = currentMonth();
  const monthName = MONTHS_ES[month - 1];

  return (
    <>
      <Hero />

      {/* Beneficios */}
      <section className="border-y bg-muted/20 py-10">
        <div className="container grid gap-6 md:grid-cols-3">
          <Card>
            <CardContent className="flex items-start gap-4 p-6">
              <div className="rounded-lg bg-brand-yellow-100 p-3 text-brand-yellow-700 dark:bg-brand-yellow-900/30">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold">Asistente IA 24/7</h3>
                <p className="text-sm text-muted-foreground">Responde dudas y reserva al instante.</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-start gap-4 p-6">
              <div className="rounded-lg bg-brand-blue-100 p-3 text-brand-blue-700 dark:bg-brand-blue-900/30">
                <Headphones className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold">Asesores humanos</h3>
                <p className="text-sm text-muted-foreground">Personas reales para cerrar tu viaje.</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-start gap-4 p-6">
              <div className="rounded-lg bg-emerald-100 p-3 text-emerald-700 dark:bg-emerald-900/30">
                <Compass className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold">Recomendaciones por temporada</h3>
                <p className="text-sm text-muted-foreground">Sugerencias inteligentes para cada mes.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Destacados */}
      <section className="container py-16">
        <SectionTitle
          eyebrow="Lo más vendido"
          title="Tours destacados"
          description="Las experiencias mejor valoradas por nuestros viajeros."
          action={
            <Button variant="link" asChild className="gap-1">
              <Link href="/tours">Ver todos <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          }
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map(t => <TourCard key={t.id} trip={t} />)}
        </div>
      </section>

      {/* Recomendaciones por temporada */}
      <section className="border-t bg-gradient-to-b from-brand-yellow-50/40 to-transparent py-16 dark:from-brand-yellow-900/10">
        <div className="container">
          <SectionTitle
            eyebrow={`Tendencia · ${monthName}`}
            title={`Destinos imperdibles en ${monthName}`}
            description="Recomendaciones basadas en eventos, clima y temporada."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recs.map(r => (
              <Card key={r.destinationId} className="group overflow-hidden">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={r.destination.imageUrl}
                    alt={r.destination.city}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <div className="mb-1 flex items-center gap-1 text-xs text-white/80">
                      <MapPin className="h-3 w-3" />
                      {r.destination.region}
                    </div>
                    <h3 className="font-display text-xl font-bold">{r.destination.city}</h3>
                    <p className="mt-1 text-xs text-white/80 line-clamp-2">{r.reason}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="container py-16">
        <div className="brand-gradient relative overflow-hidden rounded-3xl px-8 py-16 text-white">
          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold md:text-4xl">¿No sabes a dónde ir?</h2>
            <p className="mt-3 text-lg text-white/90">
              Chatea con nuestro asistente o conecta con un asesor humano. Te ayudamos a planear el viaje perfecto.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" variant="secondary">
                <Link href="/tours">Explorar tours</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/40 bg-white/10 text-white hover:bg-white/20">
                <Link href="/promociones">Ver promociones</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
