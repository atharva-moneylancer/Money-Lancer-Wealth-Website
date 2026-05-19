# Money Lancer Wealth — Production Handoff Brief

Hand this whole document, plus the repo, to the next AI/engineer. Read it top to bottom before changing anything.

---

## 1. What this is

`money-lancer-wealth/` is a Next.js 14 marketing + insights site for the **Wealth division** of Money Lancer Investments — the premium sister brand to the main `mymoneylancer.com`. Target audiences:

- **NRIs** (Non-Resident Indians) — 18+ countries, cross-border structuring
- **HNIs** (High-Net-Worth Individuals) — ₹2 Cr+ portfolios needing alternatives access
- **Corporations** — treasury, ESOPs, founder liquidity

It is **separate from** the main MFD site (which lives at `money-lancer-web/`). Different brand, different palette, different audience, different products.

---

## 2. Run it locally

```bash
cd "/Users/atharvajoshi/Desktop/ML Wealth New Website /money-lancer-wealth"
npm install
npm run dev          # http://localhost:3000
```

Path has a **trailing space** in "ML Wealth New Website " — quote it.

---

## 3. Brand identity — locked

Pulled from `Brand Guidelines Wealth.pdf` (also in the project root).

### Palette
| Token | Hex | Use |
|---|---|---|
| `flavescent` | `#FAE899` | Soft cream gold — eyebrows, accent text on dark |
| `gamboge` (alias `gold`) | `#E69D13` | Deep amber gold — primary CTA fill, links |
| `ink` | `#0D1321` | Chinese Black — primary text, dark sections, footer |
| `viridian` | `#119DA4` | Teal accent — secondary highlights, "up" indicators |
| `beau` | `#BBDEF0` | Pale blue accent — soft highlights |
| `cloud` | `#F8F8F8` | Section alt background |
| `graphite/slate1/slate2/mist` | grey scale | Body text, captions, dividers |
| `success / warning / critical` | functional | Status only |

### Type
**Manrope** sitewide via `@fontsource/manrope` (weights 400/500/600/700/800). Tight tracking on big headlines (`tracking-tight`), wider tracking on UPPERCASE eyebrows (`tracking-[0.18em]`).

### Logo assets
All three official lockups are in `public/brand/`:
- `logomark.png` — gold hex mark only
- `horizontal.png` — mark + "Money Lancer Wealth" wordmark
- `vertical.png` — mark above wordmark

Use the `LogoMark` and `LogoLockup` components in `components/ui/Logo.tsx`. They accept `inverted` for dark contexts (applies `brightness-0 invert`).

### Visual language
- **Hero treatment** — dark navy `bg-mesh-hero` with gold + teal radial mesh, floating hexagons echoing the logo, noise overlay, hex-grid backdrop
- **Section rhythm** — alternate white / cloud / ink backgrounds for tempo
- **Cards** — `rounded-2xl border border-ink/[0.06] bg-white shadow-soft hover:shadow-lift hover:border-gamboge/30 hover:-translate-y-1 transition-all`
- **Headlines** — paired with a single phrase in `<span className="text-gold-grad">…</span>` for emphasis (the gold gradient utility lives in `globals.css`)
- **Animation** — Framer Motion stagger reveals, `whileInView`. Respect `prefers-reduced-motion` (already handled in `globals.css`).

---

## 4. Site map

```
/                                  Home (Hero, Stats, Who-we-serve, Services, NRI strip, Process, Founder, Insights teaser, CTA)
/about                             Real Pardeshi family + values
/contact                           Form + offices
/services                          Solutions index (verify — may need polish)
/services/alternatives             PMS, AIF, REITs, structured, unlisted
/services/alternatives/pms         PMS detail
/services/alternatives/aif         AIF detail
/services/alternatives/pms-tracker  Live PMS performance tracker (already built)
/services/alternatives/aif-tracker  Live AIF performance tracker (already built)
/services/premium-products         NCDs, SGBs, structured notes, bonds
/services/credit-advisory          Loan-against-portfolio, LRD etc.
/services/concierge                Family-office services
/services/will-planning            Estate / will (note: rename to avoid "planning" word — see §7)
/gift-city                         IFSC investing
/nri                               NRI hub
/nri/accounts                      NRE/NRO/FCNR
/nri/investments                   What NRIs can invest in
/nri/taxation                      Tax obligations
/nri/repatriation                  Funds repatriation
/insights                          Articles index
/insights/[slug]                   Article detail
```

