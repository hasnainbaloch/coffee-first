# coffee

Mobile coffee ecommerce app — Expo + React Native. UI-first, scroll-driven product showcase (no tabs). Backend lives in a separate sibling app (TBD). AI and AR features planned post-MVP.

## Stack

| Concern | Choice |
| --- | --- |
| Package manager | **bun** |
| Runtime | Expo SDK 54 · React Native 0.81 · React 19 |
| Navigation | Expo Router 6 (file-based, no tabs — `app/index.tsx` is the root) |
| Styling | **Tamagui** v2 (`YStack`/`XStack`/`Text`/`Button`/`Sheet` + token-based themes) |
| Icons | `lucide-react-native` |
| Animation | **Reanimated 4** (`useAnimatedScrollHandler` + `interpolate` drives parallax) |
| Lists | `@shopify/flash-list` v2 (available for Sheet content) |
| Gradients | `expo-linear-gradient` |
| Images | `expo-image` |
| Client state | **Zustand** (cart, with AsyncStorage persistence) |
| Server state | **TanStack Query** (wraps mock fetchers — swap for real client later) |
| Lint / format | ESLint (expo config) · Prettier |
| Language | TypeScript strict (+ `noUncheckedIndexedAccess`) |

## Getting started

```bash
bun install
bun run ios       # or: bun run android, bun run web
```

## UX architecture

The app **does not use tabs**. The root is a vertically paged scroll showcase, modeled after FIKA Coffee:

- **Page 0** — Brand splash (`coffee.` wordmark over a hero image, dark warm gradient).
- **Pages 1..N** — One product per page. Each page has a roast-tinted background gradient, a floating circular product image, name, origin, price, and an "Add to cart" CTA.
- **Floating top-right** — Cart icon with item count badge → opens `/cart` as a modal sheet.
- **Floating bottom-right** — "Menu →" → opens a Tamagui `Sheet` with search and the full catalog list.
- **Right edge** — Page indicator dots animate as you scroll.

Animations driven by a single `scrollY = useSharedValue(0)` and `useAnimatedScrollHandler`:

- Product image: parallax translateY + scale (smaller when off-screen, full at center).
- Title/price: opacity fade and slide-up as the page becomes active.
- Page indicator dots: scale and opacity per-page based on scroll position.

Tapping a product image pushes `/product/[id]` for the deep detail view (description, tasting notes, brew methods, quantity).

## Project layout

```text
coffee/
├── tamagui.config.ts          # Tamagui config (exports both `config` const and default)
├── babel.config.js            # @tamagui/babel-plugin
├── app/
│   ├── _layout.tsx            # GestureHandler + SafeArea + Tamagui + Query providers + Stack
│   ├── index.tsx              # Paged showcase (Animated.FlatList, pagingEnabled)
│   ├── cart.tsx               # Modal cart screen
│   └── product/[id].tsx       # Deep product detail
├── src/
│   ├── types/index.ts         # Product, CartItem, Roast, BrewMethod
│   ├── mocks/products.ts      # Coffee seed data
│   ├── api/                   # mockFetch + list/featured/detail/search + query keys
│   ├── store/cart.ts          # Zustand + AsyncStorage cart
│   ├── hooks/use-cart-items.ts# Hydrates cart entries via Query
│   └── components/
│       ├── brand-splash.tsx   # Page 0 hero (parallax)
│       ├── product-page.tsx   # Per-product page (parallax + roast-tinted gradient)
│       ├── page-indicator.tsx # Right-edge animated dots
│       ├── menu-sheet.tsx     # Bottom sheet w/ search + catalog
│       ├── price.tsx
│       ├── badge.tsx
│       └── quantity-stepper.tsx
└── assets/
```

## Conventions

- **Imports**: `@/foo` resolves to `src/foo` via `tsconfig.json` paths.
- **Styling**: Tamagui primitives + tokens (`$4`, `$color`, `$color10`, `$borderColor`). Avoid inline hex except for fixed brand-paint moments (the warm gradients on product pages, the floating cart pill).
- **Shorthand props**: project uses the legacy shorthands (`ai`/`jc`/`br`/`bg`/`tt`/`ta`/`col`/`ov`/`als`/`f`/`fd`/`pos`). The v5 config shorthand set is slimmer; don't mix.
- **State split**: TanStack Query owns server-shaped data (mock today). Zustand owns purely client state (cart).
- **API shape**: mock fetchers in `src/api/` are async and can throw — swapping in a real backend later means changing only the function bodies.
- **Button text color**: Tamagui Button doesn't accept `color` directly. Wrap the label in `<Text col="…">`.
- **Icons**: import from `lucide-react-native`, not `@tamagui/lucide-icons` (the Tamagui wrapper is version-pinned to an older core and causes duplicate-context errors at runtime).

## Scripts

```bash
bun run start     # expo start
bun run ios       # iOS simulator
bun run android   # Android emulator
bun run web       # Web build
bun run lint      # expo lint
bunx tsc --noEmit # Type-check
bunx prettier --write .
```

## What's intentionally not here yet

- Real authentication
- Backend / real network layer (separate app, TBD)
- Payments
- Push notifications
- AI recommendation engine
- AR try-on / cup visualization
