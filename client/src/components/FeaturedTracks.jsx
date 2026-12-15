import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { format } from "timeago.js";
import Cover from "./Cover";
import PlayButton from "./PlayButton";
import TrackListItem from "./TrackListItem";

const fetchFeatured = async () => {
  const res = await axios.get(`${import.meta.env.VITE_API_URL}/posts`, {
    params: { featured: true, limit: 4, sort: "newest" },
  });
  return res.data?.posts || [];
};

const FeaturedTracks = () => {
  const { data: tracks } = useQuery({ queryKey: ["featuredTracks"], queryFn: fetchFeatured });

  // Nothing featured (or still loading / failed): the section simply isn't shown.
  if (!tracks?.length) return null;

  const [lead, ...rest] = tracks;

  return (
    <section aria-labelledby="featured-heading" className="mt-20">
      <h2 id="featured-heading" className="text-3xl font-bold md:text-4xl">
        Featured
      </h2>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
        <article className="group min-w-0">
          <div className="relative">
            <Link to={`/${lead.slug}`} tabIndex={-1} aria-hidden="true" className="block">
              <Cover track={lead} w="900" className="aspect-[4/3] w-full rounded-2xl" />
            </Link>
            <PlayButton track={lead} size="lg" className="absolute bottom-4 right-4" />
          </div>
          <h3 className="mt-4 font-display text-2xl font-bold leading-tight md:text-3xl">
            <Link to={`/${lead.slug}`} className="transition-colors hover:text-gilt">
              {lead.title}
            </Link>
          </h3>
          <p className="mt-1 flex flex-wrap gap-x-3 text-sm text-mute">
            <span className="capitalize">{lead.category}</span>
            <span>{format(lead.createdAt)}</span>
          </p>
          {lead.desc && <p className="mt-3 max-w-xl text-mute">{lead.desc}</p>}
        </article>

        {rest.length > 0 && (
          <ul className="divide-y divide-line self-start border-y border-line">
            {rest.map((track) => (
              <TrackListItem key={track._id} track={track} compact />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default FeaturedTracks;
