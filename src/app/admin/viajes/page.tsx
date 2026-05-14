'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Edit, Plus, Trash2, Eye } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { getTrips, deleteTrip } from '@/lib/api/trips';
import { formatCOP } from '@/lib/utils/currency';
import type { Trip } from '@/lib/types';

export default function AdminTripsPage() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [q, setQ] = useState('');
  const { toast } = useToast();

  useEffect(() => { getTrips().then(setTrips); }, []);

  const filtered = trips.filter(t =>
    t.title.toLowerCase().includes(q.toLowerCase()) || t.destination.city.toLowerCase().includes(q.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    if (!confirm('¿Archivar este tour?')) return;
    await deleteTrip(id);
    setTrips(await getTrips());
    toast({ title: 'Tour archivado' });
  };

  return (
    <div className="p-6 md:p-10">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold">Viajes</h1>
          <p className="mt-1 text-muted-foreground">{trips.length} paquetes en total</p>
        </div>
        <Button asChild className="gap-2">
          <Link href="/admin/viajes/nuevo"><Plus className="h-4 w-4" /> Nuevo tour</Link>
        </Button>
      </div>

      <div className="mb-4">
        <Input placeholder="Buscar por título o ciudad…" value={q} onChange={e => setQ(e.target.value)} />
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b bg-muted/30 text-left">
              <tr>
                <th className="p-3 font-semibold">Título</th>
                <th className="p-3 font-semibold">Destino</th>
                <th className="p-3 font-semibold">Duración</th>
                <th className="p-3 font-semibold">Precio</th>
                <th className="p-3 font-semibold">Estado</th>
                <th className="p-3 text-right font-semibold">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t.id} className="border-b last:border-0 hover:bg-muted/20">
                  <td className="p-3 font-medium">{t.title}</td>
                  <td className="p-3 text-muted-foreground">{t.destination.city}</td>
                  <td className="p-3 text-muted-foreground">{t.durationDays}D</td>
                  <td className="p-3">{formatCOP(t.basePricePerPerson)}</td>
                  <td className="p-3">
                    <Badge variant={t.isActive ? 'success' : 'outline'}>
                      {t.isActive ? 'Activo' : 'Archivado'}
                    </Badge>
                  </td>
                  <td className="p-3">
                    <div className="flex justify-end gap-1">
                      <Button asChild variant="ghost" size="icon" className="h-8 w-8">
                        <Link href={`/tours/${t.slug}`} target="_blank"><Eye className="h-4 w-4" /></Link>
                      </Button>
                      <Button asChild variant="ghost" size="icon" className="h-8 w-8">
                        <Link href={`/admin/viajes/${t.id}/editar`}><Edit className="h-4 w-4" /></Link>
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-rose-600" onClick={() => handleDelete(t.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
