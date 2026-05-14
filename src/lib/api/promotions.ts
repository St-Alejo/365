import type { Promotion } from '@/lib/types';

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

let _promotions: Promotion[] = [
  {
    id: 'promo-verano25',
    code: 'VERANO25',
    discountPct: 25,
    validFrom: new Date().toISOString(),
    validTo: new Date(Date.now() + 90 * 24 * 3600 * 1000).toISOString(),
  },
  {
    id: 'promo-early15',
    code: 'EARLY15',
    discountPct: 15,
    validFrom: new Date().toISOString(),
    validTo: new Date(Date.now() + 60 * 24 * 3600 * 1000).toISOString(),
  },
  {
    id: 'promo-familia20',
    code: 'FAMILIA20',
    discountPct: 20,
    validFrom: new Date().toISOString(),
    validTo: new Date(Date.now() + 120 * 24 * 3600 * 1000).toISOString(),
  },
];

export async function getPromotions(): Promise<Promotion[]> {
  await delay(80);
  return _promotions;
}

export async function createPromotion(input: Omit<Promotion, 'id'>): Promise<Promotion> {
  await delay(150);
  const promo: Promotion = { ...input, id: `promo-${Date.now()}` };
  _promotions = [promo, ..._promotions];
  return promo;
}

export async function updatePromotion(id: string, input: Partial<Promotion>): Promise<Promotion> {
  await delay(120);
  const idx = _promotions.findIndex(p => p.id === id);
  if (idx === -1) throw new Error(`Promotion not found: ${id}`);
  _promotions[idx] = { ..._promotions[idx], ...input };
  return _promotions[idx];
}

export async function deletePromotion(id: string): Promise<void> {
  await delay(100);
  _promotions = _promotions.filter(p => p.id !== id);
}
