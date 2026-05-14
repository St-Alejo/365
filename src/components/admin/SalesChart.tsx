'use client';

import { LineChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';

const DATA = [
  { mes: 'Ene', ventas: 38000000 },
  { mes: 'Feb', ventas: 42000000 },
  { mes: 'Mar', ventas: 36000000 },
  { mes: 'Abr', ventas: 51000000 },
  { mes: 'May', ventas: 58000000 },
  { mes: 'Jun', ventas: 67000000 },
];

export function SalesChart() {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={DATA}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis dataKey="mes" className="text-xs" stroke="currentColor" />
          <YAxis
            className="text-xs"
            stroke="currentColor"
            tickFormatter={v => `${(v / 1_000_000).toFixed(0)}M`}
          />
          <Tooltip
            contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }}
            formatter={(v: number) => [`$${(v / 1_000_000).toFixed(1)}M COP`, 'Ventas']}
          />
          <Line type="monotone" dataKey="ventas" stroke="#F5B400" strokeWidth={3} dot={{ r: 4, fill: '#F5B400' }} activeDot={{ r: 6 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
