import { FaHeart, FaLeaf } from "react-icons/fa";

function CozyHeader() {
  return (
    <header className="cozy-header">
      <p className="eyebrow">
        <FaLeaf /> Gentle Capybara Space
      </p>

      <h1>Capybara Cozy Club</h1>

      <p className="hero-text">
        A tiny React app about cute capybaras, soft moods, cozy snacks, and
        peaceful notifications. Choose a capybara, give it a treat, and try not
        to disturb the nap schedule.
      </p>

      <div className="header-badges">
        <span>
          <FaHeart /> calm
        </span>
        <span>
          <FaLeaf /> soft
        </span>
        <span>100% capybara approved</span>
      </div>
    </header>
  );
}

export default CozyHeader;