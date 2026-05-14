# 360° Viajes y Turismo — Plataforma Frontend

Plataforma web tipo *e-commerce* para una agencia de viajes colombiana. Vende paquetes turísticos con asistente IA conversacional, panel para asesores humanos y panel administrativo con analítica.

## Stack

- **Next.js 14** (App Router) + **TypeScript estricto**
- **TailwindCSS** + **shadcn/ui** (Radix) + **Lucide React**
- **Framer Motion** para animaciones · **Lottie React** para loaders
- **Zustand** (estado global) + **TanStack Query** (data fetching)
- **Zod** + **React Hook Form** (validación)
- **MSW** + **Faker.js** (mocks)
- **Recharts** / **Tremor** (gráficos admin)
- **React Three Fiber** + **drei** (globo 3D en hero)

## Arrancar

```bash
npm install
npm run dev   # http://localhost:3000
```

Otros comandos:

```bash
npm run build
npm run lint
npm run start
```

## Rutas

| Ruta | Descripción |
|---|---|
| `/` | Home con hero 3D, destacados, recomendaciones por temporada |
| `/tours` | Catálogo público con filtros URL-synced |
| `/tours/[slug]` | Detalle de tour, itinerario, sidebar de precio |
| `/destinos` · `/destinos/[ciudad]` | Páginas de destinos |
| `/promociones` | Promociones activas |
| `/carrito` · `/checkout` · `/confirmacion/[id]` | Flujo de compra |
| `/login` | Selector de rol simulado |
| `/asesor` | Dashboard del asesor + chats asignados |
| `/admin` | Panel administrativo con CRUDs, KPIs y asistente IA analítico |

## Estructura

```
src/
├── app/                  # rutas App Router (public, asesor, admin, login)
├── components/
│   ├── ui/               # shadcn/ui
│   ├── public/           # Navbar, Footer, Hero, TourCard, FilterSidebar...
│   ├── chat/             # ChatWidget
│   ├── advisor/          # Sidebar y KPIs del asesor
│   ├── admin/            # Sidebar admin, charts, formularios
│   ├── 3d/               # Globe (React Three Fiber)
│   └── animations/       # FadeIn, SlideIn, Lottie, PageTransition
├── lib/
│   ├── api/              # Capa de servicios (mocks hoy, fetch mañana)
│   ├── mocks/            # MSW handlers + seed Faker
│   ├── stores/           # Zustand (cart, auth, chat)
│   ├── types/            # Tipos TypeScript
│   └── utils/            # cn, currency, dates
└── hooks/                # use-cart, use-auth, use-chat, use-trips
```

## Conectar APIs reales

Toda comunicación externa pasa por `/lib/api/*`. Las firmas están congeladas — cambiar la implementación interna no rompe ningún componente.

| Archivo | Hoy (mock) | Producción |
|---|---|---|
| `trips.ts` | Lista en memoria con Faker | `GET /trips`, `POST /trips`, etc. |
| `ai.ts` | Reglas deterministas por keywords | Claude/OpenAI con system prompt |
| `chat.ts` | Conversaciones en memoria | WebSocket o polling al backend |
| `payments.ts` | Mock Wompi (siempre éxito tras 1.5s) | Wompi real con webhooks |
| `whatsapp.ts` | Solo build de link `wa.me` | WhatsApp Business API |
| `auth.ts` | Login simulado por rol | OAuth/Cognito/Auth0 |
| `recommendations.ts` | Reglas + calendario de eventos | Recomendador ML cuando llegue volumen |

## Defaults (cambiables en `lib/constants.ts`)

- Idiomas: solo español (preparado para `next-intl`)
- Dark mode: activo · toggle en navbar
- Logo: tipográfico `360°` (reemplazable en `components/ui/logo.tsx`)
- WhatsApp: `+573001234567`
- Pasarela: Wompi mock
- 30 tours · 15 destinos · 5 asesores (en `lib/mocks/data/*`)

## Notas

- Server Components por defecto. `"use client"` solo donde hay hooks o interactividad.
- Imports absolutos con `@/`.
- Cada commit cubre una sub-task de fase del plan original.
- Lighthouse: target > 90 en Performance, Accessibility, Best Practices, SEO.
