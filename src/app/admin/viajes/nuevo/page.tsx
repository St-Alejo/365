'use client';

import { useRouter } from 'next/navigation';
import { TripForm } from '@/components/admin/TripForm';
import { useToast } from '@/hooks/use-toast';
import { createTrip } from '@/lib/api/trips';
import type { TripInput } from '@/lib/types';

export default function NewTripPage() {
  const router = useRouter();
  const { toast } = useToast();

  const onSubmit = async (data: TripInput) => {
    await createTrip(data);
    toast({ title: 'Tour creado correctamente' });
    router.push('/admin/viajes');
  };

  return (
    <div className="p-6 md:p-10">
      <h1 className="mb-6 font-display text-3xl font-bold">Nuevo tour</h1>
      <TripForm onSubmit={onSubmit} />
    </div>
  );
}
