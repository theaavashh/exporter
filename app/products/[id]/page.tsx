'use client';

import React, { useState, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Header from '../../../components/Header';
import FloatingChat from '../../../components/FloatingChat';

const ProductPage: React.FC = () => {
  const params = useParams();
  const router = useRouter();
  const productId = params.id;
  const [isMagnified, setIsMagnified] = useState(false);
  const [magnifierPosition, setMagnifierPosition] = useState({ x: 0, y: 0 });
  const imageRef = useRef<HTMLDivElement>(null);

  // Product data - in a real app, this would come from an API
  const products = {
    '1': {
      id: 1,
      name: "Handwoven Dhaka Fabric",
      price: 45.99,
      originalPrice: 59.99,
      rating: 4.8,
      reviewCount: 124,
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop&crop=center",
      badge: "Best Seller",
      description: "Experience the timeless beauty of traditional Nepali Dhaka fabric, meticulously handwoven by skilled artisans using centuries-old techniques. This exquisite fabric features intricate geometric patterns and vibrant colors that represent the rich cultural heritage of Nepal.",
      features: [
        "100% Handwoven by skilled artisans",
        "Traditional geometric patterns",
        "Premium cotton blend",
        "Machine washable",
        "Available in multiple colors",
        "Eco-friendly production process"
      ],
      specifications: {
        "Material": "Premium Cotton Blend",
        "Dimensions": "2 meters x 1.5 meters",
        "Weight": "Lightweight",
        "Care Instructions": "Machine wash cold, air dry",
        "Origin": "Nepal",
        "Artisan": "Traditional Weavers"
      }
    },
    '2': {
      id: 2,
      name: "Himalayan Organic Tea",
      price: 24.99,
      originalPrice: 34.99,
      rating: 4.9,
      reviewCount: 89,
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=600&fit=crop&crop=center",
      badge: "Organic",
      description: "Savor the pure taste of the Himalayas with our premium organic tea collection. Grown at high altitudes in pristine mountain conditions, this tea offers exceptional flavor and health benefits while supporting sustainable farming practices.",
      features: [
        "100% Organic certified",
        "Grown at high altitude",
        "Rich in antioxidants",
        "No artificial additives",
        "Sustainable farming",
        "Premium packaging"
      ],
      specifications: {
        "Type": "Black Tea",
        "Weight": "100g (3.5 oz)",
        "Caffeine": "Medium",
        "Origin": "Himalayan Region, Nepal",
        "Certification": "Organic Certified",
        "Shelf Life": "24 months"
      }
    },
    '3': {
      id: 3,
      name: "Silver Pashmina Shawl",
      price: 89.99,
      originalPrice: 119.99,
      rating: 4.7,
      reviewCount: 67,
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=600&fit=crop&crop=center",
      badge: "Premium",
      description: "Wrap yourself in luxury with our exquisite silver Pashmina shawl. Crafted from the finest cashmere wool and adorned with delicate silver thread work, this shawl combines traditional craftsmanship with contemporary elegance.",
      features: [
        "100% Pure Cashmere",
        "Hand-embroidered silver work",
        "Luxuriously soft",
        "Versatile styling",
        "Premium gift packaging",
        "One-of-a-kind design"
      ],
      specifications: {
        "Material": "Pure Cashmere",
        "Dimensions": "180cm x 70cm",
        "Weight": "Lightweight",
        "Care": "Dry clean only",
        "Origin": "Kashmir, Nepal",
        "Craftsmanship": "Hand-embroidered"
      }
    },
    '4': {
      id: 4,
      name: "Wooden Buddha Statue",
      price: 65.99,
      originalPrice: 85.99,
      rating: 4.6,
      reviewCount: 156,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop&crop=center",
      badge: "Handcrafted",
      description: "Bring peace and serenity to your space with this beautifully handcrafted wooden Buddha statue. Carved from sustainable rosewood by master craftsmen, this piece embodies the spiritual essence and artistic excellence of Nepali woodwork.",
      features: [
        "Hand-carved from rosewood",
        "Traditional Buddhist design",
        "Sustainable materials",
        "Master craftsman work",
        "Spiritual significance",
        "Eco-friendly finish"
      ],
      specifications: {
        "Material": "Sustainable Rosewood",
        "Height": "25cm (10 inches)",
        "Weight": "1.2 kg",
        "Finish": "Natural wood finish",
        "Origin": "Kathmandu, Nepal",
        "Craftsmanship": "Hand-carved"
      }
    },
    '5': {
      id: 5,
      name: "Nepali Spice Collection",
      price: 18.99,
      originalPrice: 28.99,
      rating: 4.8,
      reviewCount: 203,
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=600&fit=crop&crop=center",
      badge: "Popular",
      description: "Transform your cooking with our authentic Nepali spice collection. Carefully selected and ground to perfection, these spices bring the authentic flavors of Nepal to your kitchen, enhancing every dish with their aromatic and flavorful properties.",
      features: [
        "Authentic Nepali spices",
        "Freshly ground",
        "Premium quality",
        "Traditional recipes",
        "Aromatic blend",
        "Culinary excellence"
      ],
      specifications: {
        "Contents": "6 spice varieties",
        "Weight": "150g total",
        "Packaging": "Airtight containers",
        "Origin": "Nepal",
        "Shelf Life": "18 months",
        "Storage": "Cool, dry place"
      }
    },
    '6': {
      id: 6,
      name: "Traditional Thangka Painting",
      price: 125.99,
      originalPrice: 159.99,
      rating: 4.9,
      reviewCount: 45,
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=600&fit=crop&crop=center",
      badge: "Artisan",
      description: "Own a piece of spiritual art with this exquisite Thangka painting. Created by skilled Buddhist artists using traditional techniques and natural pigments, this sacred artwork represents centuries of religious and artistic tradition.",
      features: [
        "Hand-painted by Buddhist artists",
        "Natural mineral pigments",
        "Traditional techniques",
        "Sacred symbolism",
        "Museum quality",
        "Spiritual significance"
      ],
      specifications: {
        "Medium": "Cotton canvas with natural pigments",
        "Dimensions": "50cm x 70cm",
        "Frame": "Traditional wooden frame",
        "Artist": "Master Thangka painter",
        "Origin": "Kathmandu, Nepal",
        "Age": "Contemporary"
      }
    }
  };

  const product = products[productId as keyof typeof products];

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-8">The product you're looking for doesn't exist.</p>
          <a href="/" className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors">
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return;
    
    const rect = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    // Clamp values to stay within image bounds
    const clampedX = Math.max(0, Math.min(100, x));
    const clampedY = Math.max(0, Math.min(100, y));
    
    setMagnifierPosition({ x: clampedX, y: clampedY });
  };

  const handleMouseEnter = () => {
    setIsMagnified(true);
  };

  const handleMouseLeave = () => {
    setIsMagnified(false);
  };

  const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`w-5 h-5 ${
              star <= rating ? 'text-yellow-400' : 'text-gray-300'
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        <span className="text-lg text-gray-600 ml-2">({rating})</span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-6 py-12 title-regular">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-lg text-black">
            <li><a href="/" className="hover:text-purple-600">Home</a></li>
            <li><span>/</span></li>
            <li><a href="/products" className="hover:text-purple-600">Products</a></li>
            <li><span>/</span></li>
            <li className="text-gray-900">{product.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="relative">
              {/* Main Image */}
              <div 
                ref={imageRef}
                className="aspect-square overflow-hidden rounded-2xl bg-white shadow-lg cursor-zoom-in relative"
                onMouseMove={handleMouseMove}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                
                {/* Magnifier Overlay */}
                {isMagnified && (
                  <div className="absolute inset-0 pointer-events-none">
                    <div 
                      className="absolute w-32 h-32 border-2 border-white rounded-full shadow-lg overflow-hidden"
                      style={{
                        left: `${magnifierPosition.x}%`,
                        top: `${magnifierPosition.y}%`,
                        transform: 'translate(-50%, -50%)',
                        backgroundImage: `url(${product.image})`,
                        backgroundSize: '200% 200%',
                        backgroundPosition: `${magnifierPosition.x}% ${magnifierPosition.y}%`,
                        backgroundRepeat: 'no-repeat',
                        zIndex: 10
                      }}
                    />
                  </div>
                )}
              </div>
              
              {/* Magnified View */}
              {isMagnified && (
                <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-2xl shadow-2xl border-2 border-gray-200 overflow-hidden z-20">
                  <div 
                    className="w-full h-full bg-cover bg-no-repeat"
                    style={{
                      backgroundImage: `url(${product.image})`,
                      backgroundSize: '200% 200%',
                      backgroundPosition: `${magnifierPosition.x}% ${magnifierPosition.y}%`
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Badge and Title */}
            <div>
              <div className="flex items-center space-x-4 mb-4">
                <span className="bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                  {product.badge}
                </span>
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-4">
              <StarRating rating={product.rating} />
              <span className="text-gray-600">({product.reviewCount} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center space-x-4">
              <span className="text-4xl font-bold text-gray-900">${product.price}</span>
              <span className="text-2xl text-gray-500 line-through">${product.originalPrice}</span>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
              </span>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Description</h3>
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            </div>

            {/* Features */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Key Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specifications */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Specifications</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <dl className="space-y-2">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <dt className="font-medium text-gray-900">{key}:</dt>
                      <dd className="text-gray-700">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="pt-6 border-t border-gray-200">
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                <div className="flex items-center space-x-3">
                  <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                    </svg>
                  </button>
                  <span className="w-16 text-center text-lg font-semibold">1</span>
                  <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                {/* Add to Cart Button */}
                <button className="w-full bg-purple-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-purple-700 transition-colors flex items-center justify-center space-x-3">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
                  </svg>
                  <span>Add to Cart - ${product.price}</span>
                </button>

                {/* Buy Now Button */}
                <button 
                  onClick={() => {
                    const params = new URLSearchParams({
                      productId: product.id.toString(),
                      name: product.name,
                      price: product.price.toString(),
                      image: product.image
                    });
                    router.push(`/checkout?${params.toString()}`);
                  }}
                  className="w-full bg-gray-900 text-white py-4 rounded-lg font-semibold text-lg hover:bg-gray-800 transition-colors flex items-center justify-center space-x-3"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>Buy Now - ${product.price}</span>
                </button>
              </div>

              {/* Additional Actions */}
              <div className="mt-6 flex flex-col sm:flex-row gap-4">
                {/* Wishlist Button */}
                <button className="flex-1 bg-white border border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  <span>Add to Wishlist</span>
                </button>

                {/* Share Button */}
                <button className="flex-1 bg-white border border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                  </svg>
                  <span>Share</span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Free Shipping</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>30-Day Returns</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Secure Payment</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Authentic Products</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FloatingChat />
    </div>
  );
};

export default ProductPage;
