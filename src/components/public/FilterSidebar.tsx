'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useState, useEffect, useMemo, useTransition } from 'react';
import { Search, X } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DESTINATIONS } from '@/lib/mocks/data/destinations';
import { formatCOP } from '@/lib/utils/currency';
import type { TripCategory } from '@/lib/types';

const CATEGORIES: { value: TripCategory; label: string }[] = [
  { value: 'beach', label: 'Playa' },
  { value: 'mountain', label: 'Montaña' },
  { value: 'cultural', label: 'Cultural' },
  { value: 'adventure', label: 'Aventura' },
  { value: 'urban', label: 'Ciudad' },
  { value: 'eco', label: 'Eco' },
  { value: 'romantic', label: 'Romántico' },
  { value: 'family', label: 'Familia' },
];

const PRICE_MIN = 800_000;
const PRICE_MAX = 8_000_000;

export function FilterSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [destination, setDestination] = useState(searchParams.get('destinationId') ?? 'all');
  const [maxPrice, setMaxPrice] = useState(Number(searchParams.get('maxPrice') ?? PRICE_MAX));
  const [duration, setDuration] = useState(searchParams.get('duration') ?? 'any');
  const [cats, setCats] = useState<TripCategory[]>(
    (searchParams.get('cats')?.split(',').filter(Boolean) as TripCategory[]) ?? []
  );

  const apply = useMemo(
    () => () => {
      const params = new URLSearchParams();
      if (query) params.set('q', query);
      if (destination !== 'all') params.set('destinationId', destination);
      if (maxPrice < PRICE_MAX) params.set('maxPrice', String(maxPrice));
      if (duration !== 'any') params.set('duration', duration);
      if (cats.length > 0) params.set('cats', cats.join(','));
      const sort = searchParams.get('sort');
      if (sort) params.set('sort', sort);
      startTransition(() => router.push(`${pathname}?${params.toString()}`));
    },
    [query, destination, maxPrice, duration, cats, pathname, router, searchParams]
  );

  // Apply automatically when filters change (debounced)
  useEffect(() => {
    const t = setTimeout(apply, 250);
    return () => clearTimeout(t);
  }, [query, destination, maxPrice, duration, cats, apply]);

  const toggleCat = (c: TripCategory) => {
    setCats(prev => (prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]));
  };

  const reset = () => {
    setQuery('');
    setDestination('all');
    setMaxPrice(PRICE_MAX);
    setDuration('any');
    setCats([]);
    startTransition(() => router.push(pathname));
  };

  const activeCount =
    (query ? 1 : 0) +
    (destination !== 'all' ? 1 : 0) +
    (maxPrice < PRICE_MAX ? 1 : 0) +
    (duration !== 'any' ? 1 : 0) +
    cats.length;

  return (
    <Card className="sticky top-20 p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold">Filtros {activeCount > 0 && <span className="ml-1 text-xs text-muted-foreground">({activeCount})</span>}</h3>
        {activeCount > 0 && (
          <Button variant="ghost" size="sm" onClick={reset} className="h-7 gap-1 text-xs">
            <X className="h-3 w-3" />
            Limpiar
          </Button>
        )}
      </div>

      <div className="space-y-5">
        <div>
          <Label htmlFor="search" className="mb-2 block">Buscar</Label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Cartagena, playa..."
              className="pl-9"
            />
          </div>
        </div>

        <div>
          <Label className="mb-2 block">Destino</Label>
          <Select value={destination} onValueChange={setDestination}>
            <SelectTrigger>
              <SelectValue placeholder="Todos los destinos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los destinos</SelectItem>
              {DESTINATIONS.map(d => (
                <SelectItem key={d.id} value={d.id}>{d.city}, {d.country}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Separator />

        <div>
          <Label className="mb-2 block">Precio máximo: {formatCOP(maxPrice)}</Label>
          <input
            type="range"
            min={PRICE_MIN}
            max={PRICE_MAX}
            step={100_000}
            value={maxPrice}
            onChange={e => setMaxPrice(Number(e.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-muted accent-brand-yellow-500"
          />
          <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
            <span>{formatCOP(PRICE_MIN)}</span>
            <span>{formatCOP(PRICE_MAX)}</span>
          </div>
        </div>

        <Separator />

        <div>
          <Label className="mb-2 block">Duración</Label>
          <Select value={duration} onValueChange={setDuration}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Cualquiera</SelectItem>
              <SelectItem value="short">2-3 días</SelectItem>
              <SelectItem value="medium">4-5 días</SelectItem>
              <SelectItem value="long">6+ días</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Separator />

        <div>
          <Label className="mb-2 block">Categoría</Label>
          <div className="grid grid-cols-2 gap-2">
            {CATEGORIES.map(c => (
              <label
                key={c.value}
                className="flex cursor-pointer items-center gap-2 rounded-md border p-2 text-sm hover:bg-accent"
              >
                <input
                  type="checkbox"
                  checked={cats.includes(c.value)}
                  onChange={() => toggleCat(c.value)}
                  className="accent-brand-yellow-500"
                />
                {c.label}
              </label>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
