import React, { useState } from "react";
import Title from "../Components/Title";

const Appointment = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    tattooStyle: "",
    date: "",
    time: "",
    placement: "",
    budget: "",
    message: "",
  });

  const onChangeHandler = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onSubmitHandler = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="bg-black min-h-screen px-6 sm:px-8 lg:px-16 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <Title
            subTitle="Book Your Session"
            title="Appointment Request"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          {/* Left - Form */}
          <div className="lg:col-span-2 bg-[#0a0a0a] border border-yellow-500/15 rounded-2xl p-6 sm:p-8 shadow-[0_0_30px_rgba(234,179,8,0.05)]">
            <form onSubmit={onSubmitHandler} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-gray-300 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={onChangeHandler}
                    placeholder="Enter your full name"
                    className="w-full bg-black border border-white/10 focus:border-yellow-500 text-white px-4 py-3 rounded-xl outline-none transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={onChangeHandler}
                    placeholder="Enter your phone number"
                    className="w-full bg-black border border-white/10 focus:border-yellow-500 text-white px-4 py-3 rounded-xl outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={onChangeHandler}
                    placeholder="Enter your email"
                    className="w-full bg-black border border-white/10 focus:border-yellow-500 text-white px-4 py-3 rounded-xl outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-300 mb-2">
                    Tattoo Style
                  </label>
                  <select
                    name="tattooStyle"
                    value={formData.tattooStyle}
                    onChange={onChangeHandler}
                    className="w-full bg-black border border-white/10 focus:border-yellow-500 text-white px-4 py-3 rounded-xl outline-none transition-all"
                    required
                  >
                    <option value="">Select style</option>
                    <option value="Fine Line">Fine Line</option>
                    <option value="Realism">Realism</option>
                    <option value="Blackwork">Blackwork</option>
                    <option value="Traditional">Traditional</option>
                    <option value="Minimal">Minimal</option>
                    <option value="Custom">Custom Design</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-gray-300 mb-2">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={onChangeHandler}
                    className="w-full bg-black border border-white/10 focus:border-yellow-500 text-white px-4 py-3 rounded-xl outline-none transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-300 mb-2">
                    Preferred Time
                  </label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={onChangeHandler}
                    className="w-full bg-black border border-white/10 focus:border-yellow-500 text-white px-4 py-3 rounded-xl outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-gray-300 mb-2">
                    Body Placement
                  </label>
                  <input
                    type="text"
                    name="placement"
                    value={formData.placement}
                    onChange={onChangeHandler}
                    placeholder="Arm, back, chest, leg..."
                    className="w-full bg-black border border-white/10 focus:border-yellow-500 text-white px-4 py-3 rounded-xl outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-300 mb-2">
                    Budget Range
                  </label>
                  <input
                    type="text"
                    name="budget"
                    value={formData.budget}
                    onChange={onChangeHandler}
                    placeholder="Ex: Rs. 5000 - 15000"
                    className="w-full bg-black border border-white/10 focus:border-yellow-500 text-white px-4 py-3 rounded-xl outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Tattoo Idea / Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={onChangeHandler}
                  rows="6"
                  placeholder="Describe your tattoo idea, size, style, inspiration, or any details..."
                  className="w-full bg-black border border-white/10 focus:border-yellow-500 text-white px-4 py-3 rounded-xl outline-none transition-all resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center border border-yellow-500 bg-yellow-500 text-black px-8 py-3 rounded-full font-semibold uppercase tracking-wide hover:bg-transparent hover:text-yellow-500 transition-all duration-300"
              >
                Submit Appointment
              </button>
            </form>
          </div>

          {/* Right - Info Panel */}
          <div className="bg-[#0a0a0a] border border-yellow-500/15 rounded-2xl p-6 sm:p-8 shadow-[0_0_30px_rgba(234,179,8,0.05)] h-fit">
            <h3 className="text-white text-2xl font-bold mb-4">
              Booking Info
            </h3>

            <p className="text-gray-400 leading-7 text-sm mb-6">
              Fill out the form with your tattoo idea and preferred session
              details. We will review your request and get back to you to
              confirm the appointment.
            </p>

            <div className="space-y-4 text-sm">
              <div className="border-b border-white/10 pb-4">
                <p className="text-yellow-500 font-semibold mb-1">Studio Hours</p>
                <p className="text-gray-300">Mon - Sat : 10:00 AM - 8:00 PM</p>
              </div>

              <div className="border-b border-white/10 pb-4">
                <p className="text-yellow-500 font-semibold mb-1">Location</p>
                <p className="text-gray-300">Negombo, Sri Lanka</p>
              </div>

              <div className="border-b border-white/10 pb-4">
                <p className="text-yellow-500 font-semibold mb-1">Contact</p>
                <p className="text-gray-300">+94 77 123 4567</p>
                <p className="text-gray-300">rombatattoo@gmail.com</p>
              </div>

              <div>
                <p className="text-yellow-500 font-semibold mb-1">Note</p>
                <p className="text-gray-300 leading-7">
                  Please include clear details about your tattoo concept,
                  preferred size, and placement for a faster response.
                </p>
              </div>
            </div>

            <div className="mt-10 flex justify-center">
              <div className="w-40 h-[2px] bg-gradient-to-r from-transparent via-yellow-500 to-transparent shadow-[0_0_10px_rgba(234,179,8,0.6)]"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Appointment;