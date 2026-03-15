
import Contacts from "@/section/contacts";
import Features from "@/section/Features";

import Overview from "@/section/Overview";  
import Testimonials from "@/section/Testimonial";
import { Contact } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
     
      <Features />
      <Testimonials />
      <Overview />
      <Contacts />
    </div>
  );
}

