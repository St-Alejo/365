'use client';

import { useEffect, useState } from 'react';
import { Sparkles, Send, Loader2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { IAInsightCard } from '@/components/admin/IAInsightCard';
import { ProjectedDemandChart } from '@/components/admin/ProjectedDemandChart';
import { getSeasonalRecommendations } from '@/lib/api/recommendations';
import { adminQuery } from '@/lib/api/ai';
import { currentMonth, MONTHS_ES } from '@/lib/utils/dates';
import type { RecommendedDestination } from '@/lib/types';
import { BarChart, Bar, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

type ChatMsg = {
  role: 'user' | 'assistant';
  text: string;
  chart?: { type: 'bar' | 'line' | 'pie'; data: unknown[] };
};

const SUGGESTIONS = [
  '¿Cómo van las ventas este año?',
  '¿Cuáles son los top destinos?',
  '¿Quién es el mejor asesor?',
  'Predice la demanda de los próximos meses',
];

export default function IaInsightsPage() {
  const [recs, setRecs] = useState<RecommendedDestination[]>([]);
  const [msgs, setMsgs] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const month = currentMonth();

  useEffect(() => {
    getSeasonalRecommendations(month, { limit: 6 }).then(setRecs);
  }, [month]);

  const ask = async (q: string) => {
    if (!q.trim()) return;
    setMsgs(prev => [...prev, { role: 'user', text: q }]);
    setInput('');
    setLoading(true);
    const res = await adminQuery(q);
    setMsgs(prev => [...prev, { role: 'assistant', text: res.reply, chart: res.chartData }]);
    setLoading(false);
  };

  return (
    <div className="p-6 md:p-10">
      <h1 className="font-display text-3xl font-bold">
        <Sparkles className="mr-2 inline h-7 w-7 text-brand-yellow-500" />
        IA Insights
      </h1>
      <p className="mt-1 text-muted-foreground">Inteligencia conversacional sobre tu negocio.</p>

      {/* Recomendaciones del mes */}
      <section className="mt-8">
        <div className="mb-3 flex items-center gap-2">
          <h2 className="font-display text-xl font-semibold">Destinos recomendados para {MONTHS_ES[month - 1]}</h2>
          <Badge variant="secondary">{recs.length}</Badge>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recs.map(r => <IAInsightCard key={r.destinationId} rec={r} />)}
        </div>
      </section>

      {/* Demanda proyectada */}
      <section className="mt-10">
        <h2 className="mb-3 font-display text-xl font-semibold">Demanda proyectada próximos 3 meses</h2>
        <Card className="p-6">
          <ProjectedDemandChart month={month} />
        </Card>
      </section>

      {/* Asistente analítico */}
      <section className="mt-10">
        <h2 className="mb-3 font-display text-xl font-semibold">Asistente analítico</h2>
        <Card className="overflow-hidden">
          <div className="border-b bg-gradient-to-r from-brand-blue-700 to-brand-blue-900 p-4 text-white">
            <p className="text-sm font-semibold">Aura Analytics</p>
            <p className="text-xs text-white/70">Pregunta cualquier cosa sobre tu negocio</p>
          </div>

          <div className="space-y-4 p-6">
            {msgs.length === 0 ? (
              <div>
                <p className="mb-3 text-sm text-muted-foreground">Prueba con:</p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map(s => (
                    <Button key={s} variant="outline" size="sm" onClick={() => ask(s)}>
                      {s}
                    </Button>
                  ))}
                </div>
              </div>
            ) : (
              msgs.map((m, i) => (
                <div key={i} className={m.role === 'user' ? 'flex justify-end' : ''}>
                  <div
                    className={
                      m.role === 'user'
                        ? 'max-w-[80%] rounded-2xl rounded-br-sm bg-brand-blue-700 px-4 py-2 text-white'
                        : 'max-w-full rounded-2xl rounded-bl-sm bg-muted px-4 py-3'
                    }
                  >
                    {m.role === 'assistant' && (
                      <p className="mb-1 text-xs font-semibold text-brand-blue-700 dark:text-brand-blue-300">Aura Analytics</p>
                    )}
                    <p className="whitespace-pre-line text-sm">{renderMd(m.text)}</p>
                    {m.chart && <InsightChart chart={m.chart} />}
                  </div>
                </div>
              ))
            )}
            {loading && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" /> Analizando…
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 border-t bg-background p-3">
            <Input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && ask(input)}
              placeholder="Pregunta sobre ventas, destinos, asesores…"
              className="flex-1"
            />
            <Button size="icon" onClick={() => ask(input)} disabled={!input.trim() || loading}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </Card>
      </section>
    </div>
  );
}

function renderMd(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith('**') && p.endsWith('**')
      ? <strong key={i}>{p.slice(2, -2)}</strong>
      : <span key={i}>{p}</span>
  );
}

function InsightChart({ chart }: { chart: { type: 'bar' | 'line' | 'pie'; data: any[] } }) {
  const PIE_COLORS = ['#F5B400', '#1E40AF', '#10B981', '#F59E0B', '#EF4444'];
  return (
    <div className="mt-4 h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        {chart.type === 'line' ? (
          <LineChart data={chart.data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="mes" className="text-xs" stroke="currentColor" />
            <YAxis className="text-xs" stroke="currentColor" tickFormatter={v => `${(v / 1_000_000).toFixed(0)}M`} />
            <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
            <Line type="monotone" dataKey="Ventas" stroke="#F5B400" strokeWidth={2} dot={{ r: 3 }} />
          </LineChart>
        ) : chart.type === 'bar' ? (
          <BarChart data={chart.data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="destino" className="text-xs" stroke="currentColor" />
            <YAxis className="text-xs" stroke="currentColor" />
            <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
            <Bar dataKey="Reservas" fill="#1E40AF" radius={[6, 6, 0, 0]} />
          </BarChart>
        ) : (
          <PieChart>
            <Pie data={chart.data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
              {chart.data.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
            </Pie>
            <Tooltip />
          </PieChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
