# Private Practice Collective — Design System

Design system for **Private Practice Collective** (Salt Lake City; founder/sole owner Zack Scriven) — the company building the CRM, marketing systems, and operating workflows private-practice therapists use to run their front office. Built strictly inside the locked brand: **Brand Guidelines v0.2, dated 2026-07-07** (`PPC/Brand/Guidelines/private-practice-collective-brand-guidelines.md` in the mounted codebase).

## Brand architecture — three layers, never blur them

| Layer | Name | Surfaces |
|---|---|---|
| Company / parent | **Private Practice Collective** | Company pages, proposals, agreements, legal/service, decks, ecosystem content |
| Product | **Private Practice CRM** | The HighLevel-powered app, client workspace, login, product marketing, funnels |
| Method / system | **PracticeOS** | The workflows/automations/templates behind the product — described, never promoted to a co-equal product name |

`PPC` is internal shorthand only, never customer-facing. `Private Practice Collective LLC` (250 East 200 South, Suite 1521, Salt Lake City, UT 84111) appears in fine print only, never a headline lockup.

**CRM branding scope (decision 2026-07-16):** Private Practice CRM lives in this same design system as a secondary logo set with its own use cases (product/app/login/funnel surfaces) — not a separate system. **PracticeOS received its own next-generation identity on 2026-07-16 (proposed, not yet brand-received)** — see below.

## PracticeOS — next-generation identity (proposed 2026-07-16)

