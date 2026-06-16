'use client';

import { useState } from 'react';

export default function PricingPage() {
  const [loading, setLoading] = useState(null);

  const handleCheckout = async (priceId) => {
    setLoading(priceId);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        window.location.href = '/signup';
        return;
      }

      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ priceId }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert('Failed to create checkout session. Please try again.');
      }
    } catch {
      alert('Something went wrong. Please try again.');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900">Simple, Transparent Pricing</h1>
        <p className="mt-4 text-xl text-gray-600">Start for free, upgrade when you need more.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {/* Free Tier */}
        <div className="border border-gray-200 rounded-2xl p-8 bg-white flex flex-col">
          <h2 className="text-2xl font-bold text-gray-900">Free</h2>
          <p className="text-gray-500 mt-2">Try it out</p>
          <div className="mt-6 mb-8">
            <span className="text-5xl font-bold text-gray-900">$0</span>
            <span className="text-gray-500"> / forever</span>
          </div>
          <ul className="space-y-3 mb-8 flex-1">
            <li className="flex items-start gap-2 text-gray-700">
              <svg className="w-5 h-5 text-green-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              3 content generations
            </li>
            <li className="flex items-start gap-2 text-gray-700">
              <svg className="w-5 h-5 text-green-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              All content sections
            </li>
            <li className="flex items-start gap-2 text-gray-700">
              <svg className="w-5 h-5 text-green-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              Copy to clipboard
            </li>
            <li className="flex items-start gap-2 text-gray-300">
              <svg className="w-5 h-5 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              Save projects
            </li>
            <li className="flex items-start gap-2 text-gray-300">
              <svg className="w-5 h-5 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              PDF downloads
            </li>
          </ul>
          <a href="/signup" className="block text-center border-2 border-primary-600 text-primary-600 py-3 rounded-xl font-semibold hover:bg-primary-50 transition">
            Get Started Free
          </a>
        </div>

        {/* Pro Tier */}
        <div className="border-2 border-primary-600 rounded-2xl p-8 bg-white flex flex-col relative">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-medium">
            Most Popular
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Pro</h2>
          <p className="text-gray-500 mt-2">For professionals</p>
          <div className="mt-6 mb-8">
            <span className="text-5xl font-bold text-gray-900">$19</span>
            <span className="text-gray-500"> / month</span>
          </div>
          <ul className="space-y-3 mb-8 flex-1">
            {[
              'Unlimited generations',
              'All content sections',
              'Copy to clipboard',
              'Save unlimited projects',
              'PDF downloads',
              'Priority support',
            ].map((feature, i) => (
              <li key={i} className="flex items-start gap-2 text-gray-700">
                <svg className="w-5 h-5 text-green-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                {feature}
              </li>
            ))}
          </ul>
          <button
            onClick={() => handleCheckout('pro_monthly')}
            disabled={loading === 'pro_monthly'}
            className="w-full bg-primary-600 text-white py-3 rounded-xl font-semibold hover:bg-primary-700 transition disabled:opacity-50"
          >
            {loading === 'pro_monthly' ? 'Redirecting...' : 'Subscribe Now'}
          </button>
        </div>

        {/* Lifetime Tier */}
        <div className="border border-gray-200 rounded-2xl p-8 bg-white flex flex-col">
          <h2 className="text-2xl font-bold text-gray-900">Lifetime</h2>
          <p className="text-gray-500 mt-2">One-time payment</p>
          <div className="mt-6 mb-8">
            <span className="text-5xl font-bold text-gray-900">$49</span>
            <span className="text-gray-500"> / one-time</span>
          </div>
          <ul className="space-y-3 mb-8 flex-1">
            {[
              'Unlimited generations',
              'All content sections',
              'Copy to clipboard',
              'Save unlimited projects',
              'PDF downloads',
              'Priority support',
              'No recurring fees',
              'All future features',
            ].map((feature, i) => (
              <li key={i} className="flex items-start gap-2 text-gray-700">
                <svg className="w-5 h-5 text-green-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                {feature}
              </li>
            ))}
          </ul>
          <button
            onClick={() => handleCheckout('lifetime')}
            disabled={loading === 'lifetime'}
            className="w-full bg-primary-800 text-white py-3 rounded-xl font-semibold hover:bg-primary-900 transition disabled:opacity-50"
          >
            {loading === 'lifetime' ? 'Redirecting...' : 'Buy Lifetime'}
          </button>
        </div>
      </div>
    </div>
  );
}