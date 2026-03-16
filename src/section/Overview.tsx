import Image from "next/image";
import overviewData from "@/data/settings.json";
import { Clock, CalendarDays, Info } from "lucide-react";

export default function Overview() {
  return (
    <section className="py-24 bg-slate-50 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* SISI KIRI: IMAGE DENGAN AKSEN DEKORATIF */}
          <div className="w-full lg:w-1/2 relative">
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-orange-400/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-400/20 rounded-full blur-3xl"></div>
            
            <div className="relative rounded-3xl overflow-hidden shadow-2xl transform lg:-rotate-2 hover:rotate-0 transition-transform duration-500">
              {/* Gunakan placeholder jika gambar belum ada */}
              <div className="aspect-[4/3] bg-blue-500 flex items-center justify-center text-white">
                <Image 
                  src={overviewData.overview.image} 
                  alt="Dolphin Overview" 
                  className="object-cover w-full h-full"
                  width={600}
                  height={650}
                   />
              </div>
            </div>
          
           
          </div>

          {/* SISI KANAN: KONTEN TEKS */}
          <div className="w-full lg:w-1/2">
            <h2 className="font-poppins text-3xl md:text-4xl font-bold text-slate-900 mb-8 flex items-center gap-4">
              
              {overviewData.overview.title}
            </h2>

            <div className="space-y-6">
              <p className="font-roboto text-slate-600 text-lg leading-relaxed italic">
                "{overviewData.overview.description}"
              </p>

              {/* CARD INFO UNTUK HIGHLIGHT DATA */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
                <div className="bg-white p-5 rounded-2xl border-b-4 border-blue-400 shadow-sm flex items-start gap-4">
                  <div className="p-3 bg-blue-50 rounded-xl text-blue-500">
                    <CalendarDays size={24} />
                  </div>
                  <div>
                    <h4 className="font-poppins font-bold text-slate-900 text-sm">Best Months</h4>
                    <p className="font-roboto text-slate-600 text-sm">{overviewData.overview.bestTime}</p>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border-b-4 border-orange-400 shadow-sm flex items-start gap-4">
                  <div className="p-3 bg-orange-50 rounded-xl text-orange-500">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-poppins font-bold text-slate-900 text-sm">Departure</h4>
                    <p className="font-roboto text-slate-600 text-sm">06:00 AM SHARP</p>
                  </div>
                </div>
              </div>

              {/* ALERT BOX UNTUK BMKG NOTE */}
              <div className="mt-8 flex items-center gap-3 bg-slate-200/50 p-4 rounded-xl border-l-4 border-slate-400">
                <Info size={20} className="text-slate-600 shrink-0" />
                <p className="font-roboto text-xs text-slate-500 uppercase tracking-wider font-semibold italic">
                  Note: {overviewData.overview.note}
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}