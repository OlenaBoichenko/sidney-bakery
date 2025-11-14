import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold text-amber-400 mb-4">Sidney Bakery</h3>
            <p className="text-gray-300">
              Freshly baked goods made with love in Sidney, BC.
              We use only the finest ingredients to create delicious treats for our community.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-amber-400 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-amber-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-amber-400 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-gray-300 hover:text-amber-400 transition">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-amber-400 transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/order" className="text-gray-300 hover:text-amber-400 transition">
                  Order Online
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold text-amber-400 mb-4">Contact Us</h3>
            <ul className="space-y-2 text-gray-300">
              <li>📍 Sidney, BC, Canada</li>
              <li>📞 (250) 555-0123</li>
              <li>✉️ info@sidneybakery.ca</li>
              <li className="pt-4">
                <strong>Hours:</strong><br />
                Mon-Sat: 7:00 AM - 6:00 PM<br />
                Sunday: 8:00 AM - 4:00 PM
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Olena Boichenko. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
