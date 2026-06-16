'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LandingPage() {
  const router = useRouter();
  const [token, setToken] = useState(null);

  useEffect(() => {
    setToken(localStorage.getItem('token'));
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-primary-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 leading-tight">
              Create Stunning Local Business Content
              <span className="text-primary-600"> in Seconds</span>
            </h1>
            <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto">
              LocalSpark AI helps freelancers, agencies, and business owners instantly generate
              high-converting website content — hero sections, service pages, FAQs, social posts, and more.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => router.push(token ? '/generator' : '/signup')}
                className="bg-primary-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-primary-700 transition shadow-lg hover:shadow-xl"
              >
                Generate Content Now
              </button>
              <button
                onClick={() => router.push('/pricing')}
                className="border-2 border-primary-600 text-primary-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-primary-50 transition"
              >
                See Pricing
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-50 rounded-2xl p-8 sm:p-12">
            <div className="text-center mb-8">
              <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Sample Output</span>
              <h2 className="text-3xl font-bold mt-2">See What LocalSpark AI Creates</h2>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6 sm:p-8 max-w-3xl mx-auto">
              <div className="mb-6 pb-6 border-b border-gray-200">
                <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider">Hero Section</span>
                <h3 className="text-2xl font-bold text-gray-900 mt-2">Your Neighborhood Bakery, Now Even Sweeter</h3>
                <p className="text-gray-600 mt-2">Freshly baked goods made with love in downtown Austin. From artisan sourdough to custom celebration cakes, we bring warmth to every bite.</p>
              </div>
              <div className="grid sm:grid-cols-3 gap-4 mb-6 pb-6 border-b border-gray-200">
                <div className="p-3 bg-primary-50 rounded-lg">
                  <span className="text-xs font-semibold text-primary-600 uppercase">Service</span>
                  <p className="font-medium mt-1">Artisan Breads</p>
                  <p className="text-sm text-gray-500">Handcrafted daily</p>
                </div>
                <div className="p-3 bg-primary-50 rounded-lg">
                  <span className="text-xs font-semibold text-primary-600 uppercase">Service</span>
                  <p className="font-medium mt-1">Custom Cakes</p>
                  <p className="text-sm text-gray-500">For every occasion</p>
                </div>
                <div className="p-3 bg-primary-50 rounded-lg">
                  <span className="text-xs font-semibold text-primary-600 uppercase">Service</span>
                  <p className="font-medium mt-1">Catering</p>
                  <p className="text-sm text-gray-500">Events & parties</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <span className="text-xs font-semibold text-primary-600 uppercase">FAQ</span>
                  <p className="font-medium mt-1">Do you offer gluten-free options?</p>
                  <p className="text-sm text-gray-500">Yes! We have a rotating selection of gluten-free pastries and breads.</p>
                </div>
                <div>
                  <span className="text-xs font-semibold text-primary-600 uppercase">Social Post</span>
                  <p className="font-medium mt-1">Fresh batch just out of the oven!</p>
                  <p className="text-sm text-gray-500">Stop by and grab your favorite treat today.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">How It Works</h2>
            <p className="mt-4 text-lg text-gray-600">Three simple steps to professional content</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl font-bold text-primary-600">1</span>
              </div>
              <h3 className="text-xl font-semibold mt-4">Enter Details</h3>
              <p className="text-gray-600 mt-2">Tell us about your business — name, type, location, services, and preferred tone.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl font-bold text-primary-600">2</span>
              </div>
              <h3 className="text-xl font-semibold mt-4">AI Generates</h3>
              <p className="text-gray-600 mt-2">Our AI creates complete marketing content tailored to your business in seconds.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl font-bold text-primary-600">3</span>
              </div>
              <h3 className="text-xl font-semibold mt-4">Publish & Promote</h3>
              <p className="text-gray-600 mt-2">Copy, download as PDF, or save your content for later. Ready to use immediately.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Everything You Need</h2>
            <p className="mt-4 text-lg text-gray-600">All the content sections your local business website needs</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Hero Sections', desc: 'Compelling headlines and subheadlines that grab attention' },
              { title: 'About Pages', desc: 'Tell your story and build trust with potential customers' },
              { title: 'Service Pages', desc: 'Detailed service descriptions with key features' },
              { title: 'FAQ Sections', desc: 'Answer common questions and overcome objections' },
              { title: 'GBP Descriptions', desc: 'Optimized Google Business Profile descriptions' },
              { title: 'Social Posts', desc: 'Engaging Facebook posts to promote your business' },
              { title: 'Review Replies', desc: 'Professional templates for responding to reviews' },
              { title: 'PDF Export', desc: 'Download everything as a formatted PDF' },
              { title: 'Save Projects', desc: 'Save and revisit your content anytime' },
            ].map((feature, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 text-sm mt-2">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Summary */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900">Start Creating Today</h2>
          <p className="mt-4 text-lg text-gray-600">Try it free, then upgrade when you're ready.</p>
          <button
            onClick={() => router.push(token ? '/generator' : '/signup')}
            className="mt-8 bg-primary-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-primary-700 transition shadow-lg"
          >
            Get Started Free
          </button>
        </div>
      </section>
    </div>
  );
}