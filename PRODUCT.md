# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences carry equal weight:

- **People using it:** students at UCR Paraíso.
  - **Estudiante:** looks for a peer tutor and books a session in a subject.
  - **Tutor:** a student who teaches. Publishes weekly availability, then confirms, starts and completes sessions.
  - **Coordinador:** maintains the subject catalog and the users, and can review sessions.
- **People evaluating it:** the professor of IF0009 Desarrollo de Software IV (II ciclo 2026), at the final delivery and individual oral defense with live coding on 30 Nov 2026.
  - Every screen must show the course requirements clearly.
  - Its author must be able to explain the code.

## Product Purpose

EduMentor Hub is a web platform for tutoring between peers.

- Tutors publish when they are available.
- Students book sessions in those slots.
- Tutors share study resources as links.
- At the end, the student rates the session. The rating feeds the tutor's average.

Success means two things:

- The full flow works end to end: book → confirm → start → complete → rate.
- It meets every condition in the course brief (`Proyecto_EduMentorHub.pdf`).

## Positioning

The product is defined by meeting every condition of the course brief, and nothing beyond what a student team can build and defend.

It is more than an appointment calendar because of these rules:

- Every booking must fall inside one of the tutor's availability blocks.
- Neither the tutor nor the student can have two confirmed sessions that overlap.
- A confirmed session can only be cancelled at least 2 hours before it starts.
- Session states only change through set transitions: REQUESTED, CONFIRMED, REJECTED, CANCELLED, IN_SESSION, COMPLETED, REVIEWED.
- Each 1–5 star rating updates the tutor's average.

## Operating Context

- The app runs locally for the demo and the defense:
  - Spring Boot backend on port 8080, with H2 in file mode.
  - Angular frontend started with `npm start`, which loads the `/api` proxy.
- There are seed users for the three roles. Their credentials are documented in the backend, not in this file.
- The team is four members, and each one owns a module:
  - Aidan: users, auth and guards.
  - Andreé: subjects and tutor availability.
  - Javier: sessions and booking.
  - Akil: ratings, resources, i18n and RFC 7807 errors.
- Work goes through pull requests into `main`, and a teammate reviews each one.

## Capabilities and Constraints

- **Built so far:**
  - login with JWT;
  - menu and route guards by role;
  - subject catalog (coordinator does CRUD, everyone else reads);
  - tutor weekly availability matrix;
  - booking form and "Mis sesiones" with actions by state and role.
- **Pending:** rating with stars, session resources, and tutor profile with average (Akil's module).
- **Stack:**
  - Angular 22 standalone in the course-lab style: signals, `inject()`, reactive forms, `*ngIf`/`*ngFor`, ngx-translate.
  - Spring Boot 3.5 with JWT and H2.
- **Level:** intermediate, nothing above the course level. No new dependencies unless needed.
- **Terminology:** UI copy and code identifiers are in Spanish (materia, sesión, disponibilidad, bloque, tutor, coordinador). API state values stay in English (REQUESTED, CONFIRMED…) and are translated only for display.
- **Resources are links only.** There is no file upload.

## Brand Commitments

- **Name:** EduMentor Hub.
- **Tone and look:** sober and academic, at the level of the course labs, with no ornament.
- **Bilingual:** every screen must work fully in Spanish and English through `public/i18n/es.json` and `en.json`. Spanish is the default.

## Evidence on Hand

- Lighthouse accessibility reports scoring 100 on login, inicio, materias and disponibilidad: `docs/lighthouse/`.
- The seed subject catalog and seed users live in the backend.
- There are no testimonials, usage metrics or real-user data. Future work must not invent any.

## Product Principles

1. **Meet the brief, exactly.** Every course condition is covered, and nothing goes beyond what a student team can build and explain.
2. **Each author can defend their code.** Code stays readable at an intermediate level, and patterns stay consistent across modules.
3. **Business rules live in the backend.** The UI may guide the user, but the server enforces availability, overlaps, the 2-hour cancellation rule and state transitions.
4. **Same experience in both languages.** No screen ships with hardcoded text.

## Accessibility & Inclusion

- **Lighthouse accessibility of 90 or more** on all main views is a course deliverable. The current screens score 100.
- Every form field has a linked `label`.
- Errors are announced with `aria-invalid` and `aria-describedby`.
- Buttons and links have accessible names and are at least 24px tall.
- `html lang` follows the selected language.
