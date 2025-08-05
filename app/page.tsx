import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            🍕 Food Delivery Platform
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A complete food delivery solution with customer app, admin panel, and restaurant management
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {/* Customer App */}
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">👥</div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">Customer App</h2>
            <p className="text-gray-600 mb-4">
              Browse restaurants, order food, and track deliveries
            </p>
            <Link 
              href="/frontend" 
              className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Launch App
            </Link>
          </div>

          {/* Admin Panel */}
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">⚙️</div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">Admin Panel</h2>
            <p className="text-gray-600 mb-4">
              Manage restaurants, orders, and platform settings
            </p>
            <Link 
              href="/admin" 
              className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              Admin Panel
            </Link>
          </div>

          {/* Backend API */}
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">🔧</div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">Backend API</h2>
            <p className="text-gray-600 mb-4">
              RESTful API for data management and business logic
            </p>
            <Link 
              href="/api" 
              className="inline-block bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
            >
              API Docs
            </Link>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-500">
            Built with Next.js, React, Node.js, and MongoDB
          </p>
        </div>
      </div>
    </div>
  )
}