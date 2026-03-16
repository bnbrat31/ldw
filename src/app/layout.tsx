
import { Poppins, Roboto } from "next/font/google";
import { Metadata } from "next";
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
export const metadata: Metadata = {
  title: "Lovina Dolphin Watching | Sunrise Tour with Captain Ketut",
  description: "Saksikan keajaiban lumba-lumba di Lovina dengan Kapten Ketut. Tur matahari terbit privat, snorkeling, dan pengalaman terbaik di Bali Utara.",
  keywords: ["Dolphin Watching Lovina", "Lovina Tour Bali", "Captain Ketut", "Snorkeling Lovina"],
  openGraph: {
    title: "Lovina Dolphin Watching | Captain Ketut",
    description: "Pengalaman melihat lumba-lumba terbaik di Lovina, Bali.",
    url: 'https://lovinadolphinwatching.com',
    siteName: 'Lovina Dolphin Watching',
    images: [
      {
        url: 'https://res.cloudinary.com/dv7z1c2xj/image/upload/v1773589366/Lovina-Dolphin_jjlu3b.png',
        width: 1200,
        height: 630,
        alt: 'Dolphin Watching Lovina Sunrise',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${poppins.variable} ${roboto.variable}`}>
      <body className="font-roboto text-slate-900 antialiased">
    
        <div className=""> {/* Tambahkan padding top agar konten tidak tertutup Navbar fixed */}
          {children}
         
        </div>
      </body>
    </html>
  );
}