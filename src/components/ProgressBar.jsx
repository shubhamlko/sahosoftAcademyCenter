export default function ProgressBar({ progress, className = "" }) {
  return (
    <div className={`w-full bg-card-hover rounded h-1 overflow-hidden ${className}`}>
      <div
        className="h-full bg-primary rounded transition-all duration-300 ease-out"
        style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
      />
    </div>
  );
}
