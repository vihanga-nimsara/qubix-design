# Components

Markup for every component below is in `assets/demo.html`. Styles are in `assets/qubix.css` (`qx-*` base primitives, `qb-*` Qubix helpers). The production Next.js site uses the same rules under legacy class aliases.

## Navbar

Floating glass bar, fixed 16px from the top, up to 1204px wide, 76px tall from 880px (58px below). Radius 16px, 1px hairline, 37deg dark gradient, 20px backdrop blur, inset top highlight and soft drop shadow. Left: 28px rounded Qubix logo tile + 16px wordmark. Centre: 14px/500 links in `--grey-200`, no underline or pill; "Changelog" carries a `New` tag. Right: Sign in link and the single light "Start a project" button with a north-east arrow.

Below 880px the bar's menu collapses into a `grid-template-rows: 0fr` panel. The toggle is three 1px lines that cross and rotate 180deg over 0.5s; opening the menu grows the bar to become the menu, with links stacked and actions below a divider. Escape closes and returns focus to the toggle. The current page link gets `aria-current="page"`.

Navbar does not cover anchored headings: `[id] { scroll-margin-top: calc(var(--nav-h) + 32px) }`.

## Buttons and links

| Class | Use |
|---|---|
| `.qx-btn .qx-btn--light` | One primary action per view. `#e6e6e6`, dark `#2f3031` text, luminous inset highlights |
| `.qx-btn .qx-btn--dark` | Secondary action. White 3% to 10% gradient, 1px `#ffffff40` ring |
| `.qx-btn .qx-btn--ghost` | Quiet inline action, transparent, white text |
| `.qx-btn .qx-btn--danger` | Destructive action, `#ff6363` on `#2c1617` |
| `.qx-btn--sm` / `.qx-btn--lg` / `.qx-btn--block` / `.qx-btn--icon` | 32px, 44px, full width, square icon-only |
| `.qx-link` | 16px text link in grey-200, turns white, arrow shifts 2px |
| `.qx-round` | 40px round icon button with card gradient, used for reel paging |

Buttons are 36px high by default, radius 8px, 8px 12px padding, 14px/500, gap 8px. Icons are 16px. Hover changes colour or arrow translation only. Do not lift, scale or bounce buttons.

## Form fields

Base classes: `.qx-label`, `.qx-input`, `.qx-textarea`, `.qx-error`, `.qx-submit`, `.qb-chip`.

- Inputs and triggers are 42px high, radius 8px, `#ffffff0d` fill, 1px `#ffffff0d` border, hover border `#ffffff40`, focus border `#fff6`. Placeholder `#ffffff80`.
- Textarea min-height 132px, 14px/1.6, vertical resize only.
- Labels are 12px/14px, `#fff9`, 8px below spacing.
- Errors are 12px/500 mono in `#ff6363`, 5px above the field.
- Inline errors pair with `aria-invalid` and `aria-describedby`; invalid fields get `#833637` border. On submit focus moves to the first invalid field.
- `noValidate` on the form; write real validation messages. Example copy: "Add your name so we know who to reply to.", "Enter a valid email, like you@company.com."
- Chips `.qb-chip` are 32px high, radius 8px, 13px/500, default fill `#ffffff0a` with hairline. Pressed state flips to light `#e6e6e6` fill with dark text and the primary-button glow stack, `aria-pressed="true"`.
- Submit block `.qx-submit` wraps a full-width light button with a blurred multicolour conic glow that appears on hover or focus-within.
- Success state replaces the form with a green-tinted icon disc, "Email draft ready." heading, explanation, and "Write another" / "Email directly" actions.

## Custom dropdown (BoardUI Dropdown)

Never use a native select. The contact form's Budget field uses BoardUI `Dropdown` from `@/components/base/dropdown/dropdown`:

- Trigger is a `<button>` styled like `.qb-select-trigger` (same height, fill, border, radius), value on the left, chevron on the right that rotates when open. `id="contact-budget"`.
- Panel uses `DropdownPopover` with `placement="bottom start"`, `offset={6}`, `variant="compact"`, className `w-[var(--trigger-width)]` so the menu matches the trigger width.
- `DropdownGroup label="Project budget"` holds `DropdownItem` rows. Rows are 36px high with 8px padding, radius 10px. Selected row gets `selected` and a check icon (`RiCheckLine`), hover/selected background `rgba(255,255,255,.08)`.
- Selecting calls `update("budget", value)` and closes the menu. Clicking outside, Escape, or clicking the trigger closes it.
- Portal rendering is required because the form card has `overflow: hidden`.

