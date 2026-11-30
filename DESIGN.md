---
name: EduMentor Hub
description: Peer tutoring for UCR Paraíso, drawn as the student's own grid notebook.
colors:
  ink: "#1f3b8f"
  ink-deep: "#172c6b"
  graphite: "#22262e"
  graphite-soft: "#4d5563"
  page: "#f7f9fd"
  sheet: "#ffffff"
  rule-line: "#cdd8ec"
  field-stroke: "#7a849a"
  grid-line: "rgba(70, 110, 190, 0.18)"
  margin-red: "rgba(224, 70, 75, 0.55)"
  error: "#b3261e"
  error-wash: "#fdeceb"
  highlighter-yellow: "#fff27a"
  highlighter-blue: "#c4e0ff"
  highlighter-green: "#c3f0c1"
  highlighter-pink: "#ffcfe1"
  highlighter-gray: "#e3e6eb"
  row-hover: "#f3f6fc"
  ink-wash: "#eef2fb"
  band-text: "#dfe6f7"
  band-button-stroke: "#c9d4f0"
  disabled-stroke: "#b9c0cc"
  disabled-fill: "#eef0f4"
  disabled-text: "#5d6573"
typography:
  headline:
    fontFamily: "'Segoe UI', system-ui, -apple-system, Arial, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 700
    lineHeight: 1.25
  title:
    fontFamily: "'Segoe UI', system-ui, -apple-system, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
  brand:
    fontFamily: "'Segoe UI', system-ui, -apple-system, Arial, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 700
  body:
    fontFamily: "'Segoe UI', system-ui, -apple-system, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  table:
    fontFamily: "'Segoe UI', system-ui, -apple-system, Arial, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    fontFeature: "tnum"
  label:
    fontFamily: "'Segoe UI', system-ui, -apple-system, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
  column-head:
    fontFamily: "'Segoe UI', system-ui, -apple-system, Arial, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 700
  small:
    fontFamily: "'Segoe UI', system-ui, -apple-system, Arial, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 400
rounded:
  paper: "2px"
spacing:
  grid-cell: "24px"
  xs: "0.5rem"
  sm: "1rem"
  md: "1.25rem"
  lg: "1.5rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.paper}"
    padding: "0.4rem 0.9rem"
    height: "2.25rem"
  button-primary-hover:
    backgroundColor: "{colors.ink-deep}"
  button-secondary:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.paper}"
    padding: "0.4rem 0.9rem"
    height: "2.25rem"
  button-secondary-hover:
    backgroundColor: "{colors.ink-wash}"
  button-danger:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.error}"
    rounded: "{rounded.paper}"
    padding: "0.4rem 0.9rem"
    height: "2.25rem"
  button-danger-hover:
    backgroundColor: "{colors.error-wash}"
  button-disabled:
    backgroundColor: "{colors.disabled-fill}"
    textColor: "{colors.disabled-text}"
  input:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.paper}"
    padding: "0.55rem 0.75rem"
  panel:
    backgroundColor: "{colors.sheet}"
    rounded: "{rounded.paper}"
    padding: "1.25rem 1.5rem"
  alert:
    backgroundColor: "{colors.error-wash}"
    textColor: "{colors.error}"
    rounded: "{rounded.paper}"
    padding: "0.6rem 0.85rem"
  header-band:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
    padding: "0.6rem 1.5rem"
  highlighter-mark:
    backgroundColor: "{colors.highlighter-yellow}"
    textColor: "{colors.graphite}"
    padding: "0.05rem 0.35rem"
---

# Design System: EduMentor Hub

## Overview

**Creative North Star: "The Grid Notebook"**

Every screen is a page of the student's own squared notebook. The ground is cool white paper with a faint blue 24px grid; content sits on plain white sheets; headings, links, primary actions and the top band are written in ballpoint-ink blue; body text is graphite. The one place colour carries meaning is the highlighter: state and availability are painted as a flat highlighter stroke behind the ink text.

The system is deliberately small and explainable in one sentence, built with plain CSS only (no UI framework, no extra library). All shared pieces live in `src/styles.css`; component stylesheets only add layout for their own screen. Density is moderate: short repeated tasks (check sessions, book, publish availability, edit the catalog) on one sheet per task, with tables as the main content.

