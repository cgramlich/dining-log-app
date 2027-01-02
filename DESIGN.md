---
version: alpha
name: MenuCaptain
description: >-
  Editorial and restrained, for high-end diners. White and near-black grounds, two typefaces, square
  photos, soft buttons, hairline rules instead of boxes, and brass kept to a few small details. This is the Brass
  colourway, the default.
omitted:
  - section: motion
    reason: "The kit doesn't set motion yet."
---

# MenuCaptain design system

One file for any person or AI tool designing for MenuCaptain, in Google's open DESIGN.md format
(github.com/google-labs-code/design.md, spec version alpha). The YAML blocks are the values; the prose
says how to use them.

The app's own CSS (`index.html`, the `:root[data-look="new"]` blocks) carries the same values. Keep
this file in step with it when the kit changes.

## Overview

MenuCaptain helps people get the menu, order smarter and keep the memory of a meal. Its people are high-end
diners, so everything they see should feel first class: generous space, few elements, serif display type,
thin rules over heavy boxes, and nothing that looks like a generic dashboard.

The look is built on an "On My List" style, with a few moments taken from the other looks in the
November design review. Grounds are pure white by day and near-black at night. Ink is pure black by day. Brass is
the only colour, and it appears only as small details: rings, the active tab's dot, a count badge, the
wheel. Photos and dish drawings bring the warmth; the interface stays neutral.

Each person is a **Captain**, and everyone together is **the Captain's Table**.

## Colors

Two sets, light and dark. The app copies one set into its working names, by the phone's setting or the
member's choice ("Match my phone", Light, Dark).

- **bg:** the page.
- **ink:** running text, outlines, card edges, links, icons and the solid button. Links and icons are ink,
  never brass.
- **dim:** second lines, labels and hints. At least 4.5:1 on bg and on soft (light 5.36:1 and 4.87:1, dark
  7.68:1 and 7.05:1).
- **faint:** placeholders, empty stars, dotted leaders, a field's underline at rest, and things you can't
  use yet. At least 3:1 on bg (3.13:1 light, 4.07:1 dark). **Never running text**; use dim. On soft it's
  2.85:1 in light, so on soft keep it to decoration, such as the icon in an empty photo tile. Both grey
  values were darkened for contrast and settled on 2026-11-20.
- **line:** hairlines between rows. Decoration only.
- **soft:** quiet surfaces: icon tiles, chat bubbles, a sheet in dark mode, and the band between two sections.
- **solid / on-solid:** the solid button and anything switched on (a switch, a tick, a chosen chip).
- **danger:** error messages, delete and block. Nothing else.
- **accent-flat:** brass as one flat colour, for a focus outline or an SVG stroke where the brass gradient
  can't go.
- **sheet-edge (dark only):** the visible top edge of a sheet at night.
- **primary:** the same as ink. The format asks for a `primary`; in MenuCaptain that is the ink.

Brass itself is a metal gradient, only ever used as a `background` on a small detail:

```css
--brass-metal: linear-gradient(135deg,#4a3109 0%,#b8821f 16%,#f0c04a 30%,#ffe9a0 40%,#c58f26 52%,#5a3b0a 68%,#d29a2c 84%,#7a5210 100%);
```

Three more colourways exist for members who pick them in Settings: Navy & Gold, Capri blue and
Slate. Their values are in the app's CSS. Capri sky is only ever a fill with dark text
on it, never text itself.

```yaml
colors:
  light:
    primary: "#000000"
    bg: "#ffffff"
    ink: "#000000"
    dim: "#646b78"
    faint: "#8b929e"
    line: "#e2e4e8"
    soft: "#f3f4f6"
    solid: "#000000"
    on-solid: "#ffffff"
    danger: "#b42318"
    accent-flat: "#a8741a"
  dark:
    primary: "#f4f4f5"
    bg: "#0b0b0c"
    ink: "#f4f4f5"
    dim: "#a1a1aa"
    faint: "#71717a"
    line: "#27272a"
    soft: "#161618"
    solid: "#f4f4f5"
    on-solid: "#0b0b0c"
    danger: "#f97066"
    accent-flat: "#d29a2c"
    sheet-edge: "#3a3a3f"
```

## Typography

Two typefaces only. **Instrument Serif** (weight 400) for names, titles and headings. **Outfit** for
everything else, mostly 300 for reading and 400 or 500 for labels and buttons. No third face, not even for
numbers. An email address on a confirmation sheet is set in Outfit, not the serif, so every letter is
unmistakable.

