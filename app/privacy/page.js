export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
      <div className="prose prose-gray max-w-none space-y-6">
        <p className="text-gray-600">Last updated: June 15, 2026</p>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mt-8">1. Information We Collect</h2>
          <p className="text-gray-700 mt-2">When you sign up for LocalSpark AI, we collect your name, email address, and billing information (processed securely through Stripe). We also store the content you generate through our platform.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mt-8">2. How We Use Your Information</h2>
          <p className="text-gray-700 mt-2">We use your information to provide and improve our service, process payments, send transactional emails, and respond to support requests. We do not sell your personal data to third parties.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mt-8">3. Data Security</h2>
          <p className="text-gray-700 mt-2">We implement appropriate security measures to protect your data. All connections are encrypted using TLS/SSL. Payment processing is handled by Stripe, a PCI-compliant payment processor.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mt-8">4. AI Content Generation</h2>
          <p className="text-gray-700 mt-2">When you use our content generation feature, your business details are sent to OpenAI's API for processing. We do not store prompts or responses beyond what is necessary to provide our service.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mt-8">5. Your Rights</h2>
          <p className="text-gray-700 mt-2">You can access, update, or delete your account data at any time. Contact us at support@localspark.ai for assistance.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mt-8">6. Contact</h2>
          <p className="text-gray-700 mt-2">For privacy-related inquiries, email privacy@localspark.ai.</p>
        </section>
      </div>
    </div>
  );
}