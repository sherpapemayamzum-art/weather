
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="site-nav" aria-label="Main navigation">
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  );
}

export default Navbar;