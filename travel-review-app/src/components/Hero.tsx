import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Star } from 'lucide-react';
import { Destination } from '../types';

interface HeroProps {
  featuredDestinations: Destination[];
}

const Hero: React.FC<HeroProps> = ({ featuredDestinations }) => {
  const mainFeatured = featuredDestinations[0];

  return (
    <section
      className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white"
      aria-labelledby="hero-heading"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.4%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')]"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <h1
              id="hero-heading"
              className="text-4xl font-display font-bold tracking-tight sm:text-5xl lg:text-6xl"
            >
              Discover Your Next{' '}
              <span className="text-accent-300">Adventure</span>
            </h1>
            <p className="mt-6 text-lg text-primary-100 sm:text-xl max-w-xl mx-auto lg:mx-0">
              Explore breathtaking destinations, read authentic reviews from fellow travelers, 
              and share your own unforgettable experiences with our community.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                to="/search"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-primary-600 shadow-lg hover:bg-primary-50 transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600"
              >
                Explore Destinations
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link
                to="/profile"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/30 px-8 py-4 text-base font-semibold text-white hover:bg-white/10 transition-all focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600"
              >
                Write a Review
              </Link>
            </div>
            {/* Stats */}
            <div className="mt-12 flex flex-wrap justify-center lg:justify-start gap-8">
              <div className="text-center lg:text-left">
                <p className="text-3xl font-bold text-white">12+</p>
                <p className="text-sm text-primary-200">Destinations</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-3xl font-bold text-white">500+</p>
                <p className="text-sm text-primary-200">Reviews</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-3xl font-bold text-white">4.7</p>
                <p className="text-sm text-primary-200">Avg Rating</p>
              </div>
            </div>
          </div>

          {/* Featured Destination Card */}
          {mainFeatured && (
            <div className="relative">
              <Link
                to={`/destination/${mainFeatured.id}`}
                className="group block overflow-hidden rounded-2xl bg-white shadow-2xl transition-transform hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-white/50"
                aria-label={`View ${mainFeatured.name}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={mainFeatured.coverImage}
                    alt={mainFeatured.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                      <span>{mainFeatured.location}</span>
                    </div>
                    <h2 className="mt-2 text-2xl font-display font-bold">
                      {mainFeatured.name}
                    </h2>
                    <div className="mt-2 flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-accent-400 text-accent-400" aria-hidden="true" />
                        <span className="font-semibold">{mainFeatured.averageRating}</span>
                      </div>
                      <span className="text-sm text-gray-200">
                        {mainFeatured.reviewCount} reviews
                      </span>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-4 text-gray-600">
                  <p className="line-clamp-2 text-sm">{mainFeatured.description}</p>
                </div>
              </Link>
              {/* Decorative Elements */}
              <div
                className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-accent-400/30 blur-2xl"
                aria-hidden="true"
              />
              <div
                className="absolute -top-4 -left-4 h-32 w-32 rounded-full bg-secondary-400/20 blur-2xl"
                aria-hidden="true"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
