# TravelReview - Travel Review Website

A modern, responsive travel review platform where users can browse destinations, read reviews, and submit their own travel experiences.

![React](https://img.shields.io/badge/React-18.2-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-38B2AC)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF)

## 🌍 Project Overview

TravelReview is a feature-rich travel review website built with modern web technologies. Users can explore destinations from around the world, filter by categories, read authentic reviews from fellow travelers, and share their own experiences.

### Key Features

- **Discover Page**: Browse featured destinations and popular travel spots
- **Search & Filter**: Find destinations by name, location, category, or rating
- **Destination Details**: View comprehensive information and reviews for each destination
- **User Reviews**: Submit and manage your own travel reviews
- **Favorites**: Save destinations to your personal favorites list
- **Category Browsing**: Explore destinations by category (Beaches, Mountains, Cities, etc.)
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Accessibility**: WCAG compliant with keyboard navigation and ARIA labels
- **Local Storage**: Persist user reviews and favorites across sessions

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | UI Framework with Hooks |
| **TypeScript** | Type-safe JavaScript |
| **Vite** | Build tool and dev server |
| **Tailwind CSS** | Utility-first styling |
| **React Router v6** | Client-side routing |
| **Lucide React** | Icon library |
| **pnpm** | Package manager |

## 📁 Project Structure

```
travel-review-app/
├── public/
│   └── vite.svg
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── AddReviewButton.tsx
│   │   ├── CategoryPill.tsx
│   │   ├── DestinationCard.tsx
│   │   ├── DestinationHeader.tsx
│   │   ├── DestinationList.tsx
│   │   ├── EmptyState.tsx
│   │   ├── FilterPanel.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── Modal.tsx
│   │   ├── ProfileTabs.tsx
│   │   ├── ReviewForm.tsx
│   │   ├── ReviewItem.tsx
│   │   ├── SearchBar.tsx
│   │   ├── StarRating.tsx
│   │   └── index.ts
│   ├── pages/               # Page components
│   │   ├── CategoryPage.tsx
│   │   ├── DestinationDetailPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── ProfilePage.tsx
│   │   ├── SearchPage.tsx
│   │   └── index.ts
│   ├── hooks/               # Custom React hooks
│   │   ├── useDebounce.ts
│   │   ├── useLocalStorage.ts
│   │   └── index.ts
│   ├── context/             # React Context providers
│   │   └── ProfileContext.tsx
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts
│   ├── data/                # Mock data
│   │   └── mockDestinations.ts
│   ├── utils/               # Utility functions
│   │   ├── calculateAverageRating.ts
│   │   ├── formatDate.ts
│   │   └── index.ts
│   ├── App.tsx              # Root component with routing
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles and Tailwind
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.ts
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   cd travel-review-app
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start development server**
   ```bash
   pnpm dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
pnpm build
```

The build output will be in the `dist/` folder.

### Preview Production Build

```bash
pnpm preview
```

## 📋 Features Implemented

### Pages
- [x] **Homepage** (`/`) - Hero section, categories, popular destinations, recent reviews
- [x] **Destination Detail** (`/destination/:id`) - Full destination info with reviews
- [x] **Search** (`/search`) - Search and filter destinations
- [x] **Profile** (`/profile`) - User reviews and favorites management
- [x] **Category** (`/category/:name`) - Browse destinations by category

### Components
- [x] Responsive Header with mobile hamburger menu
- [x] Hero banner with featured destinations
- [x] Destination cards with ratings and favorites
- [x] Star rating component (display and interactive)
- [x] Category pills/tags
- [x] Search bar with debounce
- [x] Filter panel (category, rating, region)
- [x] Review items with delete functionality
- [x] Review submission form with validation
- [x] Profile tabs (My Reviews / Favorites)
- [x] Empty states for various scenarios
- [x] Modal component for overlays
- [x] Loading spinners
- [x] Footer with navigation

### Data & State
- [x] 12 mock destinations across 8 categories
- [x] 60+ mock reviews
- [x] LocalStorage persistence for favorites and reviews
- [x] React Context for global state management

### UX Features
- [x] Real-time search with debouncing
- [x] Multi-filter support
- [x] Sort by relevance, rating, name, or reviews
- [x] Add/remove favorites with visual feedback
- [x] Submit reviews with form validation
- [x] Delete user reviews

### Performance
- [x] Route-based code splitting with React.lazy
- [x] React.memo for DestinationCard optimization
- [x] useMemo for filtered/sorted lists
- [x] Lazy loading images

### Accessibility
- [x] Semantic HTML structure
- [x] ARIA labels on interactive elements
- [x] Role attributes for navigation and lists
- [x] Keyboard navigation support
- [x] Focus visible indicators
- [x] Skip to main content link
- [x] Screen reader friendly

### Responsive Design
- [x] Mobile-first approach
- [x] Single column on mobile (<768px)
- [x] 2 columns on tablet (768px-1024px)
- [x] 3-4 columns on desktop (>1024px)
- [x] Touch-friendly buttons (min 44px)

## 🧪 Manual Validation

1. **Homepage**: Verify hero section, categories, popular destinations, and recent reviews display correctly
2. **Navigation**: Test all links in header, footer, and throughout the app
3. **Search**: Test search functionality with various queries
4. **Filters**: Apply category, rating, and region filters
5. **Favorites**: Add/remove destinations from favorites
6. **Reviews**: Submit a new review and verify it appears
7. **Profile**: Check My Reviews and Favorites tabs
8. **Responsive**: Test on mobile, tablet, and desktop viewports
9. **Keyboard**: Navigate through the app using only Tab and Enter
10. **LocalStorage**: Refresh the page and verify favorites/reviews persist

## ⚠️ Known Limitations

1. **No Backend**: All data is mock data stored in-memory or localStorage
2. **No Authentication**: User profile is simplified without login
3. **No Image Upload**: Reviews cannot include user photos
4. **Static Images**: Using picsum.photos for placeholder images
5. **No Dark Mode**: Although Tailwind is configured for it

## 📄 License

This project is for demonstration purposes.

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
