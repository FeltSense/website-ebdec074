'use client'

import { Check, Sparkles } from 'lucide-react'

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-slate-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Reserve Your Spot
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Be among the first to experience personalized, science-backed skincare. 
            Limited founding memberships available.
          </p>
        </div>

        <div className="relative max-w-md mx-auto">
          <div className="absolute -inset-4 bg-gradient-to-r from-primary-500 via-accent-500 to-secondary-500 rounded-3xl opacity-20 blur-2xl"></div>
          <div className="relative bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 sm:p-10 transform hover:scale-105 transition-all duration-300">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <div className="bg-gradient-to-r from-primary-500 to-accent-500 text-white px-6 py-2 rounded-full font-semibold text-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Founding Member
              </div>
            </div>

            <div className="text-center mb-8 pt-4">
              <div className="flex items-center justify-center gap-2 mb-4">
                <span className="text-5xl font-bold text-gray-900">$29</span>
                <span className="text-gray-500 text-lg">one-time</span>
              </div>
              <p className="text-gray-600 font-medium">Limited Early Access</p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-secondary-500 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-700">Personalized skincare assessment & routine</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-secondary-500 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-700">First month's premium products included</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-secondary-500 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-700">Exclusive access 2 weeks before public launch</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-secondary-500 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-700">Lifetime 15% discount on subscriptions</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-secondary-500 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-700">Direct line to our skincare scientists</span>
              </div>
            </div>

            <a
              href="https://buy.stripe.com/prod_TJtceEOGnyYvh1"
              className="w-full bg-gradient-to-r from-primary-500 to-accent-500 text-white font-bold py-4 px-6 rounded-2xl hover:shadow-xl hover:shadow-primary-500/25 transform hover:-translate-y-1 transition-all duration-300 text-center block text-lg"
            >
              Pre-Order for $29
            </a>

            <div className="text-center mt-6">
              <p className="text-sm text-gray-500">
                <span className="font-semibold text-primary-500">847 spots</span> claimed • Limited availability
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600">
            ✨ <span className="font-semibold">Risk-free:</span> Full refund if you're not completely satisfied
          </p>
        </div>
      </div>
    </section>
  )
}