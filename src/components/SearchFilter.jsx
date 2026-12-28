export default function SearchFilter({
  searchQuery = "",
  onSearchChange,
  selectedCategory = "all",
  onCategoryChange,
  categories = [],
}) {
  return (
    <section className="search-filter" aria-label="Pencarian dan filter menu">
      <input
        type="search"
        value={searchQuery}
        onChange={(e) => onSearchChange?.(e.target.value)}
        placeholder="Cari nama makanan atau minuman..."
      />
      <select
        value={selectedCategory}
        onChange={(e) => onCategoryChange?.(e.target.value)}
      >
        <option value="all">Semua Kategori</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </section>
  );
}
