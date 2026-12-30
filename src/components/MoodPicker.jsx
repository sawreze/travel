export default function MoodPicker({ moods, selectedId, onSelect }) {
  return (
    <div className="mood-grid" role="group" aria-label="지금 기분 고르기">
      {moods.map((mood) => (
        <button
          key={mood.id}
          type="button"
          className="mood-chip"
          aria-pressed={mood.id === selectedId}
          onClick={() => onSelect(mood.id)}
        >
          <span
            className="mood-swatch"
            aria-hidden="true"
            style={{ background: `linear-gradient(90deg, ${mood.theme.from}, ${mood.theme.to})` }}
          />
          <span className="mood-emoji" aria-hidden="true">
            {mood.emoji}
          </span>
          <span className="mood-label">{mood.label}</span>
        </button>
      ))}
    </div>
  );
}
