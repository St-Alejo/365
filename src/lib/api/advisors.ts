import type { Advisor } from '@/lib/types';
import { ADVISORS } from '@/lib/mocks/data/advisors';

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

let _advisors: Advisor[] = [...ADVISORS];

export async function getAdvisors(): Promise<Advisor[]> {
  await delay(80);
  return _advisors;
}

export async function getAdvisorById(id: string): Promise<Advisor | null> {
  await delay(40);
  return _advisors.find(a => a.id === id) ?? null;
}

export async function createAdvisor(input: Omit<Advisor, 'id' | 'stats' | 'activeChatsCount'>): Promise<Advisor> {
  await delay(180);
  const advisor: Advisor = {
    ...input,
    id: `adv-${Date.now()}`,
    activeChatsCount: 0,
    stats: { salesThisMonth: 0, conversionRate: 0, avgResponseTimeSec: 0 },
  };
  _advisors = [advisor, ..._advisors];
  return advisor;
}

export async function updateAdvisor(id: string, input: Partial<Advisor>): Promise<Advisor> {
  await delay(150);
  const idx = _advisors.findIndex(a => a.id === id);
  if (idx === -1) throw new Error(`Advisor not found: ${id}`);
  _advisors[idx] = { ..._advisors[idx], ...input };
  return _advisors[idx];
}

export async function deleteAdvisor(id: string): Promise<void> {
  await delay(120);
  _advisors = _advisors.filter(a => a.id !== id);
}
