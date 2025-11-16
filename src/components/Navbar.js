import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <div className="brand">MHW Explorer</div>
        <nav className="nav-links">
          <NavLink to="/" className="nav-link">Home</NavLink>
          <NavLink to="/monsters" className="nav-link">Monsters</NavLink>
          <NavLink to="/monster-to-hunt" className="nav-link">Monster to Hunt</NavLink>
          <NavLink to="/weapons" className="nav-link">Weapons</NavLink>
          <NavLink to="/locations" className="nav-link">Locations</NavLink>
        </nav>
      </div>
    </header>
  );
}


