# PetPort — App & Business Brief (for Claude)

This is a context document for an AI coding assistant (Claude) picking up work on this
repository. Read this before making UI changes. It explains what the product is, who it's
for, how the codebase is built, and what's already in place — so you can make informed,
consistent design decisions instead of guessing.

## 1. What this app is

**PetPort** is a mobile-first, all-in-one pet care app aimed at pet owners in **Amman,
Jordan** (addresses, phone formats, and pricing in the mock data are all Jordanian —
JOD currency, local street names like Wasfi Al-Tall St, 7th Circle Zahran St, Swefieh).

It's a "super-app for pet owners" pulling together things that are normally scattered
across separate apps/services:

- **Pet profiles** — track multiple pets (species, breed, age, weight trend, activity/step
  count) in one household account.
- **Health & care** — vet appointment booking, medical history (vaccinations, medications,
  conditions, allergies, past visits), reminders for medication/grooming/walks.
- **Grooming marketplace** — browse nearby grooming salons, see ratings/hours/services/photos,
  book appointments, call directly.
- **Vet marketplace** — browse nearby vet clinics with open/closed status, ratings, call/book.
- **Calendar** — unified daily/list/month view of every upcoming appointment and reminder
  across all pets.
- **Store** — e-commerce for pet food, toys, and care products, with categories, cart,
  "order again" for repeat purchases, deals/promotions, and a lightweight recommendation
  section.
- **Premium membership** — there's a "Premium Member" status surfaced in Settings (implies
  a future subscription/monetization tier — e.g. priority booking, delivery perks, discounts).
- **Account & settings** — notification preferences, privacy, help, pet management, log out.

**Business model implication**: this looks like it monetizes through (a) a store/marketplace
commission or direct sales, (b) a premium subscription tier, and (c) possibly
referral/booking fees from partner vets and grooming salons. Keep that in mind when
enhancing UI — e.g. the store and booking flows are probably the highest-value surfaces to
make feel trustworthy and frictionless.

**Target user**: a pet owner (likely urban, middle/upper income given "Premium Member" and
delivery fees) who owns 1–3 pets and wants one place to manage their care, health records,
and supplies instead of juggling vet apps, grooming bookings, and separate shopping apps.

## 2. Current project status

This is a **front-end-only clickable prototype** — there is no backend, no real
authentication, no real payments. All data is mocked (`src/data/mockData.js`). It exists to
validate the UI/UX and flows, most likely for stakeholder review or as a spec for a future
production build.

Login/Sign Up screens have **no real auth** — submitting either form just navigates to
`/home`. The "Login" button even works with empty fields (intentionally, for frictionless
demo access). Treat any "business logic" you see as presentational only.

