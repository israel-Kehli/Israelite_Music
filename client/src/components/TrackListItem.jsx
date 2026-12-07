import { Link } from "react-router-dom";
import { format } from "timeago.js";
import Cover from "./Cover";
import PlayButton from "./PlayButton";
import { DownloadIcon } from "./Icons";
import { getDownloadUrl } from "../lib/audio";

// Horizontal row used on the library page and in the featured list.
const TrackListItem = ({ track, compact = false }) => (
  <li
    className={`flex items-center gap-4 ${
      compact ? "py-3" : "border-b border-line py-4 last:border-b-0"
    }`}
  >
    <Link to={`/${track.slug}`} tabIndex={-1} aria-hidden="true" className="shrink-0">
      <Cover
        track={track}
        w="160"
        className={`rounded-lg ${compact ? "h-16 w-16" : "h-16 w-16 sm:h-20 sm:w-20"}`}
      />
    </Link>

    <div className="min-w-0 flex-1">
      <h3 className="truncate font-display text-lg font-semibold leading-snug sm:text-xl">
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
      {!compact && track.desc && (
        <p className="mt-1 hidden max-w-xl truncate text-sm text-mute sm:block">{track.desc}</p>
      )}
    </div>

    <div className="flex shrink-0 items-center gap-2">
      {track.audio ? (
        <>
          {!compact && (
            <a
              href={getDownloadUrl(track.audio)}
              download={track.audioName || true}
              aria-label={`Download ${track.title}`}
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-line text-mute transition hover:bg-raised hover:text-ink sm:flex"
            >
              <DownloadIcon />
            </a>
          )}
          <PlayButton track={track} size="sm" />
        </>
      ) : (
        <Link to={`/${track.slug}`} className="btn btn-ghost btn-sm">
          Read
        </Link>
      )}
    </div>
  </li>
);

export default TrackListItem;
