# Notary Public website

A responsive single-page notary practice website built with Next.js App Router, TypeScript, Tailwind CSS, Zustand, React Hook Form, Zod, Lucide and Framer Motion.

## Setup

1. Install Node.js 20.9 or newer.
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Open [http://localhost:3000](http://localhost:3000).

Useful checks:

- `npm run typecheck`
- `npm run lint`
- `npm run build`

Appointment requests are validated by the `/api/appointments` route and logged as a minimal service/date/time summary. No notification provider or appointment database is configured; connect a consent-aware email, WhatsApp or spreadsheet integration before using this for live bookings.

## Before publishing: replace placeholders

- City, bar council enrolment and notary registration number.
- Phone, WhatsApp number, email, office address, office hours and service area.
- Canonical URL, Open Graph site identity, Google Reviews URL and map embed URL.
- Government-prescribed fees and any optional drafting or service charges.
- Verify service availability and all descriptions against local rules and the notary's authority.
- Replace the sample seal illustration with an approved professional portrait / brand asset if desired.
- Replace all three clearly marked sample testimonials only with verified reviews published with permission.
- Review privacy/terms copy, appointment consent, retention, and any third-party integration before collecting real client data.

The Hindi language toggle includes the principal interface copy. Review legal and service translations with a qualified Hindi speaker before publication.
