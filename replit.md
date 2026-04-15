# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Mobile**: Expo (React Native) — Manakir beauty marketplace app

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Manakir App (artifacts/mobile)

- **Purpose**: Female-only beauty marketplace for Saudi Arabia connecting women with salons and freelance beauty artists
- **Design**: Luxury-feminine boutique aesthetic with RTL Arabic-first layout, pill-shaped buttons (borderRadius: 9999), rose gold gradient CTAs, botanical decorative accents, warm illustrated empty states, soft decorated avatars
- **Colors**: Rose gold (#B76E79), warm cream (#FFF8F0), deep plum (#4A1942), charcoal (#2D2D2D), blush (#F2D1D1), dustyMauve (#7A4970), goldShimmer (#D4A574), roseMist (#F5E1E4), petalPink (#FADCE3)
- **Typography**: Tajawal Arabic font (400/500/700 weights)
- **Shared Components**: EmptyState (botanical ring decoration), GradientButton (pill-shaped gradient CTA), SoftAvatar (ring-decorated avatar)
- **Navigation**: 5 bottom tabs — Home, Search, Bookings, Wallet, Profile
- **State**: AsyncStorage for bookings and wallet persistence, React Context for shared state
- **Screens**:
  - Home/Discovery: logo + location pill, search bar, category chips, promo banner, salon listing
  - Search: full-text search across salons
  - Store Detail: hero, salon/home-visit toggle, specialists filter, grouped service list, cart bottom bar
  - Slot Builder: numbered slot cards, specialist assignment, person labels, add more, summary bar
  - Time Selection: date picker, time grid (with availability) or free-day picker, booking confirmation
  - Review & Confirm: salon info card, slot breakdown mini-cards, price breakdown, wallet balance check, confirm button
  - Booking Confirmed: animated checkmark, reference number (#MNK-...), mini summary, view details / back to home buttons
  - Order Detail: status badge (مجدول/مكتمل/ملغي), OTP check-in section with 4-digit code, full slot list, price breakdown, cancel/rate/complaint actions
  - Bookings: filter by status, clickable cards navigate to order detail
  - Wallet: centered balance gradient card, top-up/withdraw buttons, loyalty points card with conversion (1pt=1 SAR), transaction history with filter tabs (الكل|إيداع|خصم|استرداد), colored icons per type
  - Profile: avatar with camera edit, name/phone, Absher verification badge, menu items (عناويني, إعدادات الإشعارات, اللغة, عن مناكير, سياسة الإلغاء, تسجيل الخروج in red)
  - Booking Chat: header with salon name + reference, pinned collapsible booking summary (date/time/services/total), chat bubble UI (customer right/rose gold, salon left/grey, system centered/italic), text input bar with send + attachment
  - File a Complaint: linked booking card (reference/salon/date read-only), category dropdown (5 options), description textarea (500 char max), photo upload (up to 3), submit with gradient button, 24hr supervisor review note
  - Rating: per-specialist 5-star selectors (rose gold fill), optional comment per specialist, overall experience rating, submit button
- **Provider View** (accessible at /dashboard): Salon owner experience with plum-dominant headers
  - Provider Dashboard: plum gradient header with salon name, summary cards (today's bookings, monthly revenue, rating), upcoming bookings list with approve/reject for manual mode
  - Provider Bookings: full booking list with status filter tabs, booking cards with customer name, reference, visit type badges
  - Provider Booking Detail: plum header with customer info, slot breakdown, OTP entry (4-digit code input), check-in confirmation, complete service button after check-in, chat button
  - Specialist Management: specialist cards with avatar, name, services count, active/inactive toggle; detail modal with assigned services and weekly working hours; FAB to add specialist
  - Provider Settings: salon profile (name, description, edit photos), booking mode toggle (فوري/يتطلب موافقة), home visit toggle, working hours by day, service catalogue with edit/delete
  - Provider Wallet: monthly revenue card, completed services summary
- **Provider Context**: ProviderContext.tsx manages salon state — bookings with approve/reject/check-in/complete flow, specialist toggles, settings updates
- **Navigation**: Provider has its own 5-tab bottom nav (لوحة التحكم, الحجوزات, المختصات, المحفظة, الإعدادات) with plum active color

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
