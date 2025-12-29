import { Search } from 'lucide-react';
import { ChangeEvent } from 'react';

interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const SearchBar = ({ value, onChange, placeholder = 'Search destinations or regions' }: Props) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value);

  return (
    <label className="relative flex items-center">
      <Search className="pointer-events-none absolute left-3 h-5 w-5 text-slate-400" />
      <input
        type="search"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        aria-label="Search destinations"
        className="w-full rounded-full border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-800 shadow-sm focus-outline"
      />
    </label>
  );
};
