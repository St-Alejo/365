'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SalesChart } from '@/components/admin/SalesChart';
import { TopDestinationsChart } from '@/components/admin/TopDestinationsChart';
import { TRIPS } from '@/lib/mocks/data/trips';
import { formatCOP } from '@/lib/utils/currency';
import { formatDateES } from '@/lib/utils/dates';

// Generador determinista de "ventas"
const RECENT_SALES = TRIPS.slice(0, 12).map((t, i) => ({
  id: `bk-mock-${i}`,
  trip: t,
  customer: ['Andrea Rojas', 'Mateo Pérez', 'Valentina Cruz', 'Luis Hernández', 'Daniela Soto'][i % 5],
  date: new Date(Date.now() - i * 8 * 3600 * 1000).toISOString(),
  amount: t.basePricePerPerson * (1 + (i % 3)),
  status: (i % 7 === 0 ? 'pending' : 'paid') as 'pending' | 'paid',
}));

export default function AdminSalesPage() {
  const total = RECENT_SALES.reduce((acc, s) => acc + s.amount, 0);

  return (
    <div className="p-6 md:p-10">
      <h1 className="mb-2 font-display text-3xl font-bold">Ventas</h1>
      <p className="mb-6 text-muted-foreground">Histórico y detalle de transacciones.</p>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Card className="p-5">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Total registrado</p>
          <p className="mt-1 font-display text-2xl font-bold">{formatCOP(total)}</p>
        </Card>
        <Card className="p-5">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Reservas</p>
          <p className="mt-1 font-display text-2xl font-bold">{RECENT_SALES.length}</p>
        </Card>
        <Card className="p-5">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Ticket promedio</p>
          <p className="mt-1 font-display text-2xl font-bold">{formatCOP(Math.round(total / RECENT_SALES.length))}</p>
        </Card>
      </div>

      <div className="mb-6 grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h2 className="mb-4 font-semibold">Ventas últimos 6 meses</h2>
          <SalesChart />
        </Card>
        <Card className="p-6">
          <h2 className="mb-4 font-semibold">Top destinos</h2>
          <TopDestinationsChart />
        </Card>
      </div>

      <Card className="overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b bg-muted/30 text-left">
            <tr>
              <th className="p-3 font-semibold">Cliente</th>
              <th className="p-3 font-semibold">Tour</th>
              <th className="p-3 font-semibold">Fecha</th>
              <th className="p-3 font-semibold">Monto</th>
              <th className="p-3 font-semibold">Estado</th>
            </tr>
          </thead>
          <tbody>
            {RECENT_SALES.map(s => (
              <tr key={s.id} className="border-b last:border-0">
                <td className="p-3 font-medium">{s.customer}</td>
                <td className="p-3 text-muted-foreground">{s.trip.title}</td>
                <td className="p-3 text-muted-foreground">{formatDateES(s.date)}</td>
                <td className="p-3 font-semibold">{formatCOP(s.amount)}</td>
                <td className="p-3">
                  <Badge variant={s.status === 'paid' ? 'success' : 'warning'}>
                    {s.status === 'paid' ? 'Pagado' : 'Pendiente'}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
