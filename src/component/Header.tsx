import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Header = () => {
  return (
    <header className="bg-white shadow-sm py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo di bagian kiri */}
        <div className="flex items-center">
          <Link href="/" className="flex items-center">
            <div className="w-10 h-10 relative mr-2">
              {/* Logo menggunakan Next.js Image */}
              <Image
                src="/images/eco-logo.png" 
                alt="EcoCampaign Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <span className="text-xl font-bold text-green-600 tracking-wide bg-gradient-to-r from-green-600 to-blue-500 bg-clip-text text-transparent hover:from-blue-500 hover:to-green-600 transition-all duration-300">SungaiBeningSurabaya</span>
          </Link>
        </div>

        {/* Bagian tengah dibiarkan kosong */}
        <div className="flex-grow"></div>

        {/* Navigasi di bagian kanan */}
        <nav>
        <ul className="flex space-x-6">
            <li>
            <Link href="/" className="text-gray-700 hover:text-green-600 transition duration-150">
                Home
            </Link>
            </li>
            <li>
            <Link href="/survey" className="text-gray-700 hover:text-green-600 transition duration-150">
                Survey
            </Link>
            </li>
            <li>
            <Link href="/artikel" className="text-gray-700 hover:text-green-600 transition duration-150">
                Artikel
            </Link>
            </li>
        </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;