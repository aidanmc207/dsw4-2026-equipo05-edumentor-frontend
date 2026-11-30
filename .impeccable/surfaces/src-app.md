---
version: 1
slug: "src-app"
primary_target: "src/app"
related_targets: ["src/styles.css"]
---

## Scope

Whole authenticated app shell plus login: inicio, materias, disponibilidad, mis sesiones, reservar, and the new evaluación, recursos and perfil del tutor screens. Visitor mode: Operate.

## Audience and task

UCR Paraíso students (estudiante, tutor) and the coordinador doing short, repeated tasks: checking sessions, booking, publishing availability, maintaining the catalog. The course professor evaluates it at the defense; the look must be explainable in one sentence and built only with plain CSS from the course (no UI frameworks, no new libraries).

## Constraints

Keep every function, text, route, i18n key (es/en) and accessibility property. Lighthouse accessibility stays at 100. Sober and academic; nothing that reads as a pro design system or as AI-default styling.

## Direction contract

THESIS: The app is the student's own grid notebook: work happens on ruled paper, written in ballpoint ink, and what matters is marked with a highlighter. It refuses the category default of white SaaS cards with soft shadows and a blue primary button floating on gray.

OWN-WORLD: Cool white page carrying a faint blue square grid (notebook paper), solid white sheets for content with a thin red margin rule, ballpoint-ink blue (#1f3b8f range) for headings, links, primary actions and the header band, graphite for text. Highlighter colours mark state: yellow available/solicitada, blue confirmada/en curso, green completada/evaluada, pink rechazada/cancelada. Headings carry a double underline like a hand-underlined title. System sans throughout; tabular figures for times and dates.

STORY: The visitor recognizes their notebook, finds the menu in the ink band at the top, reads each page's title underlined twice, and sees at a glance which hours or sessions are highlighted and in what state; they act with plain ink buttons.

FIRST VIEWPORT: Ink-blue header band with EduMentor Hub at left, menu links, and name, language select and Cerrar sesión at right. Below, on grid paper, the page title double-underlined, then one white sheet with the main table (matrix, catalog or sessions); the primary action sits as an ink button at the sheet's top right or end of form.

FORM: Grounded candidate 1 of 7 (cuaderno cuadriculado), chosen by the user as IMPECCABLE'S PICK, simplest to explain. seed:435771e0b5af509a

Signature move: the highlighter. Available hours in the matrix and every session or block state are painted as highlighter strokes behind ink text, the one place colour carries meaning.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
