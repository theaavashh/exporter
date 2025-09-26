'use client';

import React from 'react';

const WhyChooseUs: React.FC = () => {
  return (
    <div className="bg-white py-16 px-6 title-regular">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
        {/* Right Section - White Background - Order 1 on mobile */}
        <div className="lg:w-1/2 p-8 order-1 lg:order-2">
          <h2 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Why ExperLink is <br /> your top-choice
          </h2>
          <p className="text-lg text-gray-600 mb-10 leading-relaxed">
            Brief description about it
          </p>
          <button className="bg-gray-900 text-white px-8 py-4 rounded-full text-lg font-semibold flex items-center space-x-3 hover:bg-gray-700 transition-colors">
            <span>GET IN TOUCH</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>

        {/* Left Section - Purple Background - Order 2 on mobile */}
        <div className="lg:w-1/2 bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl shadow-lg order-2 lg:order-1">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            <button className="text-gray-700 font-medium px-4 py-2 rounded-lg hover:bg-purple-200 transition-colors">
              TRANSPARENCY
            </button>
            <button className="text-gray-700 font-medium px-4 py-2 rounded-lg hover:bg-purple-200 transition-colors">
              TEAM OF EXPERTS
            </button>
            <button className="bg-purple-600 text-white font-medium px-4 py-2 rounded-lg shadow-md">
              RESULTS
            </button>
          </div>

          {/* Main Content */}
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Choose a partner that understands you
          </h2>
          <p className="text-lg text-gray-700 mb-10 leading-relaxed">
            All our decisions are based on your goals and concerns. Whether it's
            website design, SEO, PPC, or anything else, we want to understand what
            keep you up at night so we can deliver the business results you seek.
          </p>

          {/* Real-Time Reporting & Analytics Card */}
          <div className="bg-white p-6 rounded-xl shadow-md relative">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-800">Real-Time Reporting & Analytics</h3>
              <div className="bg-purple-100 rounded-full p-2">
                <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                </svg>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-6">
              {/* Donut Chart */}
              <div className="relative w-32 h-32 flex-shrink-0">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
                  {/* Background circle */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="8"
                  />
                  {/* Purple segment (Display) */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="8"
                    strokeDasharray={`${(6280 / 16860) * 251.2} 251.2`}
                    strokeDashoffset="0"
                  />
                  {/* Yellow segment (AdRoll) */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="8"
                    strokeDasharray={`${(4220 / 16860) * 251.2} 251.2`}
                    strokeDashoffset={`-${(6280 / 16860) * 251.2}`}
                  />
                  {/* Dark purple segment (Bing) */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#7c3aed"
                    strokeWidth="8"
                    strokeDasharray={`${(2690 / 16860) * 251.2} 251.2`}
                    strokeDashoffset={`-${((6280 + 4220) / 16860) * 251.2}`}
                  />
                  {/* Light gray segment (Other) */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#d1d5db"
                    strokeWidth="8"
                    strokeDasharray={`${(1640 / 16860) * 251.2} 251.2`}
                    strokeDashoffset={`-${((6280 + 4220 + 2690) / 16860) * 251.2}`}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">16 860</div>
                    <div className="text-sm text-gray-600">Sessions</div>
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div className="flex-1 grid grid-cols-2 gap-y-3 gap-x-4 text-sm">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-purple-600 mr-3"></div>
                  <span className="text-gray-700">Display 6280</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-yellow-500 mr-3"></div>
                  <span className="text-gray-700">AdRoll 4220</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-purple-700 mr-3"></div>
                  <span className="text-gray-700">Bing 2690</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-gray-400 mr-3"></div>
                  <span className="text-gray-700">Other 1640</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
