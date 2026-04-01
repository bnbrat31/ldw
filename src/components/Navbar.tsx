"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, MessageCircle } from "lucide-react";
import settings from "@/data/settings.json";
import Image from "next/image";
import { trackLead } from "@/lib/track";


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { brand } = settings;

 const handleNavbarContact = () => {
  // Ambil nomor dari settings
  const waNumber = settings.brand.contact.whatsapp; 
  
  // Kirim tracking
  trackLead("Navbar: Contact Us Clicked");

  // Redirect ke WhatsApp
  const message = encodeURIComponent("Hi Captain Ketut, I'm contacting you from the website.");
  window.open(`https://wa.me/${waNumber}?text=${message}`, "_blank");
};

  return (
    <nav className="fixed w-full z-50 bg-white backdrop-blur-md shadow-sm border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* LOGO & BRAND */}
          <div className="flex items-center gap-2">
            {/* Ganti dengan <img src={brand.logo} /> jika file sudah ada */}
            <div className="w-20 h-20  rounded-full flex items-center justify-center">
               <Image 
                 src={brand.logo} 
                 alt={`${brand.name} Logo`} 
                 width={100} 
                 height={100} 
                 className="object-contain"
                 priority
                  />
            </div>
            <span className="font-poppins  text-slate-900 text-lg md:text-xl tracking-tight">
              {brand.name}
            </span>
          </div>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="font-roboto text-slate-600 hover:text-blue-500 transition">Home</Link>
            <Link href="/about" className="font-roboto text-slate-600 hover:text-blue-500 transition">About</Link>
            <Link href="/packages" className="font-roboto text-slate-600 hover:text-blue-500 transition">Packages</Link>
            <Link href="/gallery" className="font-roboto text-slate-600 hover:text-blue-500 transition">Gallery</Link>
            
            <button
              onClick={handleNavbarContact}
              className="font-poppins bg-blue-500 hover:bg-blue-600 text-white px-5 py-2.5 rounded-full flex items-center gap-2 transition shadow-md" 
            >
              <MessageCircle size={18} />
              <span>Contact</span>
            </button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-900 hover:text-blue-500 transition"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE OVERLAY MENU */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <Link 
              href="/" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-4 text-base font-medium text-slate-900 border-b border-slate-50"
            >
              Home
            </Link>
            <Link 
              href="#packages" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-4 text-base font-medium text-slate-900 border-b border-slate-50"
            >
              Packages
            </Link>
            <Link 
              href="#about" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-4 text-base font-medium text-slate-900 border-b border-slate-50"
            >
              About
            </Link>
            <a 
              href={`https://wa.me/${brand.contact.whatsapp}`}
              className="mt-4 w-full font-poppins bg-orange-500 text-white px-4 py-4 rounded-xl flex items-center justify-center gap-2"
            >
              <MessageCircle size={20} />
              Chat via WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}