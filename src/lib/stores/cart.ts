'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Trip } from '@/lib/types';

type CartState = {
  items: CartItem[];
  add: (trip: Trip, selectedDateId: string, travelers: number) => void;
  remove: (tripId: string, selectedDateId: string) => void;
  updateTravelers: (tripId: string, selectedDateId: string, travelers: number) => void;
  clear: () => void;
  total: () => number;
  count: () => number;
};

function computeUnit(trip: Trip, dateId: string): number {
  const date = trip.availableDates.find(d => d.id === dateId);
  const modifier = date?.priceModifier ?? 1;
  const promoDiscount = trip.promotion ? trip.promotion.discountPct / 100 : 0;
  return Math.round(trip.basePricePerPerson * modifier * (1 - promoDiscount));
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (trip, selectedDateId, travelers) => {
        const unit = computeUnit(trip, selectedDateId);
        set(state => {
          const existing = state.items.find(i => i.tripId === trip.id && i.selectedDateId === selectedDateId);
          if (existing) {
            return {
              items: state.items.map(i =>
                i.tripId === trip.id && i.selectedDateId === selectedDateId
                  ? { ...i, travelers: i.travelers + travelers, subtotal: unit * (i.travelers + travelers) }
                  : i
              ),
            };
          }
          return {
            items: [
              ...state.items,
              { tripId: trip.id, trip, selectedDateId, travelers, unitPrice: unit, subtotal: unit * travelers },
            ],
          };
        });
      },
      remove: (tripId, selectedDateId) => {
        set(state => ({
          items: state.items.filter(i => !(i.tripId === tripId && i.selectedDateId === selectedDateId)),
        }));
      },
      updateTravelers: (tripId, selectedDateId, travelers) => {
        set(state => ({
          items: state.items.map(i =>
            i.tripId === tripId && i.selectedDateId === selectedDateId
              ? { ...i, travelers, subtotal: i.unitPrice * travelers }
              : i
          ),
        }));
      },
      clear: () => set({ items: [] }),
      total: () => get().items.reduce((sum, i) => sum + i.subtotal, 0),
      count: () => get().items.reduce((sum, i) => sum + i.travelers, 0),
    }),
    { name: 'viajes-360-cart' }
  )
);
