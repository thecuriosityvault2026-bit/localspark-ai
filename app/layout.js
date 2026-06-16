import './globals.css';

export const metadata = {
  title: 'LocalSpark AI — Instant Local Business Content',
  description: 'Generate high-converting website content for local businesses in seconds. Hero sections, service pages, FAQs, and more.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white">
        <nav className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <div className="flex items-center">
                <a href="/" className="text-2xl font-bold text-primary-600">
                  <span className="text-primary-600">LocalSpark</span>
                  <span className="text-primary-400"> AI</span>
                </a>
              </div>
              <div className="flex items-center space-x-4">
                <a href="/pricing" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium">Pricing</a>
                <a href="/login" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium">Log In</a>
                <a href="/signup" className="bg-primary-600 text-white hover:bg-primary-700 px-4 py-2 rounded-lg text-sm font-medium">Sign Up Free</a>
              </div>
            </div>
          </div>
        </nav>
        <main>{children}</main>
        <footer className="bg-gray-50 border-t border-gray-200 mt-16">
          <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row justify-between items-center">
              <p className="text-gray-500 text-sm">© 2026 LocalSpark AI. All rights reserved.</p>
              <div className="flex space-x-6 mt-4 sm:mt-0">
                <a href="/privacy" className="text-gray-500 hover:text-gray-700 text-sm">Privacy</a>
                <a href="/terms" className="text-gray-500 hover:text-gray-700 text-sm">Terms</a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}