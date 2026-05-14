import type { RecommendedDestination } from '@/lib/types';
import { DESTINATIONS } from '@/lib/mocks/data/destinations';
import { getEventsByMonth } from '@/lib/mocks/data/events';
import { MONTHS_ES } from '@/lib/utils/dates';

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function getSeasonalRecommendations(
  month: number,
  options: { limit?: number; userId?: string } = {}
): Promise<RecommendedDestination[]> {
  await delay(150);
  const limit = options.limit ?? 6;
  const events = getEventsByMonth(month);
  const monthName = MONTHS_ES[month - 1];

  const scored = DESTINATIONS.map(dest => {
    const seasonal = dest.seasonalRelevance[month] ?? 0.4;
    const event = events.find(e => e.destinationId === dest.id);
    const eventBonus = event ? 0.35 : 0;
    const score = Math.min(1, seasonal + eventBonus);

    let reason: string;
    if (event) {
      reason = `${event.name} en ${monthName} hace de ${dest.city} un destino imperdible este mes.`;
    } else if (seasonal >= 0.85) {
      reason = `${monthName} es temporada óptima para visitar ${dest.city} por su clima y demanda alta.`;
    } else if (seasonal >= 0.65) {
      reason = `Buen momento para conocer ${dest.city}, con clima favorable y menos turistas.`;
    } else {
      reason = `${dest.city} es disfrutable todo el año, considera fechas alternativas.`;
    }

    return {
      destinationId: dest.id,
      destination: dest,
      score,
      reason,
      monthRelevance: seasonal,
    };
  });

  return scored.sort((a, b) => b.score - a.score).slice(0, limit);
}

export async function getProjectedDemand(months: number[]): Promise<{
  month: number;
  monthLabel: string;
  topDestinations: { city: string; demand: number }[];
}[]> {
  await delay(120);
  return months.map(m => {
    const top = DESTINATIONS
      .map(d => ({
        city: d.city,
        demand: Math.round((d.seasonalRelevance[m] ?? 0.4) * 100),
      }))
      .sort((a, b) => b.demand - a.demand)
      .slice(0, 5);
    return { month: m, monthLabel: MONTHS_ES[m - 1], topDestinations: top };
  });
}
