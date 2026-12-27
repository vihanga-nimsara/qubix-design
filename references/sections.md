# Sections

Homepage order on the production site (December 2026):

Navbar -> Hero -> Studio window -> Keyboard statement -> Capability reel -> Process bento -> Work grid -> Testimonials -> Process panels -> Feature wall -> Community -> PairSpace waitlist -> Page CTA -> Footer.

Pick four to seven sections for most pages. `assets/demo.html` has working markup for each below, plus an Interface kit gallery for buttons, fields, overlays, FAQ and membership cards.

## Hero

Full-bleed Silk background inside `.qb-hero__bg` with `.qb-hero__scrim` over it. Content is centered, white, z-index above background. Desktop top padding 300px, bottom 112px, min-height 640px. Mobile top padding 210px.

Anatomy:

1. `h1` "Design, build and ship." at 64px/600 desktop (36-48px mobile), max 540px.
2. Supporting sentence, 18px/400 max 480px: "Qubix is a founder-led studio for web design, software, AI and brand, from first sketch to production."
3. Action row: light large "Start a project" with right arrow, dark large "See the work" with right arrow.
4. Mono hint: "Colombo / remote · Booking new work for Q1 2027".
5. Electric-bordered announcement card linking to `#waitlist`: PairSpace logo tile, bold "PairSpace early access is open", subline "One window for group projects. Join the waitlist" with north-east arrow.

Entrances rise 20px and fade once, staggered by `--delay` 0s, 0.3s, 0.42s, 0.52s, 0.62s.

## Studio window

Two-line centred heading, then a large product window 64px below, on the plain dark ground. The window is the studio's command-palette metaphor for the process: search query "studio sprint", group "This week", four rows for Scope agreed (Discovery, Call), Design reviewed (Direction, Demo), Built and tested (Build, Demo) and Shipped to production (Launch, Handover), footer with kbd hints. On mobile the window scales to container width.

## Keyboard statement

Two columns from 880px: 380px text column on the left, oversized keyboard on the right cropped by a radial mask.

Left: two-line heading "Built for momentum." with grey support, then dark button "See how we work" 48px below.

Right: 110px keys with 12px gap. Most keys sit at 20% opacity; three 208px text keys carry the message ("Scoped.", "Shown.", "Shipped." with icon SVGs), and key `S` glows red. Pressing a physical key lights the matching `data-key` key. Keyboard overflows off the right edge.

## Capability reel ("It works across your stack")

Head row left: two-line heading "It works across your stack." and support "Websites, products, AI and brand. One team, no handoffs." Right: sliding tabs Design / Engineering / AI.

Horizontal reel below with 360px cards and 56px gap, edge fade masks, scroll snap. Each card is a tinted `.qx-tint` with header icon tile, title and arrow tile, 16px description, and a membership card in the art area:

- Web design, indigo tint, graphite card, number 05.
- Brand systems, aubergine tint, pearl card, number 01.
- Product UI, blue tint, graphite card, number 80+.
- Shen, violet tint, pearl card, number 04.

Card metadata: `tier` is the active category ("Design", "Engineering", "AI"), `since="2026"`, brand is the Qubix mark and wordmark. Foot row has text link "Start a project" on the left and two round reel buttons on the right. On mobile the section spans edge to edge and the reel scrolls horizontally by design.

## Process bento

Centred `.qx-title`: red mono eyebrow "Process", 32px heading "From first call to launch", grey support "A small, senior team and a working demo every week." (The eyebrow must use explicit `#ff6363`; never let an overridden `--accent` token turn it near-black.)

Two-column bento, 30px gap. Wide first card holds a command window and title "A clear path from brief to launch." with text about four checkpoints and a working demo. Two half cards follow: "Start with a call." with field demo and three suggestions; "Weekly demos." with shimmer text "Reading the latest build." and three check items. Visuals come first, titles and text sit bottom-left at max 450px.

## Work grid ("Built to last")

Two-line heading with support listing Shen, PairSpace, F1 Fan Paddock and the studio site. Grid of work tiles: rounded 20px, hairline card gradient, 16:10 image area, 20px body with mono meta, title and one-line description. Hover brightens border and scales image 1.03. On mobile single column.

## Testimonials

Centred two-line heading "Made for people who ship." and "Notes from the founders behind the work." People row: Vihanga Nimsara (Founder, PairSpace) and Hansaka Nethmina (Co-founder, Qubix) only. Inactive people are greyscale at 50% opacity; active person gets card gradient, hairline and cool glow, `aria-pressed="true"`. Below a fading divider line, a max 490px quote in 20px/1.6 grey-300 with key phrase in white `em`, `aria-live="polite"`. On mobile the people row scrolls horizontally rather than wrapping awkwardly.

## Process panels ("Do it once. Do it right.")

Centred two-line heading with 48px bottom margin. Two-column grid of `.qx-panel` items:

- Fixed-scope sprints: visual shows badge "scope", arrow icon, badge "fixed quote". Body has document icon, title and copy about written scope and quote before work starts.
- Weekly demos: visual shows key `?`, plus sign, glowing key `D`. Body has lightning icon, title and copy about weekly builds and cheap feedback.

## Feature wall

Single `.qx-wall` paragraph, max 400px: white lead line "What else is in the studio?" then 24px grey-300 interactive lines: "It writes the launch copy." / "Builds the design system." / "Ships the API." / "Tunes the motion." / "Stays after launch." Active button turns white with soft blue text glow `#9aaaffa6`, `aria-pressed`.

## Community ("Join in.")

