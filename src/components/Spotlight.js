import React from "react";
import "../Design/Spotlight.css";

// import your spotlight images
import spot1 from "../assets/Spot1.png";
import spot2 from "../assets/Spot2.png";
import spot3 from "../assets/Spot3.png";

function SpotlightCard({ image, title, description }) {
  return (
    <div className="spot-card">
      <img src={image} alt={title} className="spot-img" />

      <h3>{title}</h3>

      <p>{description}</p>

      <button>Learn More</button>
    </div>
  );
}

export default function Spotlight() {
  return (
    <section className="spotlight-section">

      <h1 className="spot-title">Spotlight of the Month</h1>

      <div className="spot-grid">
        <SpotlightCard
          image={spot1}
          title="Luxe Lips Collection"
          description="Premium matte lipstick shades designed for every skin tone."
        />

        <SpotlightCard
          image={spot2}
          title="Glow Makeup Kit"
          description="A complete kit curated to enhance your natural glow."
        />

        <SpotlightCard
          image={spot3}
          title="Beauty Essentials"
          description="Daily must-have products trusted by influencers."
        />
      </div>
    </section>
  );
}
