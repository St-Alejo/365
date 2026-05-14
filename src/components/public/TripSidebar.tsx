'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Minus, Plus, ShoppingCart, MessageCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/hooks/use-cart';
import { useChat } from '@/hooks/use-chat';
import { useToast } from '@/hooks/use-toast';
import { formatCOP } from '@/lib/utils/currency';
import { formatRangeES } from '@/lib/utils/dates';
import type { Trip } from '@/lib/types';

export function TripSidebar({ trip }: { trip: Trip }) {
  const [dateId, setDateId] = useState(trip.availableDates[0]?.id ?? '');
  const [travelers, setTravelers] = useState(2);
  const add = useCart(s => s.add);
  const openChat = useChat(s => s.openWithTrip);
  const router = useRouter();
  const { toast } = useToast();

  const selectedDate = trip.availableDates.find(d => d.id === dateId);
  const priceModifier = selectedDate?.priceModifier ?? 1;
  const promoDiscount = trip.promotion ? trip.promotion.discountPct / 100 : 0;
  const unit = Math.round(trip.basePricePerPerson * priceModifier * (1 - promoDiscount));
  const total = unit * travelers;

  const handleAdd = () => {
    if (!selectedDate) return;
    add(trip, dateId, travelers);
    toast({
      title: '¡Añadido al carrito!',
      description: `${trip.title} · ${travelers} ${travelers === 1 ? 'viajero' : 'viajeros'}`,
    });
  };

  const handleBuy = () => {
    if (!selectedDate) return;
    add(trip, dateId, travelers);
    router.push('/checkout');
  };

  return (
    <Card className="sticky top-20 p-6">
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-bold">{formatCOP(unit)}</span>
        {trip.promotion && (
          <span className="text-sm text-muted-foreground line-through">
            {formatCOP(Math.round(trip.basePricePerPerson * priceModifier))}
          </span>
        )}
      </div>
      <p className="text-xs text-muted-foreground">por persona · COP</p>

      {trip.promotion && (
        <Badge variant="destructive" className="mt-2">
          {trip.promotion.discountPct}% OFF · código {trip.promotion.code}
        </Badge>
      )}

      <Separator className="my-5" />

      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Fecha de salida</label>
          <Select value={dateId} onValueChange={setDateId}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {trip.availableDates.map(d => (
                <SelectItem key={d.id} value={d.id}>
                  {formatRangeES(d.from, d.to)} · {d.seatsLeft} cupos
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium">Viajeros</label>
          <div className="flex items-center gap-3 rounded-md border p-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => setTravelers(t => Math.max(1, t - 1))}
              disabled={travelers <= 1}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <div className="flex-1 text-center font-semibold">{travelers}</div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => setTravelers(t => Math.min(selectedDate?.seatsLeft ?? 10, t + 1))}
              disabled={travelers >= (selectedDate?.seatsLeft ?? 10)}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <Separator />

        <div className="space-y-1 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">{formatCOP(unit)} × {travelers}</span>
            <span>{formatCOP(total)}</span>
          </div>
          <div className="flex justify-between font-semibold">
            <span>Total</span>
            <span className="text-lg">{formatCOP(total)}</span>
          </div>
        </div>

        <Button className="w-full font-semibold" size="lg" onClick={handleBuy}>
          Reservar ahora
        </Button>
        <Button className="w-full" size="lg" variant="outline" onClick={handleAdd}>
          <ShoppingCart className="mr-2 h-4 w-4" /> Añadir al carrito
        </Button>
        <Button
          className="w-full"
          size="sm"
          variant="ghost"
          onClick={() => openChat(trip.id)}
        >
          <MessageCircle className="mr-2 h-4 w-4" /> Preguntar al asistente
        </Button>
      </div>

      <p className="mt-4 text-center text-[11px] text-muted-foreground">
        Reserva 100% segura · Cancelación flexible
      </p>
    </Card>
  );
}
