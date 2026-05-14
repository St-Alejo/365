'use client';

import { BarChart, Bar, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';

const DATA = [
  { destino: 'Cartagena', reservas: 142 },
  { destino: 'San Andrés', reservas: 118 },
  { destino: 'Medellín', reservas: 96 },
  { destino: 'Sta Marta', reservas: 81 },
  { destino: 'Eje Cafetero', reservas: 67 },
];

export function TopDestinationsChart() {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={DATA}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis dataKey="destino" className="text-xs" stroke="currentColor" />
          <YAxis className="text-xs" stroke="currentColor" />
          <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
          <Bar dataKey="reservas" fill="#1E40AF" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
