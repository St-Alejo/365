'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2, Edit } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { getAdvisors, createAdvisor, deleteAdvisor } from '@/lib/api/advisors';
import { formatCOP } from '@/lib/utils/currency';
import type { Advisor } from '@/lib/types';

export default function AdminAdvisorsPage() {
  const [advisors, setAdvisors] = useState<Advisor[]>([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', whatsappNumber: '+57' });
  const { toast } = useToast();

  useEffect(() => { getAdvisors().then(setAdvisors); }, []);

  const create = async () => {
    if (!form.name.trim() || !form.email.trim()) return;
    await createAdvisor({
      name: form.name,
      email: form.email,
      whatsappNumber: form.whatsappNumber,
      avatarUrl: `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(form.name)}`,
      status: 'offline',
      maxConcurrentChats: 5,
    });
    setAdvisors(await getAdvisors());
    setOpen(false);
    setForm({ name: '', email: '', whatsappNumber: '+57' });
    toast({ title: 'Asesor agregado' });
  };

  const remove = async (id: string) => {
    if (!confirm('¿Eliminar asesor?')) return;
    await deleteAdvisor(id);
    setAdvisors(await getAdvisors());
    toast({ title: 'Asesor eliminado' });
  };

  return (
    <div className="p-6 md:p-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-3xl font-bold">Asesores</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2"><Plus className="h-4 w-4" /> Nuevo</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nuevo asesor</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label>Nombre</Label>
                <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Email</Label>
                <Input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>WhatsApp</Label>
                <Input value={form.whatsappNumber} onChange={e => setForm({ ...form, whatsappNumber: e.target.value })} />
              </div>
              <Button onClick={create} className="w-full">Crear</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b bg-muted/30 text-left">
            <tr>
              <th className="p-3 font-semibold">Asesor</th>
              <th className="p-3 font-semibold">Estado</th>
              <th className="p-3 font-semibold">Ventas mes</th>
              <th className="p-3 font-semibold">Conversión</th>
              <th className="p-3 font-semibold">Chats</th>
              <th className="p-3 text-right font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {advisors.map(a => (
              <tr key={a.id} className="border-b last:border-0">
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={a.avatarUrl} alt={a.name} />
                      <AvatarFallback>{a.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{a.name}</p>
                      <p className="text-xs text-muted-foreground">{a.email}</p>
                    </div>
                  </div>
                </td>
                <td className="p-3">
                  <Badge variant={a.status === 'online' ? 'success' : a.status === 'busy' ? 'warning' : 'outline'}>
                    {a.status}
                  </Badge>
                </td>
                <td className="p-3">{formatCOP(a.stats.salesThisMonth)}</td>
                <td className="p-3">{Math.round(a.stats.conversionRate * 100)}%</td>
                <td className="p-3">{a.activeChatsCount}/{a.maxConcurrentChats}</td>
                <td className="p-3">
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8" disabled>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-rose-600" onClick={() => remove(a.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
