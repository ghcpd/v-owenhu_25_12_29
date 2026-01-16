# EcoTravel Reviews

Modern, responsive travel review platform focused on environmentally responsible destinations. Built with React 18, TypeScript, Vite, and Tailwind CSS.

## Environmental Focus
- Highlights low-impact, conservation-minded destinations.
- Encourages community-led reviews that surface eco-practices (reef-safe, low-emission transit, community ownership).
- Local storage keeps favorites and personal reviews private to the device.

## Tech Stack
- React 18 + TypeScript (strict)
- Vite build tool
- Tailwind CSS with custom theme (Poppins font, primary/secondary colors)
- React Router v6

## Getting Started
1) Install dependencies (pnpm recommended)
```bash
pnpm install
```
2) Start dev server
```bash
pnpm dev
```
3) Production build
```bash
pnpm build
```
4) Preview build
```bash
pnpm preview
```

## Project Structure
- `src/components` – Reusable UI components (Header, Hero, cards, filters, pills, search, empty states)
- `src/pages` – Routed pages (Home, Destination Detail, Search, Profile, Category)
- `src/context` – Profile context for favorites and user reviews persisted to localStorage
- `src/hooks` – `useLocalStorage`, `useDebounce`
- `src/data` – Mock destinations (12) and reviews (5+ each)
- `src/types` – Shared enums and interfaces
- `src/utils` – Helpers (`formatDate`, `calculateAverageRating`)

## Features Implemented
- Homepage with hero, popular destinations, category pills, and recently reviewed feed
- Destination detail with stats, add-review form, sorting by recent/rating
- Search page with debounce, multi-filter (category, rating, region) and sort (relevance/rating/recent)
- Category page with sort controls
- Profile page with tabs for My Reviews and Favorites (localStorage)
- Accessible navigation (ARIA labels, focus styles), keyboard-friendly controls
- Responsive layouts for mobile, tablet, desktop
- Lazy-loaded routes and images; memoized destination cards

## Testing & Validation
- Run `pnpm dev` and ensure pages load without errors
- Verify navigation across routes
- Add a review on a destination page and confirm it appears in Profile > My Reviews
- Toggle favorites and confirm they persist and show in Profile > Favorites
- Use search filters (category, rating, region) and sort options; verify “No results” state
- Resize viewport to confirm responsive grids and navigation

## Known Limitations
- Data is static mock data; no backend API
- No media upload; review images are placeholders
- Helpful-vote sorting and dark mode are not implemented
