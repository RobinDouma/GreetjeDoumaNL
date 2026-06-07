'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === '/';

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-emerald-700">
              Orthomoleculair Therapeut Friesland
            </Link>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <Link href="/tarieven/werkwijze" className="text-gray-600 hover:text-emerald-700 transition font-medium">
              Aanbod
            </Link>
            <Link href="/voetreflexmassage" className="text-gray-600 hover:text-emerald-700 transition font-medium">
              Voetreflexmassage
            </Link>
            <Link href="/over-mij" className="text-gray-600 hover:text-emerald-700 transition font-medium">
              Wie ben ik
            </Link>
            <Link href="/recepten" className="text-gray-600 hover:text-emerald-700 transition font-medium">
              Recepten
            </Link>
            <Link href="/kennismaken" className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition font-medium">
              Contact
            </Link>
          </div>

          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 space-y-2 border-t pt-4">
            <Link href="/tarieven/werkwijze" className="block text-gray-600 hover:text-emerald-700 py-2 font-medium">
              Aanbod
            </Link>
            <Link href="/voetreflexmassage" className="block text-gray-600 hover:text-emerald-700 py-2 font-medium">
              Voetreflexmassage
            </Link>
            <Link href="/over-mij" className="block text-gray-600 hover:text-emerald-700 py-2 font-medium">
              Wie ben ik
            </Link>
            <Link href="/recepten" className="block text-gray-600 hover:text-emerald-700 py-2 font-medium">
              Recepten
            </Link>
            <Link href="/kennismaken" className="block bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 font-medium mt-2">
              Contact
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
