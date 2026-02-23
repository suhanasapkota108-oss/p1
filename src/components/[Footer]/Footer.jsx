import React from 'react'

function Footer() {
  return (
    <>
      <footer className="bg-gradient-to-r from-orange-400 to-orange-700 text-white py-7 mt-19">
  <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
    
    {/* Brand / Logo */}
    <div>
      <h2 className="text-xl font-bold text-white mb-4">MyBrand</h2>
      <p className="text-sm leading-relaxed">
        Building modern web experiences with clarity, creativity, and care.
      </p>
    </div>

    {/* Navigation */}
    <div>
      <h3 className="text-lg font-semibold text-white mb-4">Navigation</h3>
      <ul className="space-y-2">
        <li><a href="#" className="hover:text-white">Home</a></li>
        <li><a href="#" className="hover:text-white">About</a></li>
        <li><a href="#" className="hover:text-white">Services</a></li>
        <li><a href="#" className="hover:text-white">Contact</a></li>
      </ul>
    </div>

    {/* Resources */}
    <div>
      <h3 className="text-lg font-semibold text-white mb-4">Resources</h3>
      <ul className="space-y-2">
        <li><a href="#" className="hover:text-white">Blog</a></li>
        <li><a href="#" className="hover:text-white">Docs</a></li>
        <li><a href="#" className="hover:text-white">Support</a></li>
        <li><a href="#" className="hover:text-white">FAQ</a></li>
      </ul>
    </div>

    {/* Newsletter */}
    <div>
      <h3 className="text-lg font-semibold text-white mb-4">Stay Updated</h3>
      <form className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          placeholder="Your email"
          className="px-4 py-2 rounded-md text-gray-900 focus:outline-none flex-1"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Subscribe
        </button>
      </form>
    </div>
  </div>

  {/* Divider */}
  <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
    © {new Date().getFullYear()} MyBrand. All rights reserved.
  </div>
</footer>
    </>
  )
}

export default Footer
