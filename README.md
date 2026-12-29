# Tactile Bento UI (`tactile-bento-ui` v1.0.0)

**Solid Warm-Stone Tactile Bento, Semantic Dark-Slab Focal Hierarchy & Monochrome Micro-Visualization UI/UX Skill for AI Agents.**

`tactile-bento-ui` teaches AI coding agents how to design and engineer calm, hardware-grade, tactile spatial web applications and custom Mini-Apps—without relying on blurred photo backgrounds, neon SaaS gradients, or boxy `1px` CRUD form walls.

## Core Design Pillars

1. **4-Tier Solid Surface Hierarchy & Semantic Dark Slabs (`1–2` per view)**: Uses perceptual luminance stepping (`Ground → Stage Panel → Elevated Ceramic Card → Muted Card → Inset Well`) plus `1–2` high-contrast **Dark Charcoal Slabs (`.tb-slab`)** reserved strictly for active hero media, live tactile control instruments, critical attention outliers, or the page's single North-Star KPI.
2. **1.5-Second Human Brief Strip & Hairline Sub-Navigation**: Every view opens with a calm, human status sentence paired with 1–2 capsule actions and borderless hairline sub-tabs.
3. **Subtraction Card Headers & In-Card Segmented Folding**: `17px` title + `14px` muted subtitle carrying the aggregate total/unit, paired with at most one sunken sliding segmented pill (`.tb-seg`) or `34px` circular icon disc.
4. **Asymmetric 12-Column Bento & Concentric Corner Math**: Every row packs cleanly to 12 columns across mixed aspect ratios, enforcing `R_inner ≈ R_outer - padding` and zero box-in-box borders.
5. **6 Pure-SVG Monochrome Micro-Visualizations**: Lollipop stem charts with floating dark pills, thick round-cap rings, connected flow capsules, solid+dotted dual splines, 5-step monochrome donuts, and dot-matrix spatial/pitch grids.
6. **Inline Micro-Actions & Floating `28px` Stepper Drawers**: Borderless hairline tables with row-end quick pills, `10px`-inset `28px`-radius detail drawers with horizontal stage steppers, and native `<dialog>` modals.
7. **95% Achromatic Stone & Charcoal + `< 2%` Semantic Signal**: Calm monochrome canvas with tiny high-signal amber/brick/forest status indicators paired with text labels.
8. **Instrument `tabular-nums` Bilingual Typography & Parameterized Appearance**: Geometric humanist Latin (`Urbanist` / `Plus Jakarta Sans`) harmonized with Hong Kong Traditional Chinese (`Noto Sans HK` / `PingFang HK`), Light/Dark polarity inversion, and 5 muted studio palettes (`mono`, `clay`, `slate`, `moss`, `sea`).

## Repository Structure

- `SKILL.md` — Core 8 functional-visual laws, progressive-disclosure router, and 5-step build workflow.
- `assets/tactile-tokens.css` — Drop-in CSS variables, `in oklab` safe surfaces, Light/Dark themes, and 5 studio palettes.
- `assets/tactile-bento.css` — Complete stylesheet for Standalone Sculptural Shell (`.tb-head` stepped collar, `.tb-rail`, `.tb-dock`) and Embedded Stage Bento (`.tb-bento`, `.tb-card`, `.tb-slab`, `.tb-seg`, `.tb-table`, `.tb-drawer`, native `<dialog>`).
- `references/01-surface-roles-and-bento-archetypes.md` — Dark-slab qualification rubric & 5 asymmetric 12-column Bento page blueprints.
- `references/02-monochrome-micro-charts-and-drawers.md` — Ready-to-use SVG micro-visualization blueprints & stepper drawer anatomy.
- `references/03-studio-copy-bilingual-type-and-shell-modes.md` — Human brief copywriting, CJK+Latin optical alignment, and `standalone` vs `embedded` shell wiring.
- `scripts/tactile_bento_audit.mjs` — Zero-dependency Node.js static auditor (`node scripts/tactile_bento_audit.mjs <src-dir>`).

## Quick Audit

```bash
node scripts/tactile_bento_audit.mjs ./src
```
