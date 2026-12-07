// Shown only while an upload is in flight.
const ProgressBar = ({ value }) => {
  if (!(value > 0 && value < 100)) return null;
  return (
    <div className="flex items-center gap-3" role="status">
      <div
        className="h-1.5 flex-1 overflow-hidden rounded-full bg-raised"
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Upload progress"
      >
        <div className="h-full bg-gold transition-all" style={{ width: `${value}%` }} />
      </div>
      <span className="w-10 text-right text-sm tabular-nums text-mute">{value}%</span>
    </div>
  );
};

export default ProgressBar;
