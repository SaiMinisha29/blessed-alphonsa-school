# Project structure

```text
blessed-alphonsa-school/
├── app/
│   ├── [section]/page.tsx       # Page-wise public routes
│   ├── api/enquiries/route.ts   # Secure form endpoint
│   ├── globals.css              # Design system and responsive styles
│   ├── layout.tsx               # Fonts, metadata and School schema
│   ├── not-found.tsx            # Custom 404
│   ├── page.tsx                 # Welcome page route
│   ├── robots.ts                # Search crawler policy
│   ├── site.tsx                 # Page composition and editable content
│   └── sitemap.ts               # Search-engine sitemap
├── components/
│   └── layout/
│       ├── Footer.tsx
│       └── Header.tsx
├── content/
│   └── navigation.ts            # Menu groups and links
├── db/
│   ├── index.ts                 # Database connection
│   └── schema.ts                # Typed database schema
├── docs/
│   └── ARCHITECTURE.md          # Maintainer guide
├── lib/
│   └── server/enquiries.ts      # Validation, sanitisation and persistence
├── public/
│   └── images/                  # Verified school media goes here
├── package.json
├── tsconfig.json
└── vite.config.ts
```

Keep UI, content, and server logic separate. Page components should never import database code. API routes should stay thin and delegate validation and persistence to `lib/server/`.
