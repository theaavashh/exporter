'use client';

import React, { useState } from 'react';

const AboutSection: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const shortDescription = "ExportLink was established 2 years ago with the belief that high-quality Nepali products could make a significant impact in global markets.";
  
  const fullDescription = "ExportLink was established 2 years ago with the belief that high-quality Nepali products could make a significant impact in global markets. Initially, our focus was on traditional handicrafts and artisanal goods, celebrating Nepal's rich cultural heritage. Over time, we have expanded our product range to include a diverse portfolio—from organic teas and spices to handmade textiles and eco-friendly items. Today, we proudly serve both niche and mainstream markets across the globe, while continuing to build strong relationships with local producers and a growing base of international clients.";

  return (
    <div className="bg-white py-16 px-6 title-regular">
      <div className="max-w-6xl mx-auto">
        {/* Main Content */}
        <div className="text-center mb-12">
          <p className="text-2xl text-black leading-relaxed max-w-5xl mx-auto text-justify">
            {isExpanded ? fullDescription : shortDescription}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4 mt-6">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-purple-600 hover:text-purple-700 font-medium transition-colors"
            >
              {isExpanded ? 'See Less' : 'See More'}
            </button>
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2">
              <span>Explore More</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Bottom Section with Stats */}
        <div className="flex flex-col md:flex-row items-center justify-between space-y-8 md:space-y-0 md:space-x-8">
          {/* Left Side - View Products */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-black font-extrabold">View our products</span>
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>

          {/* Middle Section - Revenue */}
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
              2,120,240,368
            </div>
            <div className="text-sm text-black font-extrabold">
              <div>Revenue driven</div>
              <div>from our product by clients</div>
            </div>
          </div>

          {/* Right Side - Reviews */}
          <div className="text-center">
            <div className="flex justify-center space-x-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <div className="text-sm text-black font-extrabold">
              1000+ Client reviews
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
