'use client';

import React from 'react';

const Hero: React.FC = () => {
  return (
    <div>
      <div className="flex flex-col lg:flex-row" style={{ background: "radial-gradient(125% 125% at 50% 90%, #fff 40%, #6366f1 100%)" }}>
        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center pt-8 md:pt-16 px-4 md:px-6 title-regular">
          <div className="text-center w-full max-w-6xl mx-auto px-4 md:px-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight">
              Delivering Excellence Beyond Borders
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 mb-6 md:mb-8 max-w-3xl mx-auto leading-relaxed">
              We specialize in exporting high-quality Nepali products with reliability and trust, 
              connecting your business to global market
            </p>
            
            {/* Yellow CTA Box */}
            <div className="flex justify-center mb-6 md:mb-8">
              <div className="bg-yellow-400 rounded-2xl px-6 md:px-12 py-4 md:py-6 flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-8 shadow-lg w-full max-w-4xl">
                <span className="text-gray-900 font-semibold text-base md:text-lg text-center sm:text-left">
                  Get Your Order Deliver By Us
                </span>
                <button className="bg-gray-900 text-white px-6 md:px-8 py-2 md:py-3 rounded-lg flex items-center space-x-2 hover:bg-gray-800 transition-colors text-sm md:text-base">
                  <span>LET'S TALK</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Video Section */}
        <div className="flex-1 flex items-center justify-center p-4 md:p-6">
          <div className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl">
            <video 
              className="w-full h-64 sm:h-80 md:h-96 lg:h-[500px] xl:h-[800px] object-cover rounded-lg md:rounded-2xl"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            >
              <source src="/media/AQO1dG0cJ-7RIBK0ZLO5Mys4MwiiY7-4xvcsBX2lM8UwkhOeo9Blux2XipmnCsHK9KBs8CPIBuba7x9vSvN3uBgyIE5lHTTSHfyo4nrdklNDQw.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>

      {/* Search Section - Centered */}
      <div className="bg-white px-4 md:px-6 py-2 text-black title-regular">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 justify-center">
            {/* Category Input */}
            <div className="flex-1 max-w-sm sm:max-w-md">
              <label className="block text-base md:text-lg font-bold text-black mb-1">
                Category
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Select a product"
                  className="w-full text-black text-sm md:text-lg px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                  <svg className="w-4 h-4 md:w-5 md:h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Where Input */}
            <div className="flex-1 max-w-sm sm:max-w-md">
              <label className="block text-base md:text-lg font-semibold text-black mb-1">
                Where
              </label>
              <input
                type="text"
                placeholder="Stay dates"
                className="w-full text-sm md:text-lg px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              />
            </div>

            {/* Get Started Button */}
            <div className="flex-shrink-0">
              <button className="w-full sm:w-auto bg-blue-500 text-white px-4 md:px-8 py-2 md:py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors text-sm md:text-base">
                Get started
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
