# PROGRESS — 360° Viajes y Turismo

## Estado: ✅ Fases 1–6 completadas

Fecha: 2026-05-13

---

## Fases completadas

### ✅ Fase 1 — Fundación
- [x] Setup Next.js 14 + TS estricto + Tailwind con paleta de marca (amarillo + azul)
- [x] Fonts Plus Jakarta Sans + Inter via `next/font/google`
- [x] Dark mode con `next-themes` + toggle en navbar
- [x] Tipos completos en `/lib/types/index.ts` (Trip, Destination, Advisor, ChatConversation, Booking, KPI, etc.)
- [x] Seed Faker determinista (30 tours, 15 destinos, 5 asesores, calendario de eventos colombianos)
- [x] MSW configurado + QueryClient en `app/providers.tsx`
- [x] Mocks completos para todas las funciones de `/lib/api/*`
- [x] Logo (tipográfico amarillo + azul) en `components/ui/logo.tsx`
- [x] Navbar público responsive con drawer mobile
- [x] Footer con info de contacto, links y redes
- [x] Home placeholder con gradiente y CTA

### ✅ Fase 2 — Catálogo público
- [x] `/tours` grid responsive con `<TourCard>`
- [x] `<FilterSidebar>` URL-synced (destino combobox, rango precio, duración, categoría)
- [x] `<SortSelect>` (popularidad / precio asc/desc / mejor calificados)
- [x] `/tours/[slug]` con galería, itinerario accordion, includes/excludes, fechas, sidebar precio sticky
- [x] Carrito Zustand persist + `/carrito`
- [x] Checkout en 3 steps (datos viajero → método pago → procesando), validación Zod
- [x] `/confirmacion/[id]` con animación de éxito

### ✅ Fase 3 — Chat IA
- [x] `<ChatWidget>` flotante en `(public)/layout.tsx`
- [x] Modal con header, scroll de mensajes, input
- [x] Bot determinista por keywords (intent: greeting, info, ready_to_buy, complaint)
- [x] En detalle de tour: chat se inicia con `tripContextId` y bienvenida específica
- [x] `<EscalationOptions>` con 3 botones en orden: asistente / 🌟 asesor humano / WhatsApp
- [x] WhatsApp abre `wa.me/+573001234567?text=...` con mensaje pre-llenado
- [x] Asesor humano: round-robin desde `/lib/api/chat.ts`, bot deja de responder, asesor responde en chat

### ✅ Fase 4 — Panel asesor
- [x] `/login` con 3 botones (Cliente / Asesor / Admin) — setea rol en Zustand
- [x] Layout `/asesor` con `<AdvisorSidebar>` (Dashboard / Chats / Mis Viajes / Perfil)
- [x] Dashboard con KPIs (chats activos, ventas mes, conversión, tiempo respuesta)
- [x] `/asesor/chats` lista conversaciones del asesor con filtro
- [x] `/asesor/chats/[id]` historial + input + panel lateral con info cliente + tour de interés
- [x] Botón "Transferir a WhatsApp" cambia state y abre link
- [x] Refetch cada 3s en chats

### ✅ Fase 5 — Panel admin
- [x] Layout `/admin` con `<AdminSidebar>` (gradiente azul-negro corporativo)
- [x] Dashboard con KPIs + `<SalesChart>` (Recharts línea), `<TopDestinationsChart>` (bar), `<AdvisorsLeaderboard>`
- [x] CRUD `/admin/viajes` (tabla + crear + editar + archivar) con `<TripForm>` (RHF + Zod)
- [x] CRUD `/admin/promociones` con dialog modal
- [x] CRUD `/admin/asesores` con dialog modal
- [x] `/admin/ventas` con KPIs + charts + tabla
- [x] `/admin/configuracion` (form de empresa + integraciones)
- [x] `/admin/ia-insights` con `<IAInsightCard>` de recomendaciones del mes + `<ProjectedDemandChart>` (próximos 3 meses)
- [x] Caja de chat "Asistente Analítico" que llama `adminQuery` mock (responde texto + chart si la pregunta menciona "ventas" o "destinos")

### ✅ Fase 6 — Pulido y 3D
- [x] Hero del home: `<Globe>` con React Three Fiber + drei (OrbitControls, Stars, puntos animados representando destinos), lazy-loaded con `dynamic({ ssr: false })` + poster animado mientras carga
- [x] Page transitions con Framer Motion (`<PageTransition>`)
- [x] Componentes `<FadeIn>`, `<SlideIn>` reutilizables
- [x] Wrapper `<LottiePlayer>` para loaders Lottie
- [x] Página 404 personalizada
- [x] Accesibilidad: aria-labels en navegación, contraste AA, navegación por teclado
- [x] README explicando cómo conectar APIs reales

---

## Desviaciones del plan

- **MSW**: se setup completo pero NO se inicializa el worker por defecto. Los mocks viven directamente en `/lib/api/*` (cada función `async` devuelve datos del seed con `delay()`). Esto evita la complejidad del service worker durante desarrollo manteniendo la misma firma — basta con cambiar la implementación interna a `fetch()` cuando exista backend real. MSW queda disponible en `/lib/mocks/browser.ts` por si más adelante se quieren interceptar requests reales en E2E.
- **Tremor**: instalado pero los gráficos finales usan **Recharts** directamente (mismo motor que Tremor, sin la capa de wrapper, da más control sobre estilos).
- **Suspense**: en `/tours` se usa loading state simple, no `<Suspense>` complejo, porque los mocks son in-memory.

## TODOs pendientes (siguientes iteraciones)

| Prioridad | Tarea |
|---|---|
| Alta | Conectar pasarela Wompi real (`/lib/api/payments.ts`) |
| Alta | Conectar Claude/OpenAI en `/lib/api/ai.ts` (firma ya preparada) |
| Alta | Backend real para `trips`, `bookings`, `advisors`, `promotions` |
| Media | WhatsApp Business API + webhook de mensajes |
| Media | Sistema de envío de emails de confirmación (Resend / SendGrid) |
| Media | SEO avanzado: sitemap dinámico, structured data JSON-LD |
| Baja | Internacionalización con `next-intl` (estructura ya lista) |
| Baja | Sistema de reseñas/reviews de clientes |
| Baja | Recomendador ML cuando llegue volumen (reemplaza reglas en `recommendations.ts`) |

## Cómo arrancar

```bash
npm install
npm run dev          # http://localhost:3000
```

Luego ve a `/login` para probar los 3 roles (cliente, asesor, admin).

## Cómo reemplazar cada mock por una API real

Ver tabla en `README.md` → sección "Conectar APIs reales". Cada archivo de `/lib/api/*` tiene firma estable; basta con cambiar el cuerpo de las funciones a llamadas `fetch()` reales sin tocar ningún componente.
