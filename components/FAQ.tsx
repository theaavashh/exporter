'use client';

import React, { useState } from 'react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What types of products do you export from Nepal?",
      answer: "We export a wide range of high-quality Nepali products including traditional handicrafts, organic teas and spices, handmade textiles, eco-friendly items, artisanal goods, and cultural heritage products. Our portfolio covers both niche and mainstream markets."
    },
    {
      question: "How do you ensure product quality?",
      answer: "Quality is our top priority. We work directly with local producers and artisans, conduct thorough quality checks, and ensure all products meet international standards. From sourcing to packaging, we maintain strict quality control throughout the entire process."
    },
    {
      question: "What are your shipping and delivery times?",
      answer: "Our shipping times vary depending on the destination and product type. Generally, we deliver within 7-14 business days for most international destinations. We provide real-time tracking and keep you updated throughout the shipping process."
    },
    {
      question: "Do you offer custom packaging solutions?",
      answer: "Yes, we offer custom packaging solutions tailored to your specific requirements. Whether you need branded packaging, special handling for fragile items, or eco-friendly materials, we can accommodate your needs."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept various payment methods including bank transfers, credit cards, PayPal, and other secure payment gateways. We also offer flexible payment terms for established business partners."
    },
    {
      question: "Can you help with international regulations and compliance?",
      answer: "Absolutely! Our team has extensive experience with international trade regulations, customs requirements, and compliance standards. We handle all the necessary documentation and ensure your products meet the regulatory requirements of the destination country."
    },
    {
      question: "Do you offer samples before bulk orders?",
      answer: "Yes, we encourage our clients to request samples before placing bulk orders. This allows you to evaluate the quality and suitability of our products for your market. Sample costs are typically refundable with your first order."
    },
    {
      question: "How can I track my order?",
      answer: "We provide real-time tracking for all orders through our online portal. You'll receive tracking information via email and can monitor your shipment's progress from dispatch to delivery. Our customer support team is also available to assist with any tracking inquiries."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-white py-16 px-6 title-regular">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Find answers to common questions about our export services and processes.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                onClick={() => toggleFAQ(index)}
              >
                <span className="font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <svg
                  className={`w-5 h-5 text-gray-500 transform transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-700 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6">
            Still have questions? We're here to help!
          </p>
          <button className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors">
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
