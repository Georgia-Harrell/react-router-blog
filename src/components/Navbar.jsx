import { NavLink } from "react-router-dom";

/*
  - Primary navigation for the blog
  - Uses NavLink so the active route can be styled via the "active" class
*/

export default function Navbar() {
  return (
    <nav className="nav" aria-label="Primary">
      <NavLink to="/" end>
        Home
      </NavLink>

      <NavLink to="/posts">
        Posts
      </NavLink>

      <NavLink to="/about">
        About
      </NavLink>
    </nav>
  );
}