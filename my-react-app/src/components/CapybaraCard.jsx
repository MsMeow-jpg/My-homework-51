import { FaAppleAlt, FaHeart, FaHotTub, FaRegStar } from "react-icons/fa";
import capybaraImage from "../assets/capybara.png";

function CapybaraCard({ capybara, isFavorite, onFeed, onSpa, onFavorite }) {
  return (
    <article className={isFavorite ? "capy-card favorite" : "capy-card"}>
      <div className="capy-face">
        <img
          className="capy-photo"
          src={capybaraImage}
          alt={capybara.name}
        />
      </div>

      <div className="capy-content">
        <div className="card-top">
          <div>
            <p className="mood-label">{capybara.mood}</p>
            <h3>{capybara.name}</h3>
          </div>

          <button
            className="icon-button"
            type="button"
            onClick={() => onFavorite(capybara)}
            aria-label={`Add ${capybara.name} to favorites`}
          >
            {isFavorite ? <FaHeart /> : <FaRegStar />}
          </button>
        </div>

        <p>{capybara.description}</p>

        <div className="capy-details">
          <span>
            <FaAppleAlt /> {capybara.snack}
          </span>
          <span>
            <FaHotTub /> {capybara.place}
          </span>
        </div>

        <div className="card-actions">
          <button type="button" onClick={() => onFeed(capybara)}>
            <FaAppleAlt /> Feed
          </button>

          <button type="button" onClick={() => onSpa(capybara)}>
            <FaHotTub /> Send to Spa
          </button>
        </div>
      </div>
    </article>
  );
}

export default CapybaraCard;