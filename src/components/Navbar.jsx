import React from "react";

const Navbar = () => {
  return (
    <header className="navbar">
      <h1 className="logo">ProofReminder</h1>
      <nav>
        <ul className="nav-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#how-it-works">How It Works</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
      <button className="btn primary">Get Started</button>
    </header>
  );
};

export default Navbar;
