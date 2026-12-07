import { Link } from "react-router-dom";
import { format } from "timeago.js";
import Cover from "./Cover";
import PlayButton from "./PlayButton";

// Square card for grids.
const TrackCard = ({ track }) => (
  <article className="group min-w-0">
    <div className="relative">
      <Link to={`/${track.slug}`} tabIndex={-1} aria-hidden="true" className="block">
        <Cover
          track={track}
          w="480"
          className="aspect-square w-full rounded-xl transition duration-300 group-hover:brightness-110"
        />
      </Link>
      <PlayButton track={track} className="absolute bottom-3 right-3" />
    </div>
    <h3 className="mt-3 truncate font-display text-lg font-semibold leading-snug">
      <Link to={`/${track.slug}`} className="transition-colors hover:text-gilt">
        {track.title}
      </Link>
    </h3>
    <p className="mt-0.5 flex flex-wrap gap-x-3 text-sm text-mute">
      <Link to={`/tracks?cat=${track.category}`} className="capitalize hover:text-ink">
        {track.category}
      </Link>
      <span>{format(track.createdAt)}</span>
    </p>
  </article>
);

export default TrackCard;
