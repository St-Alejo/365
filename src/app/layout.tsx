import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { Providers } from './providers';
import { SplashScreen } from '@/components/public/SplashScreen';
import { COMPANY_NAME, COMPANY_TAGLINE } from '@/lib/constants';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  title: { default: `${COMPANY_NAME} — ${COMPANY_TAGLINE}`, template: `%s · ${COMPANY_NAME}` },
  description:
    'Agencia de viajes colombiana especializada en paquetes turísticos, vuelos, hoteles y experiencias únicas. Tu próximo viaje empieza aquí.',
  keywords: ['viajes', 'turismo', 'paquetes', 'Colombia', 'Cartagena', 'San Andrés', '360 grados'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-background font-sans antialiased">
        <Providers>
          <SplashScreen />
          {children}
        </Providers>
      </body>
    </html>
  );
}
