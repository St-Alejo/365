'use client';

import { useEffect } from 'react';
import { useChat } from '@/hooks/use-chat';

/**
 * Setea el contexto del trip en el chat al abrir la página de detalle.
 * Sin renderizar nada. Solo efecto.
 */
export function ChatOnTripTrigger({ tripId }: { tripId: string }) {
  const setTripContext = useChat(s => s.setTripContext);
  const setConversationId = useChat(s => s.setConversationId);

  useEffect(() => {
    // Resetea la conversación cuando cambia de tripId, para que el bot dé bienvenida nueva
    setConversationId(null);
    setTripContext(tripId);
    return () => {
      setTripContext(null);
    };
  }, [tripId, setConversationId, setTripContext]);

  return null;
}
