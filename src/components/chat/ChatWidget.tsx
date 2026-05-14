'use client';

import { useEffect, useRef, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { MessageCircle, Send, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils/cn';
import { useChat } from '@/hooks/use-chat';
import {
  createConversation,
  sendMessage,
  escalateToAdvisor,
  moveToWhatsApp,
  getConversation,
} from '@/lib/api/chat';
import type { ChatConversation } from '@/lib/types';
import { CHAT_BOT_NAME } from '@/lib/constants';

export function ChatWidget() {
  const { open, setOpen, conversationId, setConversationId, tripContextId } = useChat();
  const [input, setInput] = useState('');
  const [conv, setConv] = useState<ChatConversation | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Inicializa conversación al abrir
  useEffect(() => {
    if (!open) return;
    if (conversationId) {
      getConversation(conversationId).then(c => c && setConv(c));
      return;
    }
    createConversation(tripContextId ?? undefined).then(c => {
      setConversationId(c.id);
      setConv(c);
    });
  }, [open, conversationId, tripContextId, setConversationId]);

  // Re-fetch periódico cuando hay asesor humano respondiendo
  useEffect(() => {
    if (!conv || !open) return;
    if (conv.state !== 'with_advisor') return;
    const iv = setInterval(async () => {
      const fresh = await getConversation(conv.id);
      if (fresh) setConv({ ...fresh });
    }, 3000);
    return () => clearInterval(iv);
  }, [conv, open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [conv?.messages.length]);

  const sendMut = useMutation({
    mutationFn: (text: string) => sendMessage(conv!.id, text),
    onSuccess: async () => {
      const fresh = await getConversation(conv!.id);
      if (fresh) setConv({ ...fresh });
    },
  });

  const escalateMut = useMutation({
    mutationFn: () => escalateToAdvisor(conv!.id),
    onSuccess: async () => {
      const fresh = await getConversation(conv!.id);
      if (fresh) setConv({ ...fresh });
    },
  });

  const waMut = useMutation({
    mutationFn: () => moveToWhatsApp(conv!.id),
    onSuccess: ({ waLink }) => {
      window.open(waLink, '_blank');
    },
  });

  const handleSend = () => {
    if (!input.trim() || !conv) return;
    sendMut.mutate(input);
    setInput('');
  };

  const lastBotMsg = conv?.messages.findLast?.(m => m.sender === 'bot') ?? conv?.messages.slice().reverse().find(m => m.sender === 'bot');
  const showEscalation = conv?.state === 'escalating' || (lastBotMsg?.metadata?.intent === 'ready_to_buy' && (lastBotMsg.metadata.confidence ?? 0) > 0.7 && conv?.state === 'bot');

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-yellow-500 text-slate-950 shadow-2xl ring-4 ring-brand-yellow-500/20 transition-transform hover:scale-110"
          aria-label="Abrir chat"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="absolute -top-1 -right-1 inline-flex h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-background" />
        </button>
      )}

      {open && (
        <div className="fixed bottom-5 right-5 z-40 flex h-[min(620px,85vh)] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border bg-background shadow-2xl animate-in slide-in-from-bottom-5">
          {/* Header */}
          <div className="flex items-center justify-between gap-2 border-b bg-gradient-to-r from-brand-blue-700 to-brand-blue-800 p-4 text-white">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-yellow-500 text-slate-950">
                <Sparkles className="h-5 w-5" />
              </div>
              <div className="leading-tight">
                <p className="text-sm font-semibold">{conv?.state === 'with_advisor' ? 'Asesor humano' : CHAT_BOT_NAME}</p>
                <p className="text-xs text-white/70">
                  {conv?.state === 'with_advisor' ? 'En línea' : 'Asistente IA · responde 24/7'}
                </p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setOpen(false)} className="text-white hover:bg-white/10">
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto bg-muted/20">
            <div className="flex flex-col gap-3 p-4">
              {conv?.messages.map(m => (
                <div
                  key={m.id}
                  className={cn(
                    'max-w-[80%] rounded-2xl px-3 py-2 text-sm',
                    m.sender === 'customer' && 'self-end bg-brand-blue-700 text-white rounded-br-sm',
                    m.sender === 'bot' && 'self-start bg-background border rounded-bl-sm',
                    m.sender === 'advisor' && 'self-start bg-brand-yellow-50 border border-brand-yellow-200 rounded-bl-sm dark:bg-brand-yellow-900/20',
                    m.sender === 'system' && 'self-center bg-muted text-xs text-muted-foreground italic'
                  )}
                >
                  {m.sender === 'bot' && (
                    <p className="mb-1 text-xs font-semibold text-brand-blue-700 dark:text-brand-blue-300">{CHAT_BOT_NAME}</p>
                  )}
                  {m.sender === 'advisor' && (
                    <p className="mb-1 text-xs font-semibold text-brand-yellow-700 dark:text-brand-yellow-300">Asesor</p>
                  )}
                  <p className="whitespace-pre-line">{renderMarkdownLite(m.text)}</p>
                </div>
              ))}
              {sendMut.isPending && (
                <div className="self-start rounded-2xl bg-background border px-3 py-2 text-xs text-muted-foreground">
                  {CHAT_BOT_NAME} está escribiendo…
                </div>
              )}
            </div>
          </div>

          {/* Escalation buttons */}
          {showEscalation && (
            <div className="border-t bg-background p-3">
              <p className="mb-2 text-center text-xs font-medium text-muted-foreground">¿Cómo prefieres continuar?</p>
              <div className="flex flex-col gap-2">
                <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
                  Seguir hablando con el asistente
                </Button>
                <Button
                  size="sm"
                  className="font-semibold"
                  onClick={() => escalateMut.mutate()}
                  disabled={escalateMut.isPending}
                >
                  🌟 Hablar con un asesor humano aquí mismo
                </Button>
                <Button variant="outline" size="sm" onClick={() => waMut.mutate()}>
                  Continuar por WhatsApp
                </Button>
              </div>
            </div>
          )}

          {/* Input */}
          {conv?.state !== 'moved_to_whatsapp' && conv?.state !== 'closed' && (
            <div className="flex items-center gap-2 border-t bg-background p-3">
              <Input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder="Escribe tu mensaje…"
                className="flex-1"
              />
              <Button size="icon" onClick={handleSend} disabled={!input.trim() || sendMut.isPending}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          )}

          {conv?.assignedAdvisorId && (
            <div className="bg-muted/40 px-3 py-1.5 text-center">
              <Badge variant="success" className="text-[10px]">Asesor asignado</Badge>
            </div>
          )}
        </div>
      )}
    </>
  );
}

function renderMarkdownLite(text: string): React.ReactNode {
  // Renderiza **bold** sin librería externa
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith('**') && p.endsWith('**')
      ? <strong key={i}>{p.slice(2, -2)}</strong>
      : <span key={i}>{p}</span>
  );
}
