# Rewear

**See yourself in secondhand clothes before somebody else buys them.**

Rewear is an AI virtual try-on companion for people shopping secondhand — on Vinted or
anywhere else. It is an independent app: it is **not** a Vinted product, does not use
Vinted's trademarks, and never scrapes Vinted or any other marketplace. Every listing in
the app comes from a URL and/or screenshot the user pastes or shares in — nothing is
fetched automatically.

This repo is a working, fully clickable MVP built with Expo, React Native, TypeScript,
and Expo Router. It runs entirely offline with local mock data and a local "demo"
try-on renderer — no Supabase account, no paid API key, no backend required to try it.

---

## Quickstart

```bash
npm install
npx expo start
```

Then press `i` for the iOS simulator, `a` for an Android emulator, or `w` for web, or
scan the QR code with Expo Go on a physical device.

Other useful scripts:

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # eslint .
npm test            # jest (unit tests for fit estimation + comparison scoring)
npm run test:watch  # jest --watch
```

No `.env` file is required to run the app — see [Connecting a real provider](#connecting-a-real-virtual-try-on-provider)
if you want to wire one up later.

---

## What you can click through today

1. **Onboarding** — three slides explaining the product, plus an explicit consent step
   before any photo is stored, and a plain disclaimer that generated images are
   approximate and don't guarantee fit.
2. **Body Profile** — name, height, weight (optional), usual top/bottom size, fit
   preference (slim/regular/oversized), and a full-body reference photo with a
   front-photo guidance overlay.
3. **Home** — "Try a new item" call to action, recent generations, saved looks, and a
   digital closet preview.
4. **Add a Listing** — paste a URL and/or add a screenshot, classify the garment (top,
   pants, shorts, dress, jacket, shoes), enter price/brand/size/condition and optional
   measurements. The source URL is preserved for a "View original listing" link later.
5. **Try-On Studio** — shows your reference photo and the garment, lets you add closet
   items to complete the outfit, and has a "Generate Try-On" button with loading,
   success, and error states, a before/after slider, and save/share actions. Demo
   renders are always labeled **DEMO RENDER**.
6. **Digital Closet** — tops, bottoms, dresses, jackets, shoes, and accessories; add,
   edit, and remove items; filter by category; select items to save as a named outfit.
7. **Compare** — pick two or three generated looks, rate appearance and versatility,
   see listing price/size/condition, and mark a "Best Look." The comparison score is
   shown with its full breakdown and labeled as a helper, not an objective measure.
8. **Profile** — saved looks, body-profile editing, a plain-language data retention
   note, and a "Delete all my data" control that wipes everything on-device.

The app seeds five realistic secondhand listings (a Carhartt tee, Levi's jeans, a
Patagonia fleece, New Balance sneakers, and a Zara dress), a matching starter closet,
and two saved outfits, so nothing is empty on first launch.

---

## Architecture

```
app/                     Expo Router file-based routes (screens only — no business logic)
  _layout.tsx            Root stack, providers, theme
  index.tsx               Routing gate (onboarding → body profile → tabs)
  onboarding.tsx
  body-profile.tsx
  add-listing.tsx
  try-on.tsx              Try-On Studio
  generation/[id].tsx      Look detail (revisit a past generation)
  comparison/[id].tsx      Comparison detail (ratings, scores, best look)
  closet/add-item.tsx      Add/edit a closet item
  (tabs)/                  Home, Closet, Compare, Profile
  api/try-on+api.ts        Server-only route for a real try-on provider