- The subtitle (`subtitle`) is Instrument Serif **italic**, in dim. It is not used under a tab's title. It stays for a
  line that says a fact, such as "Three visits, the last on October 14".
- The wordmark and eyebrows are Outfit 500 in capitals with wide spacing.
- Short paragraphs never end on one lone word: `text-wrap: pretty` on text, `balance` on headings.

```yaml
typography:
  place-title:
    fontFamily: Instrument Serif
    fontSize: 50px
    fontWeight: 400
    lineHeight: 1.02
  page-title:
    fontFamily: Instrument Serif
    fontSize: 46px
    fontWeight: 400
    lineHeight: 1.05
  total-amount:
    fontFamily: Instrument Serif
    fontSize: 46px
    fontWeight: 400
  greeting:
    fontFamily: Instrument Serif
    fontSize: 38px
    fontWeight: 400
    lineHeight: 1.1
  door-heading:
    fontFamily: Instrument Serif
    fontSize: 34px
    fontWeight: 400
    lineHeight: 1.05
  section:
    fontFamily: Instrument Serif
    fontSize: 26px
    fontWeight: 400
  form-title:
    fontFamily: Instrument Serif
    fontSize: 24px
    fontWeight: 400
  row-name:
    fontFamily: Instrument Serif
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.15
  subtitle:
    fontFamily: Instrument Serif
    fontSize: 18px
    fontWeight: 400
  field-value:
    fontFamily: Outfit
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.35
  body:
    fontFamily: Outfit
    fontSize: 15px
    fontWeight: 300
    lineHeight: 1.45
  button:
    fontFamily: Outfit
    fontSize: 15px
    fontWeight: 500
  row-second-line:
    fontFamily: Outfit
    fontSize: 13.5px
    fontWeight: 300
  label:
    fontFamily: Outfit
    fontSize: 13px
    fontWeight: 400
  hint:
    fontFamily: Outfit
    fontSize: 13px
    fontWeight: 300
    lineHeight: 1.45
  chip:
    fontFamily: Outfit
    fontSize: 12px
    fontWeight: 400
  tab:
    fontFamily: Outfit
    fontSize: 11px
    fontWeight: 400
  wordmark:
    fontFamily: Outfit
    fontSize: 11px
    fontWeight: 500
    letterSpacing: 0.42em
  eyebrow:
    fontFamily: Outfit
    fontSize: 9.5px
    fontWeight: 500
    letterSpacing: 0.22em
```

## Layout

Phone first, drawn at 390 px wide. Content sits 18 px in from each side. Lists are full-width rows separated
by hairlines, with no cards around them and no boxes inside boxes. A section is a serif heading with its
action (such as "Browse all") on the same baseline at the right.

**Bands part sections, hairlines part rows.** A band is 8 px of soft across the full width, with one hairline on
its top edge: soft alone is fainter than a hairline, most of all at night. The heading starts 18 px under it, so
`section-top` stays 26 px. Every section on Home, Places, History and You gets one, for a new Captain too. None
inside a section, a sheet or a form. Home's three doors are one section, with hairlines between them. On Places,
Recent and Your other places are sections. On History, search, filters and the visits are one.

**Pictures lead a visit.** In History the pictures of a visit or a meal at home stand on top of its row, the full width
and always the same height (3 to 2), so a long history stays easy to scan. One picture fills it, two share it, three
or more are one large and two small, and the last one says how many more there are. 4 px between them. The same
block stands on an empty Collections page, with up to three of your newest pictures.

**A tile is for a page that holds your pictures.** On You, Your Year in Food (wide), Food passport and Dining companions
are tiles with your newest pictures, and only when three visits have one. Wine profile, Leaderboard and all other pages
stay rows, and so does everything for a new Captain. The words stand on a dark shade, so they are white day and night.
"Newest pictures" is one rule everywhere: one per visit, newest first, never a receipt (`latestVisitPics`).

**Only a city stamp is tilted.** In Food passport, 2 degrees, with a double line. Pictures, tiles and cards stand straight.

Rows are at least 44 px tall, so they're easy to tap, and main buttons are 46 px. Choice chips are 34 px.

```yaml
spacing:
  page-margin: 18px
  row-padding-y: 12px
  row-gap: 14px
  section-top: 26px
  section-bottom: 8px
  tap-min: 44px
```

## Elevation & Depth

Flat. Order comes from type size, hairlines (line) between rows, and an ink rule where something needs
weight, such as a total.

