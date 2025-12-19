'use client'

import Image from 'next/image'
import { Star } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      quote: "The personalized skincare routine transformed my skin completely. The sustainable packaging and science-backed ingredients make me feel good about my choices.",
      name: "Sarah Chen",
      role: "Wellness Blogger",
      image: "/images/testimonial-testimonials-0-1766157374235.jpg",
      rating: 5
    },
    {
      id: 2,
      quote: "I love how Bloom & Wild makes skincare accessible without compromising on quality. The subscription box is perfectly curated for my sensitive skin needs.",
      name: "Marcus Rodriguez",
      role: "Graphic Designer",
      image: "/images/testimonial-testimonials-1-1766157374498.jpg",
      rating: 5
    },
    {
      id: 3,
      quote: "Finally, a skincare brand that combines effectiveness with environmental responsibility. My skin has never looked better, and I feel great about supporting sustainability.",
      name: "Emma Thompson",
      role: "Environmental Scientist",
      image: "/images/testimonial-testimonials-2-1766157375465.jpg",
      rating: 5
    }
  ]

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-gradient-to-br from-orange-50 via-white to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
              style={{
                animationDelay: `${index * 150}ms`,
                animation: 'fadeInUp 0.6s ease-out forwards'
              }}
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current"
                  />
                ))}
              </div>

              <blockquote className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </blockquote>

              <div className="flex items-center">
                <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4 ring-2 ring-primary-200">
                  <Image
                    src={testimonial.image}
                    alt={`${testimonial.name} testimonial photo`}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm sm:text-base">
                    {testimonial.name}
                  </div>
                  <div className="text-primary-500 text-sm font-medium">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 sm:mt-16">
          <div className="inline-flex items-center space-x-2 bg-white px-6 py-3 rounded-full shadow-md border border-gray-200">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 text-yellow-400 fill-current"
                />
              ))}
            </div>
            <span className="text-gray-700 font-medium">4.9/5 from 2,500+ reviews</span>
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
  )
}