# PetPort rebuild plan (Expo + React Native + Supabase)

Status: draft for approval. No app code has been written yet.

## 1. Starting point

This repository contains 21 PNG exports of the Figma screens and nothing else. The React + Vite prototype is not here, so this is a new build with the screens as reference, not a port.

Three things follow from choosing Expo and React Native:

| Your brief | In this plan | Why |
|---|---|---|
| Tailwind | Kept, through Uniwind (Tailwind 4 for React Native) | Same class names |
| shadcn | React Native Reusables, a shadcn port on `@rn-primitives` | shadcn itself renders HTML and only runs in a browser |
| Supabase | Kept | Works natively from React Native |

Real shadcn is still used in one place: the small web console for clinics and staff (decision 3).

## 2. Decisions I need from you

Each has a recommendation. The last column says when the answer starts to matter; until then I can keep building.

| # | Question | Recommendation | Needed before |
|---|---|---|---|
| 1 | Is a booking instant, or a request the clinic confirms? | **Request, then confirm.** Clinics take phone and walk-in bookings that PetPort can't see, so instant booking would create clashes. A per-provider switch turns on instant booking later. | M2 |
| 2 | How does PetPort earn from appointments? | **Commission on completed bookings, invoiced monthly.** The customer pays at the clinic. No card processing for appointments at launch. | M2 |
| 3 | Who receives bookings and packs orders? | **Add a small web console** for providers and your staff. It is not in your brief, but without it bookings and orders reach nobody. | M2 |
| 4 | Does PetPort sell its own stock, or host several sellers? | **One seller (PetPort) at launch.** Multiple sellers means split carts, payouts and separate delivery per seller. | M3 |
| 5 | Which payment methods at launch? | **Cash on delivery first, then card and CliQ.** See section 8 for the gateway. | M3 |
| 6 | What does Premium unlock? | **Real-world perks only:** free delivery, a grooming discount, faster booking replies. Health records and reminders stay free. Launch it after the store and bookings have real use. | M4 |
| 7 | What should "steps today" mean? | **Replace steps with active minutes** from logged or timed walks. A phone counts the owner's steps, not the pet's. Real steps need a tracker collar. | M1 |
| 8 | Is Arabic in the first release? | **Yes.** Right-to-left layout is cheap when built in from the first screen and expensive to add later. I can draft the Arabic copy; a native speaker must review it. | M0 |
| 9 | How do people sign in? | **Apple, Google, and an emailed code.** Verify the phone number at the first booking or order, when it is actually needed. | M0 |
| 10 | Delivery areas and fees? | **Flat fee per Amman zone, free above a threshold.** I need your zones and numbers. | M3 |

**On Premium (6).** The choice of perks decides how you can charge. Apple's rules treat goods and services used outside the app differently from digital features: real-world perks can be charged through a local gateway, while digital unlocks must go through Apple's in-app purchase and its commission. Real-world perks avoid that, but memberships are a grey area, so confirm with Apple before building it.

**On delivery fees (10).** PetsJo, an existing Amman pet store app, advertises free same-day delivery. The mocks charge 0.65 JOD. PetPort's clearer advantage is booking plus a health record, which neither PetsJo's nor VETary JO's store listing offers.

### Defaults I'll use unless you object

- All prices in JOD, stored as whole fils (1 JOD = 1,000 fils), shown one way everywhere, such as `9.50 JOD`.
- All times in Asia/Amman (UTC+3 all year). Weeks start on Saturday and the weekend is Friday and Saturday.
- Browsing the store and providers works without an account. Sign-in is asked for at booking, checkout or adding a pet.
- Dogs and cats only at launch.
- No prescription medicine in the store until you have legal advice.
- Demo clinics, prices and photos are marked as demo data. Real listings need each provider's permission.

## 3. Problems in the current screens that I won't carry over