Standalone CSS equivalent: `.qx-menu`, `.qx-menu__label`, `.qx-menu__item` (shown open in `demo.html`).

## Date picker (BoardUI DatePicker)

Use BoardUI `DatePicker` from `@/components/base/date-picker/date-picker` for date selection. Never use native `<input type="date">`.

- Field label: "Target launch (optional)". The trigger sits in `.qb-date-row` beside an optional `.qb-date-clear` button.
- Trigger shows a 16px calendar icon and text: "Select date" or formatted date such as "Dec 29, 2026". Apply `.qb-date-trigger` so it blends into the dark field row.
- `value` is `CalendarDate | null` from `@internationalized/date`; `minValue={today(getLocalTimeZone())}` disables past days. `onChange={setDeadline}`.
- Popover opens bottom-end, radius 30px, dark `#0c0d0f` surface, 326px month panel, two-letter weekday header, 32px day cells, selected day as a full red `#ff6363` pill, today marked, unavailable days faded. Footer has editable `DD/MM/YYYY` chip, Cancel and Apply. Apply is disabled until a valid date is pending.
- On mobile the popover is 342px wide and React Aria keeps it 12px inside a 390px viewport.
- "Clear" removes the selected date and returns the trigger to "Select date".
- Selected date is included in the submitted mailto body as `Target launch: YYYY-MM-DD` when present.

Standalone CSS equivalent: `.qb-date-row`, `.qb-date-trigger`, `.qb-date-clear`, plus `.qx-cal` markup in `demo.html`.

## Cards and surfaces

- `.qx-card` / `.qx-card__visual` / `.qx-card__title` / `.qx-card__text`: bento and soft cards. Mobile padding 15px radius 20px; 768px+ padding 24px radius 30px. Masked 1px gradient edge plus inset top highlight. Visual always comes before title and text, filling remaining space. `.is-wide` spans both columns in `.qx-bento` (gap 15px mobile, 30px desktop).
- `.qx-panel`: bordered gradient panel with `.qx-panel__visual` (min-height 208px) and `.qx-panel__body`; used for process panels.
- `.qx-glass`: community link cards. 24px padding, radius 12px, translucent dark gradient with blur, hover overlay `#ffffff0a`. Header has title left and mono role/handle right. CTA text plus 14px arrow.
- `.qx-tint`: horizontal reel card for capabilities. Width 300px mobile, 360px from 720px, radius 20px. Header has 52px icon tile, 18px title and 36px arrow tile. Description 16px with bottom hairline. Art area min-height 240px, padding 24px, holds a membership card. Hover adds soft-light vignette, it does not move the card.
- `.qx-badge`, `.qx-tag`, `.qx-kbd`: compact metadata. Badge is 26px rounded 6px in `--grey-600`; tag is blue text with gradient hairline; kbd is 18px tall with inset ring.
- `.qb-work-tile`: work card with 16:10 image area and 20px padded body. Image scales to 1.03 on hover.
- `.qb-change`: changelog card with meta row, version badge, date, tags, 22px title, description, bullet list and optional 16:9 media.

## Sliding tabs and FAQ

- `.qx-tabs` is a pill track: padding 8px, radius 31px, card gradient, hairline edge, inset highlight. Buttons are 46px high, radius pill, 14px/500, grey-200 turning white. `.qx-tabs__pill` is positioned by JS through `--pill-x` and `--pill-w`, radius 36px, radial dark-grey highlight, slides in 0.3s. The active button has `aria-pressed="true"`. Counts use `.qx-tabs__count` in mono.
- `.qx-faq` is max-width 700px centered. Items separated by 1px `#ffffff14`. Questions are 16px/600, 24px vertical padding, chevron rotates 180deg in 0.4s. Answers use `grid-template-rows: 0fr` to `1fr`, 0.2s; hidden panel has `role="region"` and `aria-labelledby`. First question is open by default on pricing.

## Membership card

Source: Prestige UI, MIT License (`assets/MembershipCard.tsx`). React props: `name`, `number = "0042"`, `tier = "Founding member"`, `since = "Nov 2026"`, `brand`, `tone = "graphite" | "pearl"`, `intro = true`, `className`.

