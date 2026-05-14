'use client';

import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  COMPANY_NAME, COMPANY_ADDRESS, SUPPORT_EMAIL, SUPPORT_PHONE, WHATSAPP_NUMBER,
} from '@/lib/constants';

export default function AdminConfigPage() {
  return (
    <div className="p-6 md:p-10">
      <h1 className="mb-6 font-display text-3xl font-bold">Configuración</h1>
      <Card className="max-w-3xl p-6">
        <h2 className="mb-4 font-semibold">Información de la empresa</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label>Nombre</Label>
            <Input defaultValue={COMPANY_NAME} />
          </div>
          <div className="space-y-1.5">
            <Label>Email soporte</Label>
            <Input defaultValue={SUPPORT_EMAIL} />
          </div>
          <div className="space-y-1.5">
            <Label>Teléfono</Label>
            <Input defaultValue={SUPPORT_PHONE} />
          </div>
          <div className="space-y-1.5">
            <Label>WhatsApp principal</Label>
            <Input defaultValue={WHATSAPP_NUMBER} />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label>Dirección</Label>
            <Input defaultValue={COMPANY_ADDRESS} />
          </div>
        </div>

        <Separator className="my-6" />

        <h2 className="mb-4 font-semibold">Integraciones</h2>
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between rounded-md border p-3">
            <div>
              <p className="font-medium">Pasarela de pago</p>
              <p className="text-xs text-muted-foreground">Wompi · Mock activo</p>
            </div>
            <Button variant="outline" size="sm">Configurar</Button>
          </div>
          <div className="flex items-center justify-between rounded-md border p-3">
            <div>
              <p className="font-medium">WhatsApp Business API</p>
              <p className="text-xs text-muted-foreground">Pendiente de conectar</p>
            </div>
            <Button variant="outline" size="sm">Conectar</Button>
          </div>
          <div className="flex items-center justify-between rounded-md border p-3">
            <div>
              <p className="font-medium">Proveedor de IA (chatbot)</p>
              <p className="text-xs text-muted-foreground">Bot determinista local · listo para Claude/OpenAI</p>
            </div>
            <Button variant="outline" size="sm">Configurar</Button>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <Button>Guardar cambios</Button>
        </div>
      </Card>
    </div>
  );
}