| Problem | Fix |
|---|---|
| White text on `#999AFF` has 2.49:1 contrast; 4.5:1 is the accessibility minimum. Purple text on the page background is 2.37:1. | Keep periwinkle as the brand surface, but put dark ink text on it (6.61:1). Use a deeper violet for links (7.06:1). |
| Poppins has no Arabic letters. | Use Alexandria, a similar geometric face drawn for both Latin and Arabic. |
| The cart shows items of 70 and 5 JOD, a 2.50 subtotal and a 14.00 total. | Totals are calculated by the server only. |
| Prices appear as `70.00JD`, `9 JOD` and `05.00 JD`. | One price component. |
| Working hours say Mon–Fri. | Hours are stored per weekday, so Amman's Sunday–Thursday week works. |
| Vaccines have a past date but no next due date. | Every vaccine record can carry a due date, which creates the reminder. This is the main reason to open the app. |
| The breed card is labelled "Bread" and shows a date; dates and weekdays don't match. | Fixed by using real data and one date formatter. |
| The Profile tab shows the pet, and nothing visible leads to Settings. | Rename the tab to Pets; reach the account from the avatar on Home. |
| City Pet Emergency has a US phone number and address. | Emergency uses a list of clinics you have verified. |

The Vet tab, with a Nearby Vet list, is in the exports. Vet and grooming will share one set of screens.

## 4. App structure

Five tabs stay: **Home · Calendar · Care · Store · Pets**.

```
apps/mobile/src/app/
  (onboarding)/            3 intro screens, language choice
  (auth)/                  sign-in, email code, phone verification
  (tabs)/
    home/                  today's timeline, next appointment, reorder
    calendar/              day | list | month
    care/                  overview | vet | grooming
    store/                 home, search, category
    pets/                  pet dashboard, medical history, weight, activity
  provider/[id]            about, services, photos, reviews
  book/[providerId]        service > pet > time > confirm
  appointment/[id]
  emergency                open now, nearest first, call button first
  product/[id]   cart   checkout   order/[id]   orders
  pet/new   pet/[id]/edit   record/new   reminder/new
  account/                 profile, addresses, notifications, language,
                           premium, privacy, help, about, delete account
```

What changes from the prototype:

- **Home** becomes one timeline for the day. Appointments, medication, grooming and walks appear in time order and can be ticked off. Today they are five separate sections.
- **Emergency** is a button on Home and Care. It lists verified clinics that are open now, nearest first, with Call as the main action.
- **Care** leads with finding a provider. Upcoming visits sit at the top, and history moves to its own screen.
- **Calendar** keeps three views. The month view shows dots and a day panel, because the current labels are cut off.
- **Vaccine records, reminders and the calendar** share the same data, so a due date added in one shows up in all three.
- **New screens:** add/edit pet, checkout, order tracking, order history, addresses, reviews, emergency, delete account.

## 5. Visual direction

Calm and warm, with the pets' own photos carrying the colour.

- **Colour:** cream `#FBF8F3` background, near-white cards, ink `#1E1B3A` text, periwinkle `#999AFF` for primary buttons with ink labels, violet `#4B3FC4` for links and selected states.
- **Categories:** vet blue, grooming pink, routine green. The brief and the exports disagree today. Colour never works alone; each also has an icon and a label.
- **Who before what:** every reminder and appointment shows the pet's photo first, since most confusion in a multi-pet home is about which pet.
- **Type:** Alexandria in both languages, with four sizes and clear weight steps.
- **Interaction:** native tab bar, sheets for quick add, a light haptic when something is ticked off, reduced motion respected.
- **Every screen** gets loading, empty, error and offline states, plus 44pt touch targets.

First step of M0 is three finished screens (Home, provider detail, product) in English and Arabic. You approve the look there before I build the rest.

## 6. Tech stack

I built a throwaway app with these versions. It bundled for iOS and Android and passed strict type checking. It has not been run on a device.

| Area | Choice | Tested version |
|---|---|---|
| Framework | Expo SDK 58, React Native, React | 58.1.5, 0.88.2, 19.3.0 |
| Navigation | Expo Router with native tabs | 58.1.2 |
| Styling | Uniwind + Tailwind | 1.14.1 + 4.3.5 |
| Components | React Native Reusables on `@rn-primitives` | dialog 1.5.2 |
| Server data | supabase-js + TanStack Query | 2.121.0 + 5.108.9 |
| Forms | React Hook Form + Zod | 7.94.0 + 4.6.7 |
| Languages | i18next + expo-localization | 27.2.16 + 58.0.5 |
| Lists, maps | FlashList, react-native-maps | 2.3.3, 1.29.11 |
| Motion | Reanimated | 4.7.1 |
| Type checking | TypeScript | 6.0.3 |

