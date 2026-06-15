import React from "react";
import "./Navbar.css";
import logo from "../assets/tomoboshilogo.png";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src={logo} alt="logo" className="logo-icon" />
        <span className="logo-text">Tomoboshi</span>
      </div>
      
      <div className="navbar-links">
        <a href="#home" className="nav-link active">Add / Place flag</a>
        <a href="#saved" className="nav-link">Dashboard</a>
        <a href="#profile" className="nav-link">Settings</a>
      </div>
      <div className="navbar-actions">
        <button className="btn-primary">Log In</button>
      </div>
    </nav>
  );
};

export default Navbar;
