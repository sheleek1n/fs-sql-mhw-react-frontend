import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Monsters from "./pages/Monsters";
import MonsterToHunt from "./pages/MonsterToHunt";
import Weapons from "./pages/Weapons";
import Locations from "./pages/Locations";
import ErrorPage from "./pages/Error";
import Layout from "./components/Layout";
import "./App.css";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/monsters" element={<Monsters />} />
          <Route path="/monster-to-hunt" element={<MonsterToHunt />} />
          <Route path="/weapons" element={<Weapons />} />
          <Route path="/locations" element={<Locations />} />
          <Route path="/quests" element={<Navigate to="/locations" replace />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
