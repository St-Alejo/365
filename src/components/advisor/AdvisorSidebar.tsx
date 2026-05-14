'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, MessageSquare, Plane, User, LogOut } from 'lucide-react';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils/cn';

const LINKS = [
  { href: '/asesor', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/asesor/chats', label: 'Chats', icon: MessageSquare },
  { href: '/asesor/viajes', label: 'Mis viajes', icon: Plane },
  { href: '/asesor/perfil', label: 'Perfil', icon: User },
];

export function AdvisorSidebar() {
  const pathname = usePathname();
  const user = useAuth(s => s.user);
  const logout = useAuth(s => s.logout);
  const router = useRouter();

  return (
    <aside className="sticky top-0 hidden h-screen w-60 flex-col border-r bg-muted/20 md:flex">
      <div className="border-b p-4">
        <Logo compact={false} />
      </div>

      {user && (
        <div className="border-b p-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9">
              <AvatarImage src={user.avatarUrl} alt={user.name} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{user.name}</p>
              <p className="text-xs text-muted-foreground">Asesor</p>
            </div>
          </div>
        </div>
      )}

      <nav className="flex-1 space-y-1 p-2">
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
                  : 'text-muted-foreground hover:bg-accent hover:text-foreground'
              )}
            >
              <l.icon className="h-4 w-4" />
              {l.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t p-3">
        <Button
          variant="ghost"
          className="w-full justify-start gap-2 text-muted-foreground"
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
