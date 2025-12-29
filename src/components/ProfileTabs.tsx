interface Props {
  active: 'reviews' | 'favorites';
  onChange: (tab: 'reviews' | 'favorites') => void;
}

export const ProfileTabs = ({ active, onChange }: Props) => (
  <div className="inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-sm" role="tablist">
    <button
      role="tab"
      aria-selected={active === 'reviews'}
      onClick={() => onChange('reviews')}
      className={`rounded-full px-4 py-2 text-sm font-semibold focus-outline ${
        active === 'reviews' ? 'bg-primary-600 text-white shadow' : 'text-slate-700'
      }`}
    >
      My Reviews
    </button>
    <button
      role="tab"
      aria-selected={active === 'favorites'}
      onClick={() => onChange('favorites')}
      className={`rounded-full px-4 py-2 text-sm font-semibold focus-outline ${
        active === 'favorites' ? 'bg-primary-600 text-white shadow' : 'text-slate-700'
      }`}
    >
      Favorites
    </button>
  </div>
);
