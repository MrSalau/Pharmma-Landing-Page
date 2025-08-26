import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import FeatureGrid from "./components/FeatureGrid";
import Footer from "./components/Footer";
import DistributorsSection from "./components/DistributorsSection";
import WhyChoose from "./components/WhyChoose";
import FAQ from "./components/FAQ";
import Testimonial from "./components/Testimonial";

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <DistributorsSection />
      <FeatureGrid />
      <Features />
      <WhyChoose />
      <FAQ />
      <Testimonial />
      <Footer />
    </div>
  );
};

export default App;
