'use client';

import React from 'react';

const Blog: React.FC = () => {
  const blogPosts = [
    {
      id: 1,
      title: "The evolution of live-stream content and short-form video: a look at the TikTok revolution",
      date: "May 2023",
      image: "brain",
      category: "Digital Marketing"
    },
    {
      id: 2,
      title: "The Metaverse boom: brands unite and Apple takes a rain check",
      date: "May 2023",
      image: "vr",
      category: "Technology"
    },
    {
      id: 3,
      title: "Verify your site is protecting your business",
      date: "May 2023",
      image: "megaphone",
      category: "Security"
    }
  ];

  const getImageComponent = (imageType: string) => {
    switch (imageType) {
      case "brain":
        return (
          <div className="w-full h-48 bg-gradient-to-br from-purple-500 to-purple-300 rounded-t-2xl flex items-center justify-center relative overflow-hidden">
            <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center">
              <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
              </svg>
            </div>
            <div className="absolute top-4 right-4 w-8 h-8 bg-white/30 rounded-full"></div>
            <div className="absolute bottom-4 left-4 w-6 h-6 bg-white/20 rounded-full"></div>
          </div>
        );
      case "vr":
        return (
          <div className="w-full h-48 bg-gradient-to-br from-purple-600 to-purple-400 rounded-t-2xl flex items-center justify-center relative overflow-hidden">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            <div className="absolute top-6 left-6 w-4 h-4 bg-white/40 rounded-full"></div>
            <div className="absolute bottom-6 right-6 w-6 h-6 bg-white/30 rounded-full"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 border-2 border-white/20 rounded-full"></div>
          </div>
        );
      case "megaphone":
        return (
          <div className="w-full h-48 bg-gradient-to-br from-pink-500 to-pink-300 rounded-t-2xl flex items-center justify-center relative overflow-hidden">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
              </svg>
            </div>
            <div className="absolute top-4 left-4 w-6 h-6 bg-white/30 rounded-full"></div>
            <div className="absolute bottom-4 right-4 w-8 h-8 bg-white/20 rounded-full"></div>
            <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-white/40 rounded-full"></div>
          </div>
        );
      default:
        return (
          <div className="w-full h-48 bg-gradient-to-br from-gray-400 to-gray-600 rounded-t-2xl flex items-center justify-center">
            <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z"/>
            </svg>
          </div>
        );
    }
  };

  return (
    <div className="bg-white py-16 px-6 title-regular">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
            BLOG
          </div>
          <h2 className="text-4xl font-bold text-gray-900">
            Think further with our expert insights
          </h2>
        </div>

        {/* Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden group cursor-pointer">
              {/* Image Section */}
              {getImageComponent(post.image)}
              
              {/* Content Section */}
              <div className="p-6">
                <div className="text-sm text-gray-500 mb-3">
                  {post.date}
                </div>
                <h3 className="text-lg font-bold text-gray-900 leading-tight group-hover:text-purple-600 transition-colors">
                  {post.title}
                </h3>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs font-medium text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="bg-gray-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
            View All Posts
          </button>
        </div>
      </div>
    </div>
  );
};

export default Blog;
