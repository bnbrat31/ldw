"use client";

import settings from "@/data/settings.json";
import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { trackLead } from "@/lib/track";

export default function IntroSection() {
  const { brand } = settings;

  // Variasi animasi untuk container utama
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Memberikan jeda 0.2 detik antar elemen anak
      },
    },
  };

  // Variasi animasi untuk elemen individu
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };
  const handleIntroButton = () => {
  // Ambil nomor dari settings
  const waNumber = settings.brand.contact.whatsapp; 
  
  // Kirim tracking
  trackLead("Intro: Contact Us Clicked");

  // Redirect ke WhatsApp
  const message = encodeURIComponent("Hi Captain Ketut, I'm contacting you from the website.");
  window.open(`https://wa.me/${waNumber}?text=${message}`, "_blank");
};

  return (
    <section className="relative bg-white pt-24 pb-28 px-6 overflow-hidden">
      {/* SHAPE DIVIDER (WAVES) */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] rotate-180">
        <svg
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          className="relative block w-full h-[60px] fill-blue-500/10" // Opacity dikurangi agar lebih elegan
        >
          <path d="M421.9,6.5c22.6-2.5,51.5,0.4,75.5,5.3c23.6,4.9,70.9,23.5,100.5,35.7c75.8,32.2,133.7,44.5,192.6,49.7
          c23.6,2.1,48.7,3.5,103.4-2.5c54.7-6,106.2-25.6,106.2-25.6V0H0v30.3c0,0,72,32.6,158.4,30.5c39.2-0.7,92.8-6.7,134-22.4
          c21.2-8.1,52.2-18.2,79.7-24.2C399.3,7.9,411.6,7.5,421.9,6.5z"></path>
        </svg>
      </div>

      <motion.div
        className="max-w-5xl mx-auto flex flex-col items-center text-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* HEADING */}
        <motion.h2
          variants={itemVariants}
          className="font-poppins text-2xl md:text-5xl font-bold text-slate-900 leading-tight mb-8 tracking-tight"
        >
          {settings.intro.title}{" "}
          <span className="text-blue-500 drop-shadow-sm">IDR 100K</span>
        </motion.h2>

        {/* SPACER */}
        <motion.div
          variants={itemVariants}
          className="h-1.5 w-24 bg-gradient-to-r from-orange-400 to-orange-600 mb-10 rounded-full"
        ></motion.div>

        {/* TEXT CONTENT */}
        <motion.div
          variants={itemVariants}
          className="font-roboto text-slate-600 text-base md:text-xl max-w-3xl space-y-4 mb-12 leading-relaxed"
        >
          <p className="opacity-90">{settings.intro.description}</p>
        </motion.div>

        {/* BOOK NOW BUTTON */}
        <motion.div variants={itemVariants}>
          <button
            onClick={handleIntroButton}
            className="group flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-poppins font-bold py-4.5 px-14 rounded-2xl transition-all shadow-xl shadow-orange-200 active:scale-95"
          >
            <MessageCircle className="w-6 h-6 group-hover:rotate-12 transition-transform" />
            <span className="text-lg">Book Now</span>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}