import { formatDuration } from "../api/format.js";
export function ModeComparisonSkeleton() {
  return (
    <div className="mode-group">
      {[1, 2, 3, 4].map((i) => (
        <span key={i} className="mode-pill skeleton-pill">&nbsp;</span>
      ))}
    </div>
  );
}

export default function ModeComparison({ options, selectedMode, onSelect }) {
  if (!options || options.length === 0) return null;

  const fastest = [...options].sort((a, b) => a.travel_time_min - b.travel_time_min)[0];

  return (
    <div className="field">
      <label>Compare options — tap one</label>
      <div className="mode-group" role="group" aria-label="Mode comparison">
        {options.map((option) => (
          <button
            key={option.mode}
            type="button"
            className={`mode-pill ${option.mode === selectedMode ? "active" : ""}`}
            onClick={() => onSelect(option.mode)}
          >
            {option.mode_label ?? option.mode} · {formatDuration(option.travel_time_min)} {option.quality_emoji}
            {option.mode === fastest.mode && <span className="mode-badge">Fastest</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
