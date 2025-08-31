import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="navbar">
      <h1 className="logo">ProofReminder</h1>
      <nav>
        <ul className="nav-links">
          <li><Link to="/">Landing</Link></li>
          <li><Link to="/features">Features</Link></li>
          <li><Link to="/how-it-works">How It Works</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>
      <button className="btn primary">Get Started</button>
    </header>
  );
};

export default Navbar;   
