import type { Filters } from "../types";

type ExpenseFiltersProps = {
  categories: string[];
  filters: Filters;
  onChange: (filters: Filters) => void;
};

export function ExpenseFilters({ categories, filters, onChange }: ExpenseFiltersProps) {
  function update<K extends keyof Filters>(key: K, value: Filters[K]) {
    onChange({ ...filters, [key]: value });
  }

  const hasFilters = Boolean(filters.category || filters.startDate || filters.endDate);

  return (
    <section className="filters" aria-label="Filter expenses">
      <div className="filter-title">
        <p className="eyebrow">Explore spending</p>
        <h2>Filters</h2>
      </div>
      <label>
        Category
        <select onChange={(event) => update("category", event.target.value)} value={filters.category}>
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </label>
      <label>
        From
        <input
          max={filters.endDate || undefined}
          onChange={(event) => update("startDate", event.target.value)}
          type="date"
          value={filters.startDate}
        />
      </label>
      <label>
        To
        <input
          min={filters.startDate || undefined}
          onChange={(event) => update("endDate", event.target.value)}
          type="date"
          value={filters.endDate}
        />
      </label>
      <button
        className="text-button"
        disabled={!hasFilters}
        onClick={() => onChange({ category: "", startDate: "", endDate: "" })}
        type="button"
      >
        Clear filters
      </button>
    </section>
  );
}
