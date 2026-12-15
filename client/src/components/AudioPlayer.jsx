import { getDownloadUrl } from "../lib/audio";
import { DownloadIcon } from "./Icons";

// Simple native preview used in the admin forms.
const AudioPlayer = ({ src, name, showDownload = true }) => {
  if (!src) return null;

  return (
    <div className="panel flex min-w-0 flex-col gap-3 p-4">
      <audio controls preload="metadata" src={src} className="w-full">
        Your browser does not support audio playback.
      </audio>
      {showDownload && (
        <a
          href={getDownloadUrl(src)}
          download={name || true}
          className="btn btn-primary w-max"
        >
          <DownloadIcon />
          Download
        </a>
      )}
    </div>
  );
};

export default AudioPlayer;
