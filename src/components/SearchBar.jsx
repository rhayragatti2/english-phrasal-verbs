import { FcSearch } from "react-icons/fc";

export default function SearchBar({
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  filters,
  placeholder,
}) {
  return (
    <div className="search-bar">
      <div className="search-bar__input-wrapper">
        <FcSearch size={20} className="search-bar__icon" />
        <input
          type="text"
          className="search-bar__input"
          placeholder={placeholder || "Search..."}
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button
            className="search-bar__clear"
            onClick={() => onSearchChange("")}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>
      <div className="search-bar__filters">
        {filters.map(({ value, label, Icon }) => (
          <button
            key={value}
            className={`search-bar__filter ${
              categoryFilter === value ? "search-bar__filter--active" : ""
            }`}
            onClick={() => onCategoryChange(value)}
          >
            {Icon && <Icon size={16} />}
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
