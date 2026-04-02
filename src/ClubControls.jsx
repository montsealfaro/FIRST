export default function ClubControls({ bpm, setBpm, mode }) {
  if (!mode) return null;

  return (
    <div className="club-controls">
      <span>{bpm} BPM</span>

      <input
        type="range"
        min="60"
        max="180"
        step="1"
        value={bpm}
        onChange={(e) => setBpm(Number(e.target.value))}
      />
    </div>
  );
}
