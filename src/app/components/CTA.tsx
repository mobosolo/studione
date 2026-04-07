import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export const CTA = () => {
  const reduceMotion = useReducedMotion();
  return (
    <section
      id="contact"
      className="py-40 bg-[#F74E98] text-black text-center relative overflow-hidden"
      style={{ contentVisibility: "auto", containIntrinsicSize: "800px" }}
    >
      {/* Noise overlay */}
      <div className="absolute inset-0 opacity-[0.05] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: 50 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-6xl md:text-8xl lg:text-[9rem] font-black tracking-tighter leading-[0.85] mb-8 uppercase">
            Créons <br />
            <span className="text-white">Quelque Chose</span><br />
            D'Épique.
          </h2>
          
          <p className="text-xl md:text-2xl font-medium max-w-2xl mx-auto mb-16 opacity-90">
            Prêt à faire décoller votre marque ? Nous sélectionnons actuellement de nouveaux projets.
          </p>
          
          <a
            href="#contact-form"
            className="group relative inline-flex items-center justify-center px-12 py-6 text-xl font-bold text-white bg-black rounded-full overflow-hidden hover:scale-105 transition-transform duration-300"
          >
            <span className="relative z-10 flex items-center gap-4">
              Lancer un Projet 
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-2 transition-transform">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </span>
            <div className="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out z-0"></div>
            <span className="absolute z-10 flex items-center gap-4 text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Lancer un Projet 
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="translate-x-2">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
