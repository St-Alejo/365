'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { getPromotions, createPromotion, deletePromotion } from '@/lib/api/promotions';
import { formatDateES } from '@/lib/utils/dates';
import type { Promotion } from '@/lib/types';

export default function AdminPromosPage() {
  const [promos, setPromos] = useState<Promotion[]>([]);
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState('');
  const [pct, setPct] = useState(15);
  const { toast } = useToast();

  useEffect(() => { getPromotions().then(setPromos); }, []);

  const create = async () => {
    if (!code.trim()) return;
    await createPromotion({
      code: code.toUpperCase(),
      discountPct: pct,
      validFrom: new Date().toISOString(),
      validTo: new Date(Date.now() + 90 * 24 * 3600 * 1000).toISOString(),
    });
    setPromos(await getPromotions());
    setOpen(false);
    setCode('');
    toast({ title: 'Promoción creada' });
  };

  const remove = async (id: string) => {
    if (!confirm('¿Eliminar promoción?')) return;
    await deletePromotion(id);
    setPromos(await getPromotions());
    toast({ title: 'Promoción eliminada' });
  };

  return (
    <div className="p-6 md:p-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-3xl font-bold">Promociones</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2"><Plus className="h-4 w-4" /> Nueva</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nueva promoción</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label>Código</Label>
                <Input value={code} onChange={e => setCode(e.target.value)} placeholder="VERANO25" />
              </div>
              <div className="space-y-1.5">
                <Label>Descuento (%)</Label>
                <Input type="number" value={pct} onChange={e => setPct(Number(e.target.value))} />
              </div>
              <Button onClick={create} className="w-full">Crear</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {promos.map(p => (
          <Card key={p.id} className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <Badge>{p.code}</Badge>
                <p className="mt-3 font-display text-3xl font-bold text-brand-yellow-700 dark:text-brand-yellow-300">
                  -{p.discountPct}%
                </p>
                <p className="mt-1 text-xs text-muted-foreground">Vigencia hasta {formatDateES(p.validTo)}</p>
              </div>
              <Button variant="ghost" size="icon" className="text-rose-600" onClick={() => remove(p.id)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
