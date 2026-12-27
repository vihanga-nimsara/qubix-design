# Motion

Motion is quick, small and purposeful. The interface responds; it never performs. Only transform, opacity, filter and colour animate. No bounce, no overshoot (except a small press spring on keys), no scroll-jacking.

## Easing and duration

| Token | Value | Use |
|---|---|---|
| `--ease-out-quint` | `cubic-bezier(.23, 1, .32, 1)` | Keys, card tilt settle, image hover |
| `--ease-out-expo` | `cubic-bezier(.16, 1, .3, 1)` | Dialogs, overlays, tooltips |
| `--ease-out-cubic` | `cubic-bezier(.215, .61, .355, 1)` | Reveals, reel entrance |
| `--ease-swap` | `cubic-bezier(.4, 0, .22, .96)` | Swapping window content |
| `--ease-press` | `cubic-bezier(.34, 1.56, .64, 1)` | Small press feedback |

Durations: 0.1s press, 0.15s dialog and link tiles, 0.2s buttons and nav, 0.3s default (colour, tabs, borders), 0.4s tooltip and chevrons, 0.5s key dimming, 0.7s reveals, 0.8-1s hero entrance. Membership card tilt spring: `stiffness 170, damping 20, mass 0.6`.

## Event map

| Event | Motion |
|---|---|
| Hero entrance | Rise 20px and fade once, 0.7-1s cubic-bezier(.22,1,.36,1); hero text and actions delayed 0.3s to 0.62s via `--delay` |
| Page intro entrance | Eyebrow, title, text, children stagger 0s, 0.08s, 0.18s, 0.26s |
| Silk atmosphere | Continuous WebGL flow at speed 2.9, ripple 1.8, wave 1.6, glow 0.45, fade 1. Mouse interaction on. Pauses offscreen and under reduced motion |
| Electric announcement | Animated electric strand around border, speed 1.1, flicker 0.4, intensity 0.95. CSS fallback rotates conic border every 4s linear |
| Nav links | Colour 0.2s grey-200 to white. Arrow shifts 2px right, or 2px right and up for external links |
| Mobile nav | Grid rows 0fr to 1fr 0.3s; toggle rotates 180deg 0.5s with crossing lines |
| Button hover | Background or ring change 0.2s; submit glow fades in 0.3s; press scale 0.98 in 0.1s |
| Card hover | Light changes: tint card gets soft-light vignette, arrow ring brightens, glass gets 4% white overlay, work image scales 1.03. Card does not lift |
| Key hover / press | Down 1px hover, 2px press with collapsed key shadow, 0.2s. Physical key press mirrors to matching `data-key` |
| Key glow | Red text glow and halo on `is-glowing`, 1.5s |
| Sliding tabs | Pill moves and resizes 0.3s; active label turns white 0.3s |
| Capability reel | Cards rise 20px and fade 0.7s with stagger; scroll-paging buttons scroll between cards, smooth unless reduced motion |
| Membership card | Intro light sweep 2.2s once when in view (delay 0.3s). Pointer tilt max 11deg rotateY / 8.8deg rotateX, spring settle, foil band shifts with pointer, glare radial follows pointer. Leaving resets to centre |
| FAQ accordion | `grid-template-rows` 0fr to 1fr 0.2s; answer opacity 0.2s; chevron rotates 180deg 0.4s |
| Testimonial switch | Quote swaps with blur-in `qx-anim-blur` 0.5s; active person card glow static |
| Error alert | Gentle horizontal shake 3px, 0.3s |
| Reveal on scroll | `[data-reveal]` rises 20px and fades 0.7s when 8% into viewport, once. Only hidden when JS adds `.qx-js`; content visible without JS or when reduced motion |

## Reduced motion

`prefers-reduced-motion: reduce` must:

- Stop Silk / `.qx-silk::before` animation; keep a static gradient.
- Stop ElectricBorder / `.qx-electric::before` orbit and hide flicker; keep a solid border.
- Stop `[data-reveal]` transform and opacity hiding; show content immediately.
- Disable membership card tilt and glare; keep the flat card.
- Stop shimmer, caret blink, round border orbits, marquee and all infinite loops.
- Keep colour changes and focus states; remove transitions on buttons, chips, inputs and images.
- Set `scroll-behavior: auto` so anchor jumps are instant.

The site uses `@media (prefers-reduced-motion: reduce)` blocks in `qubix.css` and runtime `matchMedia` checks in Silk, ElectricBorder, MembershipCard and `motion.js`.

## Implementation notes

- `assets/motion.js` is optional and has no dependencies. Load with `defer`. It adds `.qx-js`, sets up IntersectionObserver reveals, mobile menu, sliding tabs (emits `qx:tab` CustomEvent with `{ index, value }`), reel paging via `[data-reel]`, physical key presses, FAQ accordion and membership tilt.
- Sliding tab pill geometry: set `--pill-x` to `button.offsetLeft` and `--pill-w` to `button.offsetWidth` inside the `.qx-tabs` container. Recompute on resize with ResizeObserver.
- CSS entrances use `animation: ... backwards` with `--delay` so first paint is stable. Content must never depend on JS to become readable.
- Product windows and capability cards are static imagery built in HTML/CSS; they do not animate continuously. The only continuous motion on a page is hero Silk and one announcement border.
- Do not add scroll-triggered pinning, parallax libraries, page-load loaders, staggered table rows or per-row list entrances.
