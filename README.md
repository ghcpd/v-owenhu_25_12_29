# Travel Review Website

A modern, responsive travel review platform where users can browse destinations, read reviews, and submit their own travel experiences.

## Project Overview

This application is built as a comprehensive travel discovery and review platform. Users can explore destinations across various categories (Beaches, Mountains, Cities, Adventure, Culture, Food, Historical, and Nature), read authentic reviews from fellow travelers, save their favorite destinations, and contribute their own travel experiences.

## Tech Stack

- **Frontend Framework**: React 18.2.0 with TypeScript
- **Build Tool**: Vite 5.0.8
- **Styling**: Tailwind CSS 3.3.6
- **Package Manager**: pnpm
- **Routing**: React Router DOM 6.21.0
- **State Management**: React Context API + Zustand
- **TypeScript**: Strict mode enabled

## Features Implemented

### Core Features

✅ **Homepage / Discover Page**
- Hero section with featured destinations
- Popular destinations grid (6 destinations)
- Category browsing with 8 categories
- Recently reviewed section showing latest reviews

✅ **Destination Detail Page**
- Full destination information with cover image
- Star rating system with average rating display
- About section with detailed description
- Complete reviews list with sorting options (by date/rating)
- Add to favorites functionality
- Write review functionality

✅ **Search Page**
- Real-time search with debouncing (300ms)
- Multi-filter support:
  - Category filters (all 8 categories)
  - Minimum rating filter (0-5 stars)
- Sort options: Relevance, Rating, Most Reviewed
- Results count and "No results" state

✅ **Profile Page**
- Tabbed interface: "My Reviews" | "Favorites"
- Display user's submitted reviews
- Display favorited destinations
- Empty states for both tabs
- All data persisted to localStorage

✅ **Category Page**
- Dynamic routing for each category
- Category descriptions
- Filtered destination lists
- Destination count

### Technical Features

✅ **TypeScript**
- Strict mode enabled in tsconfig.json
- All components fully typed with interfaces
- No usage of `any` type
- Proper enum usage for categories

✅ **Responsive Design**
- Mobile-first approach
- Breakpoints: Mobile (<768px), Tablet (768-1024px), Desktop (>1024px)
- Hamburger menu for mobile navigation
- Touch-friendly buttons (min 44px)
- Responsive grids: 1-column (mobile), 2-column (tablet), 3-4 column (desktop)

✅ **Accessibility**
- Semantic HTML5 elements (header, nav, main, footer)
- ARIA labels on all icon buttons
- role="navigation", role="main", role="dialog", role="tablist"
- Keyboard navigation support
- Focus states on all interactive elements
- WCAG AA compliant color contrast

✅ **State Management**
- React Context API for global state (ProfileContext)
- LocalStorage integration for persistence
- Custom hooks: useLocalStorage, useDebounce

✅ **Performance Optimizations**
- React.memo for DestinationCard component
- useMemo for filtered/sorted lists
- Debounced search input
- Lazy loading for images
- Code splitting ready with React Router

## Project Structure

```
travel-review-app/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Header.tsx              # Site navigation with mobile menu
│   │   ├── Hero.tsx                # Featured destinations banner
│   │   ├── DestinationCard.tsx     # Reusable destination card (memoized)
│   │   ├── DestinationList.tsx     # Grid container for destinations
│   │   ├── DestinationHeader.tsx   # Destination detail page header
│   │   ├── CategoryPill.tsx        # Category filter button
│   │   ├── ReviewItem.tsx          # Individual review display
│   │   ├── AddReviewButton.tsx     # Modal for submitting reviews
│   │   ├── SearchBar.tsx           # Search input component
│   │   ├── FilterPanel.tsx         # Search filters sidebar
│   │   └── EmptyState.tsx          # Empty state component
│   ├── pages/
│   │   ├── HomePage.tsx            # Main landing page
│   │   ├── DestinationDetailPage.tsx  # Destination details & reviews
│   │   ├── SearchPage.tsx          # Search & filter interface
│   │   ├── ProfilePage.tsx         # User reviews & favorites
│   │   └── CategoryPage.tsx        # Category-filtered destinations
│   ├── hooks/
│   │   ├── useLocalStorage.ts      # LocalStorage persistence hook
│   │   └── useDebounce.ts          # Debounce hook for search
│   ├── context/
│   │   └── ProfileContext.tsx      # Global user state management
│   ├── types/
│   │   └── index.ts                # TypeScript interfaces & enums
│   ├── data/
│   │   └── mockDestinations.ts     # Mock data (12 destinations, 60 reviews)
│   ├── utils/
│   │   ├── formatDate.ts           # Date formatting utilities
│   │   └── calculateAverageRating.ts  # Rating calculation utilities
│   ├── App.tsx                     # Root component with routing
│   ├── main.tsx                    # Application entry point
│   └── index.css                   # Global styles & Tailwind imports
├── index.html
├── package.json
├── tsconfig.json                   # Strict TypeScript configuration
├── tsconfig.node.json
├── tailwind.config.js              # Custom theme configuration
├── postcss.config.js
├── vite.config.ts
└── README.md
```

