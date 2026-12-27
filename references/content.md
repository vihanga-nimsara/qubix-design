# Content, voice and accessibility

## Voice

Qubix speaks like a small senior studio: calm, direct, concrete. Short declarative sentences. Specific numbers and checkpoints instead of adjectives. No hype, no jargon, no exclamation marks. First person plural for the studio ("we", "us"), second person for the reader ("you", "your project").

- Say: "A written scope and quote before work starts. No hourly guessing, no surprise invoice."
- Say: "You see working software every week, not a status email."
- Avoid: "We craft bespoke digital experiences that elevate your brand."
- Avoid: "Let's embark on a journey of innovation."

Headlines are sentence case. Buttons are short verbs or verb phrases: "Start a project", "See the work", "Join waitlist", "Send enquiry", "Subscribe", "Say hello", "Follow".

## Punctuation rule: no em dashes

The Qubix voice does not use em dashes (U+2014) in visible copy. Replace with a comma, period, colon, or middle dot `·`.

Examples:

- "Qubix is a founder-led studio for web design, software, AI and brand, from first sketch to production."
- "Project enquiries, retainers and technical consulting. We reply within one working day."
- "One window for group projects: tasks, files and chat without the tab sprawl."
- "Colombo / remote · Booking new work for Q1 2027"
- Meta titles use `·`: "Qubix · Web design, software and AI studio".

En dashes are acceptable only in numeric ranges such as `$5k – $10k` and `2–3 week turnaround`. Regular hyphens are fine in compounds ("fixed-scope", "founder-led").

## People and facts

Only two people appear on the site. Do not invent extra testimonials, personas or client logos.

- **Vihanga Nimsara**, Founder, PairSpace. Focus: design and engineering. Quote: "We replaced five group chats with one window. The team actually uses it every day, and onboarding a new collaborator now takes minutes."
- **Hansaka Nethmina**, Co-founder, Qubix. Focus: software and AI. Quote: "A local library that finally feels like a listening room. The details sell it, and the app disappears behind the music."

Studio facts: Colombo, Sri Lanka, working worldwide. Booking new work for Q1 2027. Reply within one working day. Contact email `hello@qubix.space`. Social handle `@qubixspace`.

Work referenced: Shen (desktop music companion), PairSpace (group projects, one window; early access open), F1 Fan Paddock (racing companion and desktop admin), Ray (Spotlight-style launcher for Windows), the Qubix studio site.

Pricing anchors: Sprint $4,800 project or $4,000/month; Studio $9,600 project or $7,200/month (featured); Partner Custom. 50% to start, 50% on launch. USD and LKR invoicing available.

## Section copy patterns

- **Eyebrow**: one word, uppercase mono. "Process", "Pricing", "Blog", "Changelog", "Contact", "Kit". Brand red.
- **Two-line heading**: first line white statement, second line grey clarification. "It works across your stack." + "Websites, products, AI and brand. One team, no handoffs." "Do it once. Do it right." + "A short path from first conversation to launch day."
- **Centred title**: eyebrow, 32px headline, 15-18px grey support.
- **Card**: title 16px/500, one or two sentences of 15px grey support.
- **Hints**: mono 12px, practical detail. "No spam. We'll only email when early access opens." "Opens your email app. No account needed."

## Form and error copy

- Name: "Add your name so we know who to reply to."
- Email empty: "Add an email address so we can reply."
- Email invalid: "Enter a valid email, like you@company.com."
- Message short: "Tell us a little more about the project (10+ characters)."
- Auth invalid: "Enter your email and password to continue."
- Auth email unconfirmed: "Confirm your email first. Open the link we sent, then sign in."
- Auth rate limit: "Too many attempts. Wait a minute and try again."
- Confirmation sent: "Confirmation email sent. Check your inbox for the link."
- Success: "Email draft ready." / "You're on the list!"
- Newsletter: "Almost there. Send the email draft we just opened."

## Imagery and icons

- Use real product UI: command windows, field demos, keyboard keys, membership cards, browser frames, work thumbnails.
- Avoid stock photography, generic 3D blobs, floating icon circles and collage moodboards.
- Icons are thin line icons at 16px inside buttons and badges, 24px in panel titles, 26px in tint icon tiles. Keep one icon family per surface. Brand marks: Qubix silver Q tile on dark rounded square; PairSpace green P tile.
- Membership card security print and foil are generated in CSS/SVG, never bitmap textures.
- Alt text: decorative avatars and logo tiles inside labelled links use empty `alt=""`. Informative images get a literal description. Icons inside icon-only buttons use `aria-label`.

## Accessibility checklist

- Body copy uses `--grey-200` or brighter; grey-300 only for support lines and labels; grey-400 only decorative or disabled.
- `:focus-visible` ring on every interactive control: `0 0 0 2px #ffffff80` (or inset ring on cards and nav links).
- Skip link at top of document. Landmarks: header, nav, main, footer.
- Icon-only buttons have `aria-label`; toggle buttons use `aria-expanded` / `aria-pressed`.
- Tabs group `role="group"` with `aria-label`; buttons use `aria-pressed`; count text is plain.
- FAQ questions use native buttons with `aria-expanded` and `aria-controls`; answers have `role="region"` and `aria-labelledby`.
- Form labels paired with `htmlFor` / `id`; errors announced and linked; focus moves to first invalid field.
- Dropdown trigger has `aria-haspopup` and `aria-expanded`; menu items use `aria-selected` or `aria-pressed`; Escape and outside click close; portal prevents clipping.
- Calendar has an accessible dialog label, labelled day buttons (for example "Tuesday, December 29, 2026"), disabled past days, and Apply disabled until a valid selection exists.
- Announcement card is a normal link; hover and focus states match.
- Reduced motion respected as described in `references/motion.md`.
- No horizontal page scroll at 360px and 390px. Only intentional reels and wrapped tables scroll sideways.
- Fixed navbar offset anchors with `scroll-margin-top`.
- Content remains readable with JavaScript disabled; only progressive enhancements hide and reveal.

## Quality bar before finishing

1. Page ground is `#07080a`; no light sections; no pure black blocks or flattened grey cards.
2. Every card surface carries a top inset highlight or gradient hairline; no generic `border: 1px solid #333` boxes.
3. One primary light button per viewport. Other actions are dark, ghost, soft or links.
4. Hero type is large (64px desktop), section headings are small two-line pairs, eyebrows are red uppercase mono. No 48px section headings.
5. No em dashes in visible copy. No invented people or placeholder companies.
6. Motion checks pass: one entrance per view, no bounce, loops limited to hero atmosphere and announcement, reduced motion stops loops and tilt, content visible without JS.
7. Responsive checks at 1440px, 768px and 390px: no overflow, nav menu works, calendar and dropdown stay inside viewport, no clipped content.
8. Contrast, focus rings and form errors verified in a real browser.
