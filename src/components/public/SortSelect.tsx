'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { ArrowUpDown } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function SortSelect() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const current = searchParams.get('sort') ?? 'popularity';

  const change = (v: string) => {
    const p = new URLSearchParams(searchParams.toString());
    if (v === 'popularity') p.delete('sort');
    else p.set('sort', v);
    router.push(`${pathname}?${p.toString()}`);
  };

  return (
    <div className="flex items-center gap-2">
      <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
      <Select value={current} onValueChange={change}>
        <SelectTrigger className="w-[200px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="popularity">Más populares</SelectItem>
          <SelectItem value="price_asc">Precio: menor a mayor</SelectItem>
          <SelectItem value="price_desc">Precio: mayor a menor</SelectItem>
          <SelectItem value="rating">Mejor calificados</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
