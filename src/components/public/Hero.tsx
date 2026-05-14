'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ArrowRight, Compass, Sparkles, Hand } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const HeroScene = dynamic(() => import('@/components/3d/HeroScene').then(m => m.HeroScene), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-brand-blue-950 to-slate-900" />
  ),
});

const Globe3D = dynamic(() => import('@/components/3d/Globe').then(m => m.Globe), {
  ssr: false,
  loading: () => (
    <div className="aspect-square w-full animate-pulse rounded-full bg-brand-blue-700/30 blur-sm" />
  ),
});

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-slate-950 text-white">
      {/* Starfield full-bleed al fondo */}
      <div className="absolute inset-0 -z-10">
        <HeroScene />
      </div>

      {/* Velo oscuro lateral izquierdo para legibilidad del texto */}
      <div className="pointer-events-none absolute inset-0 -z-[5] bg-gradient-to-b from-slate-950/40 via-slate-950/50 to-slate-950 md:bg-gradient-to-r md:from-slate-950 md:via-slate-950/70 md:to-slate-950/10" />

      {/* Halo amarillo decorativo detrás del texto */}
      <div className="pointer-events-none absolute -left-32 top-1/2 -z-[5] h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-brand-yellow-500/10 blur-3xl" />

      {/* Contenido */}
      <div className="container relative z-10 grid items-center gap-10 py-20 md:grid-cols-[1fr_1.1fr] md:py-28 lg:py-32">
        <div className="space-y-6">
          <Badge variant="secondary" className="gap-1 backdrop-blur-sm">
            <Sparkles className="h-3 w-3" />
            Nueva temporada · descuentos hasta 40%
          </Badge>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-balance md:text-5xl lg:text-6xl">
            Tu próximo viaje empieza{' '}
            <span className="bg-gradient-to-r from-brand-yellow-400 to-brand-yellow-200 bg-clip-text text-transparent">
              en 360°
            </span>
          </h1>
          <p className="max-w-xl text-lg text-white/80 text-balance">
            Paquetes turísticos curados, asesoría humana experta y un asistente de IA disponible 24/7.
            Cartagena, San Andrés, Eje Cafetero y mucho más.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild size="lg" className="gap-2">
              <Link href="/tours">
                Ver todos los tours
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="gap-2 border-white/30 bg-white/5 text-white backdrop-blur-sm hover:bg-white/15 hover:text-white"
            >
              <Link href="/promociones">
                <Compass className="h-4 w-4" />
                Ofertas del mes
              </Link>
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-6 pt-6 text-sm text-white/70">
            <div><strong className="text-white">+15.000</strong> viajeros felices</div>
            <div><strong className="text-white">4.8/5</strong> calificación promedio</div>
            <div><strong className="text-white">+50</strong> destinos</div>
          </div>
        </div>

        {/* Tierra interactiva — columna derecha, alineada más a la derecha */}
        <div className="relative mx-auto aspect-square w-full max-w-md md:ml-auto md:mr-0 md:max-w-[460px] lg:max-w-[520px]">
          <Globe3D />
          {/* Hint de interacción */}
          <div className="pointer-events-none absolute bottom-2 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] text-white/70 backdrop-blur-sm">
            <Hand className="h-3 w-3" />
            Arrastra para girar
          </div>
        </div>
      </div>

      {/* Fade suave hacia el resto del sitio */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
    </section>
  );
}
