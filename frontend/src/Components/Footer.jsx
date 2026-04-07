import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-black text-white px-6 sm:px-8 lg:px-12 pt-16 pb-4 border-t border-yellow-500/30">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-14">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <img
                src={assets.logo}
                alt="Romba Tattoo Logo"
                className="w-14 h-14 object-contain"
              />
              <div>
                <h2 className="text-xl font-bold tracking-wide">
                  Romba <span className="text-yellow-500">Tattoo</span>
                </h2>
                <p className="text-sm text-gray-400">Professional Ink Studio</p>
              </div>
            </div>

            <p className="text-gray-400 text-sm leading-7 max-w-sm">
              Crafting bold, meaningful, and custom tattoo art with precision, 
              creativity, and passion. Every design tells a story.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-5 text-yellow-500 uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li>
                <Link to="/" className="hover:text-yellow-500 transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/myWorks" className="hover:text-yellow-500 transition-colors duration-300">
                  My Works
                </Link>
              </li>
              <li>
                <Link to="/tattooIdeas" className="hover:text-yellow-500 transition-colors duration-300">
                  Tattoo Ideas
                </Link>
              </li>
              <li>
                <Link to="/appointment" className="hover:text-yellow-500 transition-colors duration-300">
                  Appointment
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-yellow-500 transition-colors duration-300">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Studio Info */}
          <div>
            <h3 className="text-lg font-semibold mb-5 text-yellow-500 uppercase tracking-wider">
              Studio Info
            </h3>
            <ul className="space-y-3 text-gray-300 text-sm leading-7">
              <li>📍 Negombo, Sri Lanka</li>
              <li>📞 +94 77 123 4567</li>
              <li>✉️ rombatattoo@gmail.com</li>
              <li>🕒 Mon - Sat: 10:00 AM - 8:00 PM</li>
            </ul>
          </div>

          {/* Social / CTA */}
          <div>
            <h3 className="text-lg font-semibold mb-5 text-yellow-500 uppercase tracking-wider">
              Follow Us
            </h3>

            <p className="text-gray-400 text-sm leading-7 mb-5">
              Stay connected and explore the latest custom tattoo designs, studio updates, and exclusive work.
            </p>

            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center border border-yellow-500/30 text-yellow-500 rounded-full hover:bg-yellow-500 hover:text-black transition-all duration-300"
              >
                F
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center border border-yellow-500/30 text-yellow-500 rounded-full hover:bg-yellow-500 hover:text-black transition-all duration-300"
              >
                I
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center border border-yellow-500/30 text-yellow-500 rounded-full hover:bg-yellow-500 hover:text-black transition-all duration-300"
              >
                T
              </a>
            </div>
          </div>
        </div>

        {/* Premium Divider */}
        <div className="mt-14 flex justify-center">
          <div className="w-40 h-[2px] bg-gradient-to-r from-transparent via-yellow-500 to-transparent shadow-[0_0_10px_rgba(234,179,8,0.6)]"></div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} <span className="text-yellow-500">Romba Tattoo</span>. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;