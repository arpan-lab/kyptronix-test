import React from "react";
import "../Design/Hero.css";

import influencerImg from "../assets/influencer.png";
import lipstickImg from "../assets/lipstick.png";
import makeupImg from "../assets/makeup1.png";


function HeroCard({ title, description, button, image }) {
  return (
    <div className="hero-card">
      <img src={image} alt={title} className="hero-img" />

      <h2>{title}</h2>
      <p>{description}</p>

      {button && <button>{button}</button>}
    </div>
  );
}

// Main Hero Section
export default function Hero() {
  return (
    <section className="hero-container">
      <h1 className="hero-title">
       Trending ........!!!!!!!!!!!      </h1>
       <h1 className="hero-title">
       Spotlight Of The Month     </h1>

      <HeroCard
        title="Influencer of the Month"
        description="Each month, we celebrate a creator who inspires with creativity, authenticity, and beauty."
        button="Learn More"
        image={influencerImg}
      />

      <HeroCard
        title="Makeup of the Month"
        description="Each month, a makeup product that dominates social media trends."
        button="Learn More"
        image={makeupImg}
      />

      <HeroCard
        title="Purchaser of the Month"
        description="Every month we feature our most dedicated customer."
        button="Apply"
        image={lipstickImg}
      />
    </section>
  );
}