It rejects the category default of white SaaS cards floating on gray behind a lone blue button. Corners stay nearly square (2px), lines are 1px rules, and decoration is limited to what a real notebook has: the grid, the red margin, the double underline, the highlighter.

**Key Characteristics:**
- Grid-paper page ground (two 1px linear gradients on a 24px cell).
- White sheets (`.panel`) with a 1px blue-gray rule and a faint ink-tinted lift.
- Page titles double-underlined in ink (4px `double` border).
- Ink-blue header band with the brand, menu and user controls.
- Highlighter strokes (`.marcador`) as the only colour that means something.
- Red notebook margin rule drawn inside every sheet, at every width.
- System sans throughout; tabular figures for times, dates and numbers.

## Colors

A cool notebook palette: blue-white paper, ballpoint-ink blue, graphite text, and five highlighter tints that carry state.

### Primary
- **Ballpoint Ink** (`ink`, CSS `--color-primario`): headings (h1, h2), links, primary buttons, button and link focus rings, table header text and its 2px under-rule, the header band, the login brand strip, star outlines, `accent-color` and `caret-color`.
- **Pressed Ink** (`ink-deep`, `--color-primario-oscuro`): hover fill for primary buttons and the band's ghost buttons; text colour on available matrix cells.
- **Ink Wash** (`ink-wash`): hover fill for secondary buttons only.

### Secondary: the highlighters
- **Highlighter Yellow** (`--resaltador-amarillo`): default `.marcador`; session state REQUESTED; available hours in the schedule matrix; active availability block; the active menu link's underline; the row being edited in the catalog; filled rating stars; text `::selection`.
- **Highlighter Blue** (`--resaltador-azul`): session states CONFIRMED and IN_SESSION.
- **Highlighter Green** (`--resaltador-verde`): session states COMPLETED and REVIEWED.
- **Highlighter Pink** (`--resaltador-rosa`): session state REJECTED.
- **Highlighter Gray** (`--resaltador-gris`): inactive availability block.

### Tertiary: error
- **Correction Red** (`error`, `--color-error`): `.alerta` text and border, `.campo-error` text, invalid field border, `.peligro` button text and border.
- **Correction Wash** (`error-wash`, `--color-error-fondo`): `.alerta` background, `.peligro` hover.

### Neutral
- **Notebook Page** (`page`, `--color-fondo`): page ground under the grid; scrollbar track.
- **Grid Line** (`grid-line`, `--color-cuadricula`): the 1px grid lines of the page.
- **Margin Red** (`margin-red`, `--color-margen`): the 2px margin rule inside every `.panel`.
- **Sheet White** (`sheet`, `--color-panel`): panels, inputs, secondary/danger button fill, text on ink.
- **Ruled Line** (`rule-line`, `--color-borde`): panel border, table row rules, list row rules, matrix cell borders.
- **Field Stroke** (`field-stroke`): 1px border of inputs, selects, textareas and the language select.
- **Graphite** (`graphite`, `--color-texto`): body text, labels.
- **Soft Graphite** (`graphite-soft`, `--color-texto-suave`): captions, empty states (`.vacio`), placeholders, dates, helper text, inactive rows.
- **Row Hover** (`row-hover`): table row hover fill.
- **Band Text** (`band-text`) and **Band Button Stroke** (`band-button-stroke`): unselected menu links and user name, and the logout button border, on the ink band.
- **Disabled** (`disabled-stroke`, `disabled-fill`, `disabled-text`): every disabled `.principal`, `.secundario`, `.peligro`.

### Named Rules
**The Highlighter Rule.** Highlighter tints mark state, availability, the current item or the chosen value, and nothing else. Never use them as section backgrounds or decoration.

**The State Map Rule.** Session state always maps the same way: REQUESTED yellow, CONFIRMED and IN_SESSION blue, COMPLETED and REVIEWED green, REJECTED and CANCELLED pink. Use `class="marcador estado-{STATE}"` (via `[ngClass]="'estado-' + estado"`) instead of choosing a colour by hand. The state is always written as text inside the mark; colour never stands alone.

