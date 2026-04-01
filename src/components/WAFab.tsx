"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import settings from "@/data/settings.json";
import { trackLead } from "@/lib/track";

export default function WhatsAppFAB() {
  const handleWhatsAppClick = () => {
  // Ambil nomor dari settings
  const waNumber = settings.brand.contact.whatsapp; 
  
  // Kirim tracking
  trackLead("FAB: Floating Button Clicked");

  // Redirect ke WhatsApp
  const message = encodeURIComponent("Hi Captain Ketut, I'm contacting you from the website.");
  window.open(`https://wa.me/${waNumber}?text=${message}`, "_blank");
};
  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-4">
      {/* Tooltip Label (Opsional) */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
        className="bg-white px-4 py-2 rounded-xl shadow-xl border border-slate-100 hidden md:block"
      >
        <p className="text-slate-700 font-roboto text-sm font-bold">
          Chat with Captain Ketut
        </p>
      </motion.div>

      {/* Main Button */}
      <motion.button
        onClick={handleWhatsAppClick}
        
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="relative group"
      >
        {/* Pulse Effect Animation */}
        <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-25 group-hover:opacity-0 transition-opacity"></span>
        
        <div className="relative bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center transition-colors group-hover:bg-[#20ba5a]">
          <MessageCircle size={30} fill="currentColor" />
        </div>

        {/* Notif Badge Kecil */}
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-5 w-5 bg-orange-500 border-2 border-white"></span>
        </span>
      </motion.button>
    </div>
  );
}