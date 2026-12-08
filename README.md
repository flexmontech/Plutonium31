@Flexmon Intellectual Property © FLEXMON LLC. All rights reserved. Proprietary work. Do not copy without prior written permission or signed contract.

# Plutonium31

**Portfolio division:** Business Applications & Solutions

Plutonium31 is a configurable lead-generation and lead-management application for small businesses. It combines a prospect CRM foundation with industry configuration, campaign-based discovery workflows, transparent qualification, CSV import and editable outreach drafts.

![Plutonium31 application preview](https://screenshot2.lovable.dev/lovp_304rsxjgpm8bsr4vtjxectqwsb/fd8cf77b5a5583ae4a5e97e8b1ed0006_1796250087606.png)

## Core capabilities

- **Dashboard:** summarises prospect and pipeline records.
- **Prospects:** create, edit, search, filter and review prospect records.
- **Pipeline:** move prospects through configurable stages.
- **Industry configuration:** use shared presets or add custom industries.
- **Discovery and campaigns:** configure a target audience and offering, then organise prospect discovery and qualification.
- **CSV import:** map source columns, review validation errors and detect duplicate email addresses.
- **Qualification:** apply configurable criteria and show both the score and the amount of information assessed. Unknown fields are not silently treated as failures.
- **Outreach drafts:** prepare editable email, SMS and call drafts for copying. The app does not send messages.

## Data and workspace behaviour

The client-side state layer supports two modes:

- **Demo mode:** pilot data is stored in the current browser's local storage and is not automatically shared with another device or user.
- **Cloud workspace mode:** the store can activate a signed-in workspace and persist changes through a supplied backend save function. Actual workspace isolation depends on the connected backend and authentication configuration.

The Internal PIN is a browser privacy screen, **not a security boundary**. Do not treat browser-only data or client-side controls as production multi-user access control. Review authentication, backend policies and deployment configuration before using real customer or sensitive personal data.

## Technology

- React 19 and TypeScript
- TanStack Start / TanStack Router
- Vite, Tailwind CSS and Radix UI
- Supabase client integration
- Papa Parse for CSV parsing
- Vitest and Testing Library

## Local development

The project uses Bun lockfiles and Bun-compatible scripts. Use the package manager and scripts defined by the repository.

## Project documentation

- [roadmap.md](./roadmap.md) — implementation checklist and recorded milestones.
- [AGENTS.md](./AGENTS.md) — project-specific development guidance and architecture notes.

## Important boundaries

- Plutonium31 is an independent project. Do not access or reuse another project's production data, credentials or database.
- Website readiness checks are limited to supplied URL format and HTTPS signals; they are not a security scan, SEO audit or live website assessment.
- Do not add paid data-provider integrations or automated prospect scraping without explicit scope and cost approval.

## Project status

The codebase includes the prospect-management foundation and documented discovery, import, qualification and draft-preparation features. The roadmap is a project record, not an independent production-readiness or security certification.

**Live application:** https://plutonium31.lovable.app
