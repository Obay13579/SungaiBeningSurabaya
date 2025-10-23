import Header from "../component/Header";
import Footer from "../component/Footer";
import Link from 'next/link';
import Image from 'next/image';

interface KeyFact {
  icon: string;
  title: string;
  description: string;
  source: string;
  link: string;
}

interface HomePageSurveyResult {
  keyHighlights: {
    question: string;
    percentage: number;
    respondents: number;
  }[];
  detailedResults: {
    question: string;
    average: number;
    percentage: number;
    distribution: number[];
  }[];
  totalRespondents: number;
}

const surveyData: HomePageSurveyResult = {
  keyHighlights: [
    { question: "Seberapa terganggu dengan bau sungai?", percentage: 87, respondents: 3042 },
    { question: "Apakah melihat sampah di sungai setiap hari?", percentage: 74, respondents: 3042 },
    { question: "Menurut Anda, perlukah aksi segera?", percentage: 92, respondents: 3042 },
  ],
  detailedResults: [
    { question: "Seberapa sering Anda melihat sampah atau plastik di sungai?", average: 4.2, percentage: 74, distribution: [78, 287, 425, 1752, 500] },
    { question: "Seberapa terganggu dengan bau sungai?", average: 4.4, percentage: 87, distribution: [45, 143, 207, 1764, 883] },
    { question: "Seberapa besar Anda merasa warna air sungai terlihat buruk?", average: 4.1, percentage: 70, distribution: [112, 168, 632, 1407, 723] },
    { question: "Seberapa khawatir terhadap kesehatan karena kondisi sungai?", average: 4.0, percentage: 68, distribution: [141, 212, 620, 1350, 719] },
    { question: "Apakah sungai saat ini berpotensi menimbulkan banjir?", average: 3.8, percentage: 65, distribution: [168, 253, 643, 1401, 577] },
    { question: "Seberapa tertarik berpartisipasi dalam kegiatan restorasi?", average: 3.7, percentage: 60, distribution: [215, 282, 720, 1254, 571] },
    { question: "Seberapa cepat pemerintah menanggapi kondisi sungai?", average: 2.1, percentage: 15, distribution: [1060, 918, 610, 310, 144] },
    { question: "Seberapa besar mendukung program kampanye restorasi?", average: 4.6, percentage: 92, distribution: [57, 85, 101, 958, 1841] }
  ],
  totalRespondents: 3042
};

