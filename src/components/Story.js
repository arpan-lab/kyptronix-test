import React from "react";
import "../Design/story.css";
import storyImg from "../assets/story.png";

export default function Story() {
  return (
    <section className="story-section">

      {/* IMAGE LEFT */}
      <div className="story-image-box">
        <img src={storyImg} alt="Our Story" className="story-img" />
      </div>

      {/* TEXT RIGHT */}
      <div className="story-content">
        <h1 className="story-title">Our Story</h1>

        <p className="story-text">
          At MODERN WOMEN, we believe makeup is more than color — it's
          confidence, creativity, and self-expression. What started as a love
          for bold lipsticks has grown into a complete collection of cosmetics
          designed to empower every shade of beauty.
        </p>

        <p className="story-text">
          Every formula we create blends luxury, care, and performance,
          crafted to suit all skin tones and styles. From vibrant mattes to
          silky glosses, each product tells a story — your story.
        </p>

        <p className="story-text">
          We’re proudly cruelty-free, ethically sourced, and committed to bringing
          out the best version of you, one swipe at a time.
        </p>

        <button className="story-btn">Learn More</button>
      </div>

    </section>
  );
}
