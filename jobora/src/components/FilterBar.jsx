import { ChevronDown, MapPin, Search } from 'lucide-react';
import { useApp } from '../lib/store';
import { CATEGORIES } from '../lib/data';

const SELECTS = [
  {
    key: 'category',
    label: 'Category',
    options: CATEGORIES.map((c) => ({ value: c.name, label: c.name })),
  },
  {
    key: 'type',
    label: 'Job type',
    options: ['Full-time', 'Contract', 'Internship', 'Part-time'].map((v) => ({
      value: v,
      label: v,
    })),
  },
  {
    key: 'remote',
    label: 'Remote',
    options: ['Remote', 'Hybrid', 'On-site'].map((v) => ({
      value: v,
      label: v,
    })),
  },
  {
    key: 'salary',
    label: 'Salary',
    options: [
      { value: 'lt4', label: 'Under $4K' },
      { value: '4-8', label: '$4K – $8K' },
      { value: '8-12', label: '$8K – $12K' },
      { value: 'gt12', label: '$12K+' },
    ],
  },
  {
    key: 'experience',
    label: 'Experience',
    options: ['Entry', 'Mid', 'Senior'].map((v) => ({
      value: v,
      label: `${v} Level`,
    })),
  },
];

export default function FilterBar() {
  const { filters, setFilter } = useApp();

  return (
    <div className="mt-10 rounded-2xl border border-white/10 bg-surface p-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-7">
        <label className="flex h-12 items-center gap-2.5 rounded-xl border border-white/10 bg-surface-2 px-4 transition-colors focus-within:border-white/35">
          <Search className="h-4 w-4 shrink-0 text-subtle" aria-hidden="true" />
          <input
            type="search"
            value={filters.keyword}
            onChange={(e) => setFilter('keyword', e.target.value)}
            placeholder="Keyword"
            aria-label="Filter by keyword"
            className="w-full bg-transparent text-sm text-white placeholder:text-subtle focus:outline-none"
          />
        </label>

        <label className="flex h-12 items-center gap-2.5 rounded-xl border border-white/10 bg-surface-2 px-4 transition-colors focus-within:border-white/35">
          <MapPin className="h-4 w-4 shrink-0 text-subtle" aria-hidden="true" />
          <input
            type="text"
            value={filters.location}
            onChange={(e) => setFilter('location', e.target.value)}
            placeholder="Location"
            aria-label="Filter by location"
            className="w-full bg-transparent text-sm text-white placeholder:text-subtle focus:outline-none"
          />
        </label>

        {SELECTS.map((select) => (
          <label
            key={select.key}
            className="relative flex h-12 items-center rounded-xl border border-white/10 bg-surface-2 transition-colors focus-within:border-white/35"
          >
            <select
              value={filters[select.key]}
              onChange={(e) => setFilter(select.key, e.target.value)}
              aria-label={`Filter by ${select.label.toLowerCase()}`}
              className="h-full w-full appearance-none bg-transparent px-4 pr-9 text-sm text-ink focus:outline-none"
            >
              <option value="">{select.label}: Any</option>
              {select.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 h-4 w-4 text-subtle"
              aria-hidden="true"
            />
          </label>
        ))}
      </div>
    </div>
  );
}