- **Minimum devices:** iOS 16.4 and Android 7.0, set by Expo SDK 58.
- **Why SDK 58:** SDK 59 is still in beta. We can upgrade before launch if it is stable.
- **Why Uniwind:** NativeWind's Tailwind 4 version is still a release candidate. Uniwind is younger, so styling goes through our own components, which keeps a later switch contained.
- **Switching language** between English and Arabic restarts the app once, because React Native applies text direction at startup.
- **Build note:** Uniwind generates its types during bundling, so CI must bundle before it type-checks.

## 7. Backend

### Layout

```
apps/mobile        Expo app
apps/console       provider and staff web console (Vite + shadcn), from M2
packages/shared    database types, validation, price and date formatting
supabase/          migrations, seed data, functions, database tests
```

### Data model

| Group | Tables |
|---|---|
| People | `profiles`, `addresses`, `notification_prefs`, `push_tokens`, `memberships` |
| Pets | `pets`, `breeds`, `weight_entries`, `activity_sessions`, `medical_records`, `conditions`, `medications` |
| Routine | `reminders` (with repeat rule), `reminder_completions` |
| Providers | `providers`, `provider_members`, `provider_hours`, `provider_closures`, `provider_photos`, `services`, `resources` (a vet, table or chair) |
| Booking | `appointments`, `appointment_events`, `provider_reviews` |
| Store | `categories`, `products`, `product_variants`, `product_images`, `promotions`, `product_reviews` |
| Orders | `delivery_zones`, `orders`, `order_items`, `order_events`, `payments` |

Names, descriptions and addresses that customers read have English and Arabic columns.

### Rules enforced in the database, not the app

- **Privacy:** row-level security on every table. Pet access goes through one function, `can_access_pet()`, so family sharing can be added later in one place. *Tested: a user reads and writes only their own pet's data.*
- **No double booking:** an exclusion constraint on resource and time. *Tested: an overlap is rejected and back-to-back slots are accepted.*
- **Honest totals:** the app sends product IDs and quantities. `quote_order()` and `place_order()` work out prices, promotions, delivery and stock in one transaction.
- **History stays true:** orders and appointments keep the price, name and address from the day they were made.
- **Reviews** only from completed appointments or delivered orders.

### Notifications

- **Medication, grooming and walk reminders** are scheduled on the phone, so they work offline. iOS holds 64 pending notifications per app, so the app keeps the next batch topped up.
- **Appointment and order updates** are push notifications from the server.

## 8. External items with a lead time

These depend on other companies, so start them early.

| Item | Why it matters | What I found |
|---|---|---|
| Payment gateway | Card and CliQ payments (M4) | PayTabs has a React Native SDK with Apple Pay, and third-party sources list Jordan and JOD. HyperPay also has Jordan partnerships. Stripe does not appear to support Jordanian businesses, though my source dates from 2024. Get quotes from PayTabs and HyperPay, and ask both about CliQ. |
| SMS sender name | Phone verification | Twilio recommends pre-registering the sender name in Jordan and quotes about 12 days. Supabase can also send codes by WhatsApp through Twilio. |
| Apple and Google developer accounts | Test builds and release | Register them as a company if one exists. |
| Data protection advice | Law No. 24 of 2023 applies | It restricts moving personal data outside Jordan without informed consent. Supabase would host the data abroad, so sign-up needs clear consent wording. A Jordanian lawyer should confirm. |
| Provider agreements | Real bookings need real clinics | A launch group of a few clinics and salons is enough to test M2. |

## 9. Milestones

Each one ends in something you can install and try.

**M0 · Foundations and look**
Three key screens for approval, design tokens, core components, English and Arabic, sign-in, database setup, automated checks.
*Done when:* you can sign in on a phone, switch language, and see correct right-to-left layout.

**M1 · Pets and routine**
Onboarding, add/edit pet, weight, activity, medical history, reminders, all calendar views, Home timeline.
*Done when:* adding a vaccine with a due date shows it on Home and in the calendar, and the phone reminds you while offline.
*Useful alone:* needs no clinics, stock or payments, so it can go to testers first.

