# Tokens

All variables live in `assets/qubix.css`. Values match the production Qubix site.

## Colour

| Token | Value | Use |
|---|---|---|
| `--grey-900` | `#07080a` | Page background, dark button text contrast |
| `--grey-800` | `#0c0d0f` | Card gradient end, menu panel, footer link tile |
| `--grey-700` | `#111214` | Card gradient start, dropdown panel |
| `--grey-600` | `#1b1c1e` | Dividers, badges, hairlines |
| `--grey-500` | `#2f3031` | Text on light buttons, dot patterns |
| `--grey-400` | `#434345` | Decorative or muted calendar days only |
| `--grey-300` | `#6a6b6c` | Secondary heading line, labels, mono metadata |
| `--grey-200` | `#9c9c9d` | Body copy, nav links, secondary text |
| `--grey-100` | `#cdcece` | Bright secondary text, pressed controls, active menu rows |
| `--grey-50` | `#e6e6e6` | Light primary button, pressed chip fill |
| `--red` / `--brand-accent` | `#ff6363` | Eyebrows, selection, error text, focus accents, ElectricBorder core |
| `--blue` | `#57c1ff` | Info, "New" tag gradient start |
| `--green` | `#59d499` | Success, operational status dot |
| `--yellow` | `#ffc533` | Warning |

Hero atmosphere colours:

| Token | Value | Use |
|---|---|---|
| Silk base | `#8f2747` | Shader body colour |
| Silk sheen | `#ffd9e2` | Highlight ribbons |
| ElectricBorder core | `#ff6363` | Announcement border |
| ElectricBorder glow | `#ff9c9c` | Outer sparks and bloom |

Danger recipe: text `#ff6363`, fill `#2c1617`, border `#833637`, hover fill darker. Success recipe: text `var(--green)`, fill `rgb(89 212 153 / 0.1)`, border `rgb(89 212 153 / 0.3)`.

White overlays:

| Value | Use |
|---|---|
| `#ffffff05` | Bento card fill, subtle panels |
| `#ffffff0a` | Chip default fill, glass card hover overlay |
| `#ffffff0d` | Input, textarea, select and date trigger fill, dividers |
| `#ffffff1a` | Strong highlight, selected row, active border |
| `#ffffff26` | Navbar inset highlight, card top hairline |
| `#ffffff40` | Dark button ring, hover border |
| `#ffffff80` | Placeholder text, focus ring |
| `#ffffff99` | Field labels |

## Typography

Inter for all UI and copy. Geist Mono for eyebrows, hints, badges, metadata, calendar chip and counts.

| Role | Size / line | Weight | Tracking | Notes |
|---|---|---|---|---|
| Hero h1 | 36px, 48px from 420px, 64px from 720px / 1 | 600 | -0.02em | Max 440px, 540px from 720px; features `"ss08","ss02","liga" 0`; subtle drop shadow |
| Hero text | 14px, 18px from 720px / 1.5 | 400 | 0.2px | Max 480px, balanced |
| Page hero h1 | `clamp(38px, 6vw, 56px)` / 1.04 | 600 | inherited | Max 840px |
| Page hero text | 16px, 18px from 720px | 400 | 0.2px | Max 620px |
| Two-line section heading | 18px, 20px from 720px / 1.6, 1.25 | 500 | 0.2px | `h2` white, `p` grey-300 |
| Centred feature title | 32px / 1.2 | 500 | -0.025em | `p` 15px, 18px from 768px, #ffffff80 |
| Card title | 16px / 1.5 | 500 | 0 | Max 450px |
| Card text | 15px / 1.5 | 400 | 0 | #ffffff80, max 450px |
| Body base | 14px / 1.6 | 500 | 0.2px | Features `"liga","calt","kern","ss03"` |
| Eyebrow | 12px / 16px mono uppercase | 500 | 0.12em | `#ff6363`, margin-bottom 5px |
| Mono hint | 12px / 1.6 mono | 400 | normal | `--grey-200` |
| Kbd | 11px / 1 | 400 | normal | 18px min height, 6px radius, inset ring |
| Quote | 20px / 1.6 | 400 | 0 | `--grey-300`, key phrase `em` white, max 490px |
| Feature wall | 24px / 1.6 | 500 | 0.2px | `--grey-300`, active button white with blue text glow |
| Membership card | container units | 500 | -0.01em to -0.02em | Number 9.5cqw, name 4.2cqw, labels 2.7cqw, brand 4.6cqw, tier 3cqw |

