"use client";

import Image from "next/image";
import settings from "@/data/settings.json";
import { trackLead } from "@/lib/track";

export default function HeroSection() {
  const { hero, } = settings.homepage;
  const { brand } = settings;

  const handleHerButton = () => {
  // Ambil nomor dari settings
  const waNumber = settings.brand.contact.whatsapp; 
  
  // Kirim tracking
  trackLead("Hero: Hero CTA Clicked");

  // Redirect ke WhatsApp
  const message = encodeURIComponent("Hi Captain Ketut, I'm contacting you from the website.");
  window.open(`https://wa.me/${waNumber}?text=${message}`, "_blank");
};

  return (


<section className="relative h-[90vh] min-h-[600px] flex flex-col items-center justify-center text-white px-6 overflow-hidden">
  
  {/* BACKGROUND IMAGE DENGAN DUAL OVERLAY */}
  <div className="absolute inset-0 z-0">
    <Image 
      src={hero.bg_image} 
      alt="Lovina Dolphin Sunrise" 
      className="w-full h-full object-cover scale-105" // Sedikit scale agar feel-nya lebih luas
      fill 
      priority // Load gambar ini paling pertama
    />
    
    {/* Overlay 1: Dark Tint agar teks kontras */}
    <div className="absolute inset-0 bg-slate-900/40 z-[1]" />
    
    {/* Overlay 2: Gradient Mewah dari bawah ke atas */}
    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/20 z-[2]" />
  </div>

  {/* CONTENT */}
  <div className="relative z-10 text-center max-w-5xl px-4">
    <h1 className="font-poppins text-3xl sm:text-5xl md:text-7xl font-bold mb-6 leading-[1.1] tracking-tight drop-shadow-2xl">
      {hero.title}
    </h1>
    
    <p className="font-roboto text-base sm:text-lg md:text-2xl mb-10 text-blue-50/90 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
      {hero.subtitle}
    </p>
    
    <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
      <button 
        onClick={handleHerButton}
        
        className="w-full sm:w-auto font-poppins bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-10 rounded-full transition-all shadow-xl shadow-orange-900/20 transform hover:-translate-y-1 active:scale-95 text-center"
      >
        {hero.cta_text}
      </button>
      
      {/* Tombol Sekunder yang Transparan (Luxury Touch) */}
      <button className="w-full sm:w-auto font-poppins border-2 border-white/60 hover:border-white hover:bg-white/10 text-white font-bold py-4 px-10 rounded-full transition-all backdrop-blur-sm">
        Explore Gallery
      </button>
    </div>
  </div>

  {/* SCROLL INDICATOR (Opsional - Memberikan kesan premium) */}
  <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 hidden md:block opacity-50">
    <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent animate-pulse" />
  </div>
</section> )}