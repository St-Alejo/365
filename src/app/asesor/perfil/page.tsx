'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/hooks/use-auth';
import { ADVISORS } from '@/lib/mocks/data/advisors';
import { formatCOP } from '@/lib/utils/currency';

export default function AdvisorProfilePage() {
  const user = useAuth(s => s.user);
  const advisor = ADVISORS.find(a => a.id === user?.id) ?? ADVISORS[0];

  return (
    <div className="p-6 md:p-10">
      <h1 className="mb-6 font-display text-3xl font-bold">Mi perfil</h1>
      <Card className="max-w-2xl p-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-20 w-20">
            <AvatarImage src={advisor.avatarUrl} alt={advisor.name} />
            <AvatarFallback>{advisor.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="font-display text-2xl font-bold">{advisor.name}</h2>
            <p className="text-muted-foreground">{advisor.email}</p>
            <Badge className="mt-2" variant={advisor.status === 'online' ? 'success' : advisor.status === 'busy' ? 'warning' : 'outline'}>
              {advisor.status}
            </Badge>
          </div>
        </div>

        <Separator className="my-6" />

        <h3 className="mb-3 font-semibold">Métricas del mes</h3>
        <dl className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-md border p-3">
            <dt className="text-xs uppercase tracking-wider text-muted-foreground">Ventas</dt>
            <dd className="mt-1 text-xl font-bold">{formatCOP(advisor.stats.salesThisMonth)}</dd>
          </div>
          <div className="rounded-md border p-3">
            <dt className="text-xs uppercase tracking-wider text-muted-foreground">Conversión</dt>
            <dd className="mt-1 text-xl font-bold">{Math.round(advisor.stats.conversionRate * 100)}%</dd>
          </div>
          <div className="rounded-md border p-3">
            <dt className="text-xs uppercase tracking-wider text-muted-foreground">Tiempo respuesta</dt>
            <dd className="mt-1 text-xl font-bold">{advisor.stats.avgResponseTimeSec}s</dd>
          </div>
          <div className="rounded-md border p-3">
            <dt className="text-xs uppercase tracking-wider text-muted-foreground">Capacidad</dt>
            <dd className="mt-1 text-xl font-bold">{advisor.activeChatsCount}/{advisor.maxConcurrentChats}</dd>
          </div>
        </dl>

        <Separator className="my-6" />

        <h3 className="mb-3 font-semibold">Contacto</h3>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between"><dt className="text-muted-foreground">Email</dt><dd>{advisor.email}</dd></div>
          <div className="flex justify-between"><dt className="text-muted-foreground">WhatsApp</dt><dd>{advisor.whatsappNumber}</dd></div>
        </dl>
      </Card>
    </div>
  );
}
