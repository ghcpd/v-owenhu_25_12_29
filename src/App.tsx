import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ProfileProvider } from './context/ProfileContext';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import DestinationDetailPage from './pages/DestinationDetailPage';
import SearchPage from './pages/SearchPage';
import ProfilePage from './pages/ProfilePage';
import CategoryPage from './pages/CategoryPage';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ProfileProvider>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Header />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/destination/:id" element={<DestinationDetailPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/category/:categoryName" element={<CategoryPage />} />
            </Routes>
          </div>
          <footer className="bg-white border-t border-gray-200 py-6 mt-12">
            <div className="container mx-auto px-4 text-center text-gray-600">
              <p>&copy; 2025 TravelReview. Share your adventures with the world.</p>
            </div>
          </footer>
        </div>
      </ProfileProvider>
    </BrowserRouter>
  );
};

export default App;