**The One Ink Rule.** Blue ink is the only accent. Links, titles and actions share it; no second brand colour.

## Typography

**Display Font:** none separate; headings use the body family.
**Body Font:** Segoe UI (with system-ui, -apple-system, Arial, sans-serif)

**Character:** The plain system sans a student writes notes beside; hierarchy comes from ink colour, weight and the double underline, not from a second typeface.

### Hierarchy
- **Headline** (700, 1.6rem, 1.25): the page title, `.contenido h1`. Ink, `text-wrap: balance`, `inline-block` so the double underline is only as wide as the words. Login uses 1.5rem.
- **Title** (700, 1.125rem): section titles inside sheets, `.contenido h2`, in ink.
- **Brand** (700, 1.05rem): "EduMentor Hub" in the header band and the login strip.
- **Body** (400, 1rem, 1.5): all running text. Comments cap at 65ch.
- **Table** (400, 0.9rem, tabular figures): `.tabla` cells.
- **Label** (600, 0.875rem): field labels, legends; also `.alerta` and `.campo-error` text at 400.
- **Column head** (700, 0.8rem): `.tabla thead th`, ink.
- **Small** (400, 0.8rem to 0.85rem): URLs, dates, helper counters, block state, in soft graphite.

### Named Rules
**The Tabular Figures Rule.** Any time, date, count or rating uses `font-variant-numeric: tabular-nums` so columns line up like a ruled page.

## Layout

- **Page ground:** `body` paints the grid (`--tamano-cuadro: 24px`) on `--color-fondo`.
- **Content column:** every internal screen wraps in `<main class="contenido">`: `max-width: 66rem`, centered, padding `1.75rem 1.5rem 2.5rem`. Narrow single-task screens override only `max-width` in their component CSS (evaluation form 40rem, resources and tutor profile 44rem, booking form 28rem on the form itself).
- **Margin rule:** every `.panel` paints a 2px Margin Red line with a `background-image` linear-gradient at `--margen-x` (1.25rem; 0.75rem at 40rem and below) and pads its content `--margen-x + 1.25rem` (+1rem on phones) from the left, so text never touches the line. It is a background, not a border, so it never reads as a side stripe. The login sheet keeps it too (its CSS sets `background-color`, not the `background` shorthand, so the line survives under the ink band).
- **Rhythm:** stacks use flex/grid `gap`: 0.5rem between buttons (`.acciones`), 1rem between fields, 1.25rem in the evaluation form, 1.5rem below each `.panel` and below the h1.
- **Field grids:** two-up fields use `grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr))`; side-by-side panels use `minmax(18rem, 1fr)`. They collapse to one column on their own, without media queries.
- **Sheet header:** a title and its main action share a row with `display:flex; justify-content: space-between; flex-wrap: wrap` so the ink button sits at the sheet's top right and drops below on narrow screens.
- **Phones (`max-width: 40rem`):** `.contenido` padding becomes `1.25rem 1rem 2rem`; `.panel` padding becomes 1rem; the header band puts brand and user controls on the first row and the menu on its own full-width row (`nav { flex-basis: 100%; order: 3 }`).
- **Login (`max-width: 30rem`):** inner padding shrinks from 2rem to 1.25rem.

## Elevation & Depth

Nearly flat. A sheet is paper lying on the page, so it gets one faint, ink-tinted lift; nothing else casts a shadow. Depth also comes from the white sheet against the gridded ground.

### Shadow Vocabulary
- **Sheet lift** (`box-shadow: 0 1px 2px rgba(31, 59, 143, 0.08), 0 6px 16px rgba(31, 59, 143, 0.06)`): every `.panel`.
- **Login sheet lift** (`box-shadow: 0 1px 2px rgba(31, 59, 143, 0.08), 0 10px 24px rgba(31, 59, 143, 0.08)`): the single login card.

### Named Rules
**The Paper Only Rule.** Only sheets lift. Buttons, fields, tables, marks and the band are flat; state shows through fill and line, never through a shadow.

