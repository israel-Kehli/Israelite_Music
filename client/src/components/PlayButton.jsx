import { usePlayer } from "../context/PlayerContext";
import { PauseIcon, PlayIcon } from "./Icons";

// Round play/pause control for a track. Renders nothing for tracks without audio.
const PlayButton = ({ track, size = "md", className = "", label = false }) => {
  const { current, playing, play } = usePlayer();
  if (!track?.audio) return null;

  const isCurrent = current?.id === track._id;
  const isPlaying = isCurrent && playing;

  const dims = {
    sm: "h-10 w-10",
    md: "h-12 w-12",
    lg: "h-14 w-14",
  }[size];
  const iconSize = { sm: 18, md: 22, lg: 26 }[size];

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    play(track);
  };

  if (label) {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={`btn btn-primary gap-2.5 px-6 py-3.5 text-base ${className}`}
        aria-pressed={isPlaying}
      >
        {isPlaying ? <PauseIcon size={20} /> : <PlayIcon size={20} />}
        {isPlaying ? "Pause" : "Play"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`${isPlaying ? "Pause" : "Play"} ${track.title}`}
      aria-pressed={isPlaying}
      className={`flex ${dims} shrink-0 items-center justify-center rounded-full bg-gold text-onGold shadow-lift transition hover:scale-105 hover:bg-gold-hover ${className}`}
    >
      {isPlaying ? <PauseIcon size={iconSize} /> : <PlayIcon size={iconSize} className="ml-0.5" />}
    </button>
  );
};

export default PlayButton;
