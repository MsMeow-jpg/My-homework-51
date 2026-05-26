import { useCallback, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { useIdleTimer } from "react-idle-timer";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import { capybaras } from "./data/capybaras";
import CozyHeader from "./components/CozyHeader";
import CapybaraList from "./components/CapybaraList";
import MoodPanel from "./components/MoodPanel";
import IdleStatus from "./components/IdleStatus";

function App() {
  const [selectedMood, setSelectedMood] = useState("All");
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [isIdle, setIsIdle] = useState(false);
  const [lastAction, setLastAction] = useState("Opened the cozy club");

  const handleIdle = useCallback(() => {
    setIsIdle(true);
    setLastAction("User became idle");
    toast.warning("The capybaras got sleepy because nobody moved.");
  }, []);

  const handleActive = useCallback(() => {
    setIsIdle(false);
    setLastAction("User became active again");
    toast.info("Welcome back. The capybaras opened one eye.");
  }, []);

  useIdleTimer({
    timeout: 10000,
    throttle: 500,
    onIdle: handleIdle,
    onActive: handleActive,
  });

  const handleFeed = (capybara) => {
    setLastAction(`${capybara.name} received ${capybara.snack}`);
    toast.success(`${capybara.name} happily ate ${capybara.snack}!`);
  };

  const handleSpa = (capybara) => {
    setLastAction(`${capybara.name} went to ${capybara.place}`);
    toast.info(`${capybara.name} is relaxing at ${capybara.place}.`);
  };

  const handleFavorite = (capybara) => {
    setFavoriteIds((currentFavorites) => {
      const isAlreadyFavorite = currentFavorites.includes(capybara.id);

      if (isAlreadyFavorite) {
        toast.warning(`${capybara.name} was removed from favorites.`);
        setLastAction(`${capybara.name} removed from favorites`);

        return currentFavorites.filter((id) => id !== capybara.id);
      }

      toast.success(`${capybara.name} was added to favorites!`);
      setLastAction(`${capybara.name} added to favorites`);

      return [...currentFavorites, capybara.id];
    });
  };

  const handleMoodChange = (mood) => {
    setSelectedMood(mood);
    setLastAction(`Mood filter changed to ${mood}`);
    toast.info(`Showing mood: ${mood}`);
  };

  const handleShowSuccess = () => {
    toast.success("Everything is cozy. Capybara approval received.");
    setLastAction("Success toast triggered");
  };

  const handleShowError = () => {
    toast.error("Snack basket is empty. This is a serious capybara problem.");
    setLastAction("Error toast triggered");
  };

  return (
    <main className="app">
      <CozyHeader />

      <section className="layout">
        <div className="main-column">
          <CapybaraList
            capybaras={capybaras}
            favoriteIds={favoriteIds}
            selectedMood={selectedMood}
            onFeed={handleFeed}
            onSpa={handleSpa}
            onFavorite={handleFavorite}
          />
        </div>

        <div className="side-column">
          <MoodPanel
            selectedMood={selectedMood}
            onMoodChange={handleMoodChange}
            onShowSuccess={handleShowSuccess}
            onShowError={handleShowError}
          />

          <IdleStatus isIdle={isIdle} lastAction={lastAction} />
        </div>
      </section>

      <ToastContainer
        position="top-right"
        autoClose={2500}
        theme="colored"
      />
    </main>
  );
}

export default App;