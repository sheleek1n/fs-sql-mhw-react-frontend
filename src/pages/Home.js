import { useState } from "react";
import { lookupRandom } from "../api";

export default function Home() {
  const [randomMonster, setRandomMonster] = useState(null);
  const [error, setError] = useState("");

  const getRandomMonster = async () => {
    try {
      setError("");
      const res = await lookupRandom("monsters");
      setRandomMonster(res);
    } catch (_) {
      setRandomMonster(null);
      setError("Failed to fetch random monster.");
    }
  };

  return (
    <div className="hero">
      <div className="hero-inner">
        <h1 className="hero-title">Monster Hunter World Explorer</h1>
        <p className="hero-subtitle">Explore monsters, weapons, and quests via a fast, modern UI.</p>
        <div className="cta">
          <a href="/monsters" className="btn">Browse Monsters</a>
          <a href="/weapons" className="btn secondary">Find Weapons</a>
          <a href="/locations" className="btn secondary">View Locations</a>
        </div>
        <div style={{ marginTop: 24 }}>
          <button className="btn" onClick={getRandomMonster}>Random Monster</button>
          {error && <p style={{ color: "#f33", marginTop: 8 }}>{error}</p>}
          {randomMonster && (
            <p className="hero-subtitle" style={{ marginTop: 8 }}>
              Random pick: <strong>{randomMonster.name}</strong>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
