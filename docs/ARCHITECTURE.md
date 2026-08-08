# Blessed Alphonsa School website architecture

## Main folders

- `app/` contains Next.js routes, metadata and server-side API handlers.
- `components/` contains reusable visual components. Layout components are grouped in `components/layout/`.
- `content/` contains editable school navigation and page content configuration.
- `db/` contains the database schema and server-only database helper.
- `public/` is reserved for approved school photographs, documents and icons.
- `docs/` contains maintainers' documentation.

## Editing guide

- Update the main navigation in `content/navigation.ts`.
- Update page text and form definitions in `app/site.tsx`.
- Update global colours, spacing and responsive rules in `app/globals.css`.
- Update header and footer markup in `components/layout/`.
- Update form persistence in `app/api/enquiries/route.ts` and `db/`.
- Add verified school images to `public/images/` and replace the marked image placeholders.

## Routing

- `/` is rendered by `app/page.tsx`.
- Public section URLs are rendered by `app/[section]/page.tsx`.
- Form submissions are accepted only by `app/api/enquiries/route.ts`.
- `app/not-found.tsx`, `app/robots.ts` and `app/sitemap.ts` cover navigation and search-engine essentials.

## Data safety

The browser does not store applications. The API validates the request type, sanitises key fields, creates a unique reference, and writes the submission to the server database.
