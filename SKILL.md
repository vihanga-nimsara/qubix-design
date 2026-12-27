---
name: qubix-design
description: "Build web UI in the Qubix studio design system: near-black surfaces, light-built depth, hairline glass, tactile light and dark buttons, editorial Inter + Geist Mono type, vivid capability tint cards, graphite/pearl foil membership cards, command-palette windows, bento grids, custom dropdown and date picker patterns, and fast restrained motion. Use this whenever the user asks for a Qubix look, a premium dark studio or agency site, dark portfolio or SaaS landing page, glass dark navbar, glowing tint cards, foil membership cards, or Qubix design tokens and motion, even if they only mention one component."
---

# Qubix design skill

The Qubix design language, extracted from the production studio site at `https://qubix.zagan.space` (December 2026). Dark only. Depth comes from light and hairlines, not heavy borders. Colour is rare and always has a source. Typography does most of the work, and motion is quick, small and purposeful.

All measurements below come from the live site. The standalone CSS in `assets/qubix.css` uses the `qx-*` prefix for base primitives and `qb-*` for Qubix page helpers. The production Next.js app uses the same rules under its own legacy class aliases.

## Files

| File | Use |
|---|---|
| `assets/qubix.css` | Standalone tokens, base components, Qubix additions, form controls, overlay surfaces, membership card and reduced-motion fallbacks. Copy it into a project or port the parts you need. |
| `assets/motion.js` | Optional zero-dependency behaviours: scroll reveal, mobile menu, sliding tabs, reel paging, key presses, FAQ accordion, membership card tilt. |
| `assets/demo.html` | Every core section and component on one page. Open it in a browser and read the markup. |
| `assets/MembershipCard.tsx` | React source for the Prestige UI membership card (MIT) used in capability cards. |
| `assets/qubix-logo.png`, `assets/pairspace-logo.png` | Demo brand marks. Replace with your own when adapting the style. |
| `references/tokens.md` | Colour, typography, spacing, radii, surfaces, tints, Tailwind v4 and BoardUI token mapping. |
| `references/components.md` | Component anatomy and rules: navbar, buttons, forms, menus, date picker, cards, tabs, FAQ, membership card, windows, footer. |
| `references/sections.md` | Homepage section sequence and anatomy, plus pricing, blog, article, changelog, contact, sign-in and 404 patterns. |
| `references/motion.md` | Easings, durations, keyframes and which motion suits which event. |
| `references/content.md` | Voice, copy rules, founder facts, CTA labels and accessibility checklist. |

## Workflow

1. **Check the stack.** Plain HTML: copy `assets/qubix.css` and `assets/motion.js`, then write semantic markup from `assets/demo.html`. Tailwind or CSS modules: put the tokens from `references/tokens.md` into the theme and port component rules, keeping the light-built shadow stacks intact.
2. **Load the typefaces.** Inter (400, 500, 600) for everything, Geist Mono (400, 500) for eyebrows, kickers, captions, dates and hints. In Next.js use `next/font/google` Inter with `variable: "--font-inter"` and `geist/font/mono`. Do not substitute a rounded or geometric display face.
3. **Set the ground first.** Page is `#07080a`, dark theme only. No light mode. Do not place alternating coloured bands behind sections. Separate with vertical spacing (168px mobile, 224px desktop) and occasional hairlines.
4. **Pick sections.** For a landing page choose four to seven from `references/sections.md` in the order listed. Copy markup from `assets/demo.html`, then replace copy and imagery with the user's product.
5. **For one component**, copy its markup from `demo.html` and its rules from `components.md`. Do not invent new card surfaces, gradients or radii when an existing class applies.
6. **Render and compare.** Check at 1440px and 390px wide, with JavaScript on and off, and with `prefers-reduced-motion: reduce`. Run the checklist at the end of this file.

## What makes it look right

- **Depth comes from light, not borders.** Surfaces use a slight gradient, 6% white hairline and inset top highlight, as if lit from above. Cards, panels and the glass navbar all carry `inset 0 1px` highlights. Without them, dark cards look flat.
- **Near-black, never pure black.** Page ground is `#07080a`. Surfaces rise only to `#0c0d0f` and `#111214`. Let text and glows carry brightness.
- **Editorial type before decoration.** Two-line section headings are small: a white line and a grey second line at the same size (18px, 20px from 720px). Only the hero and page intros are large. Uppercase is reserved for 12px mono eyebrows in brand red `#ff6363`.
- **One bright primary action per view.** The light button (`#e6e6e6`, dark text, `#2f3031`) is the brightest thing on the page. Everything else is a dark button, soft button or text link. Never place two light buttons side by side.
- **Colour is rare and has a source.** Monochrome UI. Brand red appears on eyebrows, selection, error states, focus dots and the ElectricBorder announcement. Other hues live inside capability cards as dark radial tints with a faint matching outer glow. No page-wide gradients or purple washes. No rainbow gradients except tiny hover glows on submit buttons.
- **Show studio artefacts.** Visuals are believable product UI: command palette windows, field demos, keyboard keys, membership cards with security print and foil, browser frames and work thumbnails. Avoid icons floating in empty circles or stock art.
- **Membership cards carry the stack section.** The four capability cards in "It works across your stack" end with a graphite or pearl membership card showing capability, number, tier and year. Alternate tones for rhythm. Tilt and foil react to the pointer, never to scroll.
- **Motion is fast and small.** Hover 0.15s to 0.3s. Arrows move 2px. Entrances rise 20px and fade once. Cards do not lift or scale on hover; light changes instead. Membership tilt is springy and confined to the card. Loops are limited to hero atmosphere and the announcement border.
- **Copy is calm and direct.** Short declarative sentences. No em dashes. Plain words, concrete numbers, fixed scope, weekly demos, one team. See `references/content.md`.

