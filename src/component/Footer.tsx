import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white pt-12 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Kolom 1 - Tentang */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Tentang Kami</h3>
            <p className="text-gray-400 mb-4">
              Kampanye lingkungan untuk masa depan yang lebih hijau dan berkelanjutan.
            </p>
          </div>

          {/* Kolom 2 - Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Tautan</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/" className="hover:text-white transition duration-150">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/survey" className="hover:text-white transition duration-150">
                  Survey
                </Link>
              </li>
              <li>
                <Link href="/artikel" className="hover:text-white transition duration-150">
                  Artikel
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom 3 - Kontak */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontak</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Email: info@ecocampaign.org</li>
              <li>Telepon: +123-456-7890</li>
              <li>Alamat: Jl. Lingkungan No. 123</li>
            </ul>
          </div>

          {/* Kolom 4 - Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <p className="text-gray-400 mb-4">
              Berlangganan untuk mendapatkan update terbaru.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Email Anda"
                className="py-2 px-3 text-gray-800 rounded-l outline-none flex-grow"
              />
              <button className="bg-green-600 hover:bg-green-700 py-2 px-4 rounded-r">
                Daftar
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Environmental Campaign. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;