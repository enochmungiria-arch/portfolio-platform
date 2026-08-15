
function SearchBar({ searchTerm, onSearch }) {
  return (
    <div className="search-wrapper">
      <label htmlFor="project-search" className="sr-only">
        Search Projects
      </label>

      <input
        id="project-search"
        type="search"
        placeholder="Search Projects"
        value={searchTerm}
        onChange={(event) =>
          onSearch(event.target.value)
        }
      />
    </div>
  );
}

export default SearchBar;