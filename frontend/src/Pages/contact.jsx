import React from "react";
import Title from "../Components/Title";
import { assets } from "../assets/assets";

const Contact = () => {
  return (
    <div className="bg-black min-h-screen px-6 sm:px-8 lg:px-16 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-2">
          <Title
            subTitle="Get In Touch"
            title="Contact Our Studio"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          
          {/* Left - Studio Image */}
          <div className="relative group">
            <div className="overflow-hidden rounded-2xl border border-yellow-500/20 shadow-[0_0_30px_rgba(234,179,8,0.08)]">
              <img
                src={assets.contact_image}
                alt="Tattoo studio"
                className="w-full h-[350px] sm:h-[450px] lg:h-[550px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none"></div>
          </div>

          {/* Right - Contact Details */}
          <div className="bg-[#0a0a0a] border border-yellow-500/15 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_0_30px_rgba(234,179,8,0.05)]">
            <h3 className="text-white text-2xl sm:text-3xl font-bold mb-6">
              Let’s Talk About Your Next Tattoo
            </h3>

            <p className="text-gray-400 leading-7 mb-8">
              Whether you already have a clear tattoo idea or need help shaping
              your concept, feel free to reach out. We’re here to guide you,
              answer your questions, and help you book your next session.
            </p>

            <div className="space-y-6">
              <div className="border-b border-white/10 pb-5">
                <p className="text-yellow-500 font-semibold uppercase tracking-wide mb-2">
                  Studio Address
                </p>
                <p className="text-gray-300 leading-7">
                  123 Tattoo Street, <br />
                  Negombo, Sri Lanka
                </p>
              </div>

              <div className="border-b border-white/10 pb-5">
                <p className="text-yellow-500 font-semibold uppercase tracking-wide mb-2">
                  Contact Details
                </p>
                <p className="text-gray-300">+94 77 123 4567</p>
                <p className="text-gray-300">rombatattoo@gmail.com</p>
              </div>

              <div className="border-b border-white/10 pb-5">
                <p className="text-yellow-500 font-semibold uppercase tracking-wide mb-2">
                  Studio Hours
                </p>
                <p className="text-gray-300">Monday - Saturday</p>
                <p className="text-gray-300">10:00 AM - 8:00 PM</p>
              </div>

              <div>
                <p className="text-yellow-500 font-semibold uppercase tracking-wide mb-2">
                  Booking Note
                </p>
                <p className="text-gray-300 leading-7">
                  For faster booking, send us your tattoo idea, preferred size,
                  placement, and reference style. We’ll get back to you as soon
                  as possible.
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="mt-10 flex justify-center">
              <div className="w-40 h-[2px] bg-gradient-to-r from-transparent via-yellow-500 to-transparent shadow-[0_0_10px_rgba(234,179,8,0.6)]"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;