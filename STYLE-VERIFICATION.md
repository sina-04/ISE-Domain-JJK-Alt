# Four-style comparison verification

## Implementation

Four palettes (Graphite + Amber, Paper + Forest, Blueprint + Copper, Charcoal + Vermilion) each support independent light/dark appearances. Preferences initialize before hydration and persist under `ise-style` / `ise-theme`. The palette selector is localized and keyboard accessible. Source artwork and deliberate JJK cinematic colors remain original; interface and reading surfaces use semantic palette tokens.

## Automated checks

- `npm run test:styles`: passed. Covers invalid/default/blocked-storage initialization, all eight saved appearances in both locales, and contrast across base text, muted text, accents, status colors, filled buttons, and control boundaries.
- `npx tsc --noEmit`: passed.
- Targeted Oxlint on every changed application/test file: passed.
- `GITHUB_PAGES=true npm run build`: passed; all 18 routes prerendered.
- `node scripts/prepare-github-pages.mjs`: passed; 68 stylesheet and 269 script references verified.
- Full `npm run lint`: existing findings remain in shared UI components, hooks, existing scripts, and the unrelated untracked `motion-intro` project. These files were not repaired as part of the palette feature.

## Browser checks against the production artifact

Microsoft Edge / Playwright, 1440px desktop and 320px mobile, reduced motion for matched captures:

- 128 successful route/style/mode/locale combinations (four styles × two modes × two languages × eight routes), with no page errors or failed site assets.
- All eight appearances checked at 320px in both English and Persian, with no horizontal overflow. All four menu options fit the viewport and show one selected indicator.
- Real pointer selection preserves scroll and active URL filters. Selection closes the menu; Escape restores trigger focus; keyboard Home/Enter selection works in Persian.
- Preferences survive reload, full-document navigation and language changes.
- Saved, invalid and blocked-storage initialization checked with application JavaScript blocked, confirming pre-hydration theme selection.
- Course dialog appearance, open tool-details preservation, search suggestions, and the animated brightness transition checked separately.
- Real touchscreen input selected all four styles at 320px. The merged Data Science reading area inherited Forest/light foreground and accent while cinematic imagery retained its original colors.
- Screenshot sets: overview and career desktop views for every appearance; Persian mobile overview for every appearance; additional menu/search/dialog states. Captures wait for fonts and eager image decoding.

## Independent review

Impeccable finish reviewer disposition: **ship** for the authorized palette/surface update. No material fixes. Persistence, typography/artwork fidelity, all eight desktop/mobile appearances, menu states, and RTL were reviewed.

## Review limitations

The Impeccable detector engine was unavailable: a partial cached download did not match its pinned checksum and was not executed. Source, contrast, browser and independent visual checks provide the verification evidence.

## Delivery

Target repository: `sina-04/ISE-Domain-JJK-Alt` via the `jjk-alt` remote. Existing unrelated working-directory changes are excluded from the commit. GitHub Pages deploys from `main` using the existing workflow.
