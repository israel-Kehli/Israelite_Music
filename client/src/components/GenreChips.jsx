import { Link, useLocation, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const fetchGenres = async () => {
  const res = await axios.get(`${import.meta.env.VITE_API_URL}/categories`);
  return res.data;
};

const fallback = ["gospel", "worship", "praise", "afrobeat", "inspirational"].map((slug) => ({
  _id: slug,
  slug,
  name: slug.charAt(0).toUpperCase() + slug.slice(1),
}));

const GenreChips = ({ className = "" }) => {
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const { data } = useQuery({ queryKey: ["categories"], queryFn: fetchGenres });

  const onTracks = pathname === "/tracks";
  const active = onTracks ? searchParams.get("cat") || "" : null;
  const genres = Array.isArray(data) && data.length ? data : fallback;

  const hrefFor = (slug) => {
    const params = new URLSearchParams(onTracks ? searchParams : undefined);
    if (slug) params.set("cat", slug);
    else params.delete("cat");
    const qs = params.toString();
    return `/tracks${qs ? `?${qs}` : ""}`;
  };

  return (
    <nav
      aria-label="Genres"
      className={`-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${className}`}
    >
      {[{ _id: "all", slug: "", name: "All" }, ...genres].map((g) => (
        <Link
          key={g._id}
          to={hrefFor(g.slug)}
          className="chip"
          aria-current={active === g.slug ? "true" : undefined}
        >
          {g.name}
        </Link>
      ))}
    </nav>
  );
};

export default GenreChips;
