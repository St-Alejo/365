import Link from 'next/link';
import { Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-blue-50 to-brand-yellow-50 p-4 dark:from-brand-blue-900/30 dark:to-brand-yellow-900/10">
      <div className="text-center">
        <div className="mx-auto mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-brand-yellow-500 text-slate-950 shadow-lg">
          <Compass className="h-10 w-10" />
        </div>
        <h1 className="font-display text-5xl font-bold">404</h1>
        <p className="mt-2 text-xl text-muted-foreground">Esta ruta no está en el mapa.</p>
        <Button asChild className="mt-6">
          <Link href="/">Volver al inicio</Link>
        </Button>
      </div>
    </div>
  );
}
