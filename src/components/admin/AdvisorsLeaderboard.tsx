'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ADVISORS } from '@/lib/mocks/data/advisors';
import { formatCOP } from '@/lib/utils/currency';

export function AdvisorsLeaderboard() {
  const sorted = [...ADVISORS].sort((a, b) => b.stats.salesThisMonth - a.stats.salesThisMonth);
  return (
    <ul className="divide-y">
      {sorted.map((a, i) => (
        <li key={a.id} className="flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-muted text-xs font-bold">
              {i + 1}
            </span>
            <Avatar className="h-9 w-9">
              <AvatarImage src={a.avatarUrl} alt={a.name} />
              <AvatarFallback>{a.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium">{a.name}</p>
              <p className="text-xs text-muted-foreground">
                Conversión {Math.round(a.stats.conversionRate * 100)}% · {a.stats.avgResponseTimeSec}s respuesta
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-semibold">{formatCOP(a.stats.salesThisMonth)}</p>
            <Badge variant={a.status === 'online' ? 'success' : a.status === 'busy' ? 'warning' : 'outline'} className="text-[10px]">
              {a.status}
            </Badge>
          </div>
        </li>
      ))}
    </ul>
  );
}
