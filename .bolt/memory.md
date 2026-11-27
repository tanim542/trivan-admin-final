# Project memory

## Product intent & audience

- Admin dashboard for "Trivan", a premium Punjabi clothing brand (e-commerce).
- Internal staff audience: manage sales analytics, order tracking, and inventory.
- Responsive, production-grade, modern UI.

## Brand personality & voice

- Brand name: Trivan (capitalized). Punjabi heritage / premium clothing positioning.
- Admin persona shown in UI is distinct from brand: admin user is "Tanvir" (greeting, profile menu).

## Visual design & UX direction

- Framework: Vite + React, JSX, Tailwind CSS, Lucide React icons.
- Uses `@/` path alias (maps to `src/`) for imports; avoid deep relative paths.
- Do not install extra UI theme / icon packages unless explicitly requested.
- Beautiful, non-cookie-cutter, production-worthy design (per global prompt).
- Components observed: sidebar with brand logo, settings page with contact email, document title (browser tab), top-bar greeting, profile menu.

## Decisions, constraints & rationale

- Brand name applied consistently across sidebar logo, settings contact email, and browser tab title.
- Admin's personal name (Tanvir) intentionally kept separate from brand name.
- Build verified clean after rebrand.

## Open questions & assumptions

- Exact Trivan logo treatment (wordmark vs. icon) not finalized; currently text-based in sidebar.
- Contact email domain assumed to align with brand (e.g., trivan); verify canonical domain.
- No explicit brand color palette specified yet; default Tailwind styling inferred.