- **Sheets:** slide over a black scrim at 45%, with a square top. The grab is faint at 60% opacity. In dark
  mode a sheet sits on soft with a visible sheet-edge.
- **Shadows:** only on things that float (a toast, a sheet): `0 6px 24px rgba(0,0,0,.10)` in light,
  `0 8px 28px rgba(0,0,0,.55)` in dark.
- **Words over a photo:** a shade from the bottom (`rgba(0,0,0,.85)` to `.55` at 45% to `.15` at 75% to
  `.25` at the top), so the heading stays at 3:1 and the line under it at 4.5:1 even over a white photo
  (the stronger shade, settled on 2026-11-28).

## Shapes

Square everywhere: buttons, fields, chips, tick boxes, sheets, photos and thumbnails. Only a few things are
round: the count ring and initials (brass ring), the radio button (so it never reads as a tick box), the
active tab's dot, and dish drawings, which are cut to the plate.

```yaml
rounded:
  none: 0px
  full: 9999px
```

## Voice & Content Strategy

- **Who:** one person is "Captain" ("Good evening, Captain" when there's no name, "Bon appétit, Captain" at
  the end of Home). Everyone together is "the Captain's Table". Never "users", "the Crew" or "fellow diners".
- **Tone:** warm, unhurried, plain English. Lead with what the person gains; fixes come last, briefly.
- **Labels:** name what the person gets, in their words ("Help me order", "Rate tonight"), not the mechanism.
  Never "with AI" in a label (it can appear in helper text). States get stative words ("Included",
  "Ordered"), and imperatives are kept for things that act.
- **Punctuation:** don't splice clauses with dashes. Use a comma, a full stop or brackets instead.
- **Capitalisation:** sentence case for headings, buttons and labels.
- **Numbers:** money always has two decimals ($54.48). Percents are whole ("20%"), with one decimal only
  when the value isn't whole. Dates in prose are written out ("Thursday, December 4").
- **Errors and safety:** say what happened and what to do next. Never promise "safe" or "allergen-free";
  send people to their server.

## Components

Values for light mode; in dark mode use the same names from the `dark` set.

- **Buttons:** solid (ink fill) for the one main action, a quiet gray fill (ink at 10%, no edge) for the rest. 46 px tall,
  22 px side padding, Outfit 500 15 px, corners 4 px. A button you can't press yet uses faint for its text.
  **The plus** in the tab bar is a full circle, solid: the one special action.
- **Pop-ups:** 8 px on the corners that show.
- **Pop-ups move:** pulled down they close, from the bar or from anywhere on them, and a tap beside them closes them too. The page
  behind never scrolls (decided 2027-01-01, `sheetDrag`).
- **The podium** on Leaderboard: gold, silver and bronze trophies stand on the three steps, the first a little larger on the solid
  step (decided 2027-01-01). These three metals are for the trophies only. A tie has the same trophy and the same height.
- **A switch row** (Capture this meal): an icon, the name, one dim line that says what it does now, the switch at the right. Never a
  second button for the same thing.
- **Waiting:** the gold wheel turns in a bar and on a page you wait on. Only inside a button is it the small circle.
- **Pictures we supply** (the two doors on Home, the passport, the bottle, the table): our own, in `home/`, the same for everyone.
  Never a real winery, restaurant or person. Never a member's own photo of people where a guest can see it.
- **Fields:** a label above (13 px, dim), the value on an underline (17 px). The underline is faint at rest,
  ink while typing, line when locked, and danger when wrong, with the message under it.
