import React from "react";
import Title from "../Components/Title";
import { assets } from "../assets/assets";

const About = () => {
  return (
    <div className="bg-black min-h-screen px-6 sm:px-8 lg:px-16 py-12">
      <div className="max-w-7xl mx-auto">

        {/* Title */}
        <div className="mb-12">
          <Title
            subTitle="About The Studio"
            title="Professional Tattoo Artist"
          />
        </div>

        {/* Intro Section */}
        <div className="bg-[#0a0a0a] border border-yellow-500/15 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_0_30px_rgba(234,179,8,0.05)]">
          <h3 className="text-white text-2xl sm:text-3xl font-bold mb-5">
            Crafting Tattoos With Precision & Creativity
          </h3>

          <p className="text-gray-400 leading-7 mb-5">
            Our studio is dedicated to creating bold, detailed, and meaningful
            tattoo designs tailored to each client. Every tattoo is crafted with
            care, precision, and a strong artistic vision.
          </p>

          <p className="text-gray-400 leading-7 mb-8">
            We specialize in realism, fine line work, and custom tattoo designs.
            Our goal is to deliver high-quality tattoos in a clean, safe, and
            professional environment.
          </p>

          {/* Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="border border-white/10 rounded-xl p-5 bg-black/40">
              <p className="text-yellow-500 text-sm font-semibold uppercase mb-2">
                Experience
              </p>
              <p className="text-white text-lg font-bold">5+ Years</p>
            </div>

            <div className="border border-white/10 rounded-xl p-5 bg-black/40">
              <p className="text-yellow-500 text-sm font-semibold uppercase mb-2">
                Specialty
              </p>
              <p className="text-white text-lg font-bold">Realism</p>
            </div>

            <div className="border border-white/10 rounded-xl p-5 bg-black/40">
              <p className="text-yellow-500 text-sm font-semibold uppercase mb-2">
                Studio Focus
              </p>
              <p className="text-white text-lg font-bold">Custom Designs</p>
            </div>

            <div className="border border-white/10 rounded-xl p-5 bg-black/40">
              <p className="text-yellow-500 text-sm font-semibold uppercase mb-2">
                Safety
              </p>
              <p className="text-white text-lg font-bold">100% Hygienic</p>
            </div>
          </div>
        </div>

        {/* Certificates Section */}
        <div className="mt-20">
          <div className="mb-10">
            <Title
              subTitle="Professional Background"
              title="Certificates & Recognition"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[assets.certificate1, assets.certificate2, assets.certificate3].map((cert, index) => (
              <div
                key={index}
                className="group bg-[#0a0a0a] border border-yellow-500/15 rounded-2xl overflow-hidden shadow-[0_0_25px_rgba(234,179,8,0.05)] hover:border-yellow-500 transition-all duration-300"
              >
                <div className="overflow-hidden">
                  <img
                    src={cert}
                    alt="Tattoo Certificate"
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-5 text-center">
                  <h4 className="text-white text-lg font-bold">
                    Professional Certification
                  </h4>
                </div>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="mt-16 flex justify-center">
            <div className="w-40 h-[2px] bg-gradient-to-r from-transparent via-yellow-500 to-transparent shadow-[0_0_10px_rgba(234,179,8,0.6)]"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;