## Minimal example

```html
<article class="qx-card">
  <div class="qx-card__visual"><!-- product window or demo --></div>
  <h3 class="qx-card__title">A clear path from brief to launch.</h3>
  <p class="qx-card__text">Every engagement moves through the same four checkpoints, with a working demo at each one.</p>
</article>
<a class="qx-btn qx-btn--light" href="/contact">
  Start a project
  <svg class="qx-arrow" data-dir="ne" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 11.5l7-7M6 4.5h5.5V10"/></svg>
</a>
```

## Special components

- **Silk hero background.** Production mounts the React Bits Silk shader behind the hero with `color="#8f2747"`, `sheenColor="#ffd9e2"`, `speed={2.9}`, `scale={1.25}`, `sheen={0.5}`, `depth={1}`, `glow={0.45}`, `noiseIntensity={1.5}`, `mouseInteraction`, `clickRipple={false}`, `intro`, `ripple={1.8}`, `wave={1.6}`, `variation={5}`, `interactionStrength={1}`, `fade={1}`, `lightMode={false}`. Always layer the Qubix scrim from `qubix.css` over it. `assets/qubix.css` ships `.qx-silk`, a CSS-only stand-in for demos.
- **ElectricBorder announcement.** Production wraps the PairSpace early-access card in the React Bits ElectricBorder with dark theme, `color="#ff6363"`, `glowColor="#ff9c9c"`, `speed={1.1}`, `chaos={0.85}`, `spread={26}`, `thickness={1.6}`, `strands={2}`, `glow={0.55}`, `intensity={0.95}`, `flicker={0.4}`, `borderRadius={22}`. Use it on one element per page. `qubix.css` ships `.qx-electric` as the CSS stand-in.
- **MembershipCard.** React component from Prestige UI (MIT) in `assets/MembershipCard.tsx`. Props: `name`, `number`, `tier`, `since`, `brand`, `tone="graphite" | "pearl"`, `intro`, `className`. It renders security print, foil, glare and a pointer-driven 3D tilt. In the stack cards pass the capability title as `name`, its metric as `number` (for example `05`, `80+`, `01`, `04`), the category as `tier`, `since="2026"`, a Qubix brand mark, and alternate tones. The standalone CSS version is `.qx-mcard`.
- **Dropdown and date picker.** The contact form uses BoardUI `Dropdown` (project budget) and `DatePicker` (optional target launch) with React Aria and BoardUI dark tokens mapped to this palette. Never ship native `<select>` or `<input type="date">` chrome in this design system. Use a full-width dark menu panel with a checked selected row, and a rounded dark calendar popover with month navigation, disabled past days, date chip, Cancel and Apply. See `references/components.md` for token mapping and behaviour.

## Adapting and rebranding

- Use the system, not Qubix's identity. Replace `qubix-logo.png`, pairspace marks, founder names, project names and studio copy when building for another product.
- Keep the greys. Change `--red` / `--brand-accent` and `--accent-rgb` if the brand needs a different accent, then re-derive capability tint cards from `references/tokens.md`.
- Never describe the result as another product's design system or reuse another product's name, logos, screenshots or copy. This is the Qubix design system.
- If the product has one founders story, keep the testimonial/people pattern to real named people only. Do not invent extra personas or placeholder companies.

## Checklist

- **Contrast.** Body copy is `--grey-200` (`#9c9c9d`) or brighter. `--grey-300` (`#6a6b6c`) is only for secondary lines, labels or large text. `--grey-400` is decorative only. Check red error text on dark fills.
- **Focus.** Every interactive element has a visible `:focus-visible` ring (`0 0 0 2px #ffffff80`, or inset white ring on cards).
- **Reduced motion.** `prefers-reduced-motion: reduce` stops Silk, ElectricBorder, orbit, shimmer, entrances and card tilt; content stays visible with JavaScript off.
- **Responsive.** Nothing scrolls sideways at 390px except intentional card reels and tables inside a scroll container. Test 360px too.
- **Nav offset.** Fixed navbar is 76px tall from 880px (58px below). Anchored sections need `scroll-margin-top: calc(var(--nav-h) + 32px)`.
- **Forms.** Labels on every field, `noValidate` with inline errors tied through `aria-invalid` and `aria-describedby`, focus moves to the first invalid field. Custom overlays use portals so card overflow cannot clip them.
- **Copy.** No em dashes. No placeholder Latin. Only real named people. One primary light button per view.
- **Dark only.** No light theme toggle or mixed light sections unless the user explicitly asks for one.

## Files to reuse, not rebuild

Prefer the installed BoardUI components for dropdowns, date pickers and menus when working inside a BoardUI project. Prefer React Bits `Silk` and `ElectricBorder` registry components for hero atmosphere and electric announcement borders when available. Use `assets/MembershipCard.tsx` as supplied and pass brand/content through props.
