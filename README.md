# Fikih MTs Bontouse — Next.js

Modern Next.js migration of the Fikih MTs Bontouse learning platform. Built with App Router, TypeScript, TailwindCSS, and TanStack Query.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (strict) |
| Styling | TailwindCSS v4 |
| Server State | TanStack Query v5 |
| Client State | Zustand |
| HTTP Client | Axios |
| Animations | Framer Motion |
| Icons | Lucide React |
| Notifications | React Hot Toast |

## Getting Started

```bash
# Install dependencies
npm install

# Copy env vars
cp .env.example .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |
| `npm run type-check` | TypeScript type checking |

## Architecture

```
src/
├── app/                    # Next.js App Router pages & layouts
│   ├── (auth)/             # Auth route group (login, registration)
│   ├── blogs/              # Blog pages
│   ├── courses/            # Course pages
│   ├── dashboard/          # Student dashboard
│   ├── instructor/         # Instructor dashboard
│   ├── parent/             # Parent dashboard
│   ├── profile/            # Profile page
│   ├── layout.tsx          # Root layout (providers, navbar, footer)
│   ├── page.tsx            # Home page
│   ├── loading.tsx         # Global loading UI
│   ├── error.tsx           # Global error boundary
│   └── not-found.tsx       # 404 page
├── components/
│   ├── ui/                 # Reusable UI primitives (Button, Input, Card, etc.)
│   └── layout/             # Layout components (Navbar, Footer)
├── features/               # Feature-based modules
│   ├── auth/               # Auth feature (login, registration forms)
│   ├── blogs/              # Blog feature (list, detail)
│   ├── courses/            # Course feature (list, detail, card)
│   ├── dashboard/          # Dashboard feature (student views)
│   ├── home/               # Home page sections
│   └── instructor/         # Instructor feature
├── hooks/                  # Custom hooks (use-auth, use-courses, use-blogs)
├── lib/
│   ├── api/                # API client & endpoint definitions
│   └── utils.ts            # Utility functions (cn, formatDate, etc.)
├── providers/              # React providers (Query, Auth, Toaster)
├── store/                  # Zustand stores (auth-store)
├── types/                  # TypeScript type definitions
└── config/                 # Constants, theme, app config
```

## Architectural Decisions

### Feature-Based Structure
Each domain (auth, courses, blogs, dashboard) has its own feature folder with co-located components. This scales well as the app grows — new features don't pollute shared directories.

### TanStack Query for Server State
Replaces the legacy Context + useEffect pattern. Provides automatic caching, refetching, loading states, and error handling out of the box.

### Zustand for Client State
Minimal client-side state (auth status). Zustand is lightweight and avoids Context re-render issues.

### API Client Layer
Centralized Axios instance with interceptors for auth tokens and error handling. Endpoint definitions are separate from client logic.

### Route Groups
`(auth)` route group provides a dedicated layout for auth pages without polluting the main layout.

### Tailwind v4 Theme
Design tokens from the original MUI theme are mapped to CSS custom properties via `@theme inline`, giving consistent styling across the app.

## Migration Status

### ✅ Fully Migrated
- Home page (hero, features, courses tab)
- Login / Registration
- All Courses list with filtering
- Course Details page
- Student Dashboard
- Corridor Class view
- Blog list & detail
- Instructor Dashboard
- Navbar & Footer
- Loading/Error boundaries
- 404 page

### 🔲 Pending (stub pages created)
- Parent Dashboard (monitoring children)
- Profile editing
- Video Streaming
- Course Discussion
- Create/Edit Course (instructor)
- Create/Edit Lesson (instructor)
- Create/Edit Task (instructor)
- Task Submission (student)
- Submission Grading (instructor)
- Create/Edit Blog (instructor)
- Job/About pages

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_API_BASE_URL` | Backend API base URL |
| `NEXT_PUBLIC_APP_NAME` | Application display name |
| `NEXT_PUBLIC_APP_URL` | Frontend URL |

## Deployment

Deploy to Vercel, Netlify, or any Node.js hosting:

```bash
npm run build
npm run start
```

## Future Improvements

1. **Middleware auth guards** — Protect routes at edge level
2. **React Server Components** — Fetch initial data server-side for courses/blogs
3. **PWA manifest** — Re-add progressive web app capabilities via `next-pwa`
4. **i18n** — Add multi-language support
5. **Testing** — Add Vitest + React Testing Library
6. **CI/CD** — GitHub Actions for lint, type-check, build
7. **Image CDN** — Migrate from ibb.co/Firebase to Cloudinary or Vercel Blob
8. **API route proxying** — Add Next.js API routes as a BFF layer for security
