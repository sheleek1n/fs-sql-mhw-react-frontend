import { useState } from "react";
import { lookupFullDetailsById, lookupRandom } from "../api";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";

export default function Hunters() {
  const [hunterId, setHunterId] = useState("");
  const [hunter, setHunter] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchHunter = async () => {
    if (!hunterId) {
      setError("Enter a Hunter ID to begin tracking.");
      setHunter(null);
      return;
    }

    try {
      setLoading(true);
      const res = await lookupFullDetailsById("hunters", hunterId);
      setHunter(res);
      setError("");
    } catch {
      setHunter(null);
      setError("Hunter record not found.");
    } finally {
      setLoading(false);
    }
  };

  const fetchRandomHunter = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await lookupRandom("hunters");
      if (!res) {
        setError("No hunters available.");
        setHunter(null);
      } else {
        setHunter(res);
      }
    } catch (_) {
      setHunter(null);
      setError("Failed to fetch random hunter.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="hunters-container">
      <h2 className="hunters-title">Hunter Registry</h2>
      <p className="hunters-subtitle">
        Search the Guild archives for registered hunters.
      </p>

      <div className="hunters-search">
        <input
          type="text"
          placeholder="Enter Hunter ID (e.g., 1024)"
          value={hunterId}
          onChange={(e) => setHunterId(e.target.value)}
          className="hunters-input"
        />
        <button onClick={fetchHunter} className="hunters-btn">
          Track
        </button>
        <button onClick={fetchRandomHunter} className="hunters-btn secondary" style={{ marginLeft: 8 }}>
          Random
        </button>
      </div>

      {loading && <Loader />}
      {error && <ErrorState message={error} />}

      {hunter && (
        <div className="hunter-card">
          {hunter.image && (
            <img src={hunter.image} alt="hunter portrait" className="hunter-img" />
          )}
          <h3 className="hunter-name">{hunter.name}</h3>
          <p className="hunter-detail">Rank: {hunter.rank}</p>
          <p className="hunter-detail">Weapon: {hunter.weapon}</p>
          <p className="hunter-detail">Guild Points: {hunter.points}</p>
        </div>
      )}
    </div>
  );
}
