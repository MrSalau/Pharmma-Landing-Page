import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B132B] text-white px-6 py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10">
        {/* Logo and Text */}
        <div className="md:col-span-2">
          <div className="text-2xl font-bold text-white flex items-center mb-4">
            Phammar<span className="text-cyan-400 text-3xl ml-1">+</span>
          </div>
          <p className="text-lg leading-relaxed">
            Empowering pharmaceutical distribution across africa.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-gray-400 font-semibold mb-2">QUICK LINKS</h4>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:underline">
                Become a distributor
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Support
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Products
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-gray-400 font-semibold mb-2">CONTACT INFO</h4>
          <ul className="space-y-2">
            <li>33 Pharma Street, Lagos, Nigeria</li>
            <li>+234 800 000 000</li>
            <li>
              <a href="mailto:support@phammar.com" className="hover:underline">
                Support@Phammar.com
              </a>
            </li>
          </ul>
        </div>

        {/* Policy & Terms */}
        <div className="space-y-6">
          <div>
            <h4 className="text-gray-400 font-semibold mb-2">POLICY</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:underline">
                  Return
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Shipping
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Privacy
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-gray-400 font-semibold mb-2">
              TERMS & CONDITION
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:underline">
                  Marketplace/Buyers
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Distributors
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Social Media */}
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-lg">
        <span className="text-gray-400">Connect with us:</span>
        <div className="mt-2 flex justify-center space-x-6 text-2xl">
          <a
            href="https://facebook.com"
            aria-label="Facebook"
            className="hover:text-cyan-400 transition-colors duration-300"
          >
            <FaFacebookF />
          </a>
          <a
            href="https://twitter.com"
            aria-label="Twitter"
            className="hover:text-cyan-400 transition-colors duration-300"
          >
            <FaTwitter />
          </a>
          <a
            href="https://instagram.com"
            aria-label="Instagram"
            className="hover:text-cyan-400 transition-colors duration-300"
          >
            <FaInstagram />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
