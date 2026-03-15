
import IntroSection from "@/section/Intro";
import Features from "@/section/Features";
import PackagesSection from "@/section/Packages";
import Overview from "@/section/Overview";
import Terms from "@/section/Terms";
import Testimonials from "@/section/Testimonial";
import Contacts from "@/section/contacts";

import HeroSection from "@/section/Hero";



export default function Home() {
  
  

  return (
    <div className="min-h-screen flex flex-col">
     
      
      <HeroSection />

      <IntroSection />
      <Features />
      <PackagesSection />
      <Overview />
      <Terms />
      <Testimonials />
      <Contacts />
    
      
      
    </div>
  );
}