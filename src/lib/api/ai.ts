import type { ChatIntent } from '@/lib/types';
import { getTripById } from '@/lib/mocks/data/trips';
import { TRIPS } from '@/lib/mocks/data/trips';

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

function detectIntent(msg: string): { intent: ChatIntent; confidence: number } {
  const lower = msg.toLowerCase();
  if (/(comprar|pagar|reservar|c[oó]mo pago|adquirir|quiero el|me lo llevo|s[ií] lo quiero)/.test(lower))
    return { intent: 'ready_to_buy', confidence: 0.9 };
  if (/(hola|buenas|saludos|hi|hey|qu[eé] tal)/.test(lower))
    return { intent: 'greeting', confidence: 0.95 };
  if (/(queja|problema|reclamo|mal|terrible|no funciona|estafa)/.test(lower))
    return { intent: 'complaint', confidence: 0.8 };
  return { intent: 'info', confidence: 0.6 };
}

function buildReply(intent: ChatIntent, message: string, tripId?: string): string {
  const trip = tripId ? getTripById(tripId) : undefined;
  const lower = message.toLowerCase();

  if (intent === 'greeting') {
    if (trip) {
      return `¡Hola! Soy Aura, tu asistente de 360°. Veo que estás viendo **${trip.title}** en ${trip.destination.city}. Te puedo ayudar con precios, fechas disponibles o resolver dudas. ¿Qué te gustaría saber?`;
    }
    return '¡Hola! Soy Aura, tu asistente de 360° Viajes y Turismo. Puedo ayudarte a encontrar el viaje perfecto, resolver dudas y conectarte con un asesor humano si lo necesitas. ¿A dónde te gustaría ir?';
  }

  if (intent === 'ready_to_buy') {
    if (trip) {
      return `¡Excelente decisión! **${trip.title}** desde **${trip.basePricePerPerson.toLocaleString('es-CO')} COP** por persona. Para asegurar tu cupo, puedes seguir hablando conmigo, conectarte con un asesor humano aquí mismo, o continuar por WhatsApp. ¿Qué prefieres?`;
    }
    return '¡Perfecto! Para asegurar tu cupo y procesar la compra, te puedo conectar con un asesor humano que te guíe paso a paso. ¿Qué prefieres?';
  }

  if (intent === 'complaint') {
    return 'Lamento que estés teniendo una mala experiencia. Esto lo manejamos personalmente con un asesor. ¿Quieres que te conecte con uno ahora mismo?';
  }

  // info
  if (/(precio|cuesta|cu[aá]nto vale|tarifa)/.test(lower)) {
    if (trip) {
      const promo = trip.promotion ? ` Tenemos un descuento del ${trip.promotion.discountPct}% con código ${trip.promotion.code}.` : '';
      return `El precio base de **${trip.title}** es **${trip.basePricePerPerson.toLocaleString('es-CO')} COP por persona** e incluye ${trip.includes.slice(0, 3).join(', ')} y más.${promo} ¿Quieres ver fechas disponibles?`;
    }
    return 'Nuestros paquetes nacionales empiezan desde $950.000 COP por persona e internacionales desde $2.800.000 COP. ¿Tienes un destino en mente?';
  }

  if (/(incluye|incluyen|qu[eé] tiene)/.test(lower)) {
    if (trip) {
      return `**${trip.title}** incluye:\n${trip.includes.map(i => '• ' + i).join('\n')}\n\n¿Te interesa este paquete?`;
    }
    return 'Cada paquete incluye vuelos, hotel, traslados y guía. Los detalles específicos los puedes ver en cada tour. ¿Buscas algo en particular?';
  }

  if (/(fecha|cu[aá]ndo|disponibilidad)/.test(lower)) {
    if (trip && trip.availableDates.length > 0) {
      const first = trip.availableDates[0];
      const from = new Date(first.from).toLocaleDateString('es-CO', { day: 'numeric', month: 'long' });
      return `Para **${trip.title}** tenemos ${trip.availableDates.length} fechas disponibles a partir del ${from}. La más próxima tiene ${first.seatsLeft} cupos. ¿Quieres reservar?`;
    }
    return 'Tenemos salidas todas las semanas. ¿En qué mes te gustaría viajar?';
  }

  if (/(asesor|humano|persona)/.test(lower)) {
    return 'Por supuesto, te puedo conectar con un asesor humano. Solo dime cuando estés listo para hablar con alguien.';
  }

  if (trip) {
    return `Sobre **${trip.title}**: es un viaje de ${trip.durationDays} días, ${trip.durationNights} noches en ${trip.destination.city}. Tiene una calificación de ${trip.rating}/5 según ${trip.reviewsCount} reseñas. ¿Qué más te gustaría saber?`;
  }
  return 'Cuéntame más, ¿buscas un destino de playa, cultura, aventura o algo más relajado? También puedo conectarte con un asesor humano si prefieres.';
}

