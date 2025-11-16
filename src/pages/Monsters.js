import { useEffect, useState } from "react";
import axios from "axios";
import Grid from "../components/Grid";
import Card from "../components/Card";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";
import SearchBar from "../components/SearchBar";
import "../pages/style.css";

export default function Monsters() {
  const [monsters, setMonsters] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    axios
      .get("http://localhost:8000/api/monsters")
      .then((res) => setMonsters(Array.isArray(res.data) ? res.data : []))
      .catch(() => setError("Failed to load monsters."))
      .finally(() => setLoading(false));
  }, []);

  const filtered = monsters.filter((m) =>
    (m.name || "").toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <h2 className="section-title">Monsters</h2>
      <SearchBar value={query} onChange={setQuery} placeholder="Search monsters by name" />
      {loading && <Loader />}
      {error && <ErrorState message={error} />}
      {!loading && !error && (
        <Grid>
          {filtered.map((m) => (
            <Card key={m.id} title={m.name} subtitle={`Type: ${m.type || "Unknown"}`}>
              {m.species && <p className="card-subtitle">Species: {m.species}</p>}
              {m.description && (
                <p className="card-subtitle">
                  {m.description.length > 100
                    ? `${m.description.substring(0, 100)}...`
                    : m.description}
                </p>
              )}
            </Card>
          ))}
        </Grid>
      )}
    </div>
  );
}
