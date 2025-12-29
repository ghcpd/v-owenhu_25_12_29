import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ProfileProvider } from './context/ProfileContext';
import { Header, Footer, LoadingSpinner } from './components';

// Lazy load pages for better performance
const HomePage = lazy(() => import('./pages/HomePage'));
const DestinationDetailPage = lazy(() => import('./pages/DestinationDetailPage'));
const SearchPage = lazy(() => import('./pages/SearchPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const CategoryPage = lazy(() => import('./pages/CategoryPage'));

// Loading fallback component
const PageLoader: React.FC = () => (
  <div className="flex min-h-[60vh] items-center justify-center">
    <LoadingSpinner size="lg" />
  </div>
);

// 404 Not Found component
const NotFound: React.FC = () => (
  <main className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
    <h1 className="text-6xl font-bold text-gray-900">404</h1>
    <p className="mt-4 text-xl text-gray-600">Page not found</p>
    <p className="mt-2 text-gray-500">
      The page you're looking for doesn't exist or has been moved.
    </p>
    <a
      href="/"
      className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
    >
      Go back home
    </a>
  </main>
);

const App: React.FC = () => {
  return (
    <ProfileProvider>
      <Router>
        <div className="flex min-h-screen flex-col bg-white">
          {/* Skip to main content link for accessibility */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-50 focus:bg-primary-600 focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to main content
          </a>

          {/* Header */}
          <Header />

          {/* Main Content */}
          <div className="flex-1">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/destination/:id" element={<DestinationDetailPage />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/category/:name" element={<CategoryPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </div>

          {/* Footer */}
          <Footer />
        </div>
      </Router>
    </ProfileProvider>
  );
};

export default App;
