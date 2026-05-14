'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Check, ChevronLeft, CreditCard, Loader2, ShieldCheck } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/hooks/use-cart';
import { useToast } from '@/hooks/use-toast';
import { createPaymentIntent } from '@/lib/api/payments';
import { formatCOP } from '@/lib/utils/currency';
import { cn } from '@/lib/utils/cn';

const customerSchema = z.object({
  name: z.string().min(3, 'Mínimo 3 caracteres'),
  email: z.string().email('Email inválido'),
  phone: z.string().min(7, 'Teléfono inválido'),
  document: z.string().min(5, 'Documento inválido'),
});

type CustomerData = z.infer<typeof customerSchema>;

const PAYMENT_METHODS: { value: 'pse' | 'card' | 'nequi' | 'daviplata'; label: string; sublabel: string }[] = [
  { value: 'pse', label: 'PSE', sublabel: 'Débito bancario' },
  { value: 'card', label: 'Tarjeta de crédito', sublabel: 'Visa, MasterCard, Amex' },
  { value: 'nequi', label: 'Nequi', sublabel: 'Pago móvil' },
  { value: 'daviplata', label: 'Daviplata', sublabel: 'Pago móvil' },
];

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCart(s => s.items);
  const total = useCart(s => s.total());
  const clear = useCart(s => s.clear);
  const { toast } = useToast();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [customerData, setCustomerData] = useState<CustomerData | null>(null);
  const [method, setMethod] = useState<typeof PAYMENT_METHODS[number]['value']>('pse');
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<CustomerData>({
    resolver: zodResolver(customerSchema),
    defaultValues: { name: '', email: '', phone: '', document: '' },
  });

  if (items.length === 0 && step !== 3) {
    if (typeof window !== 'undefined') router.push('/carrito');
    return null;
  }

  const submitStep1 = (data: CustomerData) => {
    setCustomerData(data);
    setStep(2);
  };

  const submitPayment = async () => {
    setSubmitting(true);
    try {
      const bookingId = `bk-${Date.now()}`;
      await createPaymentIntent(bookingId, method);
      clear();
      toast({ title: '¡Pago exitoso!', description: 'Tu reserva ha sido confirmada.' });
      router.push(`/confirmacion/${bookingId}`);
    } catch (e) {
      toast({ title: 'Error procesando el pago', description: String(e), variant: 'destructive' });
      setSubmitting(false);
    }
  };

  return (
    <div className="container max-w-5xl py-10">
      {/* Stepper */}
      <div className="mb-10 flex items-center justify-center gap-2 md:gap-6">
        {[
          { n: 1, label: 'Datos del viajero' },
          { n: 2, label: 'Pago' },
          { n: 3, label: 'Confirmación' },
        ].map((s, i, arr) => (
          <div key={s.n} className="flex items-center gap-2">
            <div
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-full border-2 font-semibold text-sm transition-colors',
                step >= (s.n as 1 | 2 | 3)
                  ? 'border-brand-yellow-500 bg-brand-yellow-500 text-slate-950'
                  : 'border-muted text-muted-foreground'
              )}
            >
              {step > (s.n as 1 | 2 | 3) ? <Check className="h-4 w-4" /> : s.n}
            </div>
            <span className={cn('hidden text-sm font-medium md:inline', step >= (s.n as 1 | 2 | 3) ? 'text-foreground' : 'text-muted-foreground')}>
              {s.label}
            </span>
            {i < arr.length - 1 && <div className="h-px w-8 bg-border md:w-12" />}
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div>
          {step === 1 && (
            <Card className="p-6">
              <h2 className="mb-1 font-display text-xl font-semibold">Datos del viajero principal</h2>
              <p className="mb-6 text-sm text-muted-foreground">Usaremos estos datos para enviarte la confirmación.</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="name">Nombre completo</Label>
                  <Input id="name" {...form.register('name')} />
                  {form.formState.errors.name && (
                    <p className="text-xs text-rose-600">{form.formState.errors.name.message}</p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="document">Documento de identidad</Label>
                  <Input id="document" {...form.register('document')} />
                  {form.formState.errors.document && (
                    <p className="text-xs text-rose-600">{form.formState.errors.document.message}</p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" {...form.register('email')} />
                  {form.formState.errors.email && (
                    <p className="text-xs text-rose-600">{form.formState.errors.email.message}</p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input id="phone" {...form.register('phone')} placeholder="+57 ..." />
                  {form.formState.errors.phone && (
                    <p className="text-xs text-rose-600">{form.formState.errors.phone.message}</p>
                  )}
                </div>
              </div>
              <Button
                className="mt-6 w-full sm:w-auto"
                onClick={form.handleSubmit(submitStep1)}
              >
                Continuar al pago
              </Button>
            </Card>
          )}

          {step === 2 && (
            <Card className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold">Método de pago</h2>
                <Button variant="ghost" size="sm" onClick={() => setStep(1)} className="gap-1">
                  <ChevronLeft className="h-4 w-4" /> Volver
                </Button>
              </div>
              <p className="mb-6 text-sm text-muted-foreground">Procesamos pagos de forma segura con Wompi.</p>

              <div className="grid gap-3 sm:grid-cols-2">
                {PAYMENT_METHODS.map(m => (
                  <button
                    key={m.value}
                    onClick={() => setMethod(m.value)}
                    className={cn(
                      'flex items-center gap-3 rounded-lg border p-4 text-left transition-colors',
                      method === m.value ? 'border-brand-yellow-500 ring-2 ring-brand-yellow-500/30 bg-brand-yellow-50/40 dark:bg-brand-yellow-900/10' : 'hover:bg-accent'
                    )}
                  >
                    <CreditCard className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-semibold">{m.label}</p>
                      <p className="text-xs text-muted-foreground">{m.sublabel}</p>
                    </div>
                    {method === m.value && <Check className="ml-auto h-5 w-5 text-brand-yellow-600" />}
                  </button>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2 rounded-lg bg-muted/50 p-4 text-sm">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
                <p className="text-muted-foreground">
                  Tu información está protegida con cifrado bancario. No almacenamos datos de tarjetas.
                </p>
              </div>

              <Button
                className="mt-6 w-full"
                size="lg"
                onClick={submitPayment}
                disabled={submitting}
              >
                {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {submitting ? 'Procesando pago…' : `Pagar ${formatCOP(total)}`}
              </Button>
            </Card>
          )}
        </div>

        <Card className="sticky top-20 h-fit p-6">
          <h3 className="mb-4 font-semibold">Resumen de tu reserva</h3>
          <div className="space-y-3 text-sm">
            {items.map(it => (
              <div key={`${it.tripId}-${it.selectedDateId}`} className="flex justify-between gap-2">
                <span className="line-clamp-2 text-muted-foreground">
                  {it.trip.title} <Badge variant="outline" className="ml-1">×{it.travelers}</Badge>
                </span>
                <span className="shrink-0 font-medium">{formatCOP(it.subtotal)}</span>
              </div>
            ))}
          </div>
          <Separator className="my-4" />
          <div className="flex items-baseline justify-between">
            <span className="font-semibold">Total</span>
            <span className="text-2xl font-bold">{formatCOP(total)}</span>
          </div>
          {customerData && (
            <>
              <Separator className="my-4" />
              <div className="space-y-1 text-xs text-muted-foreground">
                <p className="font-semibold text-foreground">A nombre de:</p>
                <p>{customerData.name}</p>
                <p>{customerData.email}</p>
                <p>{customerData.phone}</p>
              </div>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
