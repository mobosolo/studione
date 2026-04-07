import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import avatarImage from "../../assets/Img/haseeb-jamil-zbg2-gyo_hM-unsplash.jpg";

export const Testimonial = () => {
  const reduceMotion = useReducedMotion();
  return (
    <section
      className="py-40 bg-black relative overflow-hidden flex items-center justify-center"
      style={{ contentVisibility: "auto", containIntrinsicSize: "900px" }}
    >
      {/* Abstract Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#F74E98] rounded-full blur-[150px] opacity-10 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, scale: 0.95 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto"
        >
          <div className="mb-8">
            <svg className="w-16 h-16 mx-auto text-zinc-800" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>
          <h3 className="text-3xl md:text-5xl font-light text-white leading-tight mb-12 italic font-serif">
            "Studio One n'a pas seulement repensé notre marque ; ils ont complètement révolutionné notre façon de communiquer. La qualité cinématographique de leur travail est <span className="text-[#F74E98] font-bold not-italic">inégalée</span> sur le marché."
          </h3>
          
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border-2 border-zinc-800">
              <img
                src={avatarImage}
                alt="Sarah Jenkins"
                className="w-full h-full object-cover"
                width={200}
                height={200}
                loading="lazy"
                decoding="async"
              />
            </div>
            <h5 className="text-white font-bold uppercase tracking-wider">Amina Diop</h5>
            <p className="text-zinc-500 text-sm font-mono mt-1">CMO, Lumina Tech Afrique</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
