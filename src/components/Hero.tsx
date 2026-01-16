import React from 'react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  const featuredDestinations = [
    { id: '1', name: 'Santorini', image: 'https://picsum.photos/seed/santorini/400/300' },
    { id: '3', name: 'Tokyo', image: 'https://picsum.photos/seed/tokyo/400/300' },
    { id: '5', name: 'Bali', image: 'https://picsum.photos/seed/bali/400/300' },
  ];

  return (
    <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in">
            Discover Your Next Adventure
          </h1>
          <p className="text-lg md:text-xl text-primary-100 mb-8 animate-slide-up">
            Explore authentic travel reviews from real travelers and share your own experiences
          </p>
          <Link
            to="/search"
            className="inline-block bg-white text-primary-600 px-8 py-3 rounded-full font-semibold hover:bg-primary-50 transition-colors"
          >
            Start Exploring
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {featuredDestinations.map((destination) => (
            <Link
              key={destination.id}
              to={`/destination/${destination.id}`}
              className="group relative h-48 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1"
            >
              <img
                src={destination.image}
                alt={destination.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                <h3 className="text-white text-xl font-semibold p-4">{destination.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
