import termsData from "@/data/terms.json";
import settings from "@/data/settings.json";
import { ClipboardCheck, MapPin, Receipt, Wallet, Send } from "lucide-react";

export default function Terms() {
  const { brand } = settings;
  const { bank } = termsData.payment;

  // Icon mapping untuk langkah-langkah
  const stepIcons = [
    <Send key="1" className="text-orange-500" />,
    <MapPin key="2" className="text-blue-500" />,
    <ClipboardCheck key="3" className="text-orange-500" />
  ];

  return (
    <section id="terms" className="relative py-24 bg-white overflow-hidden">
      {/* ASYMMETRICAL TRIANGLE DIVIDER (Bottom) */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-0">
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="relative block w-full h-[80px] fill-slate-50">
          <path d="M738,99l262-93V0H0v5.6L738,99z"></path>
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          {/* SISI KIRI: TERMS & STEPS (2/3 Kolom) */}
          <div className="lg:col-span-2">
            <h2 className="font-poppins text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <Receipt className="text-blue-500" />
              {termsData.title}
            </h2>
            
            <div className="space-y-6">
              {termsData.steps.map((step, index) => (
                <div key={index} className="flex gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition-colors">
                  <div className="shrink-0 w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center font-bold">
                    {stepIcons[index]}
                  </div>
                  <p className="font-roboto text-slate-700 leading-relaxed">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* SISI KANAN: PAYMENT INFO (1/3 Kolom) */}
          <div className="flex flex-col gap-6">
            <div className="bg-blue-500 rounded-3xl p-8 text-white shadow-xl shadow-blue-200 relative overflow-hidden">
              <Wallet className="absolute -right-4 -bottom-4 w-32 h-32 text-white/10 rotate-12" />
              
              <h3 className="font-poppins text-xl font-bold mb-6 flex items-center gap-2">
                Our Bank Account
              </h3>
              
              <div className="space-y-4 font-roboto relative z-10">
                <div>
                  <p className="text-blue-100 text-xs uppercase tracking-widest font-bold">Bank Name</p>
                  <p className="text-lg font-semibold">{bank.name}</p>
                </div>
                <div>
                  <p className="text-blue-100 text-xs uppercase tracking-widest font-bold">Account Holder</p>
                  <p className="text-lg font-semibold">{bank.accountName}</p>
                </div>
                <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/20">
                  <p className="text-blue-100 text-xs uppercase tracking-widest font-bold mb-1">Account Number</p>
                  <p className="text-xl font-mono font-bold tracking-wider leading-none">
                    {bank.accountNo}
                  </p>
                </div>
              </div>
            </div>

            {/* WISE PAYMENT BUTTON */}
            <a 
              href={termsData.payment.wiseLink}
              className="group flex items-center justify-between bg-slate-900 text-white p-6 rounded-3xl hover:bg-slate-800 transition-all shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="p-2 bg-white/10 rounded-lg group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24">
                    <path d="M9.871 24h3.11L23.127 0H3.694l3.748 6.291-6.571 6.283h11.361l1.068-2.517H7.03l3.792-3.783L8.61 2.516h10.337z"/>
                  </svg>
                </div>
                <div>
                  <p className="font-poppins font-bold">Wise Transfer</p>
                  <p className="text-xs text-slate-400 font-roboto">Global Payment</p>
                </div>
              </div>
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-blue-500 transition-colors">
                →
              </div>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}