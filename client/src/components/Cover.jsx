import { usePlayer } from "../context/PlayerContext";
import Image from "./Image";
import { Equalizer } from "./Icons";

// Square cover art with a logo fallback and a "playing" badge.
const Cover = ({ track, w = "400", className = "" }) => {
  const { current, playing } = usePlayer();
  const isPlaying = current?.id === track._id && playing;

  return (
    <div className={`relative overflow-hidden bg-raised ${className}`}>
      {track.img ? (
        <Image
          src={track.img}
          alt={`Cover art for ${track.title}`}
          className="h-full w-full object-cover"
          w={w}
          h={w}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[#0D0F1A]">
          <img src="/logo.png" alt="" className="h-3/4 w-3/4 object-contain" />
        </div>
      )}
      {isPlaying && (
        <span className="absolute left-2 top-2 flex items-center gap-1.5 rounded-full bg-[#0D0F1A]/85 px-2 py-1 text-[#E9BC50]">
          <Equalizer active />
          <span className="sr-only">Now playing</span>
        </span>
      )}
    </div>
  );
};

export default Cover;