### Known gaps (not yet built — don't assume they exist)
- No real Checkout/payment flow (Cart has a "Checkout" button that doesn't do anything yet)
- No order tracking/order history beyond "Last Order" / "Order Again" on the Dashboard
- No Add/Edit Pet flow (the "+" buttons next to pet avatars are decorative)
- No Emergency Help / urgent-care flow
- No Arabic/RTL localization (currently English-only, LTR) despite the Jordanian market
- No real notifications, push, or backend of any kind

If the user asks you to build one of these, treat it as new scope, not a bug fix.

## 3. Tech stack

- **React 19** + **Vite 8** (`npm run dev`, `npm run build`, `npm run preview`)
- **Tailwind CSS v4** — note: config lives entirely in `src/index.css` via an `@theme` block
  (no `tailwind.config.js`). All custom colors, shadows, and gradients are CSS custom
  properties defined there (`--color-*`, `--shadow-*`, `--gradient-*`), consumed by Tailwind
  utility classes like `bg-primary`, `shadow-card`, `text-ink`.
- **React Router v7** with `HashRouter` (so it works as a static artifact/export, routes look
  like `#/home`, `#/store`, etc.)
- **oxlint** for linting (`npm run lint`)
- No test framework is set up. No TypeScript (plain `.jsx`).
- Font: **Poppins** (400/500/600/700), loaded via Google Fonts `@import` in `index.css`.
- The whole app renders inside a fixed **390×844 phone-frame mockup** (`PhoneFrame.jsx`) —
  it is not a responsive web layout, it's a single mobile viewport.

### Project structure
```
src/
  components/      shared chrome: StatusBar, BottomNav, HomeIndicator, PhoneFrame,
                    Screen (page wrapper), ScreenHeader (title+back), Icons.jsx (all SVG icons)
  context/          AppState.jsx — tiny React context for selected pet id + cart contents
  data/mockData.js  all mock data (pets, appointments, vets, salons, products, medical history)
  screens/
    onboarding/     Onboarding1-3 + shared OnboardingLayout + illustrations.jsx
    auth/           Login, SignUp, AuthInput (shared input component)
    calendar/       CalendarDaily, CalendarList, CalendarMonth + shared CalendarChrome
    care/           CareOverview, CareVet, CareGrooming, CareUpcomingAppointments,
                    AppointmentCard, ProviderCard, CareTabs (shared pieces)
    grooming/       NearbySalons, SalonDetails, SalonPhotos
    profile/        PetDashboard, MedicalHistory
    store/          StoreHome, AllCategories, ItemDetails, Cart, ProductCard
    Dashboard.jsx    (the Home tab)
    Settings.jsx
```

## 4. Full screen inventory / navigation map

Bottom tab bar (5 tabs, visible on all main screens): **Home · Calendar · Care · Store ·
Profile**. Settings is reached from Profile/Dashboard, not a tab itself.

| Route | Screen | Purpose |
|---|---|---|
| `/`, `/onboarding` | Onboarding 1 | First-run intro (illustrated) |
| `/onboarding/2` | Onboarding 2 | Second intro slide |
| `/onboarding/3` | Onboarding 3 | Third slide → "Get Started" (Sign Up) / "Login" |
| `/login` | Login | Email/password (no real auth, built to match app's own design system — no Figma source exists for this flow) |
| `/signup` | Sign Up | Name/email/password/confirm (same caveat) |
| `/home` | Dashboard | Greeting, pet avatar switcher, next appointment hero card, today's reminders, last order, daily activity |
| `/calendar` | Calendar (daily) | Day timeline of appointments/reminders |
| `/calendar/list` | Calendar (list) | Flat list view with type/pet filters |
| `/calendar/month` | Calendar (month) | Month grid view |
| `/care` | Care Overview | Tabs (Overview/Vet/Grooming), upcoming appointments, appointment history |
| `/care/vet` | Care — Vet | Vet-specific view within Care tabs |
| `/care/grooming` | Care — Grooming | Grooming-specific view within Care tabs |
| `/care/upcoming` | Upcoming Appointments | Full filterable list of all upcoming appointments |
| `/grooming/salons` | Nearby Salons | List of grooming salons w/ ratings, distance-style cards |
| `/grooming/salons/:id` | Salon Details | Full salon profile: services, pricing, hours, about, book/call |
| `/grooming/salons/:id/photos` | Salon Photos | Photo gallery grid for a salon |
| `/profile/:petId` | Pet Dashboard | Per-pet profile: basic info, activity ring, weight chart, reminders, medical history link |
| `/profile/:petId/medical` | Medical History | Conditions, allergies, vaccination records, medications, past visits |
| `/store` | Store Home | Search, categories, order-again, today's deals, recommended products |
| `/store/categories` | All Categories | Full product grid, filterable by category |
| `/store/item/:id` | Item Details | Product detail, quantity picker, add to cart |
| `/cart` | Cart | Cart line items, order summary (delivery fee/subtotal/total), checkout button |
| `/settings` | Settings | Profile card (w/ Premium Member status), pet list, notification toggles, account settings, log out |

## 5. Design system (current state)

All tokens live in `src/index.css` under `@theme`. **Do not hardcode colors in components —
always use the existing tokens or add new ones to this block.**

- **Brand color**: purple `--color-primary: #999AFF` (soft, friendly, not overly saturated).
  `--color-primary-dark: #7A7BE8` and `--color-primary-soft: #D4C9FF` exist for
  depth/secondary use. This purple is the one constant the app's owner has repeatedly asked
  to preserve across redesign passes — **treat it as a hard constraint unless told
  otherwise.**
- **Surfaces**: warm ivory/cream background (`--color-surface: #FAF7F1`,
  `--color-surface-alt: #F2EADD`) rather than cool gray — this was a deliberate recent
  choice to read as more "editorial/boutique" and less "generic SaaS gray." Cards use
  `--color-card: #FAFAFF`, an almost-white with a *very* faint purple undertone (one of the
  owner's explicit, specific asks — "white, one degree toward purple").
- **Text**: `--color-ink: #353A40` (body/headings), `--color-muted: #ADADAD` (secondary).
- **Semantic/status**: `--color-danger`, `--color-success`.
- **Category accents** (added to differentiate appointment/reminder types instead of
  everything being flat purple): `--color-accent-blue` (vet/health), `--color-accent-pink`
  (grooming), `--color-accent-amber` (other/walks) — each with a `-tint` rgba variant for
  soft icon-badge backgrounds.
- **Gold accent** (`--color-gold`, `--color-gold-soft`, `--color-gold-tint`): used sparingly
  for "premium"/special-status elements (e.g. "Premium Member" label, "Limited Offer" tag).
  **Important style note from the owner**: a filled/glossy gold badge or a shiny gradient
  button was explicitly rejected as looking "cheap." The current treatment is intentionally
  understated — small-caps tracked text labels and thin outlined tags, not filled chips.
  Favor restraint over "shiny = luxury" styling.
- **Shadows**: currently **disabled app-wide** (`--shadow-card: none`, `--shadow-button:
  none`) per explicit owner request — cards get definition from a near-invisible hairline
  border (`border border-black/[0.045]`) instead of elevation shadows. Floating action
  buttons (calendar "+" button) are the one exception and still use Tailwind's default
  `shadow-lg` for a literal "floating above content" cue.
- **Card shape**: `rounded-xl` (upgraded from a flatter `rounded-lg` during a polish pass).
- **One subtle gradient survives**: `--gradient-primary` (purple → purple-dark, 135deg) is
  used *only* on the pet-avatar "story ring" selector (Dashboard, Pet Dashboard) — it reads
  as a tasteful accent there, unlike the gradient CTA buttons which were tried and reverted.
- **Typography**: Poppins only, weights 400/500/600/700. `h1` elements get a touch of
  negative letter-spacing globally (`-0.01em`) for a slightly tighter, more considered feel.
  No serif/display font has been introduced — the owner has asked to keep "the fonts" as-is
  across multiple redesign rounds.
- **Icons**: simple stroke-based SVGs in `src/components/Icons.jsx`, consistent
  `strokeWidth: 1.8`, rounded caps/joins. Check this file before adding a new icon — it
  likely already exists (currently ~38 icons covering nav, status, pet-care concepts, store,
  auth).

### Design history / what NOT to repeat
This prototype has been through several rounds of visual polish already. For context on
what was tried and explicitly rejected, so you don't repeat the same missteps:
1. A pass that added strong drop shadows to every card — kept briefly, then the owner asked
   to **remove all shadows** entirely (see `--shadow-card: none` above).
2. A pass that added shiny diagonal gradients to every primary button plus a glossy inset
   highlight, and filled gold-gradient "Premium"/"Limited Offer" badges — the owner reacted
   very negatively ("what the f*** luxury is that"), calling it cheap-looking. This was
   reverted. **Lesson**: for this product, "premium/luxury" reads through restraint, warm
   neutral tones, generous spacing, and quiet typographic treatment — *not* gradients, gloss,
   or loud filled badges. When in doubt, lean editorial/boutique rather than flashy.
3. Multiple rounds of "true-up" work matched specific screens pixel-for-pixel against real
   Figma designs (see below) — most screens are faithful to a real design file, a few
   (Login/Sign Up specifically) were designed from scratch using the app's own design system
   because no Figma source exists for them.

## 6. Figma source

The original Figma file (key `bMOAlpoNVYuoBe2cP5fYwR`, "Pet App") has been **inaccessible**
for most of this project's history — the connected Figma accounts either lack permission on
that exact file, or have exhausted their MCP tool-call quota on the Starter plan. Most of
the real design-fidelity work was instead done against a different, accessible file
(`Dxr5Ajr1A5uk1cgQDI6iEJ`, "New Designs" → "Pet App" page) which contains the equivalent 21
screens under different node IDs. If you have working Figma MCP access, it's worth checking
both file keys before assuming a design doesn't exist — and worth re-checking whether the
original file's access/quota situation has changed.

Onboarding illustrations are real downloaded Figma assets (layered SVGs, see
`src/assets/illustrations/`), not placeholders — composed via absolutely-positioned `<img>`
layers with precise `inset` percentages matching the original Figma layout. If you touch
these, preserve the layered composition, don't flatten them into one image.

## 7. Instructions for your work

You're being asked to **edit and enhance the UI as much as you reasonably can**, using the
context above. Some ground rules learned the hard way in this project:

1. **Purple stays the brand color.** You can introduce secondary/accent colors (as has
   already been done for category differentiation), but purple should remain the dominant,
   recognizable brand hue.
2. **Don't change the font family.** Weight/size/spacing adjustments for hierarchy are fine;
   swapping Poppins for something else is not, unless explicitly asked.
3. **Favor restraint over decoration.** This owner has twice now reacted badly to
   "shiny/loud" styling (heavy shadows, gradient buttons, filled gold badges). When you want
   to signal quality or premium-ness, reach for spacing, alignment, subtle color, and
   typographic confidence before reaching for gradients or gloss effects.
4. **Preserve the information architecture** unless asked to restructure it — this is a
   fairly complete, coherent flow already (see the route table above). UI enhancement should
   generally mean *refining how screens look*, not changing what's on them or how they're
   reached, unless that's explicitly part of the ask.
5. **Keep it buildable as a static artifact.** `HashRouter` and no backend calls are
   intentional — this prototype gets bundled into a single self-contained HTML file for
   sharing/preview. Don't introduce anything that requires a server (real API calls, env
   vars, server-side routing).
6. **Verify your work.** The established workflow for this repo is: `npm run build` →
   `npm run lint` (oxlint — should stay clean aside from one pre-existing benign fast-refresh
   warning in `AppState.jsx`) → a quick Playwright screenshot pass on the screens you
   touched (viewport 390×844, `deviceScaleFactor: 2`) to visually confirm the change and
   check for console errors, before considering the work done.
7. **Ask before guessing on subjective taste calls.** "Make it more X" is inherently
   ambiguous (this project has direct evidence of that — an earlier "make it fancy and
   luxury" request got a styling pass that was flatly rejected). When a request is about
   look-and-feel rather than a concrete bug/feature, it's worth getting a quick steer on
   reference style/direction before doing a sweeping pass across every screen.

---
*This document was generated by reviewing the full codebase, mock data, and design-decision
history of this project. It reflects the state of the repo as of the `claude/pet-care-app-
prototype-wv5ufc` branch; re-generate or update it if the app changes significantly.*
