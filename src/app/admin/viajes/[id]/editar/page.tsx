'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { TripForm } from '@/components/admin/TripForm';
import { useToast } from '@/hooks/use-toast';
import { getTripById, updateTrip } from '@/lib/api/trips';
import type { Trip, TripInput } from '@/lib/types';

export default function EditTripPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { toast } = useToast();
  const [trip, setTrip] = useState<Trip | null>(null);

  useEffect(() => { getTripById(params.id).then(setTrip); }, [params.id]);

  if (!trip) return <div className="p-10 text-muted-foreground">Cargando…</div>;

  const onSubmit = async (data: TripInput) => {
    await updateTrip(trip.id, data);
    toast({ title: 'Tour actualizado' });
    router.push('/admin/viajes');
  };

  return (
    <div className="p-6 md:p-10">
      <h1 className="mb-6 font-display text-3xl font-bold">Editar tour</h1>
      <TripForm initial={trip} onSubmit={onSubmit} />
    </div>
  );
}
