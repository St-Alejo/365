'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard, Plane, Tag, Users, ShoppingBag,
  Sparkles, Settings, LogOut,
} from 'lucide-react';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/use-auth';
import { cn } from '@/lib/utils/cn';

const LINKS = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/viajes', label: 'Viajes', icon: Plane },
  { href: '/admin/promociones', label: 'Promociones', icon: Tag },
  { href: '/admin/asesores', label: 'Asesores', icon: Users },
  { href: '/admin/ventas', label: 'Ventas', icon: ShoppingBag },
  { href: '/admin/ia-insights', label: 'IA Insights', icon: Sparkles },
  { href: '/admin/configuracion', label: 'Configuración', icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const user = useAuth(s => s.user);
  const logout = useAuth(s => s.logout);
  const router = useRouter();

  return (
    <aside className="sticky top-0 hidden h-screen w-64 flex-col border-r bg-gradient-to-b from-brand-blue-900 to-slate-950 text-white md:flex">
      <div className="border-b border-white/10 p-4">
        <Logo compact={false} className="[&_span:not(:first-child)>span]:text-white/80 [&_span:not(:first-child)>span:first-child]:text-brand-yellow-400" />
        <Badge variant="secondary" className="mt-2 bg-brand-yellow-500/20 text-brand-yellow-300">Panel admin</Badge>
      </div>

      {user && (
        <div className="border-b border-white/10 p-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9">
              <AvatarImage src={user.avatarUrl} alt={user.name} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{user.name}</p>
              <p className="text-xs text-white/60">Administrador</p>
            </div>
          </div>
        </div>
      )}

      <nav className="flex-1 space-y-0.5 p-2">
        {LINKS.map(l => {
          const active = l.exact ? pathname === l.href : pathname?.startsWith(l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                'flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors',
                active
                  ? 'bg-brand-yellow-500 text-slate-950 font-semibold'
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
              )}
            >
              <l.icon className="h-4 w-4" />
              {l.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-3">
        <Button
          variant="ghost"
          className="w-full justify-start gap-2 text-white/70 hover:bg-white/5 hover:text-white"
          onClick={() => {
            logout();
            router.push('/login');
          }}
        >
          <LogOut className="h-4 w-4" /> Salir
        </Button>
      </div>
    </aside>
  );
}
