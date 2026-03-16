
import { Poppins, Roboto } from "next/font/google";
import Navbar from "@/components/Navbar";
import WhatsAppFAB from "@/components/WAFab";



export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    
      <body className="font-roboto text-slate-900 antialiased">
        <Navbar />
        <div className="pt-20"> {/* Tambahkan padding top agar konten tidak tertutup Navbar fixed */}
          {children}
          <WhatsAppFAB />
        </div>
      </body>
   
  );
}