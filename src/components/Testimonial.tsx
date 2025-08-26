import React, { useState } from "react";

const Testimonial: React.FC = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submit logic here
    console.log("Email submitted:", email);
  };

  return (
    <div className="bg-[#031433] text-white rounded-3xl p-6 sm:p-10 max-w-4xl mx-auto my-10">
      <h2 className="text-center text-2xl sm:text-4xl font-bold mb-4 leading-tight">
        Ready To Transform Your <br /> Distribution Business?
      </h2>
      <p className="text-center text-base sm:text-lg mb-8">
        Join hundreds of distributors using Phammar to scale faster and smarter.
      </p>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-4"
      >
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full sm:w-72 md:w-80 rounded-full py-2.5 px-4 bg-white text-gray-800 placeholder-gray-400 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1FA8B8] transition-all duration-200"
        />
        <button
          type="submit"
          className="w-full sm:w-auto bg-[#1FA8B8] hover:bg-[#158a9c] rounded-full py-2.5 px-6 transition-colors duration-300 font-medium text-white"
        >
          Get Started
        </button>
      </form>

      <p className="text-center text-xs sm:text-sm mt-6 text-gray-400">
        By clicking Sign Up you're confirming that you agree with our Terms and
        Conditions.
      </p>
    </div>
  );
};

export default Testimonial;
