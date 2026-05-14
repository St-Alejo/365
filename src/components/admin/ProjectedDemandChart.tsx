'use client';

import { useEffect, useState } from 'react';
import { BarChart, Bar, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';
import { getProjectedDemand } from '@/lib/api/recommendations';
import { MONTHS_ES } from '@/lib/utils/dates';

const COLORS = ['#F5B400', '#1E40AF', '#10B981', '#F59E0B', '#EF4444'];

export function ProjectedDemandChart({ month }: { month: number }) {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    const next3 = [month + 1, month + 2, month + 3].map(m => ((m - 1) % 12) + 1);
    getProjectedDemand(next3).then(rows => {
      // Pivot: cada destino top es una serie
      const allCities = new Set<string>();
      rows.forEach(r => r.topDestinations.forEach(d => allCities.add(d.city)));
      const flat = rows.map(r => {
        const obj: any = { mes: MONTHS_ES[r.month - 1] };
        r.topDestinations.forEach(d => { obj[d.city] = d.demand; });
        return obj;
      });
      setData(flat);
    });
  }, [month]);

  const series = data.length > 0
    ? Object.keys(data[0]).filter(k => k !== 'mes').slice(0, 5)
    : [];

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis dataKey="mes" className="text-xs" stroke="currentColor" />
          <YAxis className="text-xs" stroke="currentColor" />
          <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          {series.map((s, i) => (
            <Bar key={s} dataKey={s} fill={COLORS[i % COLORS.length]} radius={[4, 4, 0, 0]} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
