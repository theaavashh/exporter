'use client';

import React from 'react';
import Header from './Header';
import Hero from './Hero';
import CategorySection from './CategorySection';
import ImageCarousel from './ImageCarousel';
import PopularProducts from './PopularProducts';
import AboutSection from './AboutSection';
import WhatWeDo from './WhatWeDo';
import WhyChooseUs from './WhyChooseUs';
import Testimonials from './Testimonials';
import FAQ from './FAQ';
import Blog from './Blog';
import BestsellersSection from './sections/BestsellersSection';
import FloatingChat from './FloatingChat';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <CategorySection />
      <ImageCarousel />
      <PopularProducts />
      <AboutSection />
      <WhatWeDo />
      <WhyChooseUs />
      <Testimonials />
      <FAQ />
      <Blog />
      <BestsellersSection />
      <FloatingChat />
    </div>
  );
};

export default HomePage;