src/
  types/                  All data models (see below) — the shared vocabulary
  theme/                  Colors, spacing, typography tokens
  components/             Reusable, presentational UI (Button, Card, GarmentImage, …)
  context/AppStateContext.tsx   App-wide state + actions, backed by the repository
  data/
    repository.ts          RewearRepository interface — the only thing screens talk to
    localRepository.ts      AsyncStorage-backed implementation (today's default)
    mockData.ts             Seed listings/garments/closet/outfits/generations
  lib/
    fitEstimate.ts          Physical fit prediction (pure function, unit tested)
    comparisonScore.ts      Transparent comparison scoring (pure function, unit tested)
    garmentVisuals.ts        Category → placeholder visuals, mock:// URI helpers
    id.ts
  services/tryOn/
    VirtualTryOnProvider.ts  The interface every provider implements
    MockTryOnProvider.ts     Local, offline demo renderer (default)
    RemoteTryOnProvider.ts   Calls the app's own /api/try-on server route
```

### Data models

`UserProfile`, `BodyProfile`, `ListingSource`, `Garment`, `ClosetItem`, `Outfit`,
`TryOnGeneration`, `FitEstimate`, and `Comparison` are all defined in `src/types/index.ts`
with doc comments. They're written to be storage-agnostic on purpose — the same shapes
work whether a record lives in AsyncStorage or in a Supabase Postgres table.

### Storage: local today, Supabase-ready by design

Every screen reads and writes data through `RewearRepository` (`src/data/repository.ts`),
never through AsyncStorage directly. `LocalRepository` is the only implementation today.
To connect Supabase later:

1. Add `@supabase/supabase-js` and create a `SupabaseRepository` implementing
   `RewearRepository` — one table per collection (`body_profiles`, `garments`,
   `closet_items`, `outfits`, `try_on_generations`, `fit_estimates`, `comparisons`),
   Supabase Storage buckets for photos, and Supabase Auth for `UserProfile`.
2. Swap the single export in `src/data/localRepository.ts` (`export const repository`)
   for whichever implementation is active — no screen or component changes needed,
   since they all depend on the `RewearRepository` interface, not a concrete class.

### Virtual try-on: provider-agnostic by design

`VirtualTryOnProvider` (`src/services/tryOn/VirtualTryOnProvider.ts`) is the only
interface the UI talks to:

```ts
interface VirtualTryOnProvider {
  id: string;
  displayName: string;
  isConfigured(): boolean;
  generate(request: VirtualTryOnRequest): Promise<VirtualTryOnResult>;
}
```

- **`MockTryOnProvider`** (default) simulates render latency and returns a stable
  placeholder reference — no network, no key, fully offline.
- **`RemoteTryOnProvider`** calls this app's own same-origin `/api/try-on` route. It
  never holds an API key itself.
- `getVirtualTryOnProvider()` picks between them based on the public
  `EXPO_PUBLIC_TRYON_PROVIDER` flag — see below.

### Fit estimation vs. the generated image (kept strictly separate)

`estimateFit()` in `src/lib/fitEstimate.ts` never looks at the try-on image. It compares
the garment's stated measurements against the user's saved body profile (translated from
their usual size through an approximate size chart) and returns one of `likely_tight`,
`likely_regular`, `likely_loose`, or `insufficient_information`, always with a
plain-language reason. The UI always pairs this with copy stating it's an estimate, not a
guarantee — the generated image is never presented as proof of fit.

### Comparison scoring (transparent, not objective)

`computeComparisonScores()` in `src/lib/comparisonScore.ts` blends, for the items being
compared together: the user's own appearance and versatility ratings, listing price
relative to the other items in that same comparison, and fit-estimate confidence. It
returns a 0–100 score plus its full breakdown so the UI can show its work, and the UI
always labels it as a helper rather than an objective measure of quality.

---

## Connecting a real virtual try-on provider

The app works with **zero configuration**. To connect a real image-generation provider:

1. Copy `.env.example` to `.env`.
2. Set `EXPO_PUBLIC_TRYON_PROVIDER=remote` — this is a public, build-time flag (not a
   secret) that just tells the client to call `/api/try-on` instead of the local mock.
3. On the server side only, set `TRYON_API_KEY` and `TRYON_API_URL` to your provider's
   credentials. These are read exclusively inside `app/api/try-on+api.ts`, which runs on
   the Expo Router API-route server — **never** in the client bundle. Any environment
   variable without the `EXPO_PUBLIC_` prefix stays server-side by Expo's own convention;
   never rename these to add that prefix.
4. If you'd rather host the real call as a **Supabase Edge Function** instead of an Expo
   API route (recommended for a production deployment, since it keeps secrets and
   scaling in one place with your database): port the body of `app/api/try-on+api.ts`
   into a Deno Edge Function with the same request/response contract, store the provider
   key with `supabase secrets set`, and point `RemoteTryOnProvider`'s `endpoint` at the
   function's URL instead of `/api/try-on`.

The safest next step is (3) as a Supabase Edge Function: it keeps the key out of both the
app bundle and this app's own server process, colocates it with the Supabase project
you'd use for auth/storage/database anyway, and lets you rotate or revoke the key
independently of an app release.

---

## Privacy & safety

- Body photos are treated as sensitive: onboarding requires explicit consent before one
  is ever stored, and the Profile screen has a one-tap "Delete all my data" control that
  removes every local record and photo reference.
- Rewear never performs face recognition or identity analysis, and never infers race,
  health, attractiveness, or other sensitive traits from a photo.
- Images are never used to train a model by default.
- The local prototype keeps everything on-device. Nothing is uploaded anywhere unless
  you explicitly connect a real provider as described above — and even then, only the
  reference photo and garment image needed for that one render are sent to your chosen
  provider through your own server route.

---

## What's mocked vs. real right now

| Area | Status |
| --- | --- |
| Auth / user accounts | Mocked (a local `UserProfile` is created automatically) |
| Database / storage | Local (AsyncStorage) via `RewearRepository`; Supabase-ready interface |
| Virtual try-on image | **Mocked** by default (stylized placeholder, clearly labeled "DEMO RENDER"); real provider pluggable via `RemoteTryOnProvider` + server route |
| Listing data | User-entered only; no scraping, no fetching of pasted URLs |
| Fit estimate | Real logic, running on real (user-entered) measurements — not mocked |
| Comparison score | Real logic — not mocked |
| Garment/person photography | Placeholder illustrations for seed data and mock renders; real photos render normally once picked from the device |

---

## Testing

```bash
npm test
```

Unit tests cover the two purely-logical modules called out in the brief:

- `src/lib/__tests__/fitEstimate.test.ts` — insufficient-information cases, tight/regular/
  loose classification, and how fit preference shifts the verdict boundary.
- `src/lib/__tests__/comparisonScore.test.ts` — relative price scoring, fit-confidence
  weighting, neutral handling of missing/equal prices, and score bounds.

`npm run typecheck` and `npm run lint` are both clean on this codebase.
