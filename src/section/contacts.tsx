import contactData from "@/data/settings.json";
import { Phone, Mail, MapPin, Facebook, Twitter, Youtube, Scissors as Pinterest, Send } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-24 pb-12 px-2 md:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* KOLOM KIRI: INFO KONTAK */}
          <div className="space-y-12">
            <div>
              <h2 className="font-poppins text-4xl font-bold mb-4 tracking-tight">
                Get in Touch <span className="text-orange-500">.</span>
              </h2>
              <p className="text-slate-400 font-roboto max-w-md italic">
                Ready for an unforgettable sunrise? Reach out to us directly or visit our base at Lovina Beach.
              </p>
            </div>

            <div className="space-y-8">
              {/* Profile Captain */}
              <div className="flex items-center gap-4">
                
                <div>
                    <Image 
                      src={contactData.contact.captainImage} 
                      alt={contactData.contact.captainName}
                      width={300}
                      height={300} />
                  <h3 className="font-poppins text-xl font-bold">{contactData.contact.captainName}</h3>
                  <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest">Main Coordinator</p>
                </div>
              </div>

              {/* List Detail */}
              <div className="space-y-6 font-roboto">
                <div className="flex gap-4 group">
                  <div className="p-3 bg-slate-800 rounded-xl group-hover:bg-orange-500 transition-colors">
                    <MapPin size={20} className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-xs text-slate-500 uppercase font-bold mb-1">Address</h4>
                    <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
                      {contactData.contact.address}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 group">
                  <div className="p-3 bg-slate-800 rounded-xl group-hover:bg-blue-500 transition-colors">
                    <Phone size={20} className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-xs text-slate-500 uppercase font-bold mb-1">Call Us</h4>
                    <p className="text-slate-300 text-lg font-bold">{contactData.contact.phone}</p>
                  </div>
                </div>

                <div className="flex gap-4 group">
                  <div className="p-3 bg-slate-800 rounded-xl group-hover:bg-blue-500 transition-colors">
                    <Mail size={20} className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-xs text-slate-500 uppercase font-bold mb-1">Email Support</h4>
                    <p className="text-slate-300 text-sm">{contactData.contact.email}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* SOCIAL MEDIA */}
            <div className="flex gap-4">
              {[
                { icon: <Facebook size={20} />, link: contactData.contact.socials.facebook },
                { icon: <Twitter size={20} />, link: contactData.contact.socials.twitter },
                { icon: <Youtube size={20} />, link: contactData.contact.socials.youtube },
                { icon: <Pinterest size={20} />, link: contactData.contact.socials.pinterest },
              ].map((soc, i) => (
                <a key={i} href={soc.link} className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center hover:bg-orange-500 hover:-translate-y-1 transition-all duration-300">
                  {soc.icon}
                </a>
              ))}
            </div>
          </div>

          {/* KOLOM KANAN: GOOGLE MAPS */}
          <div className="relative h-[500px] lg:h-full min-h-[450px] rounded-[2rem] overflow-hidden border-8 border-slate-800 shadow-2xl">
            <iframe 
              src={contactData.contact.mapUrl}
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale-[0.2] contrast-[1.1] brightness-[0.9]"
            ></iframe>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-24 pt-8 border-t border-slate-800 flex flex-col md:row justify-between items-center gap-4">
          <p className="text-slate-500 text-xs font-roboto">
            © 2026 {contactData.contact.captainName}. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-slate-500 text-xs font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}