---

## 5. File map (just the parts you'll touch)

```
app/
├── layout.tsx          Manrope, Header, Footer
├── globals.css         Brand backgrounds, hex pattern, gold-grad text, marquee, sliders
├── page.tsx            Homepage — composes ./components/home/* in this order:
│                       Hero → StatsStrip → WhoWeServe → Services → NriStrip
│                       → Process → FounderSpotlight → InsightsTeaser → PrivateCTA
└── (rest of pages)

components/
├── home/               Each section is its own file. Self-contained, drop-in re-orderable.
├── shared/ServicePage.tsx
│                       Hero + features grid + FAQ + CTA template used by every
│                       service sub-page. ACCEPTS LEGACY PROPS (titleGold,
│                       tagline, desc, icon, backHref, backLabel, ctaText,
│                       accentColor) for back-compat. New callers should use
│                       `title`, `subtitle`, `ctaPrimary`, `ctaSecondary` instead.
├── ui/                 Container, Button (5 variants), Logo (PNG-backed), AnimateIn
├── layout/             Header (transparent over hero, inked glass on scroll), Footer
├── contact/ContactForm.tsx
├── trackers/PmsTrackerClient.tsx + AifTrackerClient.tsx
│                       Already wired to /data/*.json for live tracker performance
└── (rest)

data/                   pms_data.json, aif_data.json, pms_bazaar_data.json,
                       sebi_aum_data.json, scrape_metadata.json — keep these.

content/insights/       MDX/MD articles (referenced by /insights). Leave alone unless
                       adding new content.

public/brand/           Real Money Lancer Wealth logos. Don't replace without
                       checking the Brand Guidelines PDF.

scripts/                Data scrapers — out of scope for visual work.

tailwind.config.ts      Full palette + animation tokens. NOTE: when you change
                       this file, restart `npm run dev` to regenerate utilities.
                       For backgrounds/effects you want to hot-reload, put them
                       in `globals.css` instead (see `.bg-mesh-hero` etc.)
```

---

## 6. Button system

```tsx
import { Button } from "@/components/ui/Button";

<Button variant="primary">…</Button>       // gold gradient on ink, primary CTA
<Button variant="outline-gold">…</Button>  // gold border, gold text — for dark BG
<Button variant="secondary">…</Button>     // white with ink border — for light BG
<Button variant="light">…</Button>         // white pill — fallback for dark BG
<Button variant="ghost">…</Button>         // transparent
```

`href` accepts internal (Next Link) and external (auto-`target="_blank"`). Sizes: `sm | md | lg`.

---

## 7. Business rules — DO NOT VIOLATE

These are compliance-derived and apply to **all** copy you write or change:

