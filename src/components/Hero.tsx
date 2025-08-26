import React from "react";

const HeroSection: React.FC = () => {
  return (
    <section className="bg-[#f0fcff] px-6 py-12 md:py-20 mt-5.5 text-center rounded-b-3xl">
      {/* Top Banner */}
      <div className="bg-white inline-flex items-center px-4 py-2 rounded-full shadow-sm text-sm mb-6">
        <span className="text-cyan-500 text-lg mr-2">⚡</span>
        <span className="text-gray-800 font-medium">
          JOIN THOUSANDS OF PHARMACIST AND DISTRIBUTORS
        </span>
      </div>

      {/* Heading */}
      <h1 className="text-3xl md:text-5xl font-extrabold text-[#0b132b] leading-tight mb-6">
        Empowering Pharmaceutical <br className="hidden md:block" />
        Distribution in Africa
      </h1>

      {/* Subheading */}
      <p className="text-gray-700 text-lg md:text-xl max-w-3xl mx-auto mb-10">
        Connect to licensed suppliers, access bulk medicine inventory, and
        manage your distribution with ease.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href="#"
          className="bg-[#0b132b] text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-900 transition"
        >
          Become a Distributor
        </a>
        <a
          href="#"
          className="bg-white text-cyan-600 px-8 py-4 rounded-full text-lg font-medium shadow-md hover:bg-gray-50 transition flex items-center space-x-2"
        >
          <span>Explore Product</span>
          <span>→</span>
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
