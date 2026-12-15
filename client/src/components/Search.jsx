import { useEffect, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { SearchIcon } from "./Icons";

const Search = ({ className = "" }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [value, setValue] = useState(searchParams.get("search") || "");

  useEffect(() => {
    setValue(searchParams.get("search") || "");
  }, [searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(
      location.pathname === "/tracks" ? searchParams : undefined
    );
    const query = value.trim();
    if (query) params.set("search", query);
    else params.delete("search");
    const qs = params.toString();
    navigate(`/tracks${qs ? `?${qs}` : ""}`);
  };

  return (
    <form role="search" onSubmit={handleSubmit} className={`relative ${className}`}>
      <label htmlFor="track-search" className="sr-only">
        Search music
      </label>
      <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-mute" />
      <input
        id="track-search"
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search songs"
        className="field pl-10"
        enterKeyHint="search"
      />
    </form>
  );
};

export default Search;
