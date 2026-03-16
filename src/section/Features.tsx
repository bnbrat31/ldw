"use client";

import { motion } from "framer-motion";
import { Anchor, Compass, ShieldCheck, MapPin } from "lucide-react";
import featuresData from "@/data/settings.json";

const iconMap: Record<string, React.ReactNode> = {
  anchor: <Anchor className="w-8 h-8 text-blue-500" />,
  compass: <Compass className="w-8 h-8 text-orange-500" />,
  shield: <ShieldCheck className="w-8 h-8 text-blue-500" />,
  mapPin: <MapPin className="w-8 h-8 text-orange-500" />,
};

export default function Features() {
  // Variasi untuk container grid
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  // Variasi untuk tiap kartu fitur
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" as const } 
    },
  };

  // Variasi untuk efek coretan (scribble) pada teks
  const scribbleVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { 
      pathLength: 1, 
      opacity: 0.6, 
      transition: { duration: 1.2, ease: "easeInOut"as const, delay: 0.5 } 
    },
  };

  return (
    <section className="py-16 md:py-28 bg-slate-50 px-4 md:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADLINE DENGAN ANIMASI SCRIBBLE */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h3 className="font-poppins text-3xl md:text-5xl lg:text-6xl font-bold text-slate-900 inline-block relative leading-tight">
            Why You Should{" "}
            <span className="relative inline-block px-4">
              Book
              <svg 
                className="absolute -inset-2 md:-inset-4 w-[110%] h-[120%] text-orange-500" 
                viewBox="0 0 500 150" 
                preserveAspectRatio="none"
              >
                <motion.path 
                  variants={scribbleVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="6" 
                  d="M325,18C228.7-8.3,118.5,8.3,78,21C22.4,38.4,4.6,54.6,5.6,77.6c1.4,32.4,52.2,54,142.6,63.7 c66.2,7.1,212.2,7.5,273.5-8.3c64.4-16.6,104.3-57.6,33.8-98.2C386.7-4.9,179.4-1.4,126.3,20.7" 
                  strokeLinecap="round" 
                />
              </svg>
            </span>{" "}
            with us?
          </h3>
        </motion.div>

        {/* GRID FEATURES DENGAN STAGGERED ENTRANCE */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {featuresData.features.map((feature) => (
            <motion.div 
              key={feature.id} 
              variants={cardVariants}
              className="group p-8 bg-white rounded-[2rem] border border-slate-100 hover:border-blue-100 shadow-sm hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-500 transform hover:-translate-y-3"
            >
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-500 group-hover:rotate-6 transition-all duration-300 shadow-inner">
                <div className="group-hover:text-white transition-colors duration-300">
                  {iconMap[feature.iconId] || <Compass className="w-8 h-8 text-blue-500" />}
                </div>
              </div>
              
              <h4 className="font-poppins text-xl font-bold text-slate-900 mb-4 tracking-tight">
                {feature.title}
              </h4>
              
              <p className="font-roboto text-slate-500 leading-relaxed text-sm md:text-base opacity-90">
                {feature.description}
              </p>

              {/* Decorative line on hover */}
              <div className="w-0 group-hover:w-12 h-1 bg-orange-500 mt-6 transition-all duration-500 rounded-full"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}