Centred heading and support "Two founders, one studio. Swap notes or say hello." 56px bottom margin. Two-column grid of glass cards: the two founders with 40px avatars, name, role (Founder, PairSpace / Co-founder, Qubix) and "Say hello"; Studio notes with "Monthly" and "Subscribe"; On X with `@qubixspace` and "Follow". Cards link to contact or newsletter anchor. Hover adds 4% white overlay and moves arrow 2px.

## PairSpace waitlist

Centered card max 760px, padding 48px 24px, gap 16px. 56px rounded green PairSpace logo (remote source in production: `https://pairspace.zagan.space/assets/logo-128.png`), red mono eyebrow "Early access", 32-40px heading "PairSpace is coming." (or "PairSpace early access is open."), balanced support paragraph, email capture form with light "Join waitlist" button, mono hint "No spam. We'll only email when early access opens." Loading state changes button to "Joining…", success state swaps to green "You're on the list!" status.

## Page CTA

Centred two-line heading "Have a project in mind?" and "Tell us the goal. We will come back with scope, timeline and a price." 56px mobile / 80px desktop gap to a large light "Start a project" button with north-east arrow and mono hint "hello@qubix.space · Colombo / remote".

## Footer

See `references/components.md`. Four columns, newsletter row, copyright, green "All systems operational" status and social icon buttons.

---

# Page patterns

## Pricing (`/pricing`)

1. Page hero with red eyebrow "Pricing", title "Clear scope. Clear price.", support about written scope, fixed quote and weekly demo.
2. Controls row: sliding tabs Project / Monthly on the left; mono note "50% to start, 50% on launch. USD, LKR invoicing available." on the right.
3. Three plan cards in a grid: Sprint, Studio (featured), Partner. Plan name badge, 32px price with mono note, one-line tagline, checklist with green ticks, full-width CTA (light on featured, dark otherwise). Featured card uses brighter border, lighter gradient and a soft white outer glow.
4. Compare table inside `.qb-table-wrap` with horizontal scroll on mobile.
5. FAQ accordion, first item open by default.
6. Page CTA.

Prices switch with the tabs: Sprint $4,800 project or $4,000 / month; Studio $9,600 or $7,200 / month; Partner Custom.

## Blog (`/blog`)

Page hero eyebrow "Blog", title "Notes from the studio.", support "Latest notes on design, engineering and AI from the Qubix team, written from the work, not around it." Toolbar with tag pills (All, Design, Engineering, AI) and a mono count ("4 notes" / "1 note in Design"). Cards are `.qb-post-card` with 16:9 cover, meta row (category, date, read time), 20px title, excerpt and author row. Filtering updates the URL query `?tag=Design`. Empty state includes a reset action. Article pages use PageIntro, a browser-framed cover, `.qb-article-body` paragraphs at 17px/1.8, `.qb-article-quote` with 2px red left rule, tag row and footer actions.

## Changelog (`/changelog`)

Page hero eyebrow "Changelog", title "What changed at Qubix", support about recent commits from Shen, PairSpace, F1 Fan Paddock, Ray and the studio site. Stacked `.qb-change` cards with version badge, mono date, tags, title, description, 2px red bullet markers and optional 16:9 media. Page closes with the CTA.

## Contact (`/contact`)

Page hero eyebrow "Contact", title "Tell us what you're building.", support "A short brief is enough to start. We'll come back with the right shape, a timeline and a price, or tell you honestly if we're not the fit."

Two-column `.qb-contact-grid`:

- Left: green-dot status badge "Booking Q1 2027"; detail rows with 36px icon tiles for Email (`hello@qubix.space`), Studio ("Colombo, Sri Lanka · working worldwide"), Availability ("Booking new work for Q1 2027"), Response ("Within one working day"); hairline-top note linking to pricing and blog.
- Right: `.qb-contact-card` with heading "Project enquiry", description "Everything below opens a prefilled email. No forms lost in a database." and form.

Form fields in order: Name, Email (two-column grid), Company (optional), "What do you need?" chips (Website, Product UI, Software / AI, Brand, Consulting), Budget BoardUI dropdown and Target launch BoardUI date picker (two-column grid), "What are you building?" textarea, submit "Send enquiry" with mail icon and mono note "Opens your email app. No account needed." Submitting validates then opens a prefilled `mailto:hello@qubix.space` with name, email, company, project type, budget, target launch if chosen, and message. Success state shows "Email draft ready." with actions.

## Sign in (`/signin`)

Split layout: left visual panel with animated `HalftoneFlow` background, dark gradient overlays, Qubix logo lockup at top-left and tagline "Design, build and ship, under one roof." bottom-left. Right panel on `#070807` ground with "Back to qubix.space" link and centered card: title "Sign in to Qubix" or "Create an account", supporting line, error alert with light red fill and shake, notice banner, stacked full-width Google, GitHub and Apple buttons with brand icons, divider "or continue with email", Email and Password fields, optional first/last name on sign-up, checkboxes on sign-up, full-width light submit button, mode switch link. All OAuth and email logic runs on Supabase; errors are rewritten to friendly inline copy.

## 404

`.qx-hero.qb-page-hero` with red eyebrow "404", large heading, short support, light "Back to home" and dark "See the work" actions. Same dark ground as subpages.

## Mobile behaviour

- Navbar collapses below 880px into expanding glass panel.
- Hero type drops to 40px h1 under 420px.
- Bento becomes one column with 15px gap and 20px radius.
- Capability reel remains a horizontal scroll snap row; this is the only intentional horizontal overflow.
- People row scrolls horizontally with fade mask.
- Work grid, pricing plans, process panels and community cards stack single column.
- Contact form fields stack; Budget and Target launch remain two columns only from 640px.
- Tables scroll inside `.qb-table-wrap`.
- Calendar popover and dropdown portal stay inside viewport with 12-16px collision padding.
