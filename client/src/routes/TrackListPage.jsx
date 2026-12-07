import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import TrackList from "../components/TrackList";
import GenreChips from "../components/GenreChips";
import Search from "../components/Search";

const sorts = [
  { value: "newest", label: "Newest" },
  { value: "popular", label: "Most played" },
  { value: "trending", label: "Trending this week" },
  { value: "oldest", label: "Oldest" },
];

const TrackListPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const sort = searchParams.get("sort") || "newest";
  const search = searchParams.get("search");

  useEffect(() => {
    document.title = "Music | Israelite Music";
  }, []);

  const handleSort = (e) => {
    const params = new URLSearchParams(searchParams);
    params.set("sort", e.target.value);
    setSearchParams(params);
  };

  return (
    <div className="py-10 md:py-14">
      <h1 className="text-4xl font-extrabold md:text-6xl">
        {search ? `Results for “${search}”` : "Music"}
      </h1>

      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center">
        <Search className="w-full md:max-w-sm" />
        <div className="flex items-center gap-3 md:ml-auto">
          <label htmlFor="sort" className="text-sm text-mute">
            Sort by
          </label>
          <select id="sort" value={sort} onChange={handleSort} className="field w-auto pr-8">
            {sorts.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <GenreChips className="mt-5" />

      <div className="mt-8">
        <TrackList />
      </div>
    </div>
  );
};

export default TrackListPage;
