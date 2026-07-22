# Roadmap — Private Practice Collective Design System

Execution plan agreed 2026-07-16. Run each phase in a FRESH context window; between phases run `check_design_system` + open 2-3 new artifacts to check for errors, rendering, and brand drift (white-dominant, palette-only, Playfair+Nunito, `--os-*` only on PracticeOS surfaces). Read `readme.md` + `SKILL.md` first in every new session.

## Phase 1 — Proof & content engine — DONE 2026-07-16
Shipped: `templates/receipts-post/` (carousel/post format tweak + anonymized-attribution tweak per pre-approval guardrail); `copy/copy-bank.json` + Brand-group card; pillar tweak extended to `templates/social-carousel/` and new `templates/story-cover/` + `templates/highlight-cover/` (with export-guide toggles).
1. **"Receipts" proof-post template** (`templates/receipts-post/`) — drop in 3-5 real numbers + one quote → branded proof post/carousel. Model on the 2026-07-07 hiring-funnel master (`PPC/Brand/Exports/`). Guard: placeholder numbers only, never invented.
2. **Copy bank as data** (`copy/copy-bank.json` + a Brand-group card) — approved headlines, CTAs, objection-reframes, one-liners, banned phrases, mined from `PPC/Sales_and_Messaging/`. Templates and agents pull from it.
3. **Extend the 5-pillar tweak** to story covers, carousels, highlight covers (mirror the `templates/social-post/` sc-if pattern).

## Phase 2 — Document & communication surfaces
4. **Deck template** (`templates/deck/`) — 10-slide skeleton from `slides/` masters: title, section, body ×2, quote, stats, closing. Use deck_stage or DC sections; 1920×1080, text ≥24px.
5. **Email master template** (`templates/email/`) — GHL-compatible: table layout, inline styles, web-safe fallbacks (Georgia for Playfair, Arial for Nunito), header lockup as PNG, LLC fine-print footer.
6. **Print templates** — promote `print/case-study-onepager.html` and a proposal doc to `templates/` (doc_page-based, Letter).
7. **Compliance checklist card** (Brand group) — pre-publish checks: no unqualified HIPAA, no real pricing, no invented numbers, no clinical claims, lockup matches surface.

## Phase 3 — PracticeOS buildout & brand completion
8. **PracticeOS console template** (`templates/practiceos-console/`) — working dark-first dashboard on `--os-*` tokens; doubles as the product-screenshot generator. Components: OsStatCard, OsStatusChip, OsNav (add to `components/` with .d.ts + cards).
9. **Photography direction card + image-slot system** — art-direction notes ("warm private office, paper, schedules; never stock-tech/spa"), image-slot placeholders wired into hero/social templates.
10. **PracticeOS icon set** — mark-only favicon/app-icon exports (16/32/180/500) + stacked lockup SVG, completing the family asset inventory.

## Standing decisions (do not re-litigate)
- CRM = secondary logo set in this system, a brand *surface*, not a peer of PracticeOS.
- PracticeOS = next-generation identity: dark-first ink/iris/mono, `--os-*` tokens, frame-with-layers mark. Proposed 2026-07-16, pending Zack's lock — as are spacing/radius/elevation/type scales.
- White (never cream) dominates all Collective/CRM marketing surfaces.

## Done (2026-07-16)
Official logo assets imported · Logo component (stacked variant, PracticeOS lockup) · 5 templates (Company Site, Product Site, System Overview, Social Post w/ pillar tweak, Social Carousel) · PracticeOS identity (tokens, marks, 4 specimen cards) · starting points retired.