## Shapes

Square-cut paper. Every surface with a corner uses a 2px radius (`rounded.paper`): panels, alerts, inputs, selects, buttons, star labels. Lines are 1px solid (rules, borders), 2px for emphasis (table header under-rule, menu active underline, margin rule) and 4px `double` for page titles. The highlighter mark has no radius at all: it is a flat band from 14% to 86% of the line height, so it reads as a pen stroke, not a pill. In the matrix, available cells are painted from 7% to 93% of the width so consecutive hours read as one stroke down the day column.

## Components

### Buttons
Plain ink, written on paper.
- **Shape:** 2px corners, `min-height: 2.25rem`, padding `0.4rem 0.9rem`, weight 600, `font: inherit`.
- **Primary (`.principal`):** ink fill, white text, ink border. Hover: Pressed Ink. One per sheet or form: the main action.
- **Secondary (`.secundario`):** white fill, ink text and border. Hover: Ink Wash. For every other action (cancel, edit, back).
- **Danger (`.peligro`):** white fill, Correction Red text and border. Hover: Correction Wash. For reject, cancel session, delete.
- **Disabled:** all three switch to `#b9c0cc` border, `#eef0f4` fill, `#5d6573` text and `cursor: not-allowed`. Hover rules use `:hover:not(:disabled)`.
- **Links that act as buttons:** `<a class="principal">` or `<a class="secundario">` (for "Evaluar", "Recursos") get `display: inline-flex; align-items: center; text-decoration: none`.
- **Groups:** wrap buttons in `.acciones` (flex, wrap, 0.5rem gap).

### Focus rings
- **On paper:** inputs, selects, textareas, `.principal`, `.secundario`, `.peligro` and every link get `outline: 3px solid` ink with `outline-offset: 2px` on `:focus-visible`.
- **On the ink band:** menu links and the logout button get the same ring in white (`#fff`) so it shows against blue.
- **Language select (two-tone):** it sits on the ink band in the app and on white at login, so its ring is `outline: 3px solid #fff; outline-offset: 0` plus `box-shadow: 0 0 0 6px` ink. The white ring shows on the band, the ink ring shows on white.
- **Hidden radio stars:** the rating radio is visually hidden, so `input:focus-visible + label` draws the ink ring on its label.

### Cards / Containers (`.panel`)
- **Corner Style:** 2px.
- **Background:** Sheet White.
- **Shadow Strategy:** Sheet lift (see Elevation & Depth).
- **Border:** 1px Ruled Line.
- **Internal Padding:** `1.25rem 1.5rem`, 1rem on phones; 1.5rem bottom margin.

### Inputs / Fields (`.campo`)
- **Structure:** `.campo` is a flex column with 0.3rem gap: `label` (0.875rem, 600), then the control, then an optional `.campo-error`.
- **Style:** 1px Field Stroke border, 2px corners, white fill, graphite text, padding `0.55rem 0.75rem`, `font: inherit`. Placeholders use Soft Graphite at full opacity.
- **Focus:** 3px ink outline, 2px offset.
- **Error:** set `aria-invalid="true"` on the control (the border turns Correction Red) and show the message in `<p class="campo-error">` (red, 0.875rem). Form-level errors go in `.alerta`.

### Alerts and empty states
- **`.alerta`:** Correction Wash fill, 1px red border, red 0.875rem text, padding `0.6rem 0.85rem`, 2px corners.
- **`.vacio`:** a plain paragraph in Soft Graphite, no box. Use it when a list or table has nothing to show.

### Tables (`.tabla`)
Ruled lines, like a lined page.
- Wrap in `<div class="tabla-scroll">` (horizontal scroll). Full width, collapsed borders, 0.9rem, tabular figures.
- Cells: padding `0.5rem`, 1px Ruled Line under each row, left aligned, vertically centered, `white-space: nowrap` at every width (a table that does not fit scrolls sideways inside `.tabla-scroll`); `.acciones` inside a table stays on one row. Numbers may right-align (`.numero`).
- Header: 0.8rem, 700, ink, 2px ink under-rule. `caption` in Soft Graphite, left aligned.
- Row hover: Row Hover fill. A row being edited is filled Highlighter Yellow.
- **Schedule matrix (`.matriz`):** cells ruled on all sides (grid squares), centered, min 5.5rem wide; hour column in ink 600; available cells painted with the yellow stroke.
- **Notebook lists:** non-tabular lists (resources, availability blocks, reviews) are unstyled `ul`s whose `li` rows carry a 1px Ruled Line bottom border, removed on the last row.