## Installation Instructions

### Prerequisites
- Node.js 18.x or higher
- pnpm 8.x or higher

### Install pnpm (if not already installed)
```bash
npm install -g pnpm
```

### Setup Steps

1. Navigate to the project directory:
```bash
cd travel-review-app
```

2. Install dependencies:
```bash
pnpm install
```

3. Start the development server:
```bash
pnpm dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production (TypeScript compilation + Vite build)
- `pnpm preview` - Preview production build locally
- `pnpm lint` - Run ESLint

## How to Use the Application

### Browsing Destinations
1. Visit the homepage to see popular destinations and categories
2. Click on any destination card to view details
3. Browse by category using the category pills
4. Use the search page for advanced filtering

### Writing Reviews
1. Navigate to any destination detail page
2. Click the "Write a Review" button
3. Enter your name, select a rating (1-5 stars), and write your review
4. Submit the review - it will appear in the reviews list and your profile

### Managing Favorites
1. Click the heart icon on any destination card or detail page
2. View all favorites in the Profile page under "Favorites" tab
3. Click the heart again to remove from favorites

### Searching
1. Go to the Search page
2. Enter keywords in the search bar (searches name, location, description)
3. Apply filters: categories, minimum rating
4. Sort results by relevance, rating, or most reviewed

### Viewing Your Activity
1. Navigate to "My Profile" in the header
2. "My Reviews" tab shows all reviews you've submitted
3. "Favorites" tab shows all destinations you've saved

## Mock Data

The application includes comprehensive mock data:
- **12 destinations** across 8 categories
- **60 reviews** (5 reviews per destination)
- Realistic names, descriptions, and locations
- Placeholder images from picsum.photos

### Destinations Include:
- Santorini, Greece
- Machu Picchu, Peru
- Tokyo, Japan
- Swiss Alps, Switzerland
- Bali, Indonesia
- Paris, France
- Great Barrier Reef, Australia
- Iceland
- Rome, Italy
- Maldives
- New York City, USA
- Patagonia, Argentina & Chile

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility Features

- Keyboard navigation throughout the app
- Screen reader compatible with ARIA labels
- Focus indicators on all interactive elements
- Semantic HTML structure
- Color contrast meeting WCAG AA standards
- Touch targets minimum 44x44px for mobile

## Known Limitations

1. **No Backend**: All data is stored in localStorage and resets when cleared
2. **Image Placeholders**: Using picsum.photos for demonstration; real app would need image uploads
3. **No Authentication**: User profile is simulated; real app would need user accounts
4. **Limited Search**: Client-side filtering only; production would use backend search
5. **No Image Upload**: Review submission doesn't support image uploads (mentioned as "nice to have")

## Future Enhancements

- Dark mode toggle
- Share destination/review buttons
- Photo uploads with reviews
- Sort reviews by helpfulness
- Travel itineraries or tips
- Backend API integration
- User authentication
- Real-time notifications
- Social features (follow users, comments on reviews)

## Performance Considerations

- Components are memoized where appropriate
- Search is debounced to reduce re-renders
- Images use lazy loading
- Route-based code splitting capability with React Router
- Optimized bundle size with Vite

## Development Notes

- TypeScript strict mode ensures type safety
- Tailwind CSS provides consistent, responsive design
- Component structure follows atomic design principles
- Clean code practices with DRY principles
- Proper separation of concerns (components, pages, utilities, data)

## Validation Checklist

✅ All pages render without errors  
✅ Routing works correctly between all pages  
✅ Reviews can be submitted and displayed  
✅ Search functionality works with filters  
✅ Favorite features work with localStorage  
✅ Responsive on mobile/tablet/desktop  
✅ TypeScript compiles with no errors in strict mode  
✅ Tailwind classes are properly applied  
✅ Basic accessibility features implemented  
✅ Project builds successfully with `pnpm build`  

## License

This project is created for educational and demonstration purposes.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
