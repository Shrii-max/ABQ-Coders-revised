# CircleRack — Plain Vite + React (JS) Rebuild

Full in-place replacement of the current TanStack Start (TS) codebase with a plain Vite + React SPA in JavaScript. Same UI, mock data, URL paths, and visual identity. No TypeScript anywhere.

> This replaces the current project files. TanStack Start scaffold, `tsconfig.json`, `routeTree.gen.ts`, `src/routes/**`, `src/router.tsx`, `src/server.ts`, `src/start.ts`, and `@lovable.dev/vite-tanstack-config` are removed. SSR / Lovable Cloud features are explicitly out of scope per the request.

## 1. Stack & tooling

- Vite 7 + React 19, JS only (`.js` / `.jsx`).
- `react-router-dom` v6 with `createBrowserRouter` + `RouterProvider`.
- Tailwind CSS v4 via `@tailwindcss/vite`; tokens in `src/styles.css` (palette unchanged).
- `jsconfig.json` with `@/*` → `src/*`. No `tsconfig.json`.
- shadcn/ui primitives rewritten as plain `.jsx` (no generic `forwardRef` params, no `VariantProps<>`; `cva` variants and `cn()` behavior identical).
- Deps: `react-router-dom`, `sonner`, `lucide-react`, `recharts`, `canvas-confetti`, `class-variance-authority`, `clsx`, `tailwind-merge`, radix primitives, `tailwindcss`, `@tailwindcss/vite`.

## 2. Routing map — no path collisions

AppLayout is a **pathless layout route** (no `path` field, just `element` + `children`). It groups authed pages under a shared shell but contributes nothing to the URL. `/` is owned solely by the Landing route.

```js
// src/router.jsx
createBrowserRouter([
  { path: "/",              element: <Landing /> },
  { path: "/auth",          element: <Auth /> },
  { path: "/browse",        element: <Browse /> },
  { path: "/items/:itemId", element: <ItemDetail /> },

  // Pathless layout — no `path`, so it does NOT match "/"
  {
    element: <AppLayout />,           // header + sidebar + <Outlet />
    children: [
      { path: "/dashboard",       element: <Dashboard /> },
      { path: "/add-item",        element: <AddItem /> },
      { path: "/swaps",           element: <SwapsList /> },
      { path: "/swaps/:swapId",   element: <SwapDetail /> },
      { path: "/trust/:userId",   element: <TrustProfile /> },
      { path: "/sustainability",  element: <Sustainability /> },
    ],
  },

  // Admin layout — real path prefix, own chrome
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { index: true,          element: <AdminIndex /> },
      { path: "users",        element: <AdminUsers /> },
    ],
  },

  { path: "*", element: <NotFound /> },
]);
```

Collision check:
- `/` → Landing only. AppLayout has no `path` and no `index: true`, so it never claims `/`.
- Each authed child declares its own absolute `path`; the layout just wraps them via `<Outlet />`.
- Mirrors the original TanStack `_app` pathless-layout pattern (underscore prefix = layout only, no URL segment).

## 3. File layout

```text
index.html
vite.config.js
jsconfig.json
package.json
src/
  main.jsx                # ReactDOM.createRoot + RouterProvider
  router.jsx              # route tree above
  styles.css              # tokens + tailwind
  lib/utils.js            # cn()
  hooks/use-mobile.jsx
  components/
    ui/                   # shadcn primitives (.jsx)
    layout/               # site-header, site-footer, app-sidebar, admin-sidebar
    common/  items/  trust/  swap/  sustainability/
  pages/
    landing.jsx  auth.jsx  browse.jsx  item-detail.jsx
    app-layout.jsx        # <SiteHeader variant="app"/> + <AppSidebar/> + <Outlet/>
    dashboard.jsx  add-item.jsx  swaps-list.jsx  swap-detail.jsx
    trust-profile.jsx  sustainability.jsx
    admin-layout.jsx  admin-index.jsx  admin-users.jsx
    not-found.jsx
  mocks/                  # items.js, users.js, swaps.js, sustainability.js, admin.js, communities.js, types.js (JSDoc)
  assets/                 # reuse existing generated jpgs
```

## 4. Conversion rules

- `.tsx` → `.jsx`: strip type imports, generics, `Props` interfaces, `satisfies`. Runtime unchanged.
- `.ts` mocks → `.js`: replace `interface`/`type` with JSDoc `@typedef` blocks so shapes stay documented.
- TanStack Router APIs → React Router: `Link`/`useNavigate`/`useParams`/`Outlet` from `react-router-dom`. `useRouterState({ select: s => s.location.pathname })` → `useLocation().pathname`.
- `head()` metadata from `__root.tsx` moves into `index.html` (`<title>`, meta description, OG tags, font `<link>`s for Plus Jakarta Sans + Fraunces).
- Remove: `src/routeTree.gen.ts`, `src/router.tsx`, `src/server.ts`, `src/start.ts`, `src/routes/**`, `tsconfig.json`, `@lovable.dev/vite-tanstack-config` and TanStack Start/Router deps.

## 5. Pages — parity checklist

Rebuilt exactly to the previously approved plan (no additions, no removals):

- **Landing**: hero "Swap Smarter. Waste Less." + three CTAs ("Start Swapping", "Browse Items", "List an Item"); 3-step how-it-works; feature grid; sample item carousel; impact counters; footer.
- **Auth**: Login/Signup tabs; signup includes Location/Community dropdown from mocks; stubbed social buttons.
- **Browse**: sticky filters (category, size, condition, radius, points), sort, card grid with Fair/High badge, empty state, pagination stub.
- **Item Detail**: gallery, availability badge, seller trust card, Fair Price Meter (range + confidence + collapsible rationale), condition rubric, full description block, similar items, "Swap Request" + "Redeem via Points" primary CTAs, "Message" secondary.
- **Add Item**: 4-step wizard — Photos → Title/Description/Category/Type/Size/Tags + optional Purchase Year/Original Price/invoice stub → rubric → review with mock AI audit + Fair Price Meter. Publish → toast.
- **Dashboard**: profile summary block (avatar/name/location), stat cards (points, expiring, swaps, CO₂), tabs Listings/Incoming/Outgoing/History.
- **Swap Detail**: chat thread, meetup card, handoff stepper dialog (Show QR → Scan → Waiting → Success confetti+rating / Failed retry+report).
- **Trust Profile**: avatar, trust breakdown, reviews, listings tab.
- **Sustainability**: impact stats + methodology tooltip, monthly recharts chart, leaderboard, shareable badge.
- **Admin**: flagged queue with AI reason/confidence + approve/reject, reported users with suspend/dismiss, stats header. Header on authed pages keeps persistent PointsBalance + NotificationBell.

Every interactive action calls `toast("Backend not connected")`.

## 6. Verification

- `bun install` and `bun run build` complete cleanly.
- `bun run dev` serves the SPA; every route above renders with no console errors.
- Manual check: `/` renders Landing (not AppLayout); `/dashboard`, `/add-item`, `/swaps`, `/swaps/:id`, `/trust/:id`, `/sustainability` all render inside AppLayout chrome; `/admin` + `/admin/users` render inside AdminLayout.
- Grep confirms zero `.ts`/`.tsx` files and no `tsconfig.json`.

## 7. Out of scope (unchanged)

No backend, auth, DB, AI, camera/QR libs, real uploads, payments, analytics, i18n, SSR, Lovable Cloud. All dynamic content from `src/mocks/`.
