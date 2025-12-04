// src/components/Navbar.jsx
import React from "react";
import "../styles/navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <span className="cv-bold">CV</span>creator
      </div>
      <ul className="navbar-links">
        <li><a href="#pricing">Fiyatlandırma</a></li>
        <li><a href="#contact">İletişim</a></li>
        <li><a href="login">Giriş Yap</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
