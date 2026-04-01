"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Footer from "@/section/contacts";
import { motion, AnimatePresence } from "framer-motion";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function GalleryGrid() {
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(-1); // State untuk mengontrol Lightbox (-1 = tutup)

  useEffect(() => {
    fetch("/api/gallery")
      .then((res) => res.json())
      .then((data) => {
        setImages(Array.isArray(data) ? data : []);
        setLoading(false);
      });
  }, []);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "name": "Lovina Dolphin Watching Gallery",
    "description": "Koleksi foto eksklusif tur lumba-lumba di Lovina, Bali.",
    "publisher": { "@type": "Organization", "name": "Lovina Dolphin Watching" },
    "image": images.map(img => img.url)
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-20">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        className="rounded-full h-12 w-12 border-b-2 border-orange-500 mb-4"
      />
      <p className="text-slate-500 font-medium animate-pulse">Memuat momen indah...</p>
    </div>
  );

  return (
    <div className="overflow-hidden">
      <section className="max-w-7xl mx-auto px-4 py-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Header dengan Motion */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 font-poppins">
            Our <span className="text-orange-500">Memories</span>
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Come as a guest, leave with unforgettable memories.
          </p>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="h-1 bg-orange-500 mx-auto mt-6 rounded-full"
          />
        </motion.div>

        {/* Grid Galeri dengan Staggered Animation */}
        {images.length > 0 ? (
          <>
            <motion.div 
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1 }
                }
              }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
            >
              {images.map((img: any, i: number) => (
                <motion.div
                  key={img.id}
                  variants={{
                    hidden: { opacity: 0, scale: 0.9 },
                    show: { opacity: 1, scale: 1 }
                  }}
                  whileHover={{ y: -5 }}
                  onClick={() => setIndex(i)} // Buka Lightbox pada index ini
                  className="group relative aspect-square overflow-hidden rounded-2xl shadow-md cursor-pointer bg-slate-100"
                >
                  <Image
                    src={img.url}
                    alt="Lovina Dolphin Watching Experience"
                    fill
                    priority={i < 4}
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white text-xs md:text-sm font-medium border border-white/40 px-4 py-2 rounded-full backdrop-blur-sm">
                      View Full
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Komponen Lightbox */}
            <Lightbox
              index={index}
              open={index >= 0}
              close={() => setIndex(-1)}
              slides={images.map(img => ({ src: img.url }))}
              // Menghapus animasi default yang berat di mobile agar lebih smooth
              animation={{ fade: 300 }}
            />
          </>
        ) : (
          <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
            <p className="text-slate-400">Belum ada foto di galeri saat ini.</p>
          </div>
        )}
      </section>
      
      <Footer />
    </div>
  );
}