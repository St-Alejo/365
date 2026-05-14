import Image from 'next/image';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { SectionTitle } from '@/components/public/SectionTitle';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DESTINATIONS } from '@/lib/mocks/data/destinations';

function slugCity(c: string) {
  return c
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\s+/g, '-');
}

export default function DestinationsPage() {
  return (
    <div className="container py-10">
      <SectionTitle eyebrow="Conoce" title="Destinos increíbles" description="Explora cada rincón con guías expertos y experiencias únicas." />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {DESTINATIONS.map(d => (
          <Link key={d.id} href={`/destinos/${slugCity(d.city)}`} className="group block">
            <Card className="overflow-hidden">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={d.imageUrl} alt={d.city} fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <Badge variant="secondary" className="mb-2 backdrop-blur-sm">
                    <MapPin className="mr-1 h-3 w-3" /> {d.region}
                  </Badge>
                  <h3 className="font-display text-2xl font-bold">{d.city}</h3>
                  <p className="text-xs text-white/70">{d.country}</p>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
