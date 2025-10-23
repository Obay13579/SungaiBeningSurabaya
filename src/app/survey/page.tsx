"use client";

import { useEffect } from 'react';
import Header from "../../component/Header";
import Footer from "../../component/Footer";

export default function SurveyPage() {
  // Menyesuaikan tinggi iframe berdasarkan ukuran layar
  useEffect(() => {
    function adjustIframeHeight() {
      const iframe = document.getElementById('survey-form') as HTMLIFrameElement;
      if (iframe) {
        const windowHeight = window.innerHeight;
        iframe.style.height = `${windowHeight - 200}px`; // Kurangi header dan footer
      }
    }
    
    window.addEventListener('resize', adjustIframeHeight);
    adjustIframeHeight();
    
    return () => window.removeEventListener('resize', adjustIframeHeight);
  }, []);

  return (
    <main className="flex flex-col min-h-screen">
      <Header />
      
      <section className="flex-grow py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-6 text-center">Survei Kondisi Sungai Surabaya</h1>
          <p className="text-center mb-8 max-w-2xl mx-auto">
            Pendapat Anda sangat berarti untuk membantu kami memahami kondisi dan 
            masalah sungai di Surabaya. Silakan isi survei di bawah ini.
          </p>
          
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            {/* Ganti URL ini dengan URL Google Form Anda */}
            <iframe
              id="survey-form"
              src="https://docs.google.com/forms/d/e/1FAIpQLSc8pOIAo-nCUg1WNbqHd4LNUKk4tb7y3PxB9INjk88txJUd6g/viewform?usp=header"
              width="100%"
              height="800px"
              frameBorder="0"
              marginHeight={0}
              marginWidth={0}
              title="Survei Kondisi Sungai Surabaya"
            >
              Memuat...
            </iframe>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}