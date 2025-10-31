import { useEffect, useState } from "react";
import { searchByName, lookupFullDetailsById } from "../api";
import Grid from "../components/Grid";
import Card from "../components/Card";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";
import SearchBar from "../components/SearchBar";

export default function Monsters() {
  const [monsters, setMonsters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [selectedMonster, setSelectedMonster] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsTargetId, setDetailsTargetId] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError("");
    searchByName("monsters", query)
      .then((data) => setMonsters(data))
      .catch(() => setError("Failed to load monsters."))
      .finally(() => setLoading(false));
  }, [query]);

  const handleOpenDetails = async (id) => {
    try {
      setDetailsLoading(true);
      setDetailsTargetId(id);
      // Show local data immediately while fetching full details
      const local = monsters.find((m) => m.id === id);
      if (local) setSelectedMonster(local);
      const details = await lookupFullDetailsById("monsters", id);
      if (details) setSelectedMonster(details);
    } catch (_) {
      // Keep the local details instead of erroring the whole page
    } finally {
      setDetailsLoading(false);
      setDetailsTargetId(null);
    }
  };

  return (
    <div>
      <h2 className="section-title">Monsters</h2>
      <SearchBar value={query} onChange={setQuery} placeholder="Search monsters by name" />
      {loading && <Loader />}
      {error && <ErrorState message={error} />}
      {!loading && !error && (
        <Grid>
          {monsters.map((monster) => (
            <Card
              key={monster.id}
              title={monster.name}
              subtitle={`Type: ${monster.type}`}
              image={monster.images?.[0] || "https://i.imgur.com/2yYayZk.png"}
            >
              <p className="card-subtitle">
                Elements: {monster.elements?.length ? monster.elements.join(", ") : "None"}
              </p>
              <button className="btn" onClick={() => handleOpenDetails(monster.id)}>
                {detailsLoading && detailsTargetId === monster.id ? "Loading..." : "View Details"}
              </button>
              {selectedMonster && selectedMonster.id === monster.id && (
                <div style={{ marginTop: 8 }}>
                  {detailsLoading ? (
                    <p className="card-subtitle">Loading details...</p>
                  ) : (
                    <>
                      {selectedMonster.description && (
                        <p className="card-subtitle">{selectedMonster.description}</p>
                      )}
                      {Array.isArray(selectedMonster.resistances) && selectedMonster.resistances.length ? (
                        <p className="card-subtitle">Resistances: {selectedMonster.resistances.join(", ")}</p>
                      ) : null}
                      {Array.isArray(selectedMonster.weaknesses) && selectedMonster.weaknesses.length ? (
                        <p className="card-subtitle">Weaknesses: {selectedMonster.weaknesses.join(", ")}</p>
                      ) : null}
                    </>
                  )}
                </div>
              )}
            </Card>
          ))}
        </Grid>
      )}
    </div>
  );
}
