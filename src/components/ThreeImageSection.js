import React from "react";
import "../Design/ThreeImageSection.css";

import img1 from "../assets/Slider.png";   
import img2 from "../assets/Frame.png";    
import img3 from "../assets/Group.png";    

function ThreeImageSection() {
  return (
    <section className="hero-section">

      <div className="hero-left">

        <div className="search-bar">
          <input type="text" placeholder="Search Product..." />
          <button>Search</button>
        </div>
        <h1 className="hero-title">
          Where Every Shade <br /> Tells a Story.
        </h1>
        <p className="hero-desc">
          Each Month, We Celebrate A Creator Who Inspires Our Community With Creativity,
          Authenticity, And Style. Their Unique Voice And Passion For Beauty Continue
          To Make Waves Across Social Media.
        </p>
        <button className="shop-btn">Shop More</button>
      </div>

      {/* RIGHT IMAGES */}
      <div className="hero-right">

        {/* MAIN LIPSTICK IMAGE */}
        <div className="lipstick-wrapper">
          <img src={img1} className="lipstick-img" alt="Lipsticks" />

          {/* OVERLAY IMAGES */}
          <img src={img3} className="overlay-img overlay-left" alt="Overlay Left" />
          <img src={img2} className="overlay-img overlay-right" alt="Overlay Right" />
        </div>

      </div>

    </section>
  );
}

export default ThreeImageSection;
