import React from 'react';
import { ProfileTab } from '../types';

interface ProfileTabsProps {
  activeTab: ProfileTab;
  onTabChange: (tab: ProfileTab) => void;
  reviewCount: number;
  favoriteCount: number;
}

const ProfileTabs: React.FC<ProfileTabsProps> = ({
  activeTab,
  onTabChange,
  reviewCount,
  favoriteCount,
}) => {
  const tabs = [
    {
      id: ProfileTab.MY_REVIEWS,
      label: 'My Reviews',
      count: reviewCount,
    },
    {
      id: ProfileTab.FAVORITES,
      label: 'Favorites',
      count: favoriteCount,
    },
  ];

  return (
    <div className="border-b border-gray-200" role="tablist" aria-label="Profile sections">
      <nav className="flex gap-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`${tab.id}-panel`}
            id={`${tab.id}-tab`}
            onClick={() => onTabChange(tab.id)}
            className={`relative py-4 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded-t ${
              activeTab === tab.id
                ? 'text-primary-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <span className="flex items-center gap-2">
              {tab.label}
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                  activeTab === tab.id
                    ? 'bg-primary-100 text-primary-700'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {tab.count}
              </span>
            </span>
            {/* Active indicator */}
            {activeTab === tab.id && (
              <span
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600"
                aria-hidden="true"
              />
            )}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default ProfileTabs;
