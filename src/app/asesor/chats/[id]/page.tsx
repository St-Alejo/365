'use client';

import { useEffect, useRef, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Send, ExternalLink } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { getConversation, sendAdvisorMessage, moveToWhatsApp, closeConversation } from '@/lib/api/chat';
import { TRIPS } from '@/lib/mocks/data/trips';
import { cn } from '@/lib/utils/cn';
import { formatCOP } from '@/lib/utils/currency';
import type { ChatConversation } from '@/lib/types';

export default function AdvisorChatDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [conv, setConv] = useState<ChatConversation | null>(null);
  const [text, setText] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tick = async () => {
      const fresh = await getConversation(id);
      if (fresh) setConv({ ...fresh });
    };
    tick();
    const iv = setInterval(tick, 3000);
    return () => clearInterval(iv);
  }, [id]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [conv?.messages.length]);

  const trip = conv?.tripContextId ? TRIPS.find(t => t.id === conv.tripContextId) : undefined;

  const handleSend = async () => {
    if (!text.trim() || !conv) return;
    await sendAdvisorMessage(conv.id, text);
    setText('');
    const fresh = await getConversation(conv.id);
    if (fresh) setConv({ ...fresh });
  };

  const handleWA = async () => {
    if (!conv) return;
    const { waLink } = await moveToWhatsApp(conv.id);
    window.open(waLink, '_blank');
    const fresh = await getConversation(conv.id);
    if (fresh) setConv({ ...fresh });
  };

  const handleClose = async () => {
    if (!conv) return;
    await closeConversation(conv.id);
    const fresh = await getConversation(conv.id);
    if (fresh) setConv({ ...fresh });
  };

  if (!conv) {
    return <div className="p-10 text-muted-foreground">Cargando conversación…</div>;
  }

  return (
    <div className="grid h-screen grid-rows-[auto_1fr] md:grid-cols-[1fr_320px]">
      <div className="row-span-2 flex flex-col border-r">
        <div className="flex items-center gap-3 border-b p-4">
          <Link href="/asesor/chats">
            <Button variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button>
          </Link>
          <Avatar className="h-9 w-9">
            <AvatarFallback>{(conv.customerName ?? 'C').charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="font-semibold">{conv.customerName ?? 'Cliente'}</p>
            <p className="text-xs text-muted-foreground">{conv.customerEmail ?? 'Sin email registrado'}</p>
          </div>
          <Badge variant={conv.state === 'with_advisor' ? 'success' : 'outline'}>{conv.state}</Badge>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto bg-muted/10 p-6">
          <div className="mx-auto flex max-w-2xl flex-col gap-3">
            {conv.messages.map(m => (
              <div
                key={m.id}
                className={cn(
                  'max-w-[80%] rounded-2xl px-3 py-2 text-sm',
                  m.sender === 'advisor' && 'self-end bg-brand-blue-700 text-white rounded-br-sm',
                  m.sender === 'customer' && 'self-start bg-background border rounded-bl-sm',
                  m.sender === 'bot' && 'self-start bg-brand-yellow-50 border border-brand-yellow-200 rounded-bl-sm dark:bg-brand-yellow-900/20',
                  m.sender === 'system' && 'self-center bg-muted text-xs text-muted-foreground italic'
                )}
              >
                {m.sender === 'bot' && <p className="mb-1 text-xs font-semibold text-brand-yellow-700 dark:text-brand-yellow-300">Aura (bot)</p>}
                {m.sender === 'customer' && <p className="mb-1 text-xs font-semibold text-brand-blue-700">Cliente</p>}
                <p className="whitespace-pre-line">{m.text}</p>
              </div>
            ))}
          </div>
        </div>

        {conv.state !== 'closed' && conv.state !== 'moved_to_whatsapp' && (
          <div className="flex items-center gap-2 border-t bg-background p-3">
            <Input
              value={text}
              onChange={e => setText(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Responde al cliente…"
              className="flex-1"
            />
            <Button size="icon" onClick={handleSend} disabled={!text.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>

      <aside className="hidden flex-col gap-4 border-l bg-muted/10 p-6 md:flex">
        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Información del cliente</h3>
          <Card className="p-4">
            <p className="font-semibold">{conv.customerName ?? 'Sin nombre'}</p>
            <p className="text-xs text-muted-foreground">{conv.customerEmail ?? 'Sin email'}</p>
            <p className="mt-2 text-xs text-muted-foreground">Iniciado: {new Date(conv.createdAt).toLocaleString('es-CO')}</p>
          </Card>
        </div>

        {trip && (
          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tour de interés</h3>
            <Card className="p-4">
              <Link href={`/tours/${trip.slug}`} className="font-semibold hover:underline">{trip.title}</Link>
              <p className="mt-1 text-xs text-muted-foreground">{trip.destination.city}, {trip.destination.country}</p>
              <p className="mt-2 text-lg font-bold">{formatCOP(trip.basePricePerPerson)}</p>
              <p className="text-xs text-muted-foreground">{trip.durationDays}D / {trip.durationNights}N</p>
            </Card>
          </div>
        )}

        <div className="mt-auto space-y-2">
          <Button onClick={handleWA} variant="outline" className="w-full gap-2">
            <ExternalLink className="h-4 w-4" /> Transferir a WhatsApp
          </Button>
          <Button onClick={handleClose} variant="ghost" className="w-full text-muted-foreground">
            Cerrar conversación
          </Button>
        </div>
      </aside>
    </div>
  );
}
