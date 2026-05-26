import { FaBell, FaExclamationTriangle, FaHeart, FaLeaf } from "react-icons/fa";

function MoodPanel({ selectedMood, onMoodChange, onShowSuccess, onShowError }) {
  return (
    <aside className="mood-panel">
      <p className="small-label">
        <FaLeaf /> Mood filter
      </p>

      <h2>Cozy Controls</h2>

      <label htmlFor="mood">Choose capybara mood</label>
      <select
        id="mood"
        value={selectedMood}
        onChange={(event) => onMoodChange(event.target.value)}
      >
        <option value="All">All</option>
        <option value="Relaxed">Relaxed</option>
        <option value="Sleepy">Sleepy</option>
        <option value="Happy">Happy</option>
        <option value="Curious">Curious</option>
        <option value="Cozy">Cozy</option>
        <option value="Playful">Playful</option>
      </select>

      <div className="panel-buttons">
        <button type="button" onClick={onShowSuccess}>
          <FaBell /> Show Success Toast
        </button>

        <button type="button" onClick={onShowError}>
          <FaExclamationTriangle /> Show Error Toast
        </button>

        <p>
          <FaHeart /> Toast notifications help show feedback after user actions:
          feeding, spa time, favorites, warnings, and errors.
        </p>
      </div>
    </aside>
  );
}

export default MoodPanel;