'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ShoppingCart, User } from 'lucide-react';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils/cn';
import { useCart } from '@/hooks/use-cart';
import { useAuth } from '@/hooks/use-auth';

const LINKS = [
  { href: '/tours', label: 'Tours' },
  { href: '/destinos', label: 'Destinos' },
  { href: '/promociones', label: 'Promociones' },
];

export function Navbar() {
  const pathname = usePathname();
  const count = useCart(s => s.count());
  const user = useAuth(s => s.user);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70">
      <div className="container flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Logo />
          <nav className="hidden items-center gap-1 md:flex">
            {LINKS.map(l => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  'rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground',
                  pathname?.startsWith(l.href) && 'text-foreground'
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1">
          <Link href="/carrito">
            <Button variant="ghost" size="icon" aria-label="Carrito" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {count > 0 && (
                <Badge className="absolute -right-1 -top-1 h-5 w-5 justify-center rounded-full p-0 text-xs">
                  {count}
                </Badge>
              )}
            </Button>
          </Link>
          <ThemeToggle />
          {user ? (
            <Link href={user.role === 'admin' ? '/admin' : user.role === 'advisor' ? '/asesor' : '/'}>
              <Button variant="outline" size="sm" className="hidden md:inline-flex">
                <User className="mr-2 h-4 w-4" />
                {user.name.split(' ')[0]}
              </Button>
            </Link>
          ) : (
            <Link href="/login">
              <Button variant="outline" size="sm" className="hidden md:inline-flex">
                Iniciar sesión
              </Button>
            </Link>
          )}

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Menú">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle>
                  <Logo />
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-8 flex flex-col gap-1">
                {LINKS.map(l => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="rounded-md px-3 py-2 text-base font-medium hover:bg-accent"
                  >
                    {l.label}
                  </Link>
                ))}
                <Link href="/carrito" className="rounded-md px-3 py-2 text-base font-medium hover:bg-accent">
                  Carrito
                </Link>
                <Link href="/login" className="rounded-md px-3 py-2 text-base font-medium hover:bg-accent">
                  Iniciar sesión
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
