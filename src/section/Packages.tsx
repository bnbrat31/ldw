"use client";

import { useState } from "react";
import Image from "next/image";
import settings from "@/data/settings.json";
import packages from "@/data/packages.json";
import { motion, Variants } from "framer-motion"; // Import motion dan Variants

// Import Swiper components & modules
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { ChevronLeft, ChevronRight, ZoomIn, Clock, CheckCircle2 } from "lucide-react";

// Import Lightbox
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Packages() {
  const [open, setOpen] = useState(false);
  const [slides, setSlides] = useState<{ src: string }[]>([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(false);

  const openLightbox = (images: string[], idx: number) => {
    setSlides(images.map((img) => ({ src: img })));
    setIndex(idx);
    setOpen(true);
  };

  // Definisi Animasi Framer Motion
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const handleBooking = async (pkgTitle: string) => {
    setLoading(true);

    // 1. Kirim Notifikasi Email (Tanpa menunggu respon agar cepat)
    fetch("/api/admin/notify-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        pkgTitle: pkgTitle,
        timestamp: new Date().toISOString(),
      }),
    }).catch((err) => console.error("Email notification failed", err));

    // 2. Jeda sangat singkat agar user merasa ada proses, lalu buka WA
    setTimeout(() => {
      const waNumber = settings.brand.contact.whatsapp;
      const message = encodeURIComponent(
        `Hi Captain Ketut, I'm interested in the ${pkgTitle} package.`
      );
      window.open(`https://wa.me/${waNumber}?text=${message}`, "_blank");
      setLoading(false);
    }, 600); // 0.6 detik
  };

  return (
    <section className="py-10 md:py-24 bg-white px-4 md:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-poppins text-3xl md:text-5xl font-bold text-orange-600 mb-4 tracking-tight">
            Our Tour Packages
          </h2>
          <div className="w-24 h-1.5 bg-orange-500 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {packages.map((pkg) => (
            <motion.div 
              key={pkg.id} 
              variants={cardVariants}
              className="bg-white rounded-2xl md:rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col group"
            >
              {/* IMAGE SLIDER SECTION */}
              <div className="h-64 md:h-72 relative overflow-hidden">
                <Swiper
                  modules={[Navigation, Pagination]}
                  navigation={{
                    nextEl: `.next-${pkg.id}`,
                    prevEl: `.prev-${pkg.id}`,
                  }}
                  pagination={{ clickable: true, dynamicBullets: true }}
                  loop={true}
                  className="h-full w-full"
                >
                  {pkg.images.map((img, idx) => (
                    <SwiperSlide key={idx} className="relative group/slide cursor-pointer">
                      <Image
                        src={img}
                        alt={`${pkg.title} ${idx + 1}`}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        onClick={() => openLightbox(pkg.images, idx)}
                      />
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/slide:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                        <div className="bg-white/20 backdrop-blur-md p-3 rounded-full border border-white/40">
                          <ZoomIn className="text-white" size={24} />
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>

                <button className={`prev-${pkg.id} absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/10 hover:bg-white text-white hover:text-slate-900 rounded-full flex items-center justify-center backdrop-blur-md border border-white/20 opacity-0 group-hover:opacity-100 transition-all`}>
                  <ChevronLeft size={20} />
                </button>
                <button className={`next-${pkg.id} absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/10 hover:bg-white text-white hover:text-slate-900 rounded-full flex items-center justify-center backdrop-blur-md border border-white/20 opacity-0 group-hover:opacity-100 transition-all`}>
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* CONTENT SECTION */}
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center gap-2 mb-3 text-orange-600 font-bold text-[8pt] md:text-xs uppercase tracking-widest">
                  <Clock size={14} />
                  <span>Duration: {pkg.duration}</span>
                </div>

                <h3 className="font-poppins text-xl md:text-2xl font-bold text-slate-900 mb-6 leading-tight">
                  {pkg.title}
                </h3>
                
                <div className="space-y-4 mb-8 flex-grow">
                  <div className="flex justify-between items-end border-b border-slate-100 pb-3">
                    <span className="text-slate-400 font-roboto text-xs md:text-sm uppercase tracking-wider">Sharing Boat</span>
                    <span className="font-poppins font-bold text-blue-600 text-lg md:text-xl">
                      Rp {pkg.sharingPrice.toLocaleString('id-ID')}
                    </span>
                  </div>
                  <div className="flex justify-between items-end border-b border-slate-100 pb-3">
                    <span className="text-slate-400 font-roboto text-xs md:text-sm uppercase tracking-wider">Private Boat</span>
                    <span className="font-poppins font-bold text-blue-600 text-lg md:text-xl">
                      Rp {pkg.privatePrice.toLocaleString('id-ID')}
                    </span>
                  </div>
                  
                  <div className="pt-4">
                    <p className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                      <CheckCircle2 size={16} className="text-green-500" />
                      What's Included:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {pkg.included.map((item, i) => (
                        <span key={i} className="text-[11px] font-bold bg-slate-100 text-slate-600 px-3 py-1 rounded-full uppercase">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <button
      onClick={() => handleBooking(pkg.title)}
      disabled={loading}
      className={`
        w-full text-center font-poppins font-bold py-5 rounded-2xl transition-all shadow-xl shadow-slate-200 active:scale-[0.98]
        ${loading 
          ? "bg-slate-400 cursor-not-allowed" 
          : "bg-orange-500 hover:bg-orange-600 text-white"}
      `}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-2">
          <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          Processing...
        </span>
      ) : (
        "Book Now"
      )}
    </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={index}
        slides={slides}
        styles={{ container: { backgroundColor: "rgba(15, 23, 42, 0.98)" } }}
      />
    </section>
  );
}