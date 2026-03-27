'use client';

export default function Filters({ filters, setFilters }) {
  return (
    <div className="card grid gap-3 p-4 md:grid-cols-4">
      <input
        className="rounded-xl border border-slate-200 px-3 py-2"
        placeholder="Search products..."
        value={filters.q}
        onChange={(e) => setFilters({ ...filters, q: e.target.value })}
      />
      <select
        className="rounded-xl border border-slate-200 px-3 py-2"
        value={filters.category}
        onChange={(e) => setFilters({ ...filters, category: e.target.value })}
      >
        <option value="">All Categories</option>
        <option>Electronics</option>
        <option>Fashion</option>
        <option>Furniture</option>
      </select>
      <input
        type="number"
        className="rounded-xl border border-slate-200 px-3 py-2"
        placeholder="Min rating"
        value={filters.minRating}
        onChange={(e) => setFilters({ ...filters, minRating: e.target.value })}
      />
      <input
        type="number"
        className="rounded-xl border border-slate-200 px-3 py-2"
        placeholder="Max price"
        value={filters.maxPrice}
        onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
      />
    </div>
  );
}
