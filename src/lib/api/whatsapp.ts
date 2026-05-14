import { WHATSAPP_NUMBER } from '@/lib/constants';

export function buildWaLink(message: string, phoneNumber: string = WHATSAPP_NUMBER): string {
  const clean = phoneNumber.replace(/\D/g, '');
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}

export function buildAdvisorWaLink(advisorPhone: string, customerName?: string, tripTitle?: string): string {
  const greeting = customerName ? `Hola ${customerName}, soy de 360° Viajes` : 'Hola, soy de 360° Viajes';
  const ctx = tripTitle ? ` Te escribo por el paquete "${tripTitle}".` : '';
  return buildWaLink(`${greeting}.${ctx}`, advisorPhone);
}
