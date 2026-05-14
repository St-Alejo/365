import Link from 'next/link';
import Image from 'next/image';
import { Clock, MapPin, Star, Users } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatCOP } from '@/lib/utils/currency';
import type { Trip } from '@/lib/types';

const CATEGORY_LABELS: Record<Trip['category'], string> = {
  beach: 'Playa',
  mountain: 'Montaña',
  cultural: 'Cultural',
  adventure: 'Aventura',
  urban: 'Ciudad',
  eco: 'Eco',
  romantic: 'Romántico',
  family: 'Familia',
};

export function TourCard({ trip }: { trip: Trip }) {
  const promoPrice = trip.promotion
    ? Math.round(trip.basePricePerPerson * (1 - trip.promotion.discountPct / 100))
    : null;

  return (
    <Link href={`/tours/${trip.slug}`} className="group block">
      <Card className="overflow-hidden transition-shadow hover:shadow-xl">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={trip.images[0]}
            alt={trip.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute left-3 top-3 flex flex-wrap gap-1">
            <Badge variant="secondary">{CATEGORY_LABELS[trip.category]}</Badge>
            {trip.promotion && (
              <Badge variant="destructive">-{trip.promotion.discountPct}%</Badge>
            )}
          </div>
          <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            <Star className="h-3 w-3 fill-brand-yellow-400 text-brand-yellow-400" />
            {trip.rating}
            <span className="text-white/70">({trip.reviewsCount})</span>
          </div>
        </div>
        <div className="space-y-3 p-5">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            {trip.destination.city}, {trip.destination.country}
          </div>
          <h3 className="line-clamp-2 font-display text-lg font-semibold leading-tight">{trip.title}</h3>
          <p className="line-clamp-2 text-sm text-muted-foreground">{trip.shortDescription}</p>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {trip.durationDays}D / {trip.durationNights}N
            </span>
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5" />
              Grupos pequeños
            </span>
          </div>
          <div className="flex items-end justify-between border-t pt-3">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Desde</p>
              <div className="flex items-baseline gap-2">
                {promoPrice ? (
                  <>
                    <span className="text-lg font-bold text-brand-yellow-600 dark:text-brand-yellow-400">
                      {formatCOP(promoPrice)}
                    </span>
                    <span className="text-xs text-muted-foreground line-through">
                      {formatCOP(trip.basePricePerPerson)}
                    </span>
                  </>
                ) : (
                  <span className="text-lg font-bold">{formatCOP(trip.basePricePerPerson)}</span>
                )}
              </div>
              <p className="text-[10px] text-muted-foreground">por persona</p>
            </div>
            <span className="text-xs font-semibold text-brand-blue-700 transition-colors group-hover:underline dark:text-brand-blue-300">
              Ver detalles →
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
