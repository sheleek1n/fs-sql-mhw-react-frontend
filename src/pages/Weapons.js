import { useEffect, useState } from "react";
import { listByFirstLetter } from "../api";
import Grid from "../components/Grid";
import Card from "../components/Card";
import SearchBar from "../components/SearchBar";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";

export default function Weapons() {
  const [weapons, setWeapons] = useState([]);
  const [query, setQuery] = useState("");
  const [firstLetter, setFirstLetter] = useState("a");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    listByFirstLetter("weapons", firstLetter)
      .then((data) => setWeapons(data))
      .catch(() => setError("Failed to load weapons."))
      .finally(() => setLoading(false));
  }, [firstLetter]);

  const filtered = weapons.filter((w) =>
    (w.name || "").toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <h2 className="section-title">Weapons</h2>
      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12 }}>
        <label>
          First letter:
          <select value={firstLetter} onChange={(e) => setFirstLetter(e.target.value)} style={{ marginLeft: 8 }}>
            {"abcdefghijklmnopqrstuvwxyz".split("").map((c) => (
              <option key={c} value={c}>{c.toUpperCase()}</option>
            ))}
          </select>
        </label>
        <span style={{ opacity: 0.7 }}>Then refine by name:</span>
      </div>
      <SearchBar value={query} onChange={setQuery} placeholder="Search weapons by name" />
      {loading && <Loader />}
      {error && <ErrorState message={error} />}
      {!loading && !error && (
        <Grid>
          {filtered.map((w) => (
            <Card key={w.id} title={w.name} subtitle={`Type: ${w.type}`}>
              {w.attack && <p className="card-subtitle">Attack: {w.attack.display || w.attack.raw}</p>}
              {w.rarity !== undefined && <p className="card-subtitle">Rarity: {w.rarity}</p>}
            </Card>
          ))}
        </Grid>
      )}
    </div>
  );
}


