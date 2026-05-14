'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/hooks/use-cart';
import { formatCOP } from '@/lib/utils/currency';
import { formatRangeES } from '@/lib/utils/dates';

export default function CartPage() {
  const items = useCart(s => s.items);
  const remove = useCart(s => s.remove);
  const update = useCart(s => s.updateTravelers);
  const total = useCart(s => s.total());

  if (items.length === 0) {
    return (
      <div className="container py-16">
        <Card className="mx-auto max-w-lg p-10 text-center">
          <div className="mx-auto mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <ShoppingBag className="h-7 w-7 text-muted-foreground" />
          </div>
          <h1 className="font-display text-2xl font-bold">Tu carrito está vacío</h1>
          <p className="mt-2 text-muted-foreground">Explora nuestros paquetes y empieza a planear tu viaje.</p>
          <Button asChild className="mt-6">
            <Link href="/tours">Ver tours</Link>
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <h1 className="mb-8 font-display text-3xl font-bold md:text-4xl">Carrito</h1>
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          {items.map(item => {
            const date = item.trip.availableDates.find(d => d.id === item.selectedDateId);
            return (
              <Card key={`${item.tripId}-${item.selectedDateId}`} className="flex gap-4 p-4">
                <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-md">
                  <Image src={item.trip.images[0]} alt={item.trip.title} fill className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col">
                  <div className="flex flex-1 justify-between gap-3">
                    <div>
                      <Link href={`/tours/${item.trip.slug}`} className="line-clamp-1 font-semibold hover:underline">
                        {item.trip.title}
                      </Link>
                      <p className="mt-1 text-xs text-muted-foreground">{item.trip.destination.city}, {item.trip.destination.country}</p>
                      {date && <p className="mt-1 text-xs text-muted-foreground">{formatRangeES(date.from, date.to)}</p>}
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => remove(item.tripId, item.selectedDateId)}>
                      <Trash2 className="h-4 w-4 text-rose-600" />
                    </Button>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 rounded-md border p-0.5">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => update(item.tripId, item.selectedDateId, Math.max(1, item.travelers - 1))}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-6 text-center text-sm font-semibold">{item.travelers}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => update(item.tripId, item.selectedDateId, item.travelers + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">{formatCOP(item.unitPrice)} c/u</p>
                      <p className="font-semibold">{formatCOP(item.subtotal)}</p>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <Card className="sticky top-20 h-fit p-6">
          <h2 className="mb-4 font-semibold">Resumen</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>{formatCOP(total)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Cargos de servicio</span>
              <span>Incluidos</span>
            </div>
          </div>
          <Separator className="my-4" />
          <div className="flex items-baseline justify-between">
            <span className="font-semibold">Total</span>
            <span className="text-2xl font-bold">{formatCOP(total)}</span>
          </div>
          <Button asChild className="mt-6 w-full" size="lg">
            <Link href="/checkout">Ir a pagar</Link>
          </Button>
          <Button asChild variant="outline" className="mt-2 w-full">
            <Link href="/tours">Seguir explorando</Link>
          </Button>
        </Card>
      </div>
    </div>
  );
}
