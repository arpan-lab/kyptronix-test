import React from "react";
import "../Design/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Modern Women</div>

      <ul className="nav-links">
        <li>Home</li>
        <li>Products</li>
        <li>Our Story</li>
        <li>Deals</li>
        <li>Blogs</li>
      </ul>

      <div className="search-box">
        <input type="text" placeholder="Search Product..." />
      </div>
    </nav>
  );
}

export default Navbar;