**M2 · Care**
Search, filters, map, provider detail, booking request, appointments, reviews, emergency. Console: confirm or decline bookings, edit hours and services.
*Done when:* a request made on a phone is confirmed in the console and the customer gets a notification.

**M3 · Store**
Catalogue, search, deals, cart, addresses, delivery zones, cash-on-delivery checkout, tracking, order again. Console: products, stock, order status.
*Done when:* an order goes from cart to delivered, with matching totals in the app and console.

**M4 · Payments and Premium**
Card and CliQ, refunds, Premium, recommendations based on each pet's species, age and past orders.
*Done when:* payment, failure and refund all pass in the gateway's test mode.

**M5 · Launch**
Accessibility and Arabic review, performance on a low-cost Android phone, account deletion, privacy pages, store listings, beta test.
*Done when:* both stores accept the build.

M2 and M3 can swap. If stock is ready before clinics sign up, do the store first.

## 10. Testing

- **Database:** tests for every access rule, booking clash and order total, run on each change.
- **App:** unit tests for prices, dates, repeat rules and slot calculation; component tests for forms.
- **Whole flows:** automated runs of add pet, book, and check out, in both languages.
- **Real devices:** test builds for your phone at the end of each milestone.

This cloud environment has no iOS simulator. I can bundle, type-check, run the database locally and check layouts in a browser. Native behaviour such as notifications, maps and text direction needs a build on a real phone.

## 11. Main risks

| Risk | Response |
|---|---|
| Clinics are slow to answer requests | Show an expected reply time, remind the clinic, and suggest another provider if there is no answer |
| Too much for a first release | M1 ships alone; Premium waits until M4 |
| Payment approval drags on | Cash on delivery works without it |
| Emergency list is out of date | Show when each clinic was last verified; put calling first |
| Right-to-left bugs | Every screen is checked in both languages before it counts as done |

## 12. What I need to start M0

1. Your answers to decisions 8 and 9, or a go-ahead on the recommendations.
2. A Supabase project and an Expo account. I'll ask for keys through a secure form; please don't paste them in chat.
3. Network access from this environment to `expo.dev`, `docs.expo.dev`, `api.expo.dev` and your Supabase project's address. The first three are blocked today, so I can't read Expo's docs or start cloud builds.

Work on the three design screens can begin without items 2 and 3.

## Sources

- Expo: [SDK 58 release](https://expo.dev/changelog/sdk-58) (seen in search results only). Versions and device minimums were read from the published packages.
- Apple: [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) and [account deletion](https://developer.apple.com/news/?id=12m75xbj). I read these through search extracts, so check the full text before relying on section 3.1.3.
- SMS: [Twilio, Jordan](https://www.twilio.com/en-us/guidelines/jo/sms) and [Supabase phone login](https://supabase.com/docs/guides/auth/phone-login)
- Payments: [PayTabs React Native SDK](https://docs.paytabs.com/manuals/mobile-sdks/react-native-sdk/step-1-setup-and-activate-the-integration-method/), [PayTabs coverage](https://paymentsdatabase.com/psp/paytabs), [HyperPay and Capital Bank](https://ibsintelligence.com/ibsi-news/hyperpay-capital-bank-to-expand-payment-gateway-services-for-merchants), [Stripe in Jordan](https://www.doola.com/stripe-guide/how-to-open-a-stripe-account-in-jordan)
- Cash and CliQ use: [Zawya on online payments](https://www.zawya.com/en/business/fintech/online-payments-surge-in-wake-of-e-governance-jordan-yxdyczqs), [Zawya on CliQ growth](https://www.zawya.com/en/economy/technology-telecom/jordans-cliq-instant-payment-system-transactions-rise-58-to-27bln-in-first-nine-months-1639076)
- Data protection: [Jordan's digital ministry FAQ](https://modee.gov.jo/EN/Pages/FAQs), [DLA Piper](https://www.dlapiperdataprotection.com/index.html?c=JO&t=law)
- Local apps: [PetsJo](https://apps.apple.com/bb/app/petsjo/id1616161046), [VETary JO](https://apps.apple.com/us/app/vetary-jo/id1542828189)
