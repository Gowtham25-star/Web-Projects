function Filters({ search, setSearch, category, setCategory, maxPrice, setMaxPrice }) {
  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
        <option value="Footwear">Footwear</option>
      </select>

      <input
        type="range"
        min="0"
        max="1500"
        value={maxPrice}
        onChange={(e) => setMaxPrice(e.target.value)}
      />
      <span>Max Price: ${maxPrice}</span>
    </div>
  );
}

export default Filters;