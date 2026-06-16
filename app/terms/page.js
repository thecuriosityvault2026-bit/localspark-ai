export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Terms of Service</h1>
      <div className="prose prose-gray max-w-none space-y-6">
        <p className="text-gray-600">Last updated: June 15, 2026</p>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mt-8">1. Acceptance of Terms</h2>
          <p className="text-gray-700 mt-2">By accessing or using LocalSpark AI, you agree to be bound by these Terms of Service. If you do not agree, please do not use the service.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mt-8">2. Description of Service</h2>
          <p className="text-gray-700 mt-2">LocalSpark AI provides AI-powered content generation for local businesses. We generate marketing copy based on the information you provide. Generated content should be reviewed before publication.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mt-8">3. User Accounts</h2>
          <p className="text-gray-700 mt-2">You are responsible for maintaining the confidentiality of your account credentials. You must provide accurate information when creating an account.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mt-8">4. Payment and Billing</h2>
          <p className="text-gray-700 mt-2">Pro subscriptions are billed monthly. Lifetime access is a one-time payment. Refunds are handled on a case-by-case basis. You can cancel your subscription at any time.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mt-8">5. Usage Limits</h2>
          <p className="text-gray-700 mt-2">Free tier users are limited to 3 content generations. Pro and Lifetime users have unlimited generations. Abuse of the service may result in account suspension.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mt-8">6. Limitation of Liability</h2>
          <p className="text-gray-700 mt-2">LocalSpark AI is provided &ldquo;as is&rdquo; without warranty. We are not liable for damages arising from use of the service or generated content.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mt-8">7. Changes to Terms</h2>
          <p className="text-gray-700 mt-2">We reserve the right to modify these terms at any time. Users will be notified of significant changes via email.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mt-8">8. Contact</h2>
          <p className="text-gray-700 mt-2">For questions about these terms, contact legal@localspark.ai.</p>
        </section>
      </div>
    </div>
  );
}