"use client"; // Tambahkan ini untuk mengaktifkan fitur client-side React

import Header from "../../component/Header";
import Footer from "../../component/Footer";
import Image from "next/image";
import Link from "next/link";
import { useState } from 'react';

// Definisi tipe untuk kategori
interface Category {
  id: string;
  name: string;
}

// Definisi tipe untuk artikel
interface Article {
  id: number;
  title: string;
  thumbnail: string;
  summary: string;
  date: string;
  source: string;
  sourceLink: string;
  categories: string[];
  featured: boolean;
}

// Definisi tipe untuk opini
interface Opinion {
  id: number;
  title: string;
  author: string;
  role: string;
  thumbnail: string;
  excerpt: string;
  date: string;
}

export default function Artikel() {
  // Data kategori untuk filter
  const categories: Category[] = [
    { id: "all", name: "Semua" },
    { id: "pencemaran", name: "Pencemaran" },
    { id: "sampah", name: "Sampah Plastik" },
    { id: "banjir", name: "Banjir" },
    { id: "mikroplastik", name: "Mikroplastik" },
    { id: "restorasi", name: "Upaya Restorasi" },
  ];

  // Data artikel
  const articles: Article[] = [
    {
      id: 1,
      title: "Dua Muara Sungai di Surabaya Terkontaminasi Mikroplastik",
      thumbnail: "/images/articles/mikroplastik.jpg",
      summary: "Penelitian terbaru menemukan tingkat kontaminasi mikroplastik yang mengkhawatirkan di muara sungai utama di Surabaya, yang dapat mengancam ekosistem dan kesehatan manusia.",
      date: "10 Mei 2024",
      source: "Betahita",
      sourceLink: "https://betahita.id/news/detail/10215/dua-muara-sungai-di-surabaya-terkontaminasi-mikroplastik.html?v=1719065450",
      categories: ["pencemaran", "mikroplastik"],
      featured: true,
    },
    {
      id: 2,
      title: "Sungai Kali Surabaya Alami Kematian Ikan Massal, Alarm Darurat Ekologis",
      thumbnail: "/images/articles/fish-death.jpg",
      summary: "Ribuan ikan mati mengambang di Kali Surabaya menandakan kondisi darurat ekologis akibat penurunan drastis kualitas air dan peningkatan limbah industri.",
      date: "23 Mei 2023",
      source: "The Jakarta Post",
      sourceLink: "https://www.thejakartapost.com/indonesia/2025/05/23/mass-fish-deaths-in-surabaya-river-raise-ecological-red-flag.html",
      categories: ["pencemaran"],
      featured: false,
    },
    {
      id: 3,
      title: "Sampah Sungai Surabaya 40 Ton per Hari Saat Musim Hujan, Dominan Plastik!",
      thumbnail: "/images/articles/plastic-waste.jpg",
      summary: "Volume sampah di sungai-sungai Surabaya meningkat drastis hingga 40 ton per hari saat musim hujan, dengan 60% didominasi sampah plastik sekali pakai.",
      date: "3 Februari 2023",
      source: "DetikJatim",
      sourceLink: "https://www.detik.com/jatim/berita/d-6548681/sampah-sungai-surabaya-40-ton-per-hari-saat-musim-hujan-dominan-plastik",
      categories: ["sampah"],
      featured: true,
    },
    {
      id: 4,
      title: "Air Sungai di Surabaya Diduga Tercemar Bahan Organik, Hasil Uji Laboratorium",
      thumbnail: "/images/articles/water-pollution.jpg",
      summary: "Uji laboratorium menunjukkan tingkat pencemaran bahan organik di beberapa sungai Surabaya telah melampaui ambang batas aman untuk kehidupan akuatik.",
      date: "12 Juni 2024",
      source: "Radar Surabaya",
      sourceLink: "https://radarsurabaya.jawapos.com/surabaya/774753112/air-sungai-di-surabaya-diduga-tercemar-bahan-organik-begini-hasil-uji-laboratorium",
      categories: ["pencemaran"],
      featured: false,
    },
    {
      id: 5,
      title: "Kondisi Sungai di Surabaya Masih Memprihatinkan Jelang Musim Hujan",
      thumbnail: "/images/articles/river-condition.jpg",
      summary: "Menjelang musim hujan, kondisi sungai di Surabaya masih memprihatinkan dengan pendangkalan dan penumpukan sampah yang mengancam risiko banjir.",
      date: "15 September 2025",
      source: "Berita Jatim",
      sourceLink: "https://www.ayosurabaya.com/surabaya-raya/7815918895/normalisasi-sungai-kalianak-pemkot-surabaya-tuntaskan-sampah-hingga-10-truk",
      categories: ["banjir", "sampah"],
      featured: false,
    },
    {
      id: 6,
      title: "Komunitas 'Sungai Bersih' Lakukan Aksi Bersihkan Kali Jagir",
      thumbnail: "/images/articles/community-action.jpg",
      summary: "Puluhan relawan dari komunitas 'Sungai Bersih' mengadakan kegiatan bersih-bersih dan edukasi di sepanjang Kali Jagir untuk menginspirasi warga sekitar.",
      date: "19 November 2024",
      source: "Surabaya Tribune",
      sourceLink: "https://www.detik.com/jatim/berita/d-7646112/kolaborasi-jernihkan-air-sungai-ala-komunitas-peduli-sungai-surabaya",
      categories: ["restorasi"],
      featured: false,
    },
    {
      id: 7,
      title: "Pemkot Surabaya Luncurkan Program 'Adopsi Sungai' untuk Restorasi DAS",
      thumbnail: "/images/articles/government-program.jpg",
      summary: "Pemerintah Kota Surabaya meluncurkan program inovatif yang memungkinkan perusahaan dan komunitas untuk 'mengadopsi' dan merawat segmen sungai tertentu.",
      date: "28 Juni 2022",
      source: "Kompas",
      sourceLink: "https://wingscorp.com/yayasan-wings-peduli-bersama-pemkot-surabaya-lakukan-pemasangan-trash-boom-di-5-titik/",
      categories: ["restorasi"],
      featured: true,
    },
  ];

    const opinions: Opinion[] = [
        {
        id: 1,
        title: "\"Menjaga Sungai Adalah Tanggung Jawab Bersama\" - Perspektif Praktisi Lingkungan",
        author: "Prigi Arisandi",
        role: "Aktivis Lingkungan & Pendiri Ecoton",
        thumbnail: "/images/opinions/prigi-arisandi.jpg",
        excerpt: "\"Sejak kecil saya dekat dengan sungai… Sekarang sungai itu tercemar dan kita harus bergerak agar anak‑cucu kita tetap punya air bersih dan ekosistem sungai yang sehat.\"",
        date: "22 Februari 2019",
        },
        {
        id: 2,
        title: "\"Pencemaran Limbah Rumah Tangga Jadi Ancaman Utama Sungai Kota\" - Pandangan Akademisi",
        author: "Eddy Setiadi Soedjono",
        role: "Profesor Teknik Lingkungan, Institut Teknologi Sepuluh Nopember (ITS) Surabaya",
        thumbnail: "/images/opinions/eddysetiadi.jpg",
        excerpt: "\"Limbah detergen dan limbah domestik yang dibuang ke sungai menyebabkan busa, turunnya oksigen, dan potensi kematian biota akuatik. Teknologi dan regulasi harus jalan bersamaan.\"",
        date: "10 Agustus 2022",
        },
    ];

    // State untuk kategori yang aktif
    const [activeCategory, setActiveCategory] = useState<string>("all");

    // Fungsi untuk memfilter artikel berdasarkan kategori
    const getFilteredArticles = (articles: Article[], category: string): Article[] => {
        if (category === "all") {
        return articles;
        }
        return articles.filter(article => article.categories.includes(category));
    };

    // Artikel yang sudah difilter
    const filteredFeaturedArticles = getFilteredArticles(
        articles.filter(article => article.featured),
        activeCategory
    );
    
    const filteredRegularArticles = getFilteredArticles(
        articles.filter(article => !article.featured),
        activeCategory
    );

  return (
    <main className="flex flex-col min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Artikel & Berita</h1>
          <p className="text-xl max-w-3xl">
            Di halaman ini kami kumpulkan artikel-berita terkini dan laporan terkait kondisi sungai di Surabaya, 
            pencemaran, banjir, sampah plastik, mikroplastik, dan upaya restorasi yang sedang dilakukan.
          </p>
        </div>
      </section>
      
      {/* Filter Categories */}
      <section className="border-b border-gray-200 sticky top-0 bg-white z-30 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-1 overflow-x-auto whitespace-nowrap pb-3 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`px-4 py-2 rounded-full border ${
                  activeCategory === category.id 
                    ? "bg-green-500 text-white border-green-500" 
                    : "border-gray-200 text-gray-700 hover:bg-green-50 hover:border-green-300"
                } text-sm font-medium transition-colors`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Articles */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Sorotan Utama</h2>
          
          {filteredFeaturedArticles.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {filteredFeaturedArticles.map(article => (
                <div key={article.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                  <div className="relative h-52">
                    <Image 
                      src={article.thumbnail} 
                      alt={article.title} 
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {article.categories.map(categoryId => (
                        <span 
                          key={categoryId} 
                          className="text-xs py-1 px-2 bg-green-100 text-green-800 rounded-full"
                        >
                          {categories.find(c => c.id === categoryId)?.name}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-xl font-bold mb-2 line-clamp-2 hover:text-green-600">
                      <a href={article.sourceLink} target="_blank" rel="noopener noreferrer">
                        {article.title}
                      </a>
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {article.summary}
                    </p>
                    <div className="flex justify-between items-center text-sm text-gray-500">
                      <span>{article.date}</span>
                      <a 
                        href={article.sourceLink}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-green-600 hover:underline flex items-center"
                      >
                        {article.source}
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">Tidak ada artikel sorotan dalam kategori ini.</p>
            </div>
          )}
        </div>
      </section>
      
      {/* All Articles */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Artikel Terbaru</h2>
          
          {filteredRegularArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredRegularArticles.map(article => (
                <div key={article.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="relative h-48">
                    <Image 
                      src={article.thumbnail} 
                      alt={article.title} 
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {article.categories.map(categoryId => (
                        <span 
                          key={categoryId} 
                          className="text-xs py-1 px-2 bg-green-100 text-green-800 rounded-full"
                        >
                          {categories.find(c => c.id === categoryId)?.name}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-lg font-bold mb-2 line-clamp-2 hover:text-green-600">
                      <a href={article.sourceLink} target="_blank" rel="noopener noreferrer">
                        {article.title}
                      </a>
                    </h3>
                    <p className="text-gray-600 mb-3 text-sm line-clamp-2">
                      {article.summary}
                    </p>
                    <div className="flex justify-between items-center text-sm text-gray-500">
                      <span>{article.date}</span>
                      <a 
                        href={article.sourceLink}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-green-600 hover:underline flex items-center"
                      >
                        {article.source}
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">Tidak ada artikel dalam kategori ini.</p>
            </div>
          )}
        </div>
      </section>
      
      {/* Opinions/Interviews */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-2 text-gray-800">Opini & Wawancara</h2>
          <p className="text-gray-600 mb-8">Perspektif dari warga, ahli, dan aktivis lingkungan tentang kondisi dan masa depan sungai Surabaya</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {opinions.map(opinion => (
              <div key={opinion.id} className="bg-white p-6 rounded-xl shadow-md flex flex-col md:flex-row gap-6">
                <div className="w-full md:w-1/3">
                  <div className="relative h-40 md:h-full rounded-lg overflow-hidden">
                    <Image 
                      src={opinion.thumbnail} 
                      alt={opinion.author} 
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="w-full md:w-2/3">
                  <h3 className="text-xl font-bold mb-2">{opinion.title}</h3>
                  <p className="italic text-gray-600 mb-3">{opinion.excerpt}</p>
                  <div className="mt-auto">
                    <p className="font-semibold text-gray-800">{opinion.author}</p>
                    <p className="text-sm text-gray-600">{opinion.role}</p>
                    <p className="text-sm text-gray-500 mt-1">{opinion.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="py-12 bg-green-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Berikan Pendapat Anda</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Bantu kami mengumpulkan data tentang kondisi sungai di Surabaya melalui survei singkat.
            Setiap suara sangat berarti untuk mendukung kampanye restorasi sungai.
          </p>
          <div className="flex justify-center">
            <Link 
              href="/survey" 
              className="inline-block bg-white text-green-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition duration-300 shadow-md"
            >
              Ikuti Survei Sekarang
            </Link>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}