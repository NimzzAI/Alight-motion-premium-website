# Design: Alight Motion Premium Creator

The locked system. Every Hallmark run reads this first and all 10 routes share it. Change it on purpose; the file is the rule.

## System
- Genre: editorial
- Shape of the first page: Bento Grid (Banner hero)
- Theme: Ink (dealt 1/3, seed `creator-utility-tool-guided-915c·fd260581·2026-12-27·r0`)
- Axes: light/grotesk-sans/chromatic-teal · posture: restrained · modes: light+dark (`paper` default, derived `dark` toggle parity)

## Tokens
`src/tokens.css` is the source of truth. The roles:
```css
:root {
  --color-paper: oklch(99.5% 0.003 100);  --color-paper-2: oklch(97% 0.004 100);  --color-paper-3: oklch(94% 0.006 100);
  --color-ink: oklch(16% 0 0);  --color-ink-2: oklch(28% 0 0);  --color-muted: oklch(44% 0 0);  --color-rule: oklch(89% 0.004 100);
  --color-accent: oklch(50% 0.095 188);  --color-accent-ink: oklch(99.5% 0.003 100);  --color-focus: oklch(50% 0.095 188);
  --font-display: "Epilogue", ui-sans-serif, system-ui, sans-serif;  --font-body: var(--font-display);  --font-outlier: "IBM Plex Mono", ui-monospace, monospace;
  --radius-card: 12px;  --radius-control: 10px;  --radius-pill: 999px;  --rule-hair: 1px;  --shadow-card: 0 20px 40px oklch(20% 0 0 / 0.16);
}
```
The spacing scale, type scale, easings, durations, and `[data-mode="dark"]` re-derived tokens live in `src/tokens.css`.

## Controls
- Primary: `--color-ink` fill with `--color-paper` text · 10px radius · 44px–48px height (36px–40px inside dense app toolbars with 44px hit target)
- Secondary: `--color-paper-2` fill with 1px `--color-rule` border · same radius and height
- State tags: pill radius · pale teal (`--color-accent-soft` / `--color-accent-soft-ink`) for active/online, hairline outline for standby, ink fill for selected

## Motion
- Character: calm and crisp (60fps composite-only `transform` and `opacity`, `--dur-micro` 120ms / `--dur-short` 220ms, `--ease-out`). No resting loops, no hover zoom on images, no mouse spotlights, no scroll-hidden content; under `prefers-reduced-motion: reduce` every animation ends at once.

## Exports
`src/tokens.css` and `src/base.css` imported by `src/styles.css` with Tailwind v4 `@theme inline` mappings for shadcn/ui (`--color-signal` exposes Hallmark's teal accent while `--color-accent` remains shadcn's hover surface).