Third member of the family, designed as its evolution: **dark-first console identity** (ink, not white — it's a system, not a brochure). The family gene is the peach-framed soft square; where Collective/CRM place a serif P inside it, the PracticeOS mark contains **three stacked layers**: peach = human layer, iris = system layer, plum = foundation.

- **Color** (`tokens/colors.css`, `--os-*`): Ink #1C1523 dominant · Surface #241B2E · **Iris #A78BC8** (the only new hue in the family — plum-harmonized signal color; hover tier #C7B5E3) · inherited plum + peach · text #F2EDF7. Never leak onto white-dominant Collective/CRM surfaces, and vice versa.
- **Type**: Nunito carries over, heavier (800 display / 600 body); **Spline Sans Mono** (`--font-mono`) is the new system voice — labels, metrics, statuses, tracked caps. Playfair only as a rare italic inheritance marker.
- **Wordmark**: "Practice" Nunito 800 + "OS" in a plum chip with peach inner frame (the frame gene in miniature) + mono tagline THE OPERATING LAYER.
- **Assets**: `assets/practiceos-mark.svg`, `-logo-primary-horizontal.svg`, `-logo-dark-bg.svg`; inline via `<Logo brand="practiceos">` (+ `tone="dark"`, `kind="mark"`).
- **Specimens**: `guidelines/practiceos-*.card.html` (identity, color, type, console principles).

Domains: privatepracticecollective.co (company) · privatepracticecrm.app (product; login at my.privatepracticecrm.app). Primary channel: Instagram @privatepracticecrm; Facebook active; LinkedIn optional/unconfirmed.

## Sources

- Mounted codebase `PPC/` (File System Access API): `Brand/Guidelines/` (canonical), `Brand/Logos/`, `Brand/Canva_Templates/README.md` (live 5-pillar template system), `Brand/Exports/` (produced assets — some predate the 2026-07-07 white-standard), `Sales_and_Messaging/` (copy corpus), `System_Docs/PPC_CONTEXT.md` (entity facts).
- Uploaded logo set in `uploads/` → copied to `assets/`.
- **Stale, do not trust**: `PPC/Brand/README.md` (still lists Cream #FFF8F2 as primary — superseded by the white-standard decision of 2026-07-07). Exports dated before 2026-07-07 may show cream backgrounds.

## The single most important rule

**White (#FFFFFF), not cream, is the dominant surface for all brand/marketing collateral** (decision 2026-07-07). The live CRM product console still intentionally runs warm-cream surfaces — it's a separate system, out of scope; don't apply the white rule to it and don't redesign it.

Never introduce a color outside the palette (`tokens/colors.css`). No terracotta, no new tints. Founding-member/offer accent = warm gold-tan #B89968, from the pillar table only.

## CONTENT FUNDAMENTALS

Voice pillars: **calm, practical, human, confident, quietly premium.** Speaks to therapists, not just technical buyers.

- **Sentence case everywhere**; all-caps only for short kickers/labels with letter-spacing (e.g. `PRACTICEOS`, `FREE LIVE WORKSHOP`).
- **"You/your" to the reader; "we" for the company.** Direct, second-person, warm: "You didn't open a practice to chase leads and wrangle software."
- Short declaratives, often paired: "Less scattered admin. More consistent client care."
- Practical vocabulary: front office, inquiries, consults, follow-up, scheduling, workflows, admin, calm/calmer, organized, human, warm, structured.
- **No emoji.** No hype punctuation. No exclamation marks in headlines.
- Reference one-liner: "Private Practice CRM is a warm, therapist-aware CRM and workflow system for running the front office of a private practice."
- Good phrases: "A calmer way to run the front office of your practice." · "Practice workflows, client follow-up, and CRM tools in one place." · "Built for private-practice therapists who need systems that feel human." · "The operating layer behind a more organized practice."
- **Hard bans (legal/compliance, not style):** "Revolutionary", "Disruptive", "Hack your practice", "Guaranteed growth", unqualified "HIPAA-compliant", clinical outcome claims, anything implying PPC provides therapy/diagnosis/medical care, invented stats or fake client numbers. No real pricing in system assets — placeholder figures ("$XX/mo") clearly marked.

## VISUAL FOUNDATIONS

- **Color**: 60% white · 25% plum+deep plum · 10% deep text+mauve · 5% peach. One strong plum anchor per screen/asset (footer block, nav bar, hero panel) — plum is structure, not decoration. Peach = accent borders, thin rules, small highlights only. Soft Blush = subtle background strips/separators, never dominant. Panels on white separate via hairline peach/mauve borders or a whisper of blush — never an invented off-white.
- **Type**: Playfair Display (medium ~500, restrained) for headlines/pull-quotes/wordmark; Nunito for everything practical (body, UI, buttons, forms, captions). Long text never all-caps; tracking only on short labels.
- **Backgrounds**: flat white; occasionally deep-plum full-bleed dark sections; no photography-as-background, no gradients, no textures/patterns.
- **Imagery**: warm private office, thoughtful dashboards, organized workspace, paper/forms/schedules/calendars. Avoid generic tech stock, neon SaaS gradients, clinical medical imagery, spa/retreat imagery, busy collages.
- **Corners** (proposed): 6/10/16/24px + pill; echoes the logo mark's soft square.
- **Elevation** (proposed): hairline borders first, shadow second; shadows are plum-tinted and whisper-soft (`--shadow-sm/md/lg`). No glows, no drop shadows on logos.
- **Spacing** (proposed): 4px base scale to 96px; generous whitespace is a brand feature.
- **Hover states**: darken (plum → deep plum), or underline for links; press: slightly darker still, no shrink/bounce. **Animation**: minimal — gentle opacity/color fades (~150–200ms ease); no bounces, parallax, or motion flourishes.
- **Cards**: white, 1px hairline border (`--border-hairline`), `--radius-lg`, `--shadow-sm`, generous padding. Accent = thin peach top border or peach kicker, never a colored left-border-only stripe.
- **Buttons**: Nunito 600–700, `--radius-md`; primary = plum fill/white text, hover deep plum; secondary = plum outline; ghost = plum text only.
- **Transparency/blur**: not used. Full-bleed dark sections use flat deep plum.

## ICONOGRAPHY

The brand ships **no icon system** — no icon font, no SVG icon set in the codebase; produced assets rely on typography, color blocks, and the framed-P mark alone. No emoji, no unicode-as-icons. If icons become unavoidable (e.g. form/UI affordances), use **Lucide (CDN)** at 1.5px stroke, plum/mauve colored — this is a substitution, flag it per use. Logos:

- Both lockups share one **framed "P" mark**: plum soft square, warm peach inner border, cream/white serif P. Never recolor/redraw the mark — color variety lives around it.
- Company lockup: `assets/private-practice-collective-logo-primary-horizontal.svg` (+ stacked, mark, light-bg, dark-bg, monochrome-plum, clean-white png).
- Product lockup: `assets/private-practice-crm-logo-primary-horizontal.svg` / `-logo.svg` (+ stacked, mark, dark-bg, light-bg, monochrome-plum, monochrome-charcoal, favicon, app-icon png).
- Avatar/profile crops are ready-made: `assets/private-practice-collective-social-circle*.svg/png`, `-social-profile-full-bleed.*` — use these, don't re-derive.
- ⚠️ The SVG logos render text via webfonts (Playfair Display/Nunito) — load `styles.css` (or the Google Fonts) on any page that inlines them; as standalone files they fall back to Georgia/Arial.
- Company-layer pages never get the product lockup and vice versa.

## Content-pillar accent system (live, in production)

| Pillar | Accent | Hex |
|---|---|---|
| Case Studies & Proof | Plum | #554861 |
| Company & Product News | Deep Plum | #3A3044 |
| Practice Growth Education | Mauve | #7C666B |
| Founding Member / Offer | Warm gold-tan | #B89968 |
| Workshops & Events | Lightened Plum | #8B7E96 |

A live Canva 5-pillar template system exists (built 2026-07-07, "corner mark" layout, published as Brand Templates) — it still renders wrong fonts (Fraunces/Manrope inherited from a Healing Haven master; Canva API can't fix font family). This system's `social/` templates are the corrected reference — right fonts, white-dominant — but the editable masters stay in Canva.

## Cross-brand guardrail

The Healing Haven (Helen DeLovely, LCSW — first client) is a separate brand: gold/terracotta/teal palette, Fraunces + Manrope. Never mix either direction.

## Proposed (not brand-received) decisions — review before locking

Spacing scale, corner-radius scale, elevation/shadow treatment, type size scale (`tokens/spacing.css`, `tokens/typography.css`), **and the entire PracticeOS identity (mark, iris color, mono face — 2026-07-16)**. Everything else (palette, fonts, logos, voice) is locked per Guidelines v0.2.

## Index

- `styles.css` → `tokens/` (fonts, colors, typography, spacing, base)
- `assets/` — full logo set, both lockups + social crops
- `guidelines/` — foundation specimen cards (Design System tab)
- `components/` — Logo (brand/), Button (buttons/), Badge + PILLAR_KEYS (badges/), FeatureCard + StatCard (cards/), QuoteBlock + PricingCard + FoundingRibbon (content/), Input + ConsentCheckbox (forms/), NavHeader + Footer (navigation/)
- `ui_kits/collective-site/` — privatepracticecollective.co marketing pages
- `ui_kits/crm-site/` — privatepracticecrm.app product pages (marketing/auth shell only; the in-product console is out of scope)
- `templates/` — copyable starting points for consuming projects: `collective-site/` (Company Site), `crm-site/` (Product Site), `system-overview/` (reference sheet), `social-post/` (pillar post master, pillar tweak), `social-carousel/` (5-slide case-study carousel, pillar tweak), `receipts-post/` (proof post/carousel — placeholder numbers only, anonymized-attribution tweak), `story-cover/` + `highlight-cover/` (pillar tweak, export-guide toggles)
- `social/` — 5-pillar post masters, story covers, avatars, highlight covers
- `copy/copy-bank.json` — approved headlines, hooks, CTAs, objection-reframes, stats, required swaps, banned phrases (Brand-group card renders it); templates and agents pull copy from here
- `slides/` — 16:9 deck masters
- `print/` — business card, letterhead, case-study one-pager
- `overview/system-overview.html` — one-page reference specimen sheet
- `SKILL.md` — agent skill entry point
- `ROADMAP.md` — phased build plan (run one phase per fresh session; check for drift between phases)

**Intentional additions:** `Logo` (inline-SVG lockup component — the standalone .svg assets fall back to Georgia inside `<img>`, so UIs render the lockup inline for true Playfair/Nunito); `ConsentCheckbox` (A2P compliance rows required on every lead form).
