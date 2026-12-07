import { Link } from "react-router-dom";
import { usePlayer } from "../context/PlayerContext";
import { formatTime, getDownloadUrl } from "../lib/audio";
import Image from "./Image";
import { CloseIcon, DownloadIcon, Equalizer, PauseIcon, PlayIcon } from "./Icons";

const MiniPlayer = () => {
  const { current, playing, time, duration, toggle, seek, close } = usePlayer();
  if (!current) return null;

  const pct = duration ? Math.min((time / duration) * 100, 100) : 0;

  return (
    <div
      role="region"
      aria-label="Audio player"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-surface/95 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3 sm:flex-nowrap md:px-8">
        <div className="flex min-w-0 flex-1 items-center gap-3 sm:w-64 sm:flex-none">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-raised">
            {current.img ? (
              <Image src={current.img} alt="" className="h-full w-full object-cover" w="96" h="96" />
            ) : (
              <img src="/logo.png" alt="" className="h-full w-full object-contain p-1" />
            )}
          </div>
          <div className="min-w-0">
            <Link
              to={`/${current.slug}`}
              className="block truncate text-sm font-semibold text-ink hover:text-gilt"
            >
              {current.title}
            </Link>
            <span className="flex items-center gap-2 text-xs text-mute">
              <Equalizer active={playing} className="text-gilt" />
              Israel Kehli
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause" : "Play"}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold text-onGold transition hover:bg-gold-hover sm:order-none"
        >
          {playing ? <PauseIcon size={20} /> : <PlayIcon size={20} className="ml-0.5" />}
        </button>

        <div className="order-last flex w-full items-center gap-3 sm:order-none sm:w-auto sm:flex-1">
          <span className="w-10 text-right text-xs tabular-nums text-mute">{formatTime(time)}</span>
          <input
            type="range"
            className="seek"
            min={0}
            max={duration || 0}
            step="0.1"
            value={Math.min(time, duration || 0)}
            onChange={(e) => seek(Number(e.target.value))}
            aria-label="Seek"
            aria-valuetext={`${formatTime(time)} of ${formatTime(duration)}`}
            style={{ "--seek": `${pct}%` }}
            disabled={!duration}
          />
          <span className="w-10 text-xs tabular-nums text-mute">{formatTime(duration)}</span>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <a
            href={getDownloadUrl(current.audio)}
            download={current.audioName || true}
            aria-label={`Download ${current.title}`}
            className="flex h-10 w-10 items-center justify-center rounded-full text-mute transition hover:bg-raised hover:text-ink"
          >
            <DownloadIcon />
          </a>
          <button
            type="button"
            onClick={close}
            aria-label="Close player"
            className="flex h-10 w-10 items-center justify-center rounded-full text-mute transition hover:bg-raised hover:text-ink"
          >
            <CloseIcon size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MiniPlayer;
