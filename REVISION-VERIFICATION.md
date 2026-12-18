# Requested revisions: verification

Verified 2026-11-01. This report supersedes the initial redesign report for the changed interface.

## Career card row update

Verified 2026-11-01. Domain detail cards now use one full-width horizontal row per career, including odd-count domains such as Project. Existing colors, type, badges, cards, and dialogs are preserved. At phone widths, row contents stack for legibility.

- Production build passed and prerendered all 18 routes; Pages artifact verification resolved 68 stylesheet and 269 script references.
- All 31 cards fill their parent grid width at 375, 768, and 1440px in English and Persian. No page overflow or clipped card children was found.
- Inspected desktop Project and Persian phone rows. The existing career dialog opened and dismissed with Escape; no browser console errors were recorded.
- This single-column row layout supersedes the detailed multi-column card grid in the structural revision below. The overview tree is unchanged.

## Career guide structure update

Verified 2026-11-01 against https://sina-04.github.io/ISE-Domain/en/careers#career-domain-production.

- A single complete navigation tree now precedes the detailed Traditional and Modern branch sections. It contains all 10 domain anchors and 31 career entries. Per-domain repeated trees were removed; the existing detailed cards use the responsive grid.
- The target purple palette, fonts, theme controls, artwork, card components, dialogs, career data, and resource destinations remain intact. Maintenance and Repair retains its existing unrated state.
- TypeScript (`npx tsc --noEmit --incremental false`) and `node scripts/validate-data.mjs` passed.
- The GitHub Pages production build prerendered all 18 routes. Artifact preparation verified 68 stylesheet and 269 script references.
- Browser QA used the production export with the repository prefix in use at the time. English and Persian passed at 375, 768, and 1440px without horizontal overflow; all 10 domains and 31 tree roles remained present.
- Verified domain anchors, career dialogs from tree and card entries, keyboard Escape dismissal, focus return, Persian RTL dialogs, and dark/light rendering. No browser console errors were recorded during this traversal.
- Existing responsive breakpoints, logical tree connectors, rounded domain panels, and light/dark theme tokens were reused. No new dependency was added.

The following original revision notes remain historical evidence; the single overview tree described above supersedes the earlier per-domain tree layout.

## Requested changes

- PASS: Japanese principle frame enlarged to 136 × 136px on desktop. The three-character Jidoka seal also fits the enlarged mobile frame without overflow.
- PASS: desktop navigation and overview section headings omit their decorative numbers; meaningful career/course hierarchy numbering remains.
- PASS: full Sukuna sequence restored: wallpaper, fire at 7 seconds, reveal at 18 seconds, and completion at 23 seconds. Browser inspection confirmed wallpaper/fire/reveal phases, 56 embers, subtitles, and automatic navigation to Mathematics. Skip and Escape were also tested in the production export.
- PASS: original GitHub, LinkedIn, X, and Telegram SVG paths restored; the email icon retains its outline. Every link has an accessible name.
- PASS: anime image corners use a 14px radius.
- PASS: factory SVG installed as the logo and favicon. The unmodified Twemoji asset, attribution, and graphics license are bundled.
- PASS: offscreen content fades in once through Web Animations and IntersectionObserver. Animation effects do not modify React markup. A discovered streamed-hydration warning was fixed; subsequent English/Persian chart and career traversal recorded no new errors.
- PASS: theme changes expand radially from the toggle position using the existing 520ms View Transition effect. Both themes were inspected.
- PASS: domain 1.5 is Industrial/Manufacturing Domain, with Maintenance and Repair and Production Planning. All ten domain boxes enclose their own career tree and role guides.
- PASS: Mathematics follows Foundations (3 courses), Statistics (5), Optimization (3), and Machine Learning Foundations (3), in the supplied order. All 14 existing courses appear once. Filtered search and course dialogs work in Persian and English.
- PASS: all eight supplied purples are defined as design tokens, with dark-purple surfaces and a pale-purple reading theme.

## Executed checks

- TypeScript: `npx tsc --noEmit --incremental false` passed.
- Scoped Oxlint on changed application components and `lib` passed.
- Data validation passed: 84 courses, 140 required degree credits, 77 tools, and 31 bilingual career profiles. The 30 existing AI-exposure mappings are preserved; the new maintenance profile is explicitly unrated.
- The validator checks exact Mathematics-category coverage, duplicate course IDs, both Industrial/Manufacturing children, and the new profile's source.
- Production build prerendered all 18 routes.
- GitHub Pages artifact verification resolved 68 stylesheet and 269 script references under the project path.
- The final static export was served and tested with its repository prefix. Mathematics branch counts, cinematic Escape, native navigation, and the maintenance dialog passed, with no production console errors during that traversal.
- Overview, Mathematics, and Careers were checked in English and Persian at phone, tablet, and desktop widths (375, 768, 1024, 1440px) without horizontal overflow.
- Tested theme pairings passed normal-text contrast: 7.85:1, 6.71:1, 8.56:1, and 7.11:1.

## Design and motion gate

- Hard gate PASS: real sourced content and assets; no fake statistics/testimonials; real destinations and controls; visible focus, named controls, and native modal Escape/skip behavior. Source course/credit records are unchanged.
- Purpose gate PASS: the palette, logo, rounded artwork, enlarged seal, boxed trees, full cinematic sequence, scroll fades, and expanding theme are explicit user requests, recorded in `DESIGN.md`.
- Liveliness PASS: the directory, local trees, role guides, Japanese seal, original artwork, and purple palette retain distinct hierarchies. ENERGY 2 / RHYTHM 3 / MOTION 2.
- Craftsmanship PASS: responsive/RTL reflow, both themes, search, dialogs, and the changed data relationships were exercised. New images reserve space and the main artwork keeps high fetch priority.
- Motion frequency/purpose PASS: occasional scroll progression uses opacity/transform over 420ms; deliberate theme switching uses a 520ms radial reveal; the rare, user-requested cinematic retains its full 23-second timing. There are no per-frame React state updates. Fire-light blur is fixed at 16px rather than animated.
- Reduced-motion PASS in source: browser preferences bypass the cinematic and theme expansion, prevent scroll animations, and cancel any active scroll fades when the preference changes. A skip control is available during the cinematic.
- Final slop diagnostic: 0/10 for the authored changes. Purple is the supplied brand palette, filled boxes express the requested domain hierarchy, and the cinematic is explicitly requested rather than generic decoration.

## Verification scope

Browser checks used desktop Chromium at the listed viewport sizes. No physical-device frame-rate measurement, screen-reader certification, or OS reduced-motion emulation is claimed. Local screenshots are stored in the ignored `Delete` folder.
