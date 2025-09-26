'use client';

import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="relative flex items-center justify-between px-4 md:px-6 py-4 bg-gradient-to-br from-purple-50 to-purple-100" style={{ background: "radial-gradient(125% 125% at 50% 90%, #fff 40%, #6366f1 100%)" }} >
      {/* Left Side - Hamburger + Logo */}
      <div className="flex items-center space-x-3">
        {/* Hamburger Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 transition-colors"
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* Logo */}
        <div className="flex items-center space-x-2">
          <span className="text-xl md:text-2xl font-bold text-gray-900 title-regular">ZipZip</span>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center space-x-8 title-regular">
        <a href="#" className="text-lg md:text-xl text-black hover:text-gray-900 font-semibold">CATEGORY</a>
        <a href="#" className="text-lg md:text-xl text-black hover:text-gray-900 font-semibold">WHO WE ARE</a>
        <a href="#" className="text-lg md:text-xl text-black hover:text-gray-900 font-semibold">BLOGS</a>
        <a href="#" className="text-lg md:text-xl text-black hover:text-gray-900 font-semibold">CONTACT</a>
      </nav>

      {/* Right Side - Chat Icons + CTA Buttons */}
      <div className="flex items-center space-x-2 md:space-x-4">
        {/* Chat Icons */}
        <div className="flex items-center space-x-2">
          {/* Mailbox Icon */}
          <a 
            href="mailto:info@zipzip.com" 
            className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
            aria-label="Send email"
          >
            <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </a>

          {/* WhatsApp Icon */}
          <a 
            href="https://wa.me/1234567890" 
            className="p-2 text-green-600 hover:text-green-700 transition-colors"
            aria-label="Chat on WhatsApp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
            </svg>
          </a>
        </div>

        {/* Desktop CTA Button */}
        <button className="hidden md:flex text-lg md:text-xl bg-gray-900 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg items-center space-x-2 hover:bg-gray-800 transition-colors title-regular">
          <span>ORDER NOW</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Mobile CTA Button */}
        <button className="md:hidden text-sm bg-gray-900 text-white px-3 py-2 rounded-lg flex items-center space-x-1 hover:bg-gray-800 transition-colors title-regular">
          <span>ORDER</span>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-200 md:hidden z-50">
          <nav className="flex flex-col py-4 title-regular">
            <a href="#" className="px-6 py-3 text-lg text-black hover:bg-gray-100 font-semibold border-b border-gray-100">CATEGORY</a>
            <a href="#" className="px-6 py-3 text-lg text-black hover:bg-gray-100 font-semibold border-b border-gray-100">WHO WE ARE</a>
            <a href="#" className="px-6 py-3 text-lg text-black hover:bg-gray-100 font-semibold border-b border-gray-100">BLOGS</a>
            <a href="#" className="px-6 py-3 text-lg text-black hover:bg-gray-100 font-semibold">CONTACT</a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
