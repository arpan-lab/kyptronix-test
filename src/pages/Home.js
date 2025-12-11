import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import DealSection from "../components/DealSection";
import Blogs from "../components/Blogs";
import Footer from "../components/Footer";
import Feedback from "../components/Feedback";
import Spotlight from "../components/Spotlight";
import Story from "../components/Story";
import ThreeImageSection from "../components/ThreeImageSection";

function Home() {
  return (
    <>
      <Navbar />
      <ThreeImageSection />
      <Hero />
      <DealSection />
      <Feedback />
      <Spotlight />
      <Story />
      <Blogs />
      <Footer />
    </>
  );
}

export default Home;
