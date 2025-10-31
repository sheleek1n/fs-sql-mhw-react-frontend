import { useEffect, useState } from "react";
import axios from "axios";
import { lookupById } from "../api";
import Grid from "../components/Grid";
import Card from "../components/Card";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";
import SearchBar from "../components/SearchBar";

export default function Locations() {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [lookupId, setLookupId] = useState("");
  const [selected, setSelected] = useState(null);
  const [lookupLoading, setLookupLoading] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/locations")
      .then((res) => setLocations(Array.isArray(res.data) ? res.data : []))
      .catch(() => setError("Failed to load locations."))
      .finally(() => setLoading(false));
  }, []);

  const handleLookup = async () => {
    if (!lookupId) return;
    // First, try to find locally (support string or numeric id forms)
    const local = locations.find((l) => l.id === lookupId || l.id === Number(lookupId));
    if (local) {
      setSelected(local);
      setError("");
      return;
    }
    try {
      setLookupLoading(true);
      setError("");
      const data = await lookupById("locations", lookupId);
      setSelected(data);
    } catch (_) {
      setSelected(null);
      setError("Location not found.");
    } finally {
      setLookupLoading(false);
    }
  };

  return (
    <div>
      <h2 className="section-title">Locations</h2>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <input
          type="number"
          min="1"
          placeholder="Lookup by ID"
          value={lookupId}
          onChange={(e) => setLookupId(e.target.value)}
          style={{ padding: 8 }}
        />
        <button className="btn" onClick={handleLookup} disabled={lookupLoading}>
          {lookupLoading ? "Looking..." : "Lookup"}
        </button>
      </div>
      {selected && !loading && !error && (
        <div style={{ marginBottom: 16 }}>
          <Grid>
            <Card
              key={selected.id}
              title={selected.name}
              subtitle={selected.zoneCount ? `Zones: ${selected.zoneCount}` : undefined}
            >
              {selected.camps?.length ? (
                <p className="card-subtitle">Camps: {selected.camps.length}</p>
              ) : (
                <p className="card-subtitle">Region: {selected.region || "Unknown"}</p>
              )}
            </Card>
          </Grid>
        </div>
      )}
      <SearchBar value={query} onChange={setQuery} placeholder="Search locations by name" />
      {loading && <Loader />}
      {error && <ErrorState message={error} />}
      {!loading && !error && (
        <Grid>
          {locations
            .filter((l) => (l.name || "").toLowerCase().includes(query.toLowerCase()))
            .map((loc) => (
            <Card
              key={loc.id}
              title={loc.name}
              subtitle={loc.zoneCount ? `Zones: ${loc.zoneCount}` : undefined}
            >
              {loc.camps?.length ? (
                <p className="card-subtitle">Camps: {loc.camps.length}</p>
              ) : (
                <p className="card-subtitle">Region: {loc.region || "Unknown"}</p>
              )}
            </Card>
          ))}
        </Grid>
      )}
    </div>
  );
}


