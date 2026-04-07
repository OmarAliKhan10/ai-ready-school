import React from 'react';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container">
        <a href="#" className="navbar-logo">
          AI Ready School
        </a>
        <div className="navbar-nav">
          <a href="#products" className="nav-link">Products</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#contact" className="nav-link">Contact</a>
          <a href="#demo" className="btn btn-primary">Book Demo</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
