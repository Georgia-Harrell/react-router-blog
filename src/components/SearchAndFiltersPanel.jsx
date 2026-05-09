/*
  - Collapsible "Search & Filters" panel (toggle open/closed)
  - Keeps the page clean by hiding controls until needed
  - Controlled component: parent owns the state for searchText and activeTag
*/

export default function SearchAndFiltersPanel({
  showFilters,
  onToggleFilters,
  searchText,
  onSearchTextChange,
  activeTag,
  onActiveTagChange,
  tagOptions,
}) {
  const panelId = "search-and-filters-panel";

  return (
    <div className="filtersContainer">
      <button
        type="button"
        className="filtersToggle"
        aria-expanded={showFilters}
        aria-controls={panelId}
        onClick={onToggleFilters}
      >
        {showFilters ? "▲ Search & Filters" : "▼ Search & Filters"}
      </button>

      {showFilters && (
        <div id={panelId} className="filtersBody">
          <div className="searchRow">
            <input
              className="searchInput"
              type="text"
              value={searchText}
              onChange={(event) => onSearchTextChange(event.target.value)}
              placeholder="Search by title, description, or author..."
              aria-label="Search posts"
            />
          </div>

          <div className="chipsRow" aria-label="Filter by tag">
            {tagOptions.slice(0, 18).map((tag) => (
              <button
                key={tag}
                type="button"
                className={`chip ${activeTag === tag ? "chipActive" : ""}`}
                onClick={() => onActiveTagChange(tag)}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="metaRow">
            <span>
              Tag: <strong>{activeTag}</strong>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}