Card titles and body never go below 12px. Uppercase is reserved for mono eyebrows and metadata.

## Space, radius, layout

- Space scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96, 112, 168, 224px.
- Section padding: 168px block mobile, 224px block from 720px. Qubix bands use 72px, 112px from 720px.
- Radius: 4, 6 (keys, tags, kbd), 8 (buttons, inputs, chips), 10 (menu rows, calendar cells), 12 (panels, icons), 14 (menu panel, work image), 16 (navbar, glass cards), 20 (tinted cards, work tiles, bento mobile), 22/23 (announcement), 26 (app window), 30 (bento desktop, calendar), 99 (round arrow buttons, pills).
- Containers: `--w-xs` 746px, `--w-sm` 1064px, `--w` 1204px default, `--w-lg` 1280px. Bento uses 1060px (`qx-wrap--sm`).
- Desktop navbar width 1204px max, 76px tall, 16px from viewport top. Mobile navbar 58px tall.
- Breakpoints: 420 (hero type), 720 (layout and section spacing), 768 (bento and card radius), 880 (navbar expands, keyboard becomes two columns), 980 (people row centres, contact splits), 1024 (reel head stacks).
- Homepage order and long pages use 24px inline padding.

## Surface recipes

| Surface | Background | Edge | Shadow |
|---|---|---|---|
| Navbar | `linear-gradient(137deg, #111214 4.87%, #0c0d0f 75.88%)` at 60-75% alpha, blur 20px | 1px `--card-border` | `inset 0 1px 1px #ffffff26, 0 6px 20px -4px #0009` |
| Card | `linear-gradient(137deg, #111214 4.87%, #0c0d0f 75.88%)` | Masked 1px gradient brighter at corners | `inset 0 1px #ffffff1a` |
| Soft bento card | `#ffffff05` | Masked 1px gradient `#ffffff1a -> #ffffff0f -> #ffffff1a` | None beyond hairline |
| Glass card | `linear-gradient(137deg, #111214bf, #0c0d0fe6)`, blur 10px | 1px `--card-border` | `inset 0 1px 1px #ffffff26` |
| Panel | `linear-gradient(45deg, #0c0d0f, #07080a)` | 1px `--card-border` | `inset 0 1px #ffffff1a` |
| Tinted card | `radial-gradient(94% 78% at 50% 30%, tint-a, tint-b)` | `inset 0 0 0 1px #ffffff0f`, `inset 0 1px #ffffff1a` | `0 0 20px 3px tint-glow, 0 0 40px 20px tint-glow` |
| Primary light button | `#e6e6e6` | None | `0 0 0 2px #00000080, 0 0 14px #ffffff30, inset 0 -1px .4px #0003, inset 0 1px .4px #fff` |
| Dark button | `linear-gradient(#ffffff08, #ffffff1a)` | `0 0 0 1px #ffffff40` | `inset 0 1px #ffffff0d, inset 0 -1px #0003` |
| Ghost button | Transparent, text white | None | None |
| Danger button | `#2c1617`, text `#ff6363` | `0 0 0 1px #833637` | `inset 0 1px #ff7f7f1c, inset 0 -1px #0003` |
| Input / textarea / trigger | `#ffffff0d` | 1px `#ffffff0d`; hover `#ffffff40`; focus `#fff6` | None |
| Menu panel | `#111214` | 1px `rgba(255,255,255,.12)` | `0 18px 50px rgba(0,0,0,.65), inset 0 1px 0 rgba(255,255,255,.08)` |
| Calendar panel | `#0c0d0f` | 1px `rgba(255,255,255,.08)` | Same as menu, radius 30px |
| App window | `rgba(17,18,23,.96)`, blur 30px | Inset 1px 10% white | `0 16px 48px 8px #0003, 0 4px 8px #0006, 0 12px 32px #000c`, radius 26px |
| Tabs track | `--card-bg` | Masked 1px `--card-border` | `inset 0 1px #ffffff1a`, radius 31px |
| Tabs pill | `radial-gradient(51% 92% at 51% 8%, #5a5a5a, #1a1a1a)` | `inset 0 0 0 1px #ffffff14` | None, radius 36px |
| Membership card | Graphite `linear-gradient(155deg, #3a3b3f, #232427 46%, #17181a)` or pearl `linear-gradient(155deg, #f7f6f2, #ecebe6 50%, #dedcd5)` | Inset 1px edge + 5% white ring | `0 22px 40px -18px rgba(0,0,0,.5)`, rotating with tilt |

