'use client';

import React, { useState } from 'react';

const CategorySection: React.FC = () => {
  const [expandedCards, setExpandedCards] = useState<Set<number>>(new Set());

  const toggleExpanded = (cardId: number) => {
    const newExpanded = new Set(expandedCards);
    if (newExpanded.has(cardId)) {
      newExpanded.delete(cardId);
    } else {
      newExpanded.add(cardId);
    }
    setExpandedCards(newExpanded);
  };

  const categories = [
    {
      id: 1,
      name: "Handicrafts",
      description: "Traditional Nepali handicrafts",
      fullDescription: "Traditional Nepali handicrafts including wood carvings, metalwork, pottery, and handwoven items. Each piece is crafted with centuries-old techniques passed down through generations, showcasing the rich cultural heritage of Nepal.",
      image: "handicrafts",
      count: "50+ Products"
    },
    {
      id: 2,
      name: "Organic Products",
      description: "Pure organic teas and spices",
      fullDescription: "Pure organic teas and spices sourced directly from the Himalayan region. Our collection includes premium teas, aromatic spices, and natural herbs that are grown without chemicals and processed using traditional methods.",
      image: "organic",
      count: "30+ Products"
    },
    {
      id: 3,
      name: "Textiles",
      description: "Handmade textiles and fabrics",
      fullDescription: "Handmade textiles and fabrics featuring intricate patterns and vibrant colors. From traditional Dhaka fabric to modern designs, our textile collection represents the skill and creativity of Nepali artisans.",
      image: "textiles",
      count: "25+ Products"
    },
    {
      id: 4,
      name: "Home Decor",
      description: "Eco-friendly home decorations",
      fullDescription: "Eco-friendly home decorations made from sustainable materials. Our collection includes bamboo products, natural fiber items, and handcrafted decorative pieces that bring the beauty of Nepal into your home.",
      image: "decor",
      count: "40+ Products"
    },
    {
      id: 5,
      name: "Jewelry",
      description: "Traditional and modern jewelry",
      fullDescription: "Traditional and modern jewelry featuring silver, gold, and semi-precious stones. Each piece is handcrafted by skilled artisans and reflects the unique style and cultural significance of Nepali jewelry making.",
      image: "jewelry",
      count: "35+ Products"
    },
    {
      id: 6,
      name: "Art & Paintings",
      description: "Traditional Nepali art pieces",
      fullDescription: "Traditional Nepali art pieces including Thangka paintings, Mandala art, and contemporary works by local artists. These artworks represent the spiritual and cultural essence of Nepal through intricate details and vibrant colors.",
      image: "art",
      count: "20+ Products"
    }
  ];

  const getImageComponent = (imageType: string) => {
    const imageUrls = {
      handicrafts: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=200&fit=crop&crop=center",
      organic: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=200&fit=crop&crop=center",
      textiles: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=200&fit=crop&crop=center",
      decor: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=200&fit=crop&crop=center",
      jewelry: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=200&fit=crop&crop=center",
      art: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=200&fit=crop&crop=center"
    };

    return (
      <div className="w-full h-48 rounded-lg overflow-hidden">
        <img 
          src={imageUrls[imageType as keyof typeof imageUrls] || imageUrls.handicrafts}
          alt={`${imageType} category`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>
    );
  };

  return (
    <div className="bg-white py-16 px-6 title-regular">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our Product Categories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our diverse range of high-quality Nepali products across different categories
          </p>
        </div>

        {/* Categories Row */}
        <div className="flex overflow-x-auto space-x-6 pb-4 scrollbar-hide">
          {categories.map((category) => {
            const isExpanded = expandedCards.has(category.id);
            return (
              <div key={category.id} className="flex-none w-80 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer group">
                <div className="p-6">
                  {getImageComponent(category.image)}
                  <div className="mt-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {isExpanded ? category.fullDescription : category.description}
                    </p>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                        {category.count}
                      </span>
                      <svg className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleExpanded(category.id);
                      }}
                      className="text-sm text-purple-600 hover:text-purple-700 font-medium transition-colors"
                    >
                      {isExpanded ? 'See Less' : 'See More'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors">
            View All Categories
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategorySection;
