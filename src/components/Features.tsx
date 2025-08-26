import React from "react";

type FeatureItem = {
  title: string;
  description: string;
  imageUrl: string;
};

const features: FeatureItem[] = [
  {
    title: "Wholesale Access",
    description:
      "Access thousands of pharmaceutical products at competitive prices, with up-to-date availability and flexible bulk ordering to support your growing distribution needs",
    imageUrl: "https://cdn-icons-png.flaticon.com/512/8552/8552180.png",
  },
  {
    title: "Verified Supplier",
    description:
      "Browse through an extensive catalog of verified pharma products, sourced from trusted suppliers, to find exactly what you need with confidence.",
    imageUrl: "https://cdn-icons-png.flaticon.com/512/2104/2104178.png",
  },
  {
    title: "Fast Delivery",
    description:
      "Enjoy fast, nationwide shipping with reliable, tracked logistics. From order to delivery, dedicated support ensures a smooth and seamless experience every step of the way.",
    imageUrl: "https://cdn-icons-png.flaticon.com/512/9183/9183489.png",
  },
  {
    title: "Inventory Insights",
    description:
      "Get real-time insights into your inventory levels, order history, and sales trends with our intuitive dashboard, helping you make informed decisions to optimize your distribution strategy.",
    imageUrl: "https://cdn-icons-png.flaticon.com/512/14670/14670062.png",
  },
];

const Features: React.FC = () => {
  return (
    <section className="px-6 py-12 bg-white">
      {/* ---------- "How It Works" Header Section ---------- */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        {/* Top label with lightning icon */}
        <div className="inline-flex items-center space-x-2 bg-white shadow px-4 py-2 rounded-full text-sm font-semibold text-gray-800">
          <img
            src="https://img.icons8.com/ios-filled/24/flash-on.png"
            alt="Lightning bolt"
            className="w-4 h-4"
          />
          <span>BENEFIT</span>
        </div>

        {/* Main heading */}
        <h2 className="mt-6 text-3xl md:text-4xl font-extrabold text-gray-900 leading-snug">
          Why Distributors <br /> Choose Pharmmar
        </h2>

        {/* Subtext */}
        <p className="mt-4 text-gray-600 text-base md:text-lg">
          Phammar helps distributors simplify operations, access verified
          products, and grow their business with confidence.
        </p>
      </div>

      {/* ---------- Grid Section ---------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex flex-col items-center bg-cyan-100 p-6 rounded-lg shadow-sm"
          >
            {/* Image */}
            <img
              src={feature.imageUrl}
              alt={feature.title}
              className="w-20 h-20 mb-4 object-contain"
            />

            {/* Text Content */}
            <div className="text-center bg-gray-50 p-4 w-full rounded-md mt-4">
              <h3 className="text-xl font-bold mb-2 text-gray-900">
                {feature.title}
              </h3>
              <p className="text-gray-700 text-base">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