## Capability tint recipes

Set `--tint-a`, `--tint-b` and `--tint-glow` on `.qx-tint`.

| Hue | a | b | glow | Used for |
|---|---|---|---|---|
| Indigo | `rgb(32 35 91/.7)` | `rgb(7 9 33/.7)` | `rgb(7 13 79/.05)` | Web design, Web apps |
| Blue | `rgb(43 94 180/.7)` | `rgb(13 16 35/.42)` | `rgb(7 40 79/.1)` | Product UI, PairSpace, Ray launcher |
| Aubergine | `rgb(74 21 75/.7)` | `rgb(29 5 29/.42)` | `rgb(74 21 75/.1)` | Brand systems, Technical direction |
| Green | `rgb(13 110 48/.7)` | `rgb(8 53 24/.42)` | `rgb(46 212 105/.05)` | APIs and platforms, Automation |
| Violet | `rgb(58 36 120/.7)` | `rgb(17 11 38/.42)` | `rgb(58 36 120/.1)` | Shen |
| Purple | `rgb(82 48 145/.7)` | `rgb(26 11 51/.14)` | `rgb(82 48 145/.1)` | AI features |
| Ember | `rgb(120 42 28/.7)` | `rgb(42 13 8/.42)` | `rgb(160 72 35/.08)` | F1 Fan Paddock |

## BoardUI dark token mapping

Used by the BoardUI `Dropdown` and `DatePicker` in the contact flow. Defined under `.dark` in the app stylesheet:

```css
.dark {
  --color-background-full: #07080a;
  --color-background-primary-default: #111214;
  --color-background-primary-hover: #1b1c1e;
  --color-background-primary-active: #1b1c1e;
  --color-background-secondary-default: #0c0d0f;
  --color-background-secondary-hover: rgba(255, 255, 255, 0.08);
  --color-background-tertiary-default: #1b1c1e;
  --color-background-tertiary-hover: #232427;
  --color-text-primary: #ffffff;
  --color-text-secondary: #9c9c9d;
  --color-text-tertiary: #6a6b6c;
  --color-foreground-icon-primary: #ffffff;
  --color-foreground-icon-secondary: #9c9c9d;
  --color-border-button-default: rgba(255, 255, 255, 0.1);
  --color-border-button-hover: rgba(255, 255, 255, 0.2);
  --color-border-focus-ring: rgba(255, 255, 255, 0.5);
  --color-dropdown-item-hover-background: rgba(255, 255, 255, 0.08);
  --color-date-range-background: rgba(255, 99, 99, 0.18);
  --color-date-range-edge-background: #ff6363;
  --color-accent-500: #ff6363;
}
```

Import only BoardUI `styles/theme.css` and `styles/typography.css` in an existing site. Importing `styles/globals.css` replaces the body reset and conflicts with Tailwind preflight expectations. In a standalone demo use `.qx-menu` and `.qx-cal` instead.

## Tailwind v4 mapping

```css
@theme {
  --color-paper: #07080a;
  --color-ink: #ffffff;
  --color-body: #9c9c9d;
  --color-faint: #6a6b6c;
  --color-surface: #0c0d0f;
  --color-surface-2: #111214;
  --color-surface-3: #1b1c1e;
  --color-line: rgba(255, 255, 255, 0.08);
  --color-line-strong: rgba(255, 255, 255, 0.18);
  --color-accent: #ff6363;

  --font-sans: var(--font-inter), "Inter", system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), "Geist Mono", ui-monospace, monospace;

  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-2xl: 20px;
  --radius-3xl: 30px;

  --ease-out-quint: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-out-cubic: cubic-bezier(0.215, 0.61, 0.355, 1);
}
```

Important production note: an unrelated HeroUI token bridge overrides `--accent` with `!important` in dark mode, so eyebrows use explicit `#ff6363` / `--brand-accent` rather than `var(--accent)` inside component rules. Do the same in any new CSS so accent text never resolves near-black.
