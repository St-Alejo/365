'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DESTINATIONS } from '@/lib/mocks/data/destinations';
import type { Trip, TripInput, TripCategory } from '@/lib/types';

const CATEGORIES: TripCategory[] = ['beach', 'mountain', 'cultural', 'adventure', 'urban', 'eco', 'romantic', 'family'];

const schema = z.object({
  title: z.string().min(5),
  destinationId: z.string().min(1),
  shortDescription: z.string().min(10),
  longDescription: z.string().min(20),
  category: z.string(),
  durationDays: z.number().min(1).max(30),
  basePricePerPerson: z.number().min(100_000),
});

type FormData = z.infer<typeof schema>;

type Props = {
  initial?: Trip;
  onSubmit: (data: TripInput) => Promise<void>;
};

export function TripForm({ initial, onSubmit }: Props) {
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: initial
      ? {
          title: initial.title,
          destinationId: initial.destination.id,
          shortDescription: initial.shortDescription,
          longDescription: initial.longDescription,
          category: initial.category,
          durationDays: initial.durationDays,
          basePricePerPerson: initial.basePricePerPerson,
        }
      : {
          title: '',
          destinationId: '',
          shortDescription: '',
          longDescription: '',
          category: 'beach',
          durationDays: 4,
          basePricePerPerson: 1500000,
        },
  });

  const submit = (data: FormData) => {
    const input: TripInput = {
      title: data.title,
      shortDescription: data.shortDescription,
      longDescription: data.longDescription,
      destinationId: data.destinationId,
      category: data.category as TripCategory,
      durationDays: data.durationDays,
      durationNights: data.durationDays - 1,
      basePricePerPerson: data.basePricePerPerson,
      currency: 'COP',
      includes: initial?.includes ?? ['Vuelo ida y vuelta', 'Alojamiento 4 estrellas', 'Traslados'],
      excludes: initial?.excludes ?? ['Gastos personales'],
      itinerary: initial?.itinerary ?? Array.from({ length: data.durationDays }, (_, i) => ({
        day: i + 1, title: `Día ${i + 1}`, description: 'Por definir.', meals: ['breakfast'] as const,
      })),
      images: initial?.images ?? ['https://picsum.photos/seed/newtrip/1200/900'],
      rating: initial?.rating ?? 4.5,
      reviewsCount: initial?.reviewsCount ?? 0,
      availableDates: initial?.availableDates ?? [{
        id: `date-${Date.now()}`,
        from: new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString(),
        to: new Date(Date.now() + (30 + data.durationDays) * 24 * 3600 * 1000).toISOString(),
        seatsLeft: 12,
        priceModifier: 1.0,
      }],
      assignedAdvisorIds: initial?.assignedAdvisorIds ?? ['adv-1'],
      isActive: initial?.isActive ?? true,
    };
    onSubmit(input);
  };

  return (
    <Card className="max-w-3xl p-6">
      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label>Título</Label>
          <Input {...form.register('title')} placeholder="Cartagena Romántica · 3 días" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label>Destino</Label>
            <Select
              value={form.watch('destinationId')}
              onValueChange={v => form.setValue('destinationId', v)}
            >
              <SelectTrigger><SelectValue placeholder="Selecciona" /></SelectTrigger>
              <SelectContent>
                {DESTINATIONS.map(d => (
                  <SelectItem key={d.id} value={d.id}>{d.city}, {d.country}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label>Categoría</Label>
            <Select
              value={form.watch('category')}
              onValueChange={v => form.setValue('category', v)}
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label>Descripción corta</Label>
          <Input {...form.register('shortDescription')} />
        </div>

        <div className="space-y-1.5">
          <Label>Descripción larga</Label>
          <textarea
            {...form.register('longDescription')}
            className="min-h-32 w-full rounded-md border border-input bg-background p-3 text-sm"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label>Duración (días)</Label>
            <Input type="number" {...form.register('durationDays', { valueAsNumber: true })} />
          </div>
          <div className="space-y-1.5">
            <Label>Precio base por persona (COP)</Label>
            <Input type="number" {...form.register('basePricePerPerson', { valueAsNumber: true })} />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-4">
          <Button variant="outline" type="button" onClick={() => history.back()}>Cancelar</Button>
          <Button onClick={form.handleSubmit(submit)}>
            {initial ? 'Guardar cambios' : 'Crear tour'}
          </Button>
        </div>
      </div>
    </Card>
  );
}
