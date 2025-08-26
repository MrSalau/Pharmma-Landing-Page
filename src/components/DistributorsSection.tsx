import React from "react";

const distributorsRow1 = [
  "Urban Threads",
  "Luxe Lane",
  "Velvet Vogue",
  "Chic Avenue",
  "Elegance Co.",
];

const distributorsRow2 = [
  "Velvet Vogue",
  "Urban Threads",
  "Luxe Lane",
  "Chic Avenue",
];

const DistributorsSection: React.FC = () => {
  return (
    <section className="py-16 px-4 text-center bg-white">
      {/* Header with icon */}
      <div className="flex flex-col items-center justify-center space-y-4">
        <img
          src="https://img.icons8.com/ios-filled/50/laurel-wreath.png"
          alt="Wreath Icon"
          className="w-8 h-8"
        />
        <h2 className="text-lg sm:text-xl md:text-2xl font-medium max-w-2xl">
          <span className="font-bold">Over 500 Distributors</span> find
          Customers, make sales, manage inventory and promote their brand with
          Pharmmar
        </h2>
      </div>

      {/* Distributors */}
      <div className="mt-12 space-y-6">
        {/* Row 1 */}
        <div className="flex flex-wrap justify-center gap-6 text-gray-800 font-semibold text-base sm:text-lg">
          {distributorsRow1.map((name, idx) => (
            <span key={idx}>{name}</span>
          ))}
        </div>

        {/* Row 2 */}
        <div className="flex flex-wrap justify-center gap-6 text-gray-800 font-semibold text-base sm:text-lg">
          {distributorsRow2.map((name, idx) => (
            <span key={idx}>{name}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DistributorsSection;