1. **No "planning" anywhere in user-facing copy.** AMFI MFDs cannot position as financial planners (that's SEBI RIA territory). Use "investing", "portfolio", "structuring", "guidance" instead. Exception: the word can stay in URLs (e.g. `/services/will-planning`) but rename the visible page title to "Estate Structuring" or "Wills & Trusts" when polishing that page.
2. **Money Lancer is an MFD, not a SEBI RIA.** Do not claim "SEBI RIA" credentials or use words like "fee-only advisor". Use "AMFI-registered Mutual Fund Distributor" + "wealth advisor" as the role.
3. **Show Regular Plans only.** Direct Plans are not part of the MFD offering. If you add fund lists, filter out anything matching `\bdirect\b/i`.
4. **Real people**: the founder is **Santosh Pardeshi**, and his son **Sarthak Pardeshi** heads the Wealth division. Do not invent other team members (the old `app/about/page.tsx` had fictional `Rahul Joshi` / `Priya Mehta` — they've been removed; don't re-introduce).
5. **Risk disclaimer** (in footer): "Mutual fund and alternative investments are subject to market risks…" — already present, keep.
6. **Placeholder ARN** in footer says `ARN-XXXXX` — flag to the client before launch.

---

## 8. Outstanding work — in priority order

Tackle top-down. Each task should end with a TypeScript check (`npx tsc --noEmit`) passing clean.

### A. Polish remaining sub-pages to match the new ServicePage / homepage aesthetic

Status check each of these visually against the new homepage:

- [ ] `/services` index — currently bare; add a hero + 6 solution cards (PMS, AIF, Premium Products, Credit Advisory, Concierge, GIFT City) like the homepage's Services section but full-page
- [ ] `/services/alternatives` — index that links to PMS, AIF, REITs, structured, unlisted
- [ ] `/services/alternatives/pms`, `/aif` — use the updated `ServicePage` component; verify features + FAQs read well
- [ ] `/services/alternatives/pms-tracker`, `/aif-tracker` — table styling: ensure rows look like the rest of the site, use `bg-cloud` header, gold accent for top performers
- [ ] `/services/premium-products` and children (`/bonds`, `/sgb`, `/structured-notes`) — same ServicePage template
- [ ] `/services/credit-advisory`, `/services/concierge` — same
- [ ] `/services/will-planning` — rename the visible page to "Estate Structuring" (see §7), keep the URL
- [ ] `/gift-city` — uses ServicePage; double-check copy is current
- [ ] `/nri/accounts`, `/nri/investments`, `/nri/taxation`, `/nri/repatriation` — each uses ServicePage; check that the back link points to `/nri`
- [ ] `/insights/[slug]` article template — verify it uses brand colors (not the violet/etc that crept in earlier)
- [ ] `/contact` — verify form is gold-themed, offices section reads well on white

### B. Replace placeholder tickers with real data

`components/home/Hero.tsx` has hardcoded NIFTY/SENSEX/Gold/USD-INR. Wire to the main project's `lib/markets.ts` pattern (Twelve Data primary, Yahoo Finance fallback). The function signature you want:

```ts
// lib/markets.ts (port from money-lancer-web)
export async function getMarketQuotes(): Promise<Quote[]>
```

Then in `app/page.tsx`:
```ts
import { getMarketQuotes } from "@/lib/markets";
const quotes = await getMarketQuotes();
// pass to <Hero quotes={quotes} />
```

### C. Real founder photos

Currently `FounderSpotlight` and `/about` use a gold gradient placeholder card. Drop real portraits in `public/people/santosh.jpg` and `public/people/sarthak.jpg` (the main MFD project's `public/people/` folder has them — copy across). Then swap the gradient `<div>` for a `<next/image>`.

### D. Live AIF + PMS shelf

`data/pms_data.json` and `data/aif_data.json` are populated. Surface a featured shelf on the homepage between Services and NRI strip:

- Pull top 6–8 PMS by 1Y return, render as a horizontally-scrolling card row
- Each card: manager name, strategy category, 1Y return, AUM, link to `/services/alternatives/pms-tracker`
- Match the visual language of the homepage's Services bento — `rounded-2xl border bg-white shadow-soft`, hover lift

### E. Polish the trackers

`PmsTrackerClient.tsx` and `AifTrackerClient.tsx` already exist with sort/filter. Two improvements:
- Sticky filter bar with brand colors
- "Talk to advisor about this fund" CTA on each row hover

### F. Replace placeholder ARN + contact info

Footer in `components/layout/Footer.tsx`: `ARN-XXXXX`, phone `+91 XXXXX XXXXX`, email `wealth@mymoneylancer.com`. Get real values from client before launch.

### G. Add `metadata` to every page

Most pages have `export const metadata = { title: "…" }`. Add `description` and `openGraph` to each per the template in `app/layout.tsx`.

### H. Wire `/contact` form

`components/contact/ContactForm.tsx` is currently a stub. Choose:
- Direct mail via Resend / SendGrid (server action)
- WhatsApp deeplink with pre-filled message (lowest friction)
- Calendar embed (Cal.com / Calendly)

Recommend the WhatsApp deeplink for the MVP — the main MFD site already does this.

---

## 9. Common gotchas

- **Tailwind config changes don't hot-reload.** If you add a new color or background-image to `tailwind.config.ts`, you must restart `npm run dev`. For backgrounds/effects, prefer `globals.css` — those hot-reload.
- **Path has a trailing space.** `/Users/atharvajoshi/Desktop/ML Wealth New Website /money-lancer-wealth` — always quote when scripting.
- **Logo path also has trailing space if you ever copy fresh from the `Logo/` source folder** — same quoting.
- **Don't reintroduce the M.** The original brand book shows the mark as a hexagon with growth-lines that form an "M". The client explicitly clarified the visible logo files **do not** contain an M, and we should not draw one. Keep the PNGs as the source of truth.
- **TypeScript path alias is `@/*`** mapped to project root in `tsconfig.json`. Don't use relative imports across `components/`.
- **Image optimization disabled for `<CompanyLogo>` in the main MFD project** (sister site) — not relevant here, but mentioned in case you cross over.
- **`/services/will-planning`** URL exists with the legacy word. The page exists but the visible label should say "Wills & Trusts" or "Estate Structuring" (see §7).

---

## 10. Quick command cheat-sheet

```bash
cd "/Users/atharvajoshi/Desktop/ML Wealth New Website /money-lancer-wealth"

# Run
npm run dev

# Type-check (use after every meaningful change)
npx tsc --noEmit

# Find any remaining "planning" (should return ZERO matches)
grep -rIniE "\bplan(ning|ner|s)?\b" --include='*.tsx' --include='*.ts' --include='*.md' . 2>/dev/null | grep -v node_modules | grep -iv "plain"

# Find any fictional team names
grep -rIni "Rahul Joshi\|Priya Mehta\|Arjun Kapoor\|Anita Shah" --include='*.tsx' . 2>/dev/null | grep -v node_modules

# Build for production (smoke test)
npm run build
```

---

## 11. Definition of done — pre-launch checklist

- [ ] Every sub-page uses the new `ServicePage` look or matches the homepage aesthetic
- [ ] `npx tsc --noEmit` passes
- [ ] `npm run build` succeeds
- [ ] No "planning" word in any visible copy (URLs OK)
- [ ] No fictional team members in any page
- [ ] Real ARN + phone + email replacing placeholders
- [ ] Live market ticker replacing the hardcoded one
- [ ] Real founder photos replacing the gradient placeholders
- [ ] Contact form actually sends (WhatsApp deeplink minimum)
- [ ] Open Graph image generated and wired in `metadata`
- [ ] Lighthouse: a11y ≥ 95, perf ≥ 90 (mobile)
- [ ] All `<Image>` calls have `alt` text
- [ ] Mobile menu works on `/`, `/services`, `/nri`, `/about`
- [ ] Footer ARN block is visible on every page
- [ ] Privacy/Disclosures pages added (currently linked from footer but not built)

---

## 12. Voice & tone (for any copy you write)

- **Direct, expert, calm.** No exclamation marks. No emoji.
- **Plain English.** "What's included" not "Our offerings". "Talk to us" not "Engage our advisory team".
- **Numbers over adjectives.** "₹500 Cr+ AUM" lands harder than "growing AUM". "18+ countries" hard-edges "global".
- **Sentence case** for headlines and buttons. Title Case only in section eyebrows.
- **One italicised phrase per section, max** — used as the gold-gradient emphasis.
- **No hyperbole.** "Trusted since 1999" is fine. "World-class" / "best in class" / "industry-leading" are banned.

---

That's the brief. The next session should be able to pick up at §8.A and ship in 2–3 sittings.
