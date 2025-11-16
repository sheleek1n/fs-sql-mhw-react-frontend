import { useState, useEffect } from "react";
import { addMonsterToHunt, getMonstersToHunt, deleteMonsterToHunt } from "../api";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";
import Grid from "../components/Grid";
import Card from "../components/Card";
import SearchBar from "../components/SearchBar";
import "../pages/style.css";

export default function MonsterToHunt() {
  const [monsters, setMonsters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [query, setQuery] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    weakness: "",
    location: "",
    type: "",
  });

  useEffect(() => {
    loadMonsters();
  }, []);

  const loadMonsters = () => {
    setLoading(true);
    setError("");
    getMonstersToHunt()
      .then((data) => {
        setMonsters(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load monsters to hunt.");
      })
      .finally(() => setLoading(false));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);

    try {
      await addMonsterToHunt(formData);
      setSuccess("Monster added to hunt list successfully!");
      setFormData({
        name: "",
        weakness: "",
        location: "",
        type: "",
      });
      loadMonsters();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(
        err.response?.data?.error || "Failed to add monster. Please try again."
      );
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to remove this monster from your hunt list?")) {
      return;
    }

    setDeletingId(id);
    try {
      await deleteMonsterToHunt(id);
      loadMonsters();
    } catch (err) {
      console.error(err);
      alert("Failed to delete monster. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredMonsters = monsters.filter((monster) => {
    if (!query) return true;
    const searchTerm = query.toLowerCase();
    return (
      monster.name?.toLowerCase().includes(searchTerm) ||
      monster.type?.toLowerCase().includes(searchTerm) ||
      monster.location?.toLowerCase().includes(searchTerm) ||
      monster.weakness?.toLowerCase().includes(searchTerm)
    );
  });

  return (
    <div>
      <h2 className="section-title">Monster I Need to Hunt</h2>

      {/* Add Form */}
      <div className="monster-form-container" style={{ marginBottom: "30px" }}>
        <h3 style={{ marginBottom: "15px", color: "#e0d8b0" }}>Add Monster to Hunt List</h3>
        
        {error && <ErrorState message={error} />}
        {success && (
          <div className="form-success" style={{ color: "#4ade80", margin: "10px 0" }}>
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="monster-form">
          <div className="form-group">
            <label htmlFor="name">Monster Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="form-input"
              placeholder="e.g., Rathalos"
            />
          </div>

          <div className="form-group">
            <label htmlFor="weakness">Weakness *</label>
            <input
              type="text"
              id="weakness"
              name="weakness"
              value={formData.weakness}
              onChange={handleInputChange}
              required
              className="form-input"
              placeholder="e.g., Fire, Water, Thunder"
            />
          </div>

          <div className="form-group">
            <label htmlFor="location">Location *</label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              required
              className="form-input"
              placeholder="e.g., Ancient Forest, Wildspire Waste"
            />
          </div>

          <div className="form-group">
            <label htmlFor="type">Type *</label>
            <input
              type="text"
              id="type"
              name="type"
              value={formData.type}
              onChange={handleInputChange}
              required
              className="form-input"
              placeholder="e.g., Large Monster, Flying Wyvern"
            />
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn"
              disabled={saving}
            >
              {saving ? "Adding..." : "Add to Hunt List"}
            </button>
          </div>
        </form>
      </div>

      {/* List of Monsters */}
      <div>
        <h3 style={{ marginBottom: "15px", color: "#e0d8b0" }}>My Hunt List</h3>
        <SearchBar value={query} onChange={setQuery} placeholder="Search monsters by name, type, location, or weakness" />
        {loading && <Loader />}
        {!loading && (
          <>
            {filteredMonsters.length === 0 ? (
              <div style={{ textAlign: "center", padding: "40px", color: "#e0d8b0" }}>
                {query ? "No monsters found matching your search." : "No monsters in your hunt list. Add your first monster!"}
              </div>
            ) : (
              <Grid>
                {filteredMonsters.map((monster) => (
                  <Card
                    key={monster.id}
                    title={monster.name || "Unnamed Monster"}
                    subtitle={`Type: ${monster.type || "Unknown"}`}
                  >
                    <p className="card-subtitle" style={{ marginBottom: "8px" }}>
                      <strong>Weakness:</strong> {monster.weakness || "Unknown"}
                    </p>
                    <p className="card-subtitle" style={{ marginBottom: "12px" }}>
                      <strong>Location:</strong> {monster.location || "Unknown"}
                    </p>
                    <button
                      className="btn btn-secondary"
                      onClick={() => handleDelete(monster.id)}
                      disabled={deletingId === monster.id}
                      style={{ width: "100%" }}
                    >
                      {deletingId === monster.id ? "Removing..." : "Remove from List"}
                    </button>
                  </Card>
                ))}
              </Grid>
            )}
          </>
        )}
      </div>
    </div>
  );
}

