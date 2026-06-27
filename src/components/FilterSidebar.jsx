const CATEGORIES = ["Web Development", "DevOps", "Data Science", "Mobile Dev", "Cloud", "AI/ML"];

export default function FilterSidebar({ filters, setFilters, onClear }) {
  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const toggleCategory = (cat) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(cat)
        ? prev.categories.filter(c => c !== cat)
        : [...prev.categories, cat],
    }));
  };

  const FilterGroup = ({ title, children }) => (
    <div>
      <h4 className="text-xs font-medium text-fg mb-2.5">{title}</h4>
      {children}
    </div>
  );

  const labelClass = "flex items-center gap-2.5 text-[13px] text-muted cursor-pointer hover:text-fg py-1";

  return (
    <div className="card p-5 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-fg">Filters</h3>
        <button type="button" onClick={onClear} className="text-2xs text-muted hover:text-fg transition-colors">
          Clear all
        </button>
      </div>

      <FilterGroup title="Category">
        <div className="space-y-0.5">
          {CATEGORIES.map(cat => (
            <label key={cat} className={labelClass}>
              <input
                type="checkbox"
                checked={filters.categories.includes(cat)}
                onChange={() => toggleCategory(cat)}
                className="rounded border-border bg-dark text-primary focus:ring-primary/30 focus:ring-offset-0"
              />
              {cat}
            </label>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Level">
        <div className="space-y-0.5">
          {["All", "Beginner", "Intermediate", "Advanced"].map(level => (
            <label key={level} className={labelClass}>
              <input
                type="radio"
                name="level"
                checked={filters.level === level}
                onChange={() => updateFilter("level", level)}
                className="border-border bg-dark text-primary focus:ring-primary/30 focus:ring-offset-0"
              />
              {level}
            </label>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Price">
        <div className="space-y-0.5">
          {[
            { label: "All", value: "all" },
            { label: "Free", value: "free" },
            { label: "Paid", value: "paid" },
            { label: "Under ₹500", value: "under500" },
            { label: "Under ₹1000", value: "under1000" },
          ].map(({ label, value }) => (
            <label key={value} className={labelClass}>
              <input
                type="radio"
                name="price"
                checked={filters.price === value}
                onChange={() => updateFilter("price", value)}
                className="border-border bg-dark text-primary focus:ring-primary/30 focus:ring-offset-0"
              />
              {label}
            </label>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Rating">
        <div className="space-y-0.5">
          {[
            { label: "All", value: 0 },
            { label: "4.5+", value: 4.5 },
            { label: "4.0+", value: 4.0 },
            { label: "3.5+", value: 3.5 },
          ].map(({ label, value }) => (
            <label key={value} className={labelClass}>
              <input
                type="radio"
                name="rating"
                checked={filters.rating === value}
                onChange={() => updateFilter("rating", value)}
                className="border-border bg-dark text-primary focus:ring-primary/30 focus:ring-offset-0"
              />
              {label}
            </label>
          ))}
        </div>
      </FilterGroup>
    </div>
  );
}
