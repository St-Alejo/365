import type { ChatConversation, ChatMessage, Advisor, ConversationState } from '@/lib/types';
import { ADVISORS } from '@/lib/mocks/data/advisors';
import { getTripById } from '@/lib/mocks/data/trips';
import { WHATSAPP_NUMBER } from '@/lib/constants';
import { sendBotMessage } from './ai';

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

let _conversations: ChatConversation[] = [];
let _roundRobinIndex = 0;

function nowIso() { return new Date().toISOString(); }
function uid(prefix: string) { return `${prefix}-${Math.random().toString(36).slice(2, 10)}`; }

export async function createConversation(tripId?: string): Promise<ChatConversation> {
  await delay(60);
  const conv: ChatConversation = {
    id: uid('conv'),
    tripContextId: tripId,
    state: 'bot',
    messages: [],
    createdAt: nowIso(),
    updatedAt: nowIso(),
  };
  // Mensaje de bienvenida automático
  const trip = tripId ? getTripById(tripId) : undefined;
  const welcome = trip
    ? `¡Hola! Soy Aura. Veo que estás viendo **${trip.title}** en ${trip.destination.city}. ¿En qué te puedo ayudar?`
    : '¡Hola! Soy Aura, tu asistente de 360° Viajes. ¿A dónde te gustaría viajar?';
  conv.messages.push({
    id: uid('msg'),
    conversationId: conv.id,
    sender: 'bot',
    text: welcome,
    timestamp: nowIso(),
    metadata: { intent: 'greeting', confidence: 1 },
  });
  _conversations.push(conv);
  return conv;
}

export async function getConversation(id: string): Promise<ChatConversation | null> {
  await delay(40);
  return _conversations.find(c => c.id === id) ?? null;
}

export async function sendMessage(conversationId: string, text: string): Promise<ChatMessage> {
  await delay(80);
  const conv = _conversations.find(c => c.id === conversationId);
  if (!conv) throw new Error(`Conversation not found: ${conversationId}`);
  const msg: ChatMessage = {
    id: uid('msg'),
    conversationId,
    sender: 'customer',
    text,
    timestamp: nowIso(),
  };
  conv.messages.push(msg);
  conv.updatedAt = nowIso();

  // Si el bot está activo, genera respuesta
  if (conv.state === 'bot') {
    const ai = await sendBotMessage(conversationId, text, { tripId: conv.tripContextId });
    const botMsg: ChatMessage = {
      id: uid('msg'),
      conversationId,
      sender: 'bot',
      text: ai.reply,
      timestamp: nowIso(),
      metadata: { intent: ai.intent, confidence: ai.confidence },
    };
    conv.messages.push(botMsg);
    if (ai.intent === 'ready_to_buy' && ai.confidence > 0.7) {
      conv.state = 'escalating';
    }
    conv.updatedAt = nowIso();
  }

  return msg;
}

export async function escalateToAdvisor(conversationId: string): Promise<{ advisor: Advisor }> {
  await delay(120);
  const conv = _conversations.find(c => c.id === conversationId);
  if (!conv) throw new Error(`Conversation not found: ${conversationId}`);

  // Round-robin entre asesores online disponibles
  const available = ADVISORS.filter(a => a.status === 'online' && a.activeChatsCount < a.maxConcurrentChats);
  const pool = available.length > 0 ? available : ADVISORS.filter(a => a.status !== 'offline');
  const advisor = pool[_roundRobinIndex % pool.length];
  _roundRobinIndex++;

  conv.assignedAdvisorId = advisor.id;
  conv.state = 'with_advisor';
  conv.messages.push({
    id: uid('msg'),
    conversationId,
    sender: 'system',
    text: `Te conectamos con ${advisor.name}, asesor humano. En breve te responderá.`,
    timestamp: nowIso(),
  });
  conv.updatedAt = nowIso();
  // Simular respuesta inicial del asesor a los pocos segundos
  setTimeout(() => {
    conv.messages.push({
      id: uid('msg'),
      conversationId,
      sender: 'advisor',
      text: `¡Hola! Soy ${advisor.name.split(' ')[0]}. Vi tu conversación y estoy listo para ayudarte a cerrar tu reserva. ¿Para qué fecha estás pensando?`,
      timestamp: nowIso(),
    });
    conv.updatedAt = nowIso();
  }, 2500);

  return { advisor };
}

export async function moveToWhatsApp(conversationId: string): Promise<{ waLink: string }> {
  await delay(60);
  const conv = _conversations.find(c => c.id === conversationId);
  if (!conv) throw new Error(`Conversation not found: ${conversationId}`);
  conv.state = 'moved_to_whatsapp';
  conv.updatedAt = nowIso();
  const trip = conv.tripContextId ? getTripById(conv.tripContextId) : undefined;
  const ctx = trip ? ` Me interesa el paquete "${trip.title}".` : '';
  const text = encodeURIComponent(`Hola 360° Viajes 👋${ctx} Me gustaría más info.`);
  return { waLink: `https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=${text}` };
}

export async function sendAdvisorMessage(conversationId: string, text: string): Promise<ChatMessage> {
  await delay(80);
  const conv = _conversations.find(c => c.id === conversationId);
  if (!conv) throw new Error(`Conversation not found: ${conversationId}`);
  const msg: ChatMessage = {
    id: uid('msg'),
    conversationId,
    sender: 'advisor',
    text,
    timestamp: nowIso(),
  };
  conv.messages.push(msg);
  conv.updatedAt = nowIso();
  return msg;
}

export async function getAdvisorConversations(advisorId: string): Promise<ChatConversation[]> {
  await delay(60);
  return _conversations
    .filter(c => c.assignedAdvisorId === advisorId)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function getAllConversations(): Promise<ChatConversation[]> {
  await delay(40);
  return [..._conversations].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function closeConversation(conversationId: string): Promise<void> {
  await delay(40);
  const conv = _conversations.find(c => c.id === conversationId);
  if (conv) {
    conv.state = 'closed';
    conv.updatedAt = nowIso();
  }
}

// Helper para seed de demo
export function seedDemoConversation(advisorId: string, tripId: string) {
  const conv: ChatConversation = {
    id: uid('conv'),
    customerName: 'Cliente Demo',
    customerEmail: 'demo@ejemplo.com',
    tripContextId: tripId,
    state: 'with_advisor',
    assignedAdvisorId: advisorId,
    messages: [
      { id: uid('msg'), conversationId: '', sender: 'bot', text: '¡Hola! Soy Aura. ¿En qué te puedo ayudar?', timestamp: nowIso() },
      { id: uid('msg'), conversationId: '', sender: 'customer', text: 'Hola, busco un viaje para diciembre.', timestamp: nowIso() },
      { id: uid('msg'), conversationId: '', sender: 'bot', text: 'Tenemos varias opciones de temporada alta. ¿Playa o ciudad?', timestamp: nowIso() },
      { id: uid('msg'), conversationId: '', sender: 'customer', text: 'Playa. Quiero comprar.', timestamp: nowIso() },
      { id: uid('msg'), conversationId: '', sender: 'system', text: 'Te conectamos con un asesor humano.', timestamp: nowIso() },
    ],
    createdAt: nowIso(),
    updatedAt: nowIso(),
  };
  conv.messages.forEach(m => (m.conversationId = conv.id));
  _conversations.push(conv);
  return conv;
}
