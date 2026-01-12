'use client';

import Link from 'next/link';
import { Product } from '@/types';
import { useCart } from '@/lib/cart-context';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const careLevelColors = {
    easy: 'bg-green-100 text-green-700',
    moderate: 'bg-yellow-100 text-yellow-700',
    expert: 'bg-red-100 text-red-700',
  };

  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-gray-100">
      {/* Image */}
      <Link href={`/products/${product.slug}`}>
        <div className="relative aspect-square bg-gradient-to-br from-green-50 to-green-100 overflow-hidden">
          {/* Placeholder plant icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="w-24 h-24 text-green-200 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          </div>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.comparePrice && (
              <span className="bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
                SALE
              </span>
            )}
            {product.petFriendly && (
              <span className="bg-blue-500 text-white text-xs font-semibold px-2 py-1 rounded">
                Pet Safe
              </span>
            )}
            {!product.inStock && (
              <span className="bg-gray-500 text-white text-xs font-semibold px-2 py-1 rounded">
                Sold Out
              </span>
            )}
          </div>

          {/* Quick add button */}
          <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={(e) => {
                e.preventDefault();
                if (product.inStock) {
                  addToCart(product);
                }
              }}
              disabled={!product.inStock}
              className="bg-white text-green-600 p-2 rounded-full shadow-lg hover:bg-green-600 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
        </div>
      </Link>

      {/* Details */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <Link href={`/products/${product.slug}`}>
            <h3 className="font-medium text-gray-900 hover:text-green-600 transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>
          <span className={`text-xs px-2 py-1 rounded-full ${careLevelColors[product.careLevel]} flex-shrink-0`}>
            {product.careLevel}
          </span>
        </div>

        <p className="text-sm text-gray-500 mb-3 line-clamp-2">
          {product.shortDescription}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-green-600">
              ${product.price.toFixed(2)}
            </span>
            {product.comparePrice && (
              <span className="text-sm text-gray-400 line-through">
                ${product.comparePrice.toFixed(2)}
              </span>
            )}
          </div>
          <span className="text-xs text-gray-500">{product.potSize}</span>
        </div>

        {/* Quick info icons */}
        <div className="flex items-center gap-3 mt-3 pt-3 border-t border-gray-100">
          <div className="flex items-center gap-1 text-xs text-gray-500" title={`Light: ${product.lightRequirement}`}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <span className="capitalize">{product.lightRequirement.replace('-', ' ')}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-500" title={`Water: ${product.wateringFrequency}`}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
            <span>{product.wateringFrequency}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
