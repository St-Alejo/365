import { TourCard } from '@/components/public/TourCard';
import { SectionTitle } from '@/components/public/SectionTitle';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getTrips } from '@/lib/api/trips';
import { getPromotions } from '@/lib/api/promotions';
import { formatDateES } from '@/lib/utils/dates';

export default async function PromotionsPage() {
  const [trips, promos] = await Promise.all([getTrips(), getPromotions()]);
  const tripsWithPromo = trips.filter(t => t.promotion);

  return (
    <div className="container py-10">
      <SectionTitle
        eyebrow="Ofertas activas"
        title="Promociones y descuentos"
        description="Aprovecha precios especiales en nuestros mejores destinos."
      />

      <div className="mb-10 grid gap-4 sm:grid-cols-3">
        {promos.slice(0, 3).map(p => (
          <Card key={p.id} className="bg-gradient-to-br from-brand-yellow-50 to-brand-blue-50 p-6 dark:from-brand-yellow-900/20 dark:to-brand-blue-900/20">
            <Badge className="mb-3">Código: {p.code}</Badge>
            <p className="text-3xl font-bold text-brand-yellow-700 dark:text-brand-yellow-300">-{p.discountPct}%</p>
            <p className="mt-2 text-sm text-muted-foreground">Vigente hasta {formatDateES(p.validTo)}</p>
          </Card>
        ))}
      </div>

      <h2 className="mb-4 font-display text-2xl font-bold">Tours con descuento</h2>
      {tripsWithPromo.length === 0 ? (
        <p className="text-muted-foreground">Por ahora no hay promociones activas en tours específicos.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tripsWithPromo.map(t => <TourCard key={t.id} trip={t} />)}
        </div>
      )}
    </div>
  );
}
