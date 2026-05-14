'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, MessageSquare, Target, TrendingUp, Users } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { KPICard } from '@/components/advisor/KPICard';
import { useAuth } from '@/hooks/use-auth';
import { ADVISORS } from '@/lib/mocks/data/advisors';
import { getAdvisorConversations, seedDemoConversation } from '@/lib/api/chat';
import { TRIPS } from '@/lib/mocks/data/trips';
import { formatCOP } from '@/lib/utils/currency';
import type { ChatConversation } from '@/lib/types';

export default function AdvisorDashboard() {
  const user = useAuth(s => s.user);
  const advisorId = user?.role === 'advisor' ? user.id : ADVISORS[0].id;
  const advisor = ADVISORS.find(a => a.id === advisorId) ?? ADVISORS[0];

  const [convs, setConvs] = useState<ChatConversation[]>([]);

  useEffect(() => {
    getAdvisorConversations(advisorId).then(list => {
      if (list.length === 0) {
        // Seed demo
        seedDemoConversation(advisorId, TRIPS[0].id);
        seedDemoConversation(advisorId, TRIPS[1].id);
        getAdvisorConversations(advisorId).then(setConvs);
      } else {
        setConvs(list);
      }
    });
  }, [advisorId]);

  return (
    <div className="p-6 md:p-10">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold">¡Hola, {advisor.name.split(' ')[0]}!</h1>
        <p className="mt-1 text-muted-foreground">Aquí está tu día de hoy.</p>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          label="Chats activos"
          value={convs.filter(c => c.state === 'with_advisor').length}
          icon={<MessageSquare className="h-5 w-5" />}
        />
        <KPICard
          label="Ventas del mes"
          value={formatCOP(advisor.stats.salesThisMonth)}
          delta={12.4}
          icon={<TrendingUp className="h-5 w-5" />}
        />
        <KPICard
          label="Tasa de conversión"
          value={`${Math.round(advisor.stats.conversionRate * 100)}%`}
          delta={3.1}
          icon={<Target className="h-5 w-5" />}
        />
        <KPICard
          label="Tiempo respuesta"
          value={`${advisor.stats.avgResponseTimeSec}s`}
          delta={-8.2}
          icon={<Users className="h-5 w-5" />}
        />
      </div>

      <Card className="p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold">Chats recientes</h2>
          <Button variant="link" asChild className="gap-1">
            <Link href="/asesor/chats">Ver todos <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
        {convs.length === 0 ? (
          <p className="text-sm text-muted-foreground">No hay conversaciones asignadas todavía.</p>
        ) : (
          <ul className="divide-y">
            {convs.slice(0, 5).map(c => {
              const trip = TRIPS.find(t => t.id === c.tripContextId);
              return (
                <li key={c.id} className="flex items-center justify-between py-3">
                  <div>
                    <Link href={`/asesor/chats/${c.id}`} className="font-medium hover:underline">
                      {c.customerName ?? 'Cliente'} {trip && <span className="text-xs text-muted-foreground"> · {trip.title}</span>}
                    </Link>
                    <p className="text-xs text-muted-foreground">{c.messages.length} mensajes</p>
                  </div>
                  <Badge variant={c.state === 'with_advisor' ? 'success' : 'outline'}>
                    {c.state === 'with_advisor' ? 'Activo' : c.state === 'closed' ? 'Cerrado' : 'Bot'}
                  </Badge>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </div>
  );
}
