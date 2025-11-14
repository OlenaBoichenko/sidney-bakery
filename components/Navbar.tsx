'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="bg-amber-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-amber-100">
              Sidney Bakery
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className={`hover:text-amber-200 transition-all pb-1 border-b-2 ${
                pathname === '/'
                  ? 'border-amber-200 text-amber-200'
                  : 'border-transparent'
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`hover:text-amber-200 transition-all pb-1 border-b-2 ${
                pathname === '/about'
                  ? 'border-amber-200 text-amber-200'
                  : 'border-transparent'
              }`}
            >
              About
            </Link>
            <Link
              href="/products"
              className={`hover:text-amber-200 transition-all pb-1 border-b-2 ${
                pathname === '/products'
                  ? 'border-amber-200 text-amber-200'
                  : 'border-transparent'
              }`}
            >
              Products
            </Link>
            <Link
              href="/contact"
              className={`hover:text-amber-200 transition-all pb-1 border-b-2 ${
                pathname === '/contact'
                  ? 'border-amber-200 text-amber-200'
                  : 'border-transparent'
              }`}
            >
              Contact
            </Link>
            <Link
              href="/order"
              className={`px-4 py-2 rounded-md transition-all ${
                pathname === '/order'
                  ? 'bg-amber-500'
                  : 'bg-amber-600 hover:bg-amber-500'
              }`}
            >
              Order Online
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-amber-200"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              href="/"
              className={`block px-3 py-2 rounded-md transition-all ${
                pathname === '/'
                  ? 'bg-amber-700 text-amber-200 border-l-4 border-amber-200'
                  : 'hover:bg-amber-700'
              }`}
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`block px-3 py-2 rounded-md transition-all ${
                pathname === '/about'
                  ? 'bg-amber-700 text-amber-200 border-l-4 border-amber-200'
                  : 'hover:bg-amber-700'
              }`}
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              href="/products"
              className={`block px-3 py-2 rounded-md transition-all ${
                pathname === '/products'
                  ? 'bg-amber-700 text-amber-200 border-l-4 border-amber-200'
                  : 'hover:bg-amber-700'
              }`}
              onClick={() => setIsOpen(false)}
            >
              Products
            </Link>
            <Link
              href="/contact"
              className={`block px-3 py-2 rounded-md transition-all ${
                pathname === '/contact'
                  ? 'bg-amber-700 text-amber-200 border-l-4 border-amber-200'
                  : 'hover:bg-amber-700'
              }`}
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
            <Link
              href="/order"
              className={`block px-3 py-2 rounded-md transition-all ${
                pathname === '/order'
                  ? 'bg-amber-500 text-white'
                  : 'bg-amber-600 hover:bg-amber-500'
              }`}
              onClick={() => setIsOpen(false)}
            >
              Order Online
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
