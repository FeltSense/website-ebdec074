'use client';

import Image from 'next/image';
import { useState } from 'react';

interface GalleryItem {
  id: number;
  src: string;
  alt: string;
  title: string;
  category: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    src: '/gallery/skincare-routine-1.jpg',
    alt: 'Natural skincare products arranged on marble surface',
    title: 'Daily Glow Routine',
    category: 'Skincare Routine'
  },
  {
    id: 2,
    src: '/gallery/ingredients-2.jpg',
    alt: 'Botanical ingredients and natural extracts',
    title: 'Science-Backed Ingredients',
    category: 'Ingredients'
  },
  {
    id: 3,
    src: '/gallery/subscription-box-3.jpg',
    alt: 'Eco-friendly subscription box with personalized products',
    title: 'Personalized Box',
    category: 'Subscription'
  },
  {
    id: 4,
    src: '/gallery/sustainable-packaging-4.jpg',
    alt: 'Sustainable packaging with recyclable materials',
    title: 'Eco-Conscious Packaging',
    category: 'Sustainability'
  },
  {
    id: 5,
    src: '/gallery/before-after-5.jpg',
    alt: 'Customer transformation showing healthy glowing skin',
    title: 'Real Results',
    category: 'Results'
  },
  {
    id: 6,
    src: '/gallery/lab-testing-6.jpg',
    alt: 'Scientific testing of skincare formulations',
    title: 'Lab-Tested Quality',
    category: 'Science'
  },
  {
    id: 7,
    src: '/gallery/natural-sourcing-7.jpg',
    alt: 'Ethically sourced botanical ingredients in nature',
    title: 'Natural Sourcing',
    category: 'Ingredients'
  },
  {
    id: 8,
    src: '/gallery/customer-joy-8.jpg',
    alt: 'Happy customer applying skincare with natural lighting',
    title: 'Radiant Confidence',
    category: 'Customer Stories'
  }
];

const categories = ['All', 'Skincare Routine', 'Ingredients', 'Subscription', 'Sustainability', 'Results', 'Science', 'Customer Stories'];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  const filteredItems = activeCategory === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-white to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Work
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the science, sustainability, and stories behind our personalized skincare solutions. 
            See how we're transforming skincare routines with nature-backed formulations.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-primary-500 text-white shadow-lg transform scale-105'
                  : 'bg-white text-gray-700 hover:bg-primary-50 hover:text-primary-600 shadow-sm'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              style={{
                animationDelay: `${index * 100}ms`,
                animation: 'fadeInUp 0.6s ease-out forwards'
              }}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div className="aspect-square relative overflow-hidden bg-gray-100">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className={`object-cover transition-transform duration-700 ${
                    hoveredItem === item.id ? 'scale-110' : 'scale-100'
                  }`}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                
                {/* Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 ${
                  hoveredItem === item.id ? 'opacity-100' : 'opacity-0'
                }`}>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="bg-primary-500 text-xs font-semibold px-3 py-1 rounded-full mb-3 inline-block">
                      {item.category}
                    </div>
                    <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                    <p className="text-sm opacity-90 line-clamp-2">{item.alt}</p>
                  </div>
                </div>

                {/* Hover Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r from-primary-500/20 to-accent-500/20 transition-opacity duration-500 ${
                  hoveredItem === item.id ? 'opacity-100' : 'opacity-0'
                }`} />
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Transform Your Skincare?
            </h3>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              Join thousands of customers who've discovered their perfect skincare routine with our personalized, science-backed solutions.
            </p>
            <button className="bg-white text-primary-500 px-8 py-4 rounded-full font-semibold hover:bg-gray-50 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
              Start Your Skincare Journey
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}