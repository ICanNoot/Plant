'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '@/lib/cart-context';

export default function Header() {
  const { totalItems, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      {/* Top banner */}
      <div className="bg-green-700 text-white text-center py-2 text-sm">
        <p>Free shipping on orders over $100 | Delivering to NSW, VIC, QLD, SA & ACT</p>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            <span className="text-xl font-bold text-gray-900">Leaf & Co</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/products" className="text-gray-700 hover:text-green-600 transition-colors">
              Shop All
            </Link>
            <div className="relative group">
              <button className="text-gray-700 hover:text-green-600 transition-colors flex items-center">
                Categories
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute top-full left-0 w-56 bg-white shadow-lg rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 mt-2">
                <div className="py-2">
                  <Link href="/products?category=indoor-plants" className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-600">
                    Indoor Plants
                  </Link>
                  <Link href="/products?category=low-maintenance" className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-600">
                    Low Maintenance
                  </Link>
                  <Link href="/products?category=pet-friendly" className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-600">
                    Pet Friendly
                  </Link>
                  <Link href="/products?category=rare-collectors" className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-600">
                    Rare & Collectors
                  </Link>
                  <Link href="/products?category=australian-natives" className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-600">
                    Australian Natives
                  </Link>
                  <Link href="/products?category=succulents-cacti" className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-600">
                    Succulents & Cacti
                  </Link>
                </div>
              </div>
            </div>
            <Link href="/care-guides" className="text-gray-700 hover:text-green-600 transition-colors">
              Care Guides
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-green-600 transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-green-600 transition-colors">
              Contact
            </Link>
          </div>

          {/* Cart Button */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-gray-700 hover:text-green-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-700"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-4">
              <Link href="/products" className="text-gray-700 hover:text-green-600" onClick={() => setMobileMenuOpen(false)}>
                Shop All
              </Link>
              <Link href="/products?category=indoor-plants" className="text-gray-700 hover:text-green-600" onClick={() => setMobileMenuOpen(false)}>
                Indoor Plants
              </Link>
              <Link href="/products?category=low-maintenance" className="text-gray-700 hover:text-green-600" onClick={() => setMobileMenuOpen(false)}>
                Low Maintenance
              </Link>
              <Link href="/products?category=pet-friendly" className="text-gray-700 hover:text-green-600" onClick={() => setMobileMenuOpen(false)}>
                Pet Friendly
              </Link>
              <Link href="/products?category=rare-collectors" className="text-gray-700 hover:text-green-600" onClick={() => setMobileMenuOpen(false)}>
                Rare & Collectors
              </Link>
              <Link href="/care-guides" className="text-gray-700 hover:text-green-600" onClick={() => setMobileMenuOpen(false)}>
                Care Guides
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-green-600" onClick={() => setMobileMenuOpen(false)}>
                About
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-green-600" onClick={() => setMobileMenuOpen(false)}>
                Contact
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
