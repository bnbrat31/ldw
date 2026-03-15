"use client";

import testimonialsData from "@/data/testimonials.json";
import { Star, Quote } from "lucide-react";
import { motion, Variants } from "framer-motion";

export default function Testimonials() {
  // Animasi untuk container bento grid
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15, // Memberikan efek kemunculan beruntun
      },
    },
  };

  // Animasi untuk kartu individu
  const cardVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    },
  };

  return (
    <section className="py-24 bg-slate-50 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-poppins text-3xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
            What They Say About Us
          </h2>
          <p className="font-roboto text-slate-500 max-w-2xl mx-auto text-base md:text-lg">
            Real experiences from travelers around the world who explored the North Bali sea with our team.
          </p>
          <div className="w-20 h-1.5 bg-orange-500 mx-auto mt-6 rounded-full"></div>
        </motion.div>

        {/* MASONRY / BENTO GRID */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          {testimonialsData.testimonials.map((item, index) => (
            <motion.div 
              key={index} 
              variants={cardVariants}
              className="break-inside-avoid bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-2xl hover:border-blue-100 transition-all duration-500 group relative"
            >
              {/* RATING & QUOTE ICON */}
              <div className="flex justify-between items-start mb-6">
                <div className="flex gap-1">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-orange-400 text-orange-400" />
                  ))}
                </div>
                <Quote className="text-slate-100 group-hover:text-blue-200 transition-colors" size={40} />
              </div>

              {/* REVIEW TEXT */}
              <p className="font-roboto text-sm md:text-lg text-slate-700 leading-relaxed mb-8 italic">
                "{item.text}"
              </p>

              {/* USER INFO */}
              <div className="flex items-center gap-4 border-t pt-6 border-slate-50">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-poppins font-bold text-slate-900 leading-none mb-1">
                    {item.name}
                  </h4>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                      {item.origin}
                    </span>
                    <span className="text-[10px] text-slate-400 font-roboto">
                      {item.date}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* GOOGLE TRUST BADGE */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 flex flex-col items-center justify-center gap-4 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
        >
          <p className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-[0.2em]">Verified on Google Maps Reviews</p>
          <div className="flex items-center gap-6">
            <div className="flex gap-1 text-orange-400">
               {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
            </div>
            <div className="h-4 w-[1px] bg-slate-300"></div>
            <span className="font-poppins font-bold text-slate-900">4.9 / 5.0</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}