import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils/cn';
import type { ReactNode } from 'react';

type Props = {
  label: string;
  value: string | number;
  delta?: number;
  icon?: ReactNode;
  format?: 'currency' | 'number' | 'percent';
};

export function KPICard({ label, value, delta, icon }: Props) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
          <p className="mt-1 font-display text-2xl font-bold">{value}</p>
          {typeof delta === 'number' && (
            <p className={cn('mt-1 text-xs font-medium', delta >= 0 ? 'text-emerald-600' : 'text-rose-600')}>
              {delta >= 0 ? '↑' : '↓'} {Math.abs(delta).toFixed(1)}% vs mes pasado
            </p>
          )}
        </div>
        {icon && <div className="rounded-lg bg-muted p-2 text-muted-foreground">{icon}</div>}
      </div>
    </Card>
  );
}
