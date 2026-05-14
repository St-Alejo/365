'use client';

import { useEffect, useState } from 'react';
import { TourCard } from '@/components/public/TourCard';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/hooks/use-auth';
import { getTrips } from '@/lib/api/trips';
import { ADVISORS } from '@/lib/mocks/data/advisors';
import type { Trip } from '@/lib/types';

export default function AdvisorTripsPage() {
  const user = useAuth(s => s.user);
  const advisorId = user?.role === 'advisor' ? user.id : ADVISORS[0].id;
  const [trips, setTrips] = useState<Trip[]>([]);

  useEffect(() => {
    getTrips().then(all => setTrips(all.filter(t => t.assignedAdvisorIds.includes(advisorId))));
  }, [advisorId]);

  return (
    <div className="p-6 md:p-10">
      <h1 className="mb-2 font-display text-3xl font-bold">Mis viajes</h1>
      <p className="mb-6 text-muted-foreground">Paquetes asignados a tu cartera de ventas.</p>

      {trips.length === 0 ? (
        <Card className="p-8 text-center text-muted-foreground">No tienes viajes asignados todavía.</Card>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trips.map(t => <TourCard key={t.id} trip={t} />)}
        </div>
      )}
    </div>
  );
}