export async function sendBotMessage(
  conversationId: string,
  message: string,
  context: { tripId?: string } = {}
): Promise<{ reply: string; intent: ChatIntent; confidence: number }> {
  await delay(700);
  const { intent, confidence } = detectIntent(message);
  const reply = buildReply(intent, message, context.tripId);
  return { reply, intent, confidence };
}

export async function adminQuery(prompt: string): Promise<{
  reply: string;
  chartData?: { type: 'bar' | 'line' | 'pie'; data: unknown[] };
}> {
  await delay(900);
  const lower = prompt.toLowerCase();

  if (/(ventas|ingresos|facturaci[oó]n)/.test(lower)) {
    const data = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']
      .map((mes, i) => ({
        mes,
        Ventas: 14000000 + Math.round(Math.sin(i / 1.5) * 6000000) + (i > 6 ? 4000000 : 0) + i * 350000,
      }));
    return {
      reply: 'Las ventas del último año muestran un crecimiento sostenido del **22%** YoY, con picos en agosto (Feria de las Flores) y diciembre (Feria de Cali). Recomendaría reforzar campañas en marzo y septiembre, que son los meses con menor demanda.',
      chartData: { type: 'line', data },
    };
  }

  if (/(destinos|top destino|m[aá]s vendido|mejor destino)/.test(lower)) {
    const data = [
      { destino: 'Cartagena', Reservas: 142 },
      { destino: 'San Andrés', Reservas: 118 },
      { destino: 'Medellín', Reservas: 96 },
      { destino: 'Santa Marta', Reservas: 81 },
      { destino: 'Eje Cafetero', Reservas: 67 },
    ];
    return {
      reply: 'Los **5 destinos más vendidos** del último trimestre son Cartagena, San Andrés, Medellín, Santa Marta y Eje Cafetero. Cartagena representa el 24% del total. Sugiero aumentar inventario de cupos en San Andrés para temporada alta.',
      chartData: { type: 'bar', data },
    };
  }

  if (/(asesor|equipo|ranking|mejor vendedor)/.test(lower)) {
    return {
      reply: 'El asesor con mejor rendimiento este mes es **Carlos Alberto Torres** con $25.1M COP en ventas y 55% de conversión. Recomendaría replicar su estrategia de seguimiento por WhatsApp.',
    };
  }

  if (/(promoci[oó]n|descuento|campa[ñn]a)/.test(lower)) {
    return {
      reply: 'Las promociones activas tienen una conversión promedio del **38%**. La promo **VERANO25** está rindiendo mejor (47%). Sugiero extender su vigencia 2 semanas más.',
    };
  }

  if (/(predicci[oó]n|pron[oó]stico|tendencia|pr[oó]ximo)/.test(lower)) {
    return {
      reply: 'Según patrones estacionales, los próximos 3 meses tendrán alta demanda en **Bahía Málaga** (ballenas), **Medellín** (Feria de las Flores) y **San Andrés**. Considera ajustar precios al alza un 12-15% en esos destinos.',
    };
  }

  return {
    reply: `He analizado tu pregunta: "${prompt}". Para obtener mejores insights, prueba preguntando por **ventas**, **destinos top**, **asesores**, **promociones** o **predicciones de demanda**.`,
  };
}
