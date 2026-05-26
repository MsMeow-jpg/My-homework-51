import CapybaraCard from "./CapybaraCard";

function CapybaraList({
  capybaras,
  favoriteIds,
  selectedMood,
  onFeed,
  onSpa,
  onFavorite,
}) {
  const visibleCapybaras =
    selectedMood === "All"
      ? capybaras
      : capybaras.filter((capybara) => capybara.mood === selectedMood);

  return (
    <section className="capy-section">
      <div className="section-heading">
        <p className="small-label">Capybara residents</p>
        <h2>Choose your cozy friend</h2>
      </div>

      {visibleCapybaras.length === 0 ? (
        <p className="empty-message">No capybaras found in this mood.</p>
      ) : (
        <div className="capy-grid">
          {visibleCapybaras.map((capybara) => (
            <CapybaraCard
              key={capybara.id}
              capybara={capybara}
              isFavorite={favoriteIds.includes(capybara.id)}
              onFeed={onFeed}
              onSpa={onSpa}
              onFavorite={onFavorite}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default CapybaraList;