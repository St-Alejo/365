'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Headphones, Shield, User } from 'lucide-react';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useAuth } from '@/hooks/use-auth';
import type { UserRole } from '@/lib/types';

export default function LoginPage() {
  const router = useRouter();
  const loginAs = useAuth(s => s.loginAs);
  const loading = useAuth(s => s.loading);

  const handle = async (role: UserRole) => {
    await loginAs(role);
    if (role === 'admin') router.push('/admin');
    else if (role === 'advisor') router.push('/asesor');
    else router.push('/');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-blue-50 via-background to-brand-yellow-50 p-4 dark:from-brand-blue-900/30 dark:to-brand-yellow-900/10">
      <Card className="w-full max-w-lg">
        <CardContent className="p-8">
          <div className="mb-6 flex justify-center">
            <Logo asLink={false} />
          </div>
          <h1 className="font-display text-2xl font-bold text-center">Acceso a la plataforma</h1>
          <p className="mb-6 mt-1 text-center text-sm text-muted-foreground">
            Demo · selecciona el rol con el que quieres entrar
          </p>

          <div className="space-y-3">
            <Button
              variant="outline"
              className="h-auto w-full justify-start gap-4 p-4"
              onClick={() => handle('customer')}
              disabled={loading}
            >
              <div className="rounded-full bg-brand-blue-100 p-2 text-brand-blue-700 dark:bg-brand-blue-900/30">
                <User className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="font-semibold">Entrar como Cliente</p>
                <p className="text-xs text-muted-foreground">Explora y reserva paquetes turísticos</p>
              </div>
            </Button>

            <Button
              variant="outline"
              className="h-auto w-full justify-start gap-4 p-4"
              onClick={() => handle('advisor')}
              disabled={loading}
            >
              <div className="rounded-full bg-emerald-100 p-2 text-emerald-700 dark:bg-emerald-900/30">
                <Headphones className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="font-semibold">Entrar como Asesor</p>
                <p className="text-xs text-muted-foreground">Atiende chats y cierra ventas</p>
              </div>
            </Button>

            <Button
              variant="outline"
              className="h-auto w-full justify-start gap-4 p-4"
              onClick={() => handle('admin')}
              disabled={loading}
            >
              <div className="rounded-full bg-brand-yellow-100 p-2 text-brand-yellow-700 dark:bg-brand-yellow-900/30">
                <Shield className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="font-semibold">Entrar como Admin</p>
                <p className="text-xs text-muted-foreground">Control total + analítica con IA</p>
              </div>
            </Button>
          </div>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            <Link href="/" className="hover:underline">← Volver al inicio</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
