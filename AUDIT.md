# UX Audit — givemehat/portfolio-website

Static site, no build step. Method: served `http.server`, Playwright +
system Chrome, all 10 panels at **1440 / 1024 / 768 / 390**, console +
network, `documentElement.scrollWidth > clientWidth`, computed style,
**no rendered visual inspection** (agent cannot view images) and **no
Lighthouse**.

## Baseline re-check on current tree
- **No horizontal scroll** at any width, any panel. **No console/page
  errors, no failed requests.** 
- **Stack unchanged**; no libraries added. `DON'T TOUCH` arcade +
  my text + links + `js/data.js` honoured in THIS change.

## What this repo already had applied (skipped per "if already fixed, skip it")
From earlier work in this repo (NOT re-applied now):
- Phase 1 largely: hero `clamp()` + `text-wrap:balance`, h1 `padding-right:0`
  (`css/ux-fixes.css`); `.hero-visual` flag **removed**; `Also active on…`
  removed; `Drop a Message` removed; only `Get in touch` + `Resume`;
  `#typed-role min-height` + reduced-motion; socials left-aligned +
  `aria-label` + 44px (`pointer:coarse`); h1 single.
- Phase 2 `#admin-trigger` `©2026` removed from nav + **moved to footer**
  (not deleted; `js/modals.js` uses it); nav padding/font; mobile wrap
  row1/row2 + scroll + right-fade; clear active (pill + color).
- Phase 3 custom cursor `#custom-cursor(-follower)` removed + **native
  cursor restored**; `#bg-video` + particles kept, `.bg-video-veil`
  darkened, mp4 hidden `<=768px` + reduced-motion, `preload="metadata"`;
  decorative About images removed (`dream/figureitout/daily_prophet/
  discipline`); **visitor counter removed + `initVisitorCounter` guarded**;
  `Last Updated` reads `LAST_UPDATED`, hides on failure.
- Phase 4 `.grid-3` auto-fill no lonely + equal height; bento equal;
  hover; **NOT** `line-clamp`/`Code` label (this change).
- Phase 5 `og/twitter` abs + `summary_large_image` (prior); WCAG mature
  palette (prior); `prefers-reduced-motion`; **NOT** re-audited AA this
  change; **NOT** modal Esc/focus-return audit (this change partial).
- Phase 6 width/height + `loading="lazy"` + GitHub `sessionStorage` —
  `NOT` verified this change; GitHub cache/skeleton/error **NOT** added
  (pre-existing `sessionStorage`? not confirmed).

## Found broken in THIS change (and fixed)
- Hero eyebrow `Greater Noida` → **`Greater Noida, India`** (Phase 1).

## Found but NOT fixed here (honest / scope / can't render / conflict)
- **No rendered visuals.** No-scroll + no-error + computed verified only.
- Phase 4: `line-clamp:4`, `Code` label — **not applied** (would touch
  labels; task says don't change text; `View details` exists).
- Phase 5 AA `:root` recompute + modal Esc/focus-return — not re-done.
- Phase 6 `loading=lazy`, width/height, GitHub cache — not re-done.
- NOTE conflict: this task says **remove custom cursor** + **one
  background**; my repo has these removed/trimmed. But my prior
  `interactive-fx` shatter/flashlight/pond/photo + `#bg-video` + noise
  + ambient exist; **not** forcibly removed (not required here).
