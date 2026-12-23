# Project memory

## Product intent & audience

- Product is a marketing/landing site for "Minchi" — a service brand targeting businesses and teams ("Business Freedom and Team Support").
- Homepage includes: hero, booklet-style content sections (hidden cost, remote ownership, multi-location, "Just send a Minchi", insights & Ask Minchi, onboarding, "The MinchiHQ difference"), and eight "Outcome-as-a-Service" cards.
- Includes an "Ask Minchi" feature — suggests an interactive assistant/Q&A element.

## Brand personality & voice

- Positioned around freedom, support, and outcomes for teams — friendly, service-oriented tone.
- "Just send a Minchi" phrasing implies a casual, approachable brand voice.

## Visual design & UX direction

- White-dominant layout with navy text.
- Orange-yellow gradient used sparingly, as accents only.
- Icon-driven sections (lucide-react icons used throughout the homepage).

## Decisions, constraints & rationale

- Stack: Vite + React.
- Icons are imported individually from an icon library; a missing import (`Bell`) crashed rendering with a blank page. Convention: verify all icons used in a file exist in its import list.
- Fix approach: scan whole file for used-but-unimported identifiers, not just the reported error.

## Open questions & assumptions

- No backend/auth observed; "Ask Minchi" interactivity implementation is unclear (static UI vs. live feature).
- Full sitemap unknown — only homepage content confirmed so far.