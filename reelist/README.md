# Reelist

> Cinema, kept like a notebook.

A social movie tracker with a cinematic, editorial UI — built as a frontend-heavy portfolio project. Track films, rate them with animated star ratings, build draggable watchlists, write reviews, and follow your taste over time.

## Tech stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4** with a custom editorial theme (Fraunces + Geist)
- **TanStack Query v5** for data fetching (mock API layer, swap-ready for real APIs)
- **Zustand** with localStorage persistence for lists and reviews
- **Framer Motion** for page transitions and micro-interactions
- **dnd-kit** for drag-and-drop list reordering
- **Supabase** for auth (optional — app runs fully in demo mode without it)
- **React Router v7** with protected routes

## Highlights

- **Gradient-based posters** — every movie gets a unique two-color gradient + display serif typography, giving the catalog a hand-curated editorial feel instead of relying on stock movie posters.
- **Parallax movie detail page** with scroll-linked transforms.
- **Animated star ratings** with half-star precision and hover preview.
- **Drag-and-drop list reordering** via dnd-kit, with optimistic updates and smooth Framer Motion layout transitions.
- **Debounced search** with multi-genre, rating, and sort filters.
- **Curated discovery** — editorial collections (Nolan, Bollywood, World Cinema, A24, etc.) replacing generic "trending" feeds.
- **Demo mode** — works fully via localStorage without backend setup; add Supabase keys to enable real auth.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173.

The app works out of the box in **demo mode** — your reviews and lists persist to localStorage. To enable real authentication, create a Supabase project and add the keys to `.env`:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=eyJxxx...
```

(Schema for the Supabase tables is in `docs/supabase-schema.sql` — coming in Week 2 of the build plan.)

## Scripts

```bash
npm run dev      # start dev server
npm run build    # production build
npm run preview  # preview production build
npm run lint     # eslint
```

## Project structure

```
src/
├── api/              # Mock API layer (movies.ts) — API-shaped, swap to TMDB/OMDb later
├── components/
│   ├── ui/           # Button, Input, Avatar, Dialog, Skeleton, Badge
│   ├── movie/        # MoviePoster, MovieCard, MovieRow
│   ├── review/       # StarRating, ReviewForm, ReviewCard, ReviewSection
│   ├── list/         # DraggableListItem
│   └── layout/       # Navbar, Footer, AppShell, ProtectedRoute
├── data/             # Curated movies.json + collections.json (40 films, 8 collections)
├── hooks/            # useDebounce
├── lib/              # cn(), formatters, supabase client
├── pages/            # Home, Movie, Search, Lists, Profile, Feed, SignIn, SignUp, Collection, NotFound
├── store/            # Zustand: auth, lists, reviews (with localStorage persist)
└── types/            # Movie, Review, Profile, MovieList
```

## Resume-ready summary

A social movie-tracking SPA with cinematic UI, built with React 19, TypeScript, Tailwind v4, and a mock-first API layer. Features drag-and-drop list reordering (dnd-kit), debounced multi-filter search, parallax scroll effects, animated star ratings (Framer Motion), curated editorial collections, and a custom gradient-based poster system. Authentication via Supabase with localStorage fallback. Designed mobile-first with a distinctive editorial aesthetic — pairs Fraunces (serif) with Geist (sans) on a deep cinematic palette.

## License

MIT — use freely.
