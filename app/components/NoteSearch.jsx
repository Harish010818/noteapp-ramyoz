import { SearchIcon, XIcon } from "./icons";

export default function NoteSearch({ search, setSearch }) {
  return (
    <div className="search-wrap">
      <span className="search-icon"><SearchIcon /></span>
      <input
        className="search-input"
        placeholder="Search by title…"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      {search && (
        <button className="search-clear" onClick={() => setSearch("")} aria-label="Clear search">
          <XIcon />
        </button>
      )}
    </div>
  );
}