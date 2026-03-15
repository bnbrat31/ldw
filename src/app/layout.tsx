
import { Poppins, Roboto } from "next/font/google";
import Navbar from "@/components/Navbar";
import WhatsAppFAB from "@/components/WAFab";
import "./globals.css";


const poppins = Poppins({ 
  subsets: ["latin"], 
  weight: ["400", "600", "700"], 
  variable: "--font-poppins" 
});

const roboto = Roboto({ 
  subsets: ["latin"], 
  weight: ["400", "500"], 
  variable: "--font-roboto" 
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${poppins.variable} ${roboto.variable}`}>
      <body className="font-roboto text-slate-900 antialiased">
        <Navbar />
        <div className="pt-20"> {/* Tambahkan padding top agar konten tidak tertutup Navbar fixed */}
          {children}
          <WhatsAppFAB />
        </div>
      </body>
    </html>
  );
}