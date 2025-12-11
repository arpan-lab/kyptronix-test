import React from "react";
import "../Design/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">
        <h2 className="tagline">Where Every Shade Tells a Story.</h2>
      </div>

      <div className="footer-content">

        {/* QUICK LINKS */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/about">About Us</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/faq">FAQ</a></li>
          </ul>
        </div>

        {/* CATEGORIES */}
        <div className="footer-section">
          <h3>Categories</h3>
          <ul>
            <li><a href="/lipstick">Lipstick</a></li>
            <li><a href="/foundation">Foundation</a></li>
            <li><a href="/eyeshadow">Eyeshadow</a></li>
            <li><a href="/mascara">Mascara</a></li>
            <li><a href="/skincare">Skin Care</a></li>
          </ul>
        </div>

        {/* CONTACT INFO */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>123 Beauty Street, Fashion City</p>
          <p>+1 6567 77897</p>
          <p>hello@modernwomen.com</p>
          <p>Mon - Fri: 9AM - 6PM</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2025 Modern Women, All Rights Reserved</p>
      </div>

    </footer>
  );
}

export default Footer;
