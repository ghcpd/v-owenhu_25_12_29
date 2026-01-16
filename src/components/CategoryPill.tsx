import { Category } from '../types';

interface Props {
  category: Category | string;
  selected: boolean;
  onSelect: (category: Category | string) => void;
}

export const CategoryPill = ({ category, selected, onSelect }: Props) => (
  <button
    className={`rounded-full px-4 py-2 text-sm font-semibold transition focus-outline ${
      selected ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
    }`}
    onClick={() => onSelect(category)}
    aria-pressed={selected}
  >
    {category}
  </button>
);
