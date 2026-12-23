import { CATEGORIES } from '../types/article';
import type { CategoryFilter, SortOrder } from '../types/article';

interface SearchBarProps {
  search: string;
  category: CategoryFilter;
  sort: SortOrder;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: CategoryFilter) => void;
  onSortChange: (value: SortOrder) => void;
}

function SearchBar({
  search,
  category,
  sort,
  onSearchChange,
  onCategoryChange,
  onSortChange,
}: SearchBarProps) {
  return (
    <div className="filters" role="search">
      <input
        type="search"
        placeholder="Search by title…"
        aria-label="Search by title"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <select
        aria-label="Filter by category"
        value={category}
        onChange={(e) => onCategoryChange(e.target.value as CategoryFilter)}
      >
        <option value="all">Toutes les catégories</option>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <select
        aria-label="Sort by date"
        value={sort}
        onChange={(e) => onSortChange(e.target.value as SortOrder)}
      >
        <option value="newest">les récents</option>
        <option value="oldest">les plus anciens</option>
      </select>
    </div>
  );
}

export default SearchBar;
