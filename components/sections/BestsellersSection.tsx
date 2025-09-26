'use client';

import React from 'react';

interface Product {
  id: number;
  name: string;
  originalPrice: number;
  salePrice: number;
  image: string;
  category: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Freja Bar stool",
    originalPrice: 475,
    salePrice: 333,
    image: "freja-bar-stool",
    category: "Furniture"
  },
  {
    id: 2,
    name: "Philip Bar stool",
    originalPrice: 695,
    salePrice: 487,
    image: "philip-bar-stool",
    category: "Furniture"
  },
  {
    id: 3,
    name: "Ebba Bar stool",
    originalPrice: 685,
    salePrice: 480,
    image: "ebba-bar-stool",
    category: "Furniture"
  },
  {
    id: 4,
    name: "Thomas Floor candleholder",
    originalPrice: 786.25,
    salePrice: 551,
    image: "thomas-candleholder",
    category: "Home Decor"
  },
  {
    id: 5,
    name: "Kaja Lounge Chair",
    originalPrice: 1200,
    salePrice: 899,
    image: "kaja-lounge-chair",
    category: "Furniture"
  }
];

const BestsellersSection: React.FC = () => {
  const getImageComponent = (imageType: string) => {
    switch (imageType) {
      case "freja-bar-stool":
        return (
          <div className="w-full h-48 bg-gray-100 flex items-center justify-center">
            <div className="w-24 h-40 bg-black relative">
              <div className="absolute top-0 left-0 right-0 h-10 bg-black"></div>
              <div className="absolute top-10 left-0 right-0 h-10 bg-black"></div>
              <div className="absolute bottom-0 left-0 right-0 h-10 bg-black"></div>
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-black"></div>
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-black transform translate-y-4"></div>
            </div>
          </div>
        );
      case "philip-bar-stool":
        return (
          <div className="w-full h-48 bg-gray-100 flex items-center justify-center">
            <div className="w-24 h-40 bg-black relative">
              <div className="absolute top-0 left-0 right-0 h-16 bg-black"></div>
              <div className="absolute top-16 left-0 right-0 h-10 bg-black"></div>
              <div className="absolute bottom-0 left-0 right-0 h-10 bg-black"></div>
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-black"></div>
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-black transform translate-y-4"></div>
            </div>
          </div>
        );
      case "ebba-bar-stool":
        return (
          <div className="w-full h-48 bg-gray-100 flex items-center justify-center">
            <div className="w-24 h-40 bg-yellow-700 relative">
              <div className="absolute top-0 left-0 right-0 h-10 bg-yellow-700"></div>
              <div className="absolute top-10 left-0 right-0 h-10 bg-yellow-700"></div>
              <div className="absolute bottom-0 left-0 right-0 h-10 bg-yellow-700"></div>
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-yellow-700"></div>
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-yellow-700 transform translate-y-4"></div>
            </div>
          </div>
        );
      case "thomas-candleholder":
        return (
          <div className="w-full h-48 bg-gray-100 flex items-center justify-center space-x-4">
            <div className="flex flex-col items-center">
              <div className="w-8 h-24 bg-black rounded-t-full relative">
                <div className="absolute top-0 w-full h-12 bg-white opacity-70 rounded-t-full"></div>
                <div className="absolute top-0 w-full h-8 bg-white"></div>
              </div>
              <div className="w-10 h-2 bg-black rounded-full"></div>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-8 h-32 bg-black rounded-t-full relative">
                <div className="absolute top-0 w-full h-16 bg-white opacity-70 rounded-t-full"></div>
                <div className="absolute top-0 w-full h-10 bg-white"></div>
              </div>
              <div className="w-10 h-2 bg-black rounded-full"></div>
            </div>
          </div>
        );
      case "kaja-lounge-chair":
        return (
          <div className="w-full h-48 bg-gray-100 flex items-center justify-center">
            <div className="w-32 h-32 bg-gray-300 rounded-lg"></div>
          </div>
        );
      default:
        return (
          <div className="w-full h-48 bg-gray-100 flex items-center justify-center text-gray-500">
            No Image
          </div>
        );
    }
  };

  return (
    <div className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-12">BESTSELLERS</h2>
        <div className="flex overflow-x-auto space-x-8 pb-4 scrollbar-hide">
          {products.map((product) => (
            <div key={product.id} className="flex-none w-72 bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="relative">
                {getImageComponent(product.image)}
                <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded">
                  ON SALE
                </span>
                <button className="absolute top-2 right-2 bg-white p-1 rounded-md shadow-sm hover:bg-gray-100 transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 text-gray-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                </button>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-medium text-gray-800">{product.name}</h3>
                  <button className="text-gray-400 hover:text-gray-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                      />
                    </svg>
                  </button>
                </div>
                <p className="text-gray-500 text-sm">
                  <span className="line-through mr-2">${product.originalPrice.toFixed(2)}</span>
                  <span className="text-gray-900 font-semibold">From ${product.salePrice.toFixed(2)}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BestsellersSection;
