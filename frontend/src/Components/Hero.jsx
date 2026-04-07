import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
    <div className="bg-black">
      {/* Hero Section */}
      <div className="w-full px-6 sm:px-8 lg:px-16 py-4 lg:py-8">
        <div className="max-w-7xl mx-auto">
          {/* 2 Column Grid - Desktop, Stack Mobile */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
            
            {/* Left Column - Text Content */}
            <div className="space-y-6 lg:space-y-2 order-2 lg:order-1">
              {/* Label */}
              <div className="inline-block">
                <span className="text-yellow-500 text-sm font-semibold uppercase tracking-widest">
                  ✦ Professional Tattoo Artist
                </span>
              </div>

              {/* Main Heading */}
              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                  Ink Your Story
                  <span className="text-yellow-500"> With Precision</span>
                </h1>
              </div>

              {/* Description */}
              <p className="text-gray-300 text-lg leading-relaxed max-w-lg">
                Experience the art of custom tattooing with precision and creativity. 
                Specializing in realism, fine line work, and unique designs that tell your 
                story. Every tattoo is a masterpiece crafted with meticulous attention to detail.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link 
                  to="/appointment"
                  className="px-8 py-3 bg-yellow-500 text-black font-semibold rounded-none hover:bg-yellow-400 transition-colors duration-300 text-center uppercase tracking-wide"
                >
                  Book Appointment
                </Link>
                <Link 
                  to="/myWorks"
                  className="px-8 py-3 border-2 border-yellow-500 text-yellow-500 font-semibold rounded-none hover:bg-yellow-500 hover:text-black transition-colors duration-300 text-center uppercase tracking-wide"
                >
                  View My Works
                </Link>
              </div>
            </div>

            {/* Right Column - Hero Image */}
            <div className="order-1 lg:order-2 lg:-ml-10">
              <div className="relative w-full h-[22rem] sm:h-[500px] lg:h-[420px] overflow-hidden group">
                {/* Soft dark overlay for premium blend */}
                <div className="absolute inset-0 bg-gradient-to-br from-black/35 via-black/10 to-black/45 z-10 pointer-events-none"></div>

                {/* Left-edge fade so image merges into content area */}
                <div className="absolute inset-y-0 left-0 w-28 sm:w-36 lg:w-44 bg-gradient-to-r from-black via-black/70 to-transparent z-20 pointer-events-none"></div>
                
                {/* Hero Image */}
                <img
                  src={assets.heroimage}
                  alt="Professional tattoo artist at work"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero