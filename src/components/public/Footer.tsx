import Link from 'next/link';
import { Facebook, Instagram, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import { Logo } from '@/components/ui/logo';
import { COMPANY_ADDRESS, COMPANY_NAME, SUPPORT_EMAIL, SUPPORT_PHONE } from '@/lib/constants';

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground">
              Tu agencia de viajes de confianza en Colombia. Diseñamos experiencias únicas para que descubras el mundo.
            </p>
            <div className="flex gap-2">
              <Link href="#" aria-label="Facebook" className="text-muted-foreground hover:text-foreground">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" aria-label="Instagram" className="text-muted-foreground hover:text-foreground">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" aria-label="Twitter" className="text-muted-foreground hover:text-foreground">
                <Twitter className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="mb-3 font-semibold">Explora</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/tours" className="hover:text-foreground">Todos los tours</Link></li>
              <li><Link href="/destinos/cartagena" className="hover:text-foreground">Cartagena</Link></li>
              <li><Link href="/destinos/san-andres" className="hover:text-foreground">San Andrés</Link></li>
              <li><Link href="/promociones" className="hover:text-foreground">Promociones</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-semibold">Empresa</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Sobre nosotros</li>
              <li>Política de privacidad</li>
              <li>Términos y condiciones</li>
              <li>Trabaja con nosotros</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-semibold">Contacto</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{COMPANY_ADDRESS}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <span>{SUPPORT_PHONE}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <span>{SUPPORT_EMAIL}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t pt-6 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} {COMPANY_NAME}. Todos los derechos reservados.</p>
          <p>Registro Nacional de Turismo · Colombia</p>
        </div>
      </div>
    </footer>
  );
}
