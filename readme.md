# More Architecture+ Design System

Source: a single AI-generated brand board (`uploads/b4f56f23-16fc-4fcf-8135-a4eda83faa0f.png`) uploaded by the user, used as the complete ground truth for this system. No codebase, Figma file, or existing product screens were provided — this is a from-scratch brand-guidelines run, so the component set below is the standard primitive set (Button, Input, Card, etc.) sized to the brand rather than a copied inventory.

**More Architecture+** is an architecture practice. The identity is built on one idea: **MORE = M + (plus) + RE**, expressed as a stacked wordmark where "RE" is mirror-flipped to balance against the "M+" above it. The plus sign doubles as the brand's standalone icon/mark.

## Index

- `styles.css` — root stylesheet, imports everything under `tokens/`
- `tokens/` — colors, typography, spacing, effects (shadow/radius/motion), background patterns
- `assets/` — logo lockups (SVG, recreated from the board's construction grid), plus-mark icon, cropped hero photography and pattern textures from the source board
- `guidelines/` — specimen cards for the Design System tab (colors, type, spacing, logo system, icon system, patterns, brand values)
- `components/` — reusable primitives: `buttons/`, `forms/`, `feedback/`, `navigation/`, `overlay/`, `surfaces/`
- `templates/marketing-homepage/`, `templates/marketing-about/`, `templates/marketing-project/`, `templates/marketing-contact/` — full marketing site (home, studio/approach, project detail, contact), composed from the components above and cross-linked via real navigation
- `SKILL.md` — Claude Code–portable skill wrapper

## Content fundamentals

- **Voice**: short, declarative, confident. Headlines are terse statements of principle ("MORE is about adding value.") not questions or hype.
- **Casing**: display headlines in ALL CAPS; body copy in sentence case. Section labels are tracked ALL CAPS with a leading zero-padded number ("01. BRAND IDEA", "06. TYPOGRAPHY").
- **Person**: mostly third-person/statement voice about the brand itself ("MORE is about…"), not first-person "we" or second-person "you" — the board reads like a manifesto, not a sales pitch.
- **No emoji.** The plus sign is the only recurring glyph-as-punctuation device (used mid-sentence and as a bullet).
- **Numbers/labels as structure**: every section of documentation is numbered (01–12 on the source board); construction diagrams use ratio annotations (2X, 0.5X, 3.5X) in a small tracked mono-ish caps style.
- Vibe: precise, architectural, slightly technical (spec-sheet energy: title blocks, clear-space diagrams, do/don't grids) but warm thanks to the cream paper ground and warm accent palette.

## Visual foundations

- **Color**: cream paper ground (`--color-cream #F3EFE6`) carries almost everything; black (`--color-ink`) for type and the logo. A five-color accent family — coral, orange, gold, sage, blue — is used the same way the logo mark itself is recolored: swap it wholesale per project/context rather than mixing many accents on one surface. Max 1 accent color as a dominant per composition; black + cream do the rest.
- **Type**: one grotesk family driving everything (Neue Haas Grotesk Display Pro in the source; substituted with **Archivo**, see note below). Display sizes are extremely bold (weight 900) and tight (negative letter-spacing), body/labels drop to regular/medium with wide tracking for small caps labels.
- **Backgrounds**: solid cream, occasionally washed with a soft diagonal gradient tint (coral→cream→blue) at low opacity across a full section. A recurring dot/plus micro-pattern (small crosses in a grid) sits under gradient washes at low density — never full-strength, always a texture, not a graphic. One full-bleed architectural photograph (concrete building, warm daylight, soft clouds) anchors real-world proof next to the abstract system.
- **Animation**: the board is static; treat the brand as reserved/quiet in motion — short, linear-to-standard-ease fades and no bounce, springs, or playful easing. Motion should feel like a spec sheet updating, not a marketing flourish.
- **Hover/press**: hover = shift to the darker neighbor swatch or drop to 85% opacity on photography; press = scale 0.98, no color inversion tricks. Buttons never glow or gradient-shift.
- **Borders & shadows**: mostly borderless flat color blocks; where a border exists (box lockup, title-block table, do/don't cards) it's a crisp 1–2px solid black hairline, never soft or colored. Shadows are nearly absent — at most a 1px separator or a soft ambient shadow under a raised card, never a colored or long-throw shadow.
- **Corners**: square by default (radius 0) — architecture, not friendliness. A handful of UI affordances (pills for filters, tags) may use full-round radius, but cards, buttons, and photos stay sharp-cornered.
- **Cards**: flat cream or white fields, black hairline or no border, minimal/no shadow, generous internal padding, content organized like a title block (label/value pairs, tracked caps headers).
- **Imagery**: architectural photography, cool-neutral concrete tones under warm daylight — never oversaturated, no heavy grain, no black-and-white treatment.
- **Transparency/blur**: used only for the gradient color washes behind hero content and the diagonal watermark lockup — never for glass/frosted UI chrome.

## Iconography

The board defines exactly one icon: the **plus mark**, used solid, in a circle, and in a row of tinted circles as a rating/selector device (`04. ICON SYSTEM`). There is no broader icon font, sprite sheet, or SVG set in the source. For UI needs beyond the plus mark (nav chevrons, close, check, arrow), this system substitutes **Lucide** (CDN, `unpkg.com/lucide-static`) — closest free match to the board's geometric, single-weight line style. No emoji anywhere. The plus mark itself is shipped as `assets/plus-mark.svg` and reused as a bullet, a graphic element, and a diagram marker per the board's own instructions.

## Typography substitution — please confirm

The board specifies **Neue Haas Grotesk Display Pro**, a licensed commercial font not available for this system. I substituted **Archivo** (Google Fonts) — closest free geometric grotesk at the required weight 900 for display use. If you have the licensed font files, attach them and I'll swap `tokens/typography.css` to the real `@font-face`.

## Intentional additions

No component inventory was provided, so the standard primitive set below was authored to brand: Button, IconButton, Input, Select, Checkbox, Radio, Switch, Card, Badge, Tag, Tabs, Dialog, Toast, Tooltip.
