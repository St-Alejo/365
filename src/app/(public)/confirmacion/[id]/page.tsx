import Link from 'next/link';
import { CheckCircle2, Mail, MessageCircle, Plane } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function ConfirmationPage({ params }: { params: { id: string } }) {
  return (
    <div className="container py-12">
      <Card className="mx-auto max-w-2xl overflow-hidden">
        <div className="relative bg-gradient-to-br from-emerald-50 to-brand-yellow-50 p-10 text-center dark:from-emerald-950/30 dark:to-brand-yellow-950/20">
          <div className="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_30%_30%,rgba(245,180,0,0.1),transparent_60%)]" />
          <div className="mx-auto mb-4 inline-flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30">
            <CheckCircle2 className="h-12 w-12" strokeWidth={2.5} />
          </div>
          <h1 className="font-display text-3xl font-bold md:text-4xl">¡Tu viaje está confirmado!</h1>
          <p className="mt-2 text-muted-foreground">Te enviamos los detalles a tu correo electrónico.</p>
          <Badge variant="outline" className="mt-4 px-3 py-1 text-sm">Reserva #{params.id}</Badge>
        </div>

        <div className="space-y-6 p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="bg-muted/30 p-4">
              <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-blue-100 text-brand-blue-700 dark:bg-brand-blue-900/30">
                <Mail className="h-5 w-5" />
              </div>
              <h3 className="font-semibold">Email enviado</h3>
              <p className="text-xs text-muted-foreground">Revisa tu bandeja con el voucher de viaje.</p>
            </Card>
            <Card className="bg-muted/30 p-4">
              <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30">
                <MessageCircle className="h-5 w-5" />
              </div>
              <h3 className="font-semibold">WhatsApp activo</h3>
              <p className="text-xs text-muted-foreground">Un asesor te contactará por WhatsApp 24-48h antes.</p>
            </Card>
          </div>

          <div className="rounded-xl border border-dashed p-5">
            <h3 className="mb-2 inline-flex items-center gap-2 font-semibold">
              <Plane className="h-5 w-5 text-brand-yellow-600" /> ¿Qué sigue?
            </h3>
            <ol className="ml-1 list-inside list-decimal space-y-1 text-sm text-muted-foreground">
              <li>Recibirás los vouchers electrónicos en las próximas 24 horas.</li>
              <li>Te enviaremos recordatorios y check-in la semana de tu viaje.</li>
              <li>Tu asesor asignado te llamará para coordinar últimos detalles.</li>
            </ol>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link href="/tours">Explorar más viajes</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/">Ir al inicio</Link>
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
