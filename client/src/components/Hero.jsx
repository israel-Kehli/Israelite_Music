import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { format } from "timeago.js";
import { usePlayer } from "../context/PlayerContext";
import Cover from "./Cover";
import { PauseIcon, PlayIcon } from "./Icons";

const fetchHeroTracks = async () => {
  const res = await axios.get(`${import.meta.env.VITE_API_URL}/posts`, {
    params: { page: 1, limit: 6, sort: "newest" },
  });
  return res.data?.posts || [];
};

const Hero = () => {
  const { current, playing, play } = usePlayer();
  const { data = [], isPending } = useQuery({
    queryKey: ["heroTracks"],
    queryFn: fetchHeroTracks,
  });

  // Prefer the newest song that can actually be played.
  const latest = data.find((t) => t.audio) || data[0];
  const isPlaying = !!latest && current?.id === latest._id && playing;

  return (
    <section className="grid items-center gap-12 py-12 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
      <div className="min-w-0">
        <h1 className="text-5xl font-extrabold leading-[0.98] sm:text-6xl lg:text-7xl">
          Gospel music from Israel Kehli
        </h1>
        <p className="mt-6 max-w-md text-lg leading-8 text-mute">
          Worship, praise and new releases from Israelite Music. Press play to listen, or download
          any song to keep.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {latest?.audio && (
            <button
              type="button"
              onClick={() => play(latest)}
              className="btn btn-primary px-6 py-3.5 text-base"
              aria-pressed={isPlaying}
            >
              {isPlaying ? <PauseIcon size={20} /> : <PlayIcon size={20} />}
              {isPlaying ? "Pause" : "Play latest release"}
            </button>
          )}
          <Link to="/tracks" className="btn btn-ghost px-6 py-3.5 text-base">
            Browse all music
          </Link>
        </div>
      </div>

      <div className="mx-auto w-full max-w-md lg:max-w-none">
        <div className="relative aspect-[3/2] w-full">
          {/* The disc sits behind the sleeve and only spins while music plays. */}
          <div
            className="vinyl absolute right-0 top-[3.5%] aspect-square w-[62%] rounded-full"
            data-spinning={isPlaying}
            aria-hidden="true"
          >
            <div className="absolute inset-[33%] flex items-center justify-center rounded-full bg-[#0D0F1A] ring-2 ring-[#E9BC50]">
              <img src="/logo.png" alt="" className="h-3/4 w-3/4 object-contain" />
            </div>
          </div>
          <div className="absolute left-0 top-0 z-10 h-full w-[66.667%] overflow-hidden rounded-xl shadow-sleeve">
            {latest ? (
              <Link to={`/${latest.slug}`} className="block h-full w-full" aria-label={`Open ${latest.title}`}>
                <Cover track={latest} w="720" className="h-full w-full" />
              </Link>
            ) : (
              <div
                className={`flex h-full w-full items-center justify-center bg-[#0D0F1A] ${
                  isPending ? "skeleton-shimmer" : ""
                }`}
              >
                {!isPending && <img src="/logo.png" alt="" className="h-3/4 w-3/4 object-contain" />}
              </div>
            )}
          </div>
        </div>
        {latest && (
          <p className="mt-5 text-sm text-mute">
            <span className="font-semibold text-ink">{latest.title}</span>
            <span className="ml-3 capitalize">{latest.category}</span>
            <span className="ml-3">{format(latest.createdAt)}</span>
          </p>
        )}
      </div>
    </section>
  );
};

export default Hero;
