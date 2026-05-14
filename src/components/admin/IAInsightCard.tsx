import Image from 'next/image';
import { Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { RecommendedDestination } from '@/lib/types';

export function IAInsightCard({ rec }: { rec: RecommendedDestination }) {
  return (
    <Card className="overflow-hidden">
      <div className="relative aspect-video overflow-hidden">
        <Image src={rec.destination.imageUrl} alt={rec.destination.city} fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
        <Badge className="absolute right-2 top-2" variant="secondary">
          Score {Math.round(rec.score * 100)}%
        </Badge>
        <div className="absolute bottom-2 left-3 text-white">
          <h3 className="font-display text-lg font-bold">{rec.destination.city}</h3>
          <p className="text-xs text-white/70">{rec.destination.region}</p>
        </div>
      </div>
      <div className="p-4">
        <p className="flex gap-2 text-sm text-muted-foreground">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow-500" />
          <span>{rec.reason}</span>
        </p>
      </div>
    </Card>
  );
}
