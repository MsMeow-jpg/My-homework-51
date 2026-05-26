import { FaMoon, FaPaw } from "react-icons/fa";

function IdleStatus({ isIdle, lastAction }) {
  return (
    <section className={isIdle ? "idle-status idle" : "idle-status active"}>
      <p className="small-label">
        {isIdle ? <FaMoon /> : <FaPaw />} Idle Timer Status
      </p>

      <h2>{isIdle ? "Capybaras are napping..." : "Capybaras are awake"}</h2>

      <p>
        {isIdle
          ? "No activity was detected, so the cozy club became quiet."
          : "User activity is detected. The capybaras are calmly watching."}
      </p>

      <p className="last-action">
        Last action: <strong>{lastAction}</strong>
      </p>
    </section>
  );
}

export default IdleStatus;