- **Choice chips:** 34 px, the same gray fill, corners 4 px, Outfit 14 px; solid when chosen. **Tag chips** (a label you can't tap):
  hairline edge, dim, 12 px.
- **Tick box:** square, 22 px, for choosing any number. **Radio:** round, 20 px, for choosing one. **Switch:**
  square; off is an ink edge with the knob left, on is solid with the knob right.
- **Rows:** 12 px top and bottom, a hairline above, a 52 px square photo or a 42 px icon tile on soft at the
  start, the name in the serif, and a second line in dim. The second line is a fact: a count, a date, a request.
  Facts about a place share one line, with the same small dot between all of them.
  It explains the name only when the name alone doesn't say what is inside, and then it fits on one line at 320 px.
- **Tab bar:** 84 px, a hairline on top, labels in dim, the active tab in ink with a small brass dot under it.
  The add button in the middle is a 44 px square with an ink edge.
- **Icons:** one set, thin 1.25 px strokes on a 24 px grid, drawn at 22 px, in ink or dim.
- **Rings:** a count or initials sit in a 1.5 px brass ring: 24 px for a count; 26 to 46 px for initials,
  depending on where they appear.
- **Pictures MenuCaptain made for a dish with no photo:** a small brush icon (18 px, dim) under the picture
  (`MadeMark`), everywhere one shows, and no word. Its text for a screen reader: "Created by MenuCaptain. Not
  the restaurant's own photo." Never "painted", "drawing" or "illustration" where a member reads it: the
  pictures change from paintings to photos in one moment on the server. Not the pencil, which means Edit.
  Square on the dish card and in the rows, like every photo (it was a circle on the card until 1.691.0).
- **AI features:** marked with the helm, MenuCaptain's own mark. Never a sparkle.

```yaml
components:
  button-solid:
    backgroundColor: "{colors.light.solid}"
    textColor: "{colors.light.on-solid}"
    typography: "{typography.button}"
    rounded: 4px
    height: 46px
    padding: 22px
  button-gray:
    backgroundColor: "rgba(0,0,0,0.1)"
    textColor: "{colors.light.ink}"
    typography: "{typography.button}"
    rounded: 4px
    height: 46px
    padding: 22px
  button-disabled:
    backgroundColor: "transparent"
    textColor: "{colors.light.faint}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    height: 46px
  choice-chip:
    backgroundColor: "rgba(0,0,0,0.1)"
    textColor: "{colors.light.ink}"
    rounded: 4px
    height: 34px
    padding: 12px
  choice-chip-on:
    backgroundColor: "{colors.light.solid}"
    textColor: "{colors.light.on-solid}"
    rounded: "{rounded.none}"
    height: 34px
  tag-chip:
    textColor: "{colors.light.dim}"
    typography: "{typography.chip}"
    rounded: "{rounded.none}"
  field:
    textColor: "{colors.light.ink}"
    typography: "{typography.field-value}"
    rounded: "{rounded.none}"
  row:
    textColor: "{colors.light.ink}"
    padding: 12px
    height: 44px
  thumbnail:
    rounded: "{rounded.none}"
    size: 52px
  band:
    backgroundColor: "{colors.light.soft}"
    height: 8px
  icon-tile:
    backgroundColor: "{colors.light.soft}"
    rounded: "{rounded.none}"
    size: 42px
  tick-box:
    rounded: "{rounded.none}"
    size: 22px
  radio:
    rounded: "{rounded.full}"
    size: 20px
  count-ring:
    rounded: "{rounded.full}"
    size: 24px
  tab-bar:
    backgroundColor: "{colors.light.bg}"
    height: 84px
  add-button:
    textColor: "{colors.light.ink}"
    rounded: "{rounded.none}"
    size: 44px
```

## Do's and Don'ts

- Do keep every photo square. Soften what you tap: 4 px on buttons and choices, a full circle for the plus, 8 px on pop-ups (decided
  2027-01-01, in place of "every corner square"). Rings, stamps, the radio and the tab dot stay round.
- Do use brass only as a small detail (rings, the tab dot, a count badge, the wheel, the passport stamps). Don't use it for text,
  links, icons, buttons or backgrounds. ONE exception (2027-01-01): the star and the word
  **Ask** in the Ask field on History, to invite a tap. By day a little darker, for 4.5:1.
- **The Ask field and every search field:** a soft gray fill (ink at 6%), 8 px corners, no edge.
- **Rows on You:** the drawing alone, no tile behind it, and a plain 16 px name.
- **A visit in History:** name, share and heart; then day and stars; then one large picture with up to three small ones. Collections
  start with three prints in a fan, white edges. Search is a magnifier button in the row with All, Loved and Filters & sort.
- Don't tint grounds. No cream, off-white, ivory, beige, sand, parchment, warm white or warm grey, anywhere.
- Don't use a third typeface.
- Don't set running text in faint; second lines are dim.
- Do keep text at 4.5:1 or better and faint details at 3:1 or better on the page, in both modes.
- Don't put boxes inside boxes. Use rows, hairlines and space.
- Do mark AI with the helm. Don't use a sparkle.
- Don't use danger red for anything but errors, delete and block. **Loved is red** (2027-01-01): a filled heart, `--heart`, `#cd2727` by
  day and `#e23b3b` at night. Only the heart, never the word beside it. An empty heart is an ink outline.
- Do lead with what the Captain gains, in plain words. Don't name the mechanism.
- Don't leave a lone word on the last line of a short paragraph.
