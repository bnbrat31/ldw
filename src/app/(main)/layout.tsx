
import { Poppins, Roboto } from "next/font/google";
import Navbar from "@/components/Navbar";
import WhatsAppFAB from "@/components/WAFab";
import ProgressBarProvider from "@/components/ProgressBarProvider";
import { Suspense } from "react";



export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    
      <body className="font-roboto text-slate-900 antialiased">
        <Suspense fallback={null}>
        <ProgressBarProvider />
        </Suspense>
        <Navbar />
        <div className="pt-20"> {/* Tambahkan padding top agar konten tidak tertutup Navbar fixed */}
          {children}
          <WhatsAppFAB />
        </div>
        <style dangerouslySetInnerHTML={{ __html: `
          #nprogress .bar { 
            background: #f97316 !important; 
            height: 3px !important; 
          }
          #nprogress .peg { 
            box-shadow: 0 0 10px #f97316, 0 0 5px #f97316 !important; 
          }
        `}} />
      </body>
   
  );
}