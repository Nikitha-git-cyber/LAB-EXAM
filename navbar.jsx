import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/home" className="nav-link">Home</NavLink>
      <NavLink to="/about" className="nav-link">About Us</NavLink>
      <NavLink to="/contact" className="nav-link">Contact Us</NavLink>
    </nav>
  );
}

export default Navbar;