Anatomy:

- Aspect ratio 85.6 / 54, width 420px max, `container-type: inline-size`, radius `1.9% / 3.01%`.
- Brushed metal grain via repeating horizontal gradient.
- Security print: 14 guilloche waves and a 7-layer rosette drawn as an inline SVG mask, tinted with the card's print colour.
- Foil band: 260% oversized linear gradient, `screen` blend on graphite, `multiply` on pearl, masked to the print, moving with pointer position.
- Glare: radial highlight following the pointer, blend overlay, omitted under reduced motion.
- Top-lit edge and printed content: brand top-left, tier top-right, large tabular number, bottom row with `Member` name and `Since` year.
- Pointer tilt: max 11deg rotateY and 8.8deg rotateX, spring `stiffness 170, damping 20, mass 0.6`. Intro sweep runs once when in view (2.2s, delay 0.3s). Reduced motion freezes tilt and glare.
- In the "It works across your stack" reel: pass capability title as `name`, metric as `number`, category label as `tier`, `since="2026"`, Qubix brand lockup as `brand`, alternate `graphite` and `pearl` tones. Cards sit inside `.qx-tint__art`.
- Standalone CSS version: `.qx-mcard` with `data-tone`, layered children `.qx-mcard__grain`, `__print`, `__foil`, `__glare`, `__edge`, `__body`; tilt handled by `assets/motion.js`.

## Windows, keys and product UI

- `.qx-window`: command-palette-like window, max 750px, min-height 380px, radius 26px, dark translucent surface with deep layered shadow. `.qx-window__search` is 64px high with icon, typed query and caret, right-side hint and kbd. `.qx-window__body` holds a group label and 38px `.qx-row` rows. Selected row has `is-selected` (white 10% fill, hairline, brighter text). Footer shows kbd hints.
- `.qx-field-demo` and `.qx-suggest`: large faux search field with caret and a fading suggestion list.
- `.qx-key`: 110px square, radius 11px, dark gradient, layered key shadow. Text keys are 208px wide. Hover presses 1px, `.is-pressed` moves 2px with collapsed shadow. `.is-glowing` lights key `D` with red text glow. `.is-dim` drops to 20% opacity.
- `.qx-shimmer`: loading label with gradient shimmer, falls back to static under reduced motion.
- `.qx-caret`: 1s step-end blinking caret.

## Page intro and page CTA

`PageIntro`: `.qx-hero.qb-page-hero` with optional glow, red mono eyebrow, animated h1, supporting text, optional children. Home hero uses Silk; subpages use plain dark ground with subtle radial glow and no Silk.

`PageCta`: centred two-line `.qx-heading`, 56px gap mobile / 80px desktop, large light "Start a project" button with north-east arrow, mono hint "hello@qubix.space · Colombo / remote".

## Footer

Top hairline on `--grey-600`, subtle radial white glow at top, padding bottom 64px. Four columns max 1064px: Studio, Company, Services, Connect. Column titles 14px/500 with 40px bottom margin; links grey-200 turning white, 20px stack gap. Newsletter row `.qx-newsletter` with logo lockup, "Subscribe to the studio notes." heading, one-sentence description and email input plus light Subscribe button. Bottom row has copyright, green operational dot and social icon buttons.

## Special hero visuals

- **Silk.** Add the React Bits `Silk` component as a full-bleed layer inside `.qb-hero__bg`, behind `.qb-hero__scrim`. Use the exact props listed in `SKILL.md`. The shader is pause-aware via IntersectionObserver and reduced-motion checks. Keep `pointer-events: none` on the wrapper so hero links stay clickable; Silk still reads window pointer movement for interaction.
- **Scrim.** Two stacked gradients: vertical from dark top through clear middle to page colour `#07080a` at the bottom, plus a radial vignette at centre. Keeps the headline readable and blends the hero into the next section.
- **Electric announcement.** Wrap `.qx-announce` in `.qx-electric` (CSS stand-in) or React Bits `ElectricBorder` with the exact props in `SKILL.md`. Only one electric element per page. The icon tile is 44px with a 28pxPairSpace logo image or app icon. Text: bold 15px white title and 13px grey-200 subtitle with north-east arrow.