export default async function Home() {
    // Data fakta penting dengan referensi
  const keyFacts: KeyFact[] = [
    {
      icon: "📈",
      title: "BOD di Atas Ambang Batas",
      description: "Kadar BOD di sungai Surabaya rata-rata mencapai 4,186 mg/L, melebihi batas kelas I untuk air bersih.",
      source: "Diklat Kerja Pengawasan Kualitas Air",
      link: "https://www.diklatkerja.com/blog/krisis-air-bersih-di-surabaya-apa-kata-data-kualitas-sungai-surabaya"
    },
    {
      icon: "🐟",
      title: "Kematian Ikan Massal",
      description: "Kali Surabaya mengalami kematian ikan massal yang menjadi 'alarm' ekologi pada tahun 2022.",
      source: "The Jakarta Post",
      link: "https://www.thejakartapost.com/indonesia/2025/05/23/mass-fish-deaths-in-surabaya-river-raise-ecological-red-flag.html"
    },
    {
      icon: "🗑️",
      title: "Tumpukan Sampah Plastik",
      description: "Sungai di Jalan Wono Arum, Wonokusumo, dipenuhi sampah plastik dan menimbulkan bau tak sedap.",
      source: "Detik.com",
      link: "https://www.detik.com/jatim/berita/d-7512061/viral-sungai-di-wonokusumo-surabaya-dipenuhi-sampah"
    },
    {
      icon: "🔬",
      title: "Kontaminasi Mikroplastik",
      description: "Penelitian menemukan kontaminasi mikroplastik di sungai-sungai utama Surabaya yang dapat masuk ke rantai makanan.",
      source: "Betahita Environmental Study",
      link: "https://betahita.id/news/detail/10215/dua-muara-sungai-di-surabaya-terkontaminasi-mikroplastik.html?v=1719065450"
    },
  ];

  return (
    <main className="flex flex-col min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
          <Image 
            src="/images/polluted-river.jpg" 
            alt="Sungai Surabaya yang tercemar" 
            fill
            className="object-cover z-0"
            priority
          />
        </div>
        
        <div className="container mx-auto px-4 py-24 relative z-20">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold leading-tight mb-4">
              Bersihkan & Kembalikan Kehidupan Sungai Surabaya
            </h1>
            <p className="text-xl mb-8">
              Mari bersama-sama memulihkan sungai dan Daerah Aliran Sungai (DAS) di Surabaya 
              agar sehat, bersih, dan bebas bau.
            </p>
            <Link 
              href="/survey" 
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
            >
              Ikuti Survei Sekarang
            </Link>
          </div>
        </div>
      </section>
      
      {/* Latar Belakang & Mengapa Penting */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Sungai Surabaya Membutuhkan Perhatian Kita</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg mb-4">
                Sungai-sungai di Surabaya sejatinya adalah urat nadi kehidupan kota. Namun seiring 
                berkembangnya kota dan meningkatnya aktivitas industri, kondisi sungai-sungai ini 
                semakin memprihatinkan.
              </p>
              <p className="text-lg mb-4">
                Urbanisasi pesat dan pengelolaan limbah yang kurang optimal telah menyebabkan 
                penurunan kualitas air yang signifikan. Sungai yang dulunya menjadi sumber air 
                dan kehidupan kini berubah menjadi ancaman bagi ekosistem dan kesehatan masyarakat.
              </p>
              <p className="text-lg mb-4">
                Tantangan utama yang kita hadapi termasuk pembuangan limbah industri ilegal, 
                kurangnya infrastruktur pengelolaan sampah yang memadai, dan kesadaran masyarakat 
                yang masih perlu ditingkatkan. Mengembalikan kehidupan ke sungai-sungai Surabaya 
                membutuhkan aksi kolektif dari seluruh lapisan masyarakat.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg overflow-hidden h-64 relative">
                <Image 
                  src="/images/river-trash.jpg" 
                  alt="Sampah di sungai Surabaya" 
                  fill
                  className="object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden h-64 relative">
                <Image 
                  src="/images/river-pollution.jpg" 
                  alt="Pencemaran sungai Surabaya" 
                  fill
                  className="object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden h-64 relative">
                <Image 
                  src="/images/river-activity.jpg" 
                  alt="Aktivitas warga di pinggir sungai" 
                  fill
                  className="object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden h-64 relative">
                <Image 
                  src="/images/river-foam.jpg" 
                  alt="Busa di permukaan sungai" 
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Fakta Penting - SECTION BARU */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4 text-center">Fakta Mengkhawatirkan</h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Data dan penelitian menunjukkan bahwa kondisi sungai di Surabaya dalam keadaan kritis dan membutuhkan tindakan segera.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {keyFacts.map((fact: KeyFact, index: number) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{fact.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">{fact.title}</h3>
                <p className="text-gray-600 mb-4">{fact.description}</p>
                <div className="pt-2 border-t border-gray-100">
                  <a 
                    href={fact.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-green-600 hover:text-green-800 text-sm inline-flex items-center"
                  >
                    Sumber: {fact.source} 
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Survei - Dimodifikasi untuk menampilkan highlight */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-2 text-center">Apa Kata Masyarakat</h2>
          <p className="text-center text-gray-600 mb-10">
            Hasil survei dari {surveyData.totalRespondents} responden menunjukkan keresahan masyarakat terhadap kondisi sungai
          </p>
          
          {/* Highlight charts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {surveyData.keyHighlights.map((item, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-6">
                <div className="mb-4 flex justify-center">
                  <div className="relative w-40 h-40">
                    {/* Lingkaran luar sebagai background */}
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                      <circle 
                        cx="50" 
                        cy="50" 
                        r="40" 
                        fill="none" 
                        stroke="#eee" 
                        strokeWidth="8"
                      />
                      {/* Arc yang menunjukkan persentase */}
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#4ade80"
                        strokeWidth="8"
                        strokeDasharray={`${item.percentage * 2.51}, 251.2`}
                        strokeLinecap="round"
                        transform="rotate(-90 50 50)"
                      />
                      {/* Teks persentase di tengah */}
                      <text
                        x="50"
                        y="50"
                        dominantBaseline="middle"
                        textAnchor="middle"
                        fontSize="26"
                        fontWeight="bold"
                        fill="#4ade80"
                      >
                        {item.percentage}%
                      </text>
                    </svg>
                  </div>
                </div>
                <h3 className="text-center text-lg font-medium">{item.question}</h3>
                <p className="text-center text-gray-600 text-sm mt-2">
                  {item.percentage}% responden menjawab &quot;sangat&quot; atau &quot;ya&quot;
                </p>
              </div>
            ))}
          </div>

          <h3 className="text-2xl font-bold mb-6 text-center">Detail Hasil Survei</h3>

          <div className="bg-white rounded-xl shadow-md p-8 mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {surveyData.detailedResults.map((item, index) => (
                <div key={index} className="border border-gray-100 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                  <h4 className="text-lg font-semibold mb-3">{item.question}</h4>
                  <div className="flex justify-between text-sm mb-4">
                    <span className="bg-gray-100 rounded-full px-4 py-1">
                      Rata-rata: <span className="font-bold text-green-600">{item.average}</span>/5
                    </span>
                    <span className="bg-gray-100 rounded-full px-4 py-1">
                      <span className="font-bold text-green-600">{item.percentage}%</span> menjawab 4-5
                    </span>
                  </div>
                  
                  {/* Distribution bar chart - improved */}
                  <div className="flex items-end h-16 space-x-2 mt-5 mb-2">
                    {item.distribution.map((count, idx) => {
                      const percentage = surveyData.totalRespondents 
                        ? (count / surveyData.totalRespondents) * 100 
                        : 0;
                        
                      return (
                        <div key={idx} className="flex flex-col items-center flex-1">
                          <div 
                            className={`w-full rounded-t-md transition-all hover:opacity-80 ${
                              idx <= 1 ? 'bg-red-400' : 
                              idx === 2 ? 'bg-yellow-400' : 
                              'bg-green-500'
                            }`}
                            style={{ height: `${Math.max(15, percentage * 0.8)}%` }}
                          ></div>
                          <div className="text-xs mt-2 font-medium">{idx+1}</div>
                          <div className="text-xs text-gray-500 font-medium">{count}</div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-2 px-1">
                    <span>Sangat Tidak Setuju</span>
                    <span>Sangat Setuju</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-10 text-center">
            <p className="text-xl mb-6">
              <strong>Kesimpulan:</strong> Mayoritas warga setuju bahwa keadaan sungai saat ini memerlukan aksi segera.
            </p>
            <div className="space-x-4">
              <Link 
                href="/survey" 
                className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
              >
                Ikuti Survei
              </Link>
              <Link 
                href="/artikel" 
                className="inline-block bg-white border-2 border-green-600 hover:bg-gray-100 text-green-600 font-bold py-3 px-6 rounded-lg transition duration-300"
              >
                Baca Artikel
              </Link>
            </div>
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

      {/* TAMBAHAN: Solusi yang Diusulkan */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4 text-center">Solusi yang Kita Usulkan</h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Melalui kampanye ini, kita bertujuan mengumpulkan data, meningkatkan kesadaran, dan mendorong aksi nyata untuk memulihkan sungai-sungai di Surabaya.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 border border-gray-200 rounded-xl">
              <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6 mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-center mb-3">Edukasi Masyarakat</h3>
              <p className="text-gray-600 text-center">
                Meningkatkan kesadaran masyarakat tentang pentingnya menjaga kebersihan sungai dan dampaknya terhadap lingkungan.
              </p>
            </div>
            
            <div className="p-6 border border-gray-200 rounded-xl">
              <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6 mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-center mb-3">Kolaborasi Multi-Pihak</h3>
              <p className="text-gray-600 text-center">
                Menjalin kerja sama dengan pemerintah, komunitas, bisnis, dan akademisi untuk solusi komprehensif.
              </p>
            </div>
            
            <div className="p-6 border border-gray-200 rounded-xl">
              <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6 mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-center mb-3">Aksi Berkelanjutan</h3>
              <p className="text-gray-600 text-center">
                Mengembangkan sistem monitoring dan pengelolaan sungai yang berkelanjutan untuk dampak jangka panjang.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}