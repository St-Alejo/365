'use client';

import { useEffect, useState } from 'react';
import { DollarSign, TrendingUp, Users, Plane, ShoppingBag } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { KPICard } from '@/components/advisor/KPICard';
import { SalesChart } from '@/components/admin/SalesChart';
import { TopDestinationsChart } from '@/components/admin/TopDestinationsChart';
import { AdvisorsLeaderboard } from '@/components/admin/AdvisorsLeaderboard';
import { ADVISORS } from '@/lib/mocks/data/advisors';
import { TRIPS } from '@/lib/mocks/data/trips';
import { formatCOP } from '@/lib/utils/currency';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ totalSales: 0, totalBookings: 0, activeTrips: 0, advisors: 0 });

  useEffect(() => {
    const totalSales = ADVISORS.reduce((acc, a) => acc + a.stats.salesThisMonth, 0);
    setStats({
      totalSales,
      totalBookings: 247,
      activeTrips: TRIPS.filter(t => t.isActive).length,
      advisors: ADVISORS.filter(a => a.status !== 'offline').length,
    });
  }, []);

  return (
    <div className="p-6 md:p-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold">Dashboard</h1>
          <p className="mt-1 text-muted-foreground">Vista general de la operación.</p>
        </div>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard label="Ventas mes" value={formatCOP(stats.totalSales)} delta={22.4} icon={<DollarSign className="h-5 w-5" />} />
        <KPICard label="Reservas" value={stats.totalBookings} delta={14.2} icon={<ShoppingBag className="h-5 w-5" />} />
        <KPICard label="Tours activos" value={stats.activeTrips} delta={5.0} icon={<Plane className="h-5 w-5" />} />
        <KPICard label="Asesores online" value={`${stats.advisors}/${ADVISORS.length}`} icon={<Users className="h-5 w-5" />} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h2 className="mb-1 font-semibold">Ventas últimos 6 meses</h2>
          <p className="mb-4 text-xs text-muted-foreground">Tendencia mes a mes</p>
          <SalesChart />
        </Card>

        <Card className="p-6">
          <h2 className="mb-1 font-semibold">Top 5 destinos</h2>
          <p className="mb-4 text-xs text-muted-foreground">Por número de reservas</p>
          <TopDestinationsChart />
        </Card>
      </div>

      <Card className="mt-6 p-6">
        <h2 className="mb-1 inline-flex items-center gap-2 font-semibold">
          <TrendingUp className="h-5 w-5" /> Ranking de asesores
        </h2>
        <p className="mb-4 text-xs text-muted-foreground">Performance del mes en curso</p>
        <AdvisorsLeaderboard />
      </Card>
    </div>
  );
}
