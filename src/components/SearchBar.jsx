import { FcSearch, FcList, FcConferenceCall, FcBriefcase } from "react-icons/fc";

const FILTERS = [
  { value: "all", label: "All", Icon: FcList },
  { value: "general", label: "General", Icon: FcConferenceCall },
  { value: "business", label: "Business", Icon: FcBriefcase },
];

export default function SearchBar({
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
}) {
  return (
    <div className="search-bar">
      <div className="search-bar__input-wrapper">
        <FcSearch size={20} className="search-bar__icon" />
        <input
          type="text"
          className="search-bar__input"
          placeholder="Search verbs, meanings, or examples..."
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
        {FILTERS.map(({ value, label, Icon }) => (
          <button
            key={value}
            className={`search-bar__filter ${
              categoryFilter === value ? "search-bar__filter--active" : ""
            }`}
            onClick={() => onCategoryChange(value)}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
