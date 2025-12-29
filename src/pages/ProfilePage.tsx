import { useMemo, useState } from 'react';
import { DestinationCard } from '../components/DestinationCard';
import { EmptyState } from '../components/EmptyState';
import { ProfileTabs } from '../components/ProfileTabs';
import { ReviewItem } from '../components/ReviewItem';
import { destinations } from '../data/mockDestinations';
import { useProfile } from '../context/ProfileContext';

const ProfilePage = () => {
  const { favorites, userReviews } = useProfile();
  const [active, setActive] = useState<'reviews' | 'favorites'>('reviews');

  const favoriteDestinations = useMemo(
    () => destinations.filter((destination) => favorites.includes(destination.id)),
    [favorites]
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="section-heading">Your profile</h1>
          <p className="section-subtitle">Saved favorites and personal reviews stored locally on this device.</p>
        </div>
        <ProfileTabs active={active} onChange={setActive} />
      </div>

      {active === 'reviews' ? (
        userReviews.length ? (
          <div className="grid gap-3 md:grid-cols-2">
            {userReviews.map((review) => (
              <ReviewItem key={review.id} review={review} />
            ))}
          </div>
        ) : (
          <EmptyState title="No reviews yet" description="Submit a review from a destination page." />
        )
      ) : favoriteDestinations.length ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {favoriteDestinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      ) : (
        <EmptyState title="No favorites" description="Tap the heart icon on any destination to save it here." />
      )}
    </div>
  );
};

export default ProfilePage;
