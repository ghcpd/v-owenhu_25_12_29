import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Header } from './components/Header';

const HomePage = lazy(() => import('./pages/HomePage'));
const DestinationDetailPage = lazy(() => import('./pages/DestinationDetailPage'));
const SearchPage = lazy(() => import('./pages/SearchPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const CategoryPage = lazy(() => import('./pages/CategoryPage'));

const Loader = () => (
  <div className="mx-auto max-w-6xl px-4 py-10 text-center">
    <div className="inline-flex h-12 w-12 animate-spin rounded-full border-2 border-primary-600 border-t-transparent" aria-label="Loading" />
  </div>
);

function App() {
  return (
    <div className="min-h-screen bg-transparent text-slate-900">
      <Header />
      <main role="main" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/destination/:id" element={<DestinationDetailPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/category/:name" element={<CategoryPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}

export default App;
