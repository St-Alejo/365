'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { MessageSquare } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/hooks/use-auth';
import { getAdvisorConversations } from '@/lib/api/chat';
import { ADVISORS } from '@/lib/mocks/data/advisors';
import { TRIPS } from '@/lib/mocks/data/trips';
import type { ChatConversation } from '@/lib/types';

export default function AdvisorChatsPage() {
  const user = useAuth(s => s.user);
  const advisorId = user?.role === 'advisor' ? user.id : ADVISORS[0].id;

  const [convs, setConvs] = useState<ChatConversation[]>([]);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    const tick = async () => {
      const fresh = await getAdvisorConversations(advisorId);
      setConvs(fresh);
    };
    tick();
    const iv = setInterval(tick, 3000);
    return () => clearInterval(iv);
  }, [advisorId]);

  const filtered = convs.filter(c => {
    if (!filter) return true;
    const trip = TRIPS.find(t => t.id === c.tripContextId);
    const text = `${c.customerName ?? ''} ${trip?.title ?? ''}`.toLowerCase();
    return text.includes(filter.toLowerCase());
  });

  return (
    <div className="p-6 md:p-10">
      <h1 className="mb-2 font-display text-3xl font-bold">Chats</h1>
      <p className="mb-6 text-muted-foreground">Conversaciones asignadas a ti.</p>

      <div className="mb-4">
        <Input placeholder="Buscar cliente o paquete…" value={filter} onChange={e => setFilter(e.target.value)} />
      </div>

      {filtered.length === 0 ? (
        <Card className="p-10 text-center">
          <MessageSquare className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
          <p className="text-muted-foreground">No hay conversaciones que coincidan.</p>
        </Card>
      ) : (
        <div className="space-y-2">
          {filtered.map(c => {
            const trip = TRIPS.find(t => t.id === c.tripContextId);
            const lastMsg = c.messages[c.messages.length - 1];
            return (
              <Link key={c.id} href={`/asesor/chats/${c.id}`}>
                <Card className="flex items-start justify-between gap-4 p-4 transition-colors hover:bg-accent/30">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">{c.customerName ?? 'Cliente'}</p>
                      <Badge variant={c.state === 'with_advisor' ? 'success' : c.state === 'closed' ? 'outline' : 'secondary'}>
                        {c.state}
                      </Badge>
                    </div>
                    {trip && <p className="text-xs text-muted-foreground">Interesado en: {trip.title}</p>}
                    {lastMsg && (
                      <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
                        <span className="font-medium">{lastMsg.sender}:</span> {lastMsg.text}
                      </p>
                    )}
                  </div>
                  <div className="shrink-0 text-right text-xs text-muted-foreground">
                    {c.messages.length} mensajes
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