### Navigation (header band)
- **Style:** full-width ink band, padding `0.6rem 1.5rem`, flex-wrap. Brand at left (white, 1.05rem, 700, no underline), menu in the middle, user name + language select + logout at right.
- **Links:** Band Text colour, no underline, `padding: 0.3rem 0` (keeps the 24px target), 2px transparent bottom border. Hover: white. Current page (`routerLinkActive="activo"`): white, 600, Highlighter Yellow underline.
- **Logout:** ghost button, 1px Band Button Stroke border, no fill, white text, `min-height: 2rem`; hover fills Pressed Ink.
- **Mobile:** menu wraps to its own full-width row below brand and user controls.

### Highlighter mark (`.marcador`) — signature component
A flat highlighter stroke behind ink text: `linear-gradient(transparent 14%, color 14%, color 86%, transparent 86%)`, padding `0.05rem 0.35rem`, `white-space: nowrap`. The colour comes from the custom property `--marcador-color` (default yellow), set by a modifier class:
- Colour modifiers: `.marcador-amarillo`, `.marcador-azul`, `.marcador-verde`, `.marcador-rosa`, `.marcador-gris`.
- State modifiers: `.estado-REQUESTED`, `.estado-CONFIRMED`, `.estado-IN_SESSION`, `.estado-COMPLETED`, `.estado-REVIEWED`, `.estado-REJECTED`, `.estado-CANCELLED` (map in The State Map Rule).
- Shipped uses: session state in Mis sesiones, active/inactive block in availability, tutor average on the profile (bold).

### Rating stars
Outlined SVG stars (2.25rem, ink stroke 1.4) inside labels for visually hidden radios; chosen stars fill Highlighter Yellow; hover thickens the stroke to 2. The numeric value sits beside them in ink 700, tabular.

### Login sheet
A single 24rem sheet centered on the grid, with the ink brand strip across its top (the same band as the app header), a double-underlined h1, and a full-width ink submit button (`min-height: 2.5rem`).

### Screen-reader text (`.solo-lectores`)
Visually hidden but read aloud (1px clipped box). Use it for labels that have no visible text, such as the language select.

## Do's and Don'ts

### Do:
- **Do** start every internal screen with `<main class="contenido">`, then a single `h1` (it gets the double underline automatically), then one `.panel` per task.
- **Do** build from the shared classes in `src/styles.css` (`.panel`, `.tabla`, `.campo`, `.principal`, `.secundario`, `.peligro`, `.acciones`, `.alerta`, `.vacio`, `.marcador`) and keep component CSS to layout only.
- **Do** use `var(--color-...)` and `var(--resaltador-...)` tokens instead of new hex values.
- **Do** show any state with `.marcador` plus its `estado-*` or colour modifier, with the state written as text.
- **Do** keep exactly one `.principal` per sheet or form; other actions are `.secundario`, destructive ones `.peligro`.
- **Do** keep the 3px ink focus ring with 2px offset on paper, and switch to a white ring for anything placed on the ink band.
- **Do** wrap tables in `.tabla-scroll` and use tabular figures for times, dates and counts.
- **Do** mark field errors with `aria-invalid="true"` plus `.campo-error`.

### Don't:
- **Don't** use highlighter colours for decoration, section backgrounds or buttons.
- **Don't** add a second accent colour, gradients other than the grid and highlighter strokes, or rounded corners beyond 2px.
- **Don't** add shadows to anything but sheets.
- **Don't** add a UI framework, icon font or extra library; the system is plain CSS.
- **Don't** let colour carry state alone; the mark always holds the state's text.
- **Don't** redefine `.panel`, `.campo` or button styles inside a component stylesheet.
