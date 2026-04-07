import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import brandLogo from "../../assets/e3e6c10be8ee4e32eb4c8ca91a9612da8dd2548e.png";
import aboutImage from "../../assets/Img/MacBook_Mockup_1.jpg";

export const About = () => {
  const reduceMotion = useReducedMotion();
  return (
    <section
      id="about"
      className="py-32 md:py-48 bg-zinc-950 relative overflow-hidden"
      style={{ contentVisibility: "auto", containIntrinsicSize: "1000px" }}
    >
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Visual Side */}
          <motion.div 
            initial={reduceMotion ? undefined : { opacity: 0, x: -50 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden relative group">
              <img 
                src={aboutImage}
                alt="Creative Agency Studio" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80"
                width={2000}
                height={2500}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#F74E98]/20 to-transparent mix-blend-overlay"></div>
            </div>
            
            {/* Logo Sticker */}
            <motion.div 
              initial={reduceMotion ? undefined : { rotate: -15, scale: 0 }}
              whileInView={reduceMotion ? undefined : { rotate: -5, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: 'spring', bounce: 0.5 }}
              className="absolute -bottom-10 -right-10 md:-bottom-16 md:-right-16 w-48 h-48 md:w-64 md:h-64 bg-white rounded-full p-4 md:p-8 shadow-2xl flex items-center justify-center"
            >
              <img
                src={brandLogo}
                alt="Studio One Logo"
                className="w-full h-auto object-contain"
                width={256}
                height={256}
                loading="lazy"
                decoding="async"
              />
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={reduceMotion ? undefined : { opacity: 0, y: 50 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-zinc-500 font-mono text-sm tracking-[0.2em] uppercase mb-6">À Propos</h2>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-8">
              Nous ne créons pas. <br />
              <span className="text-zinc-500 italic font-serif font-light">Nous captivons.</span>
            </h3>
            
            <div className="space-y-6 text-zinc-400 text-lg md:text-xl font-light leading-relaxed max-w-xl">
              <p>
                Studio One est une agence créative et sociale premium basée à Lomé, née du désir de briser les codes. Nous allions qualité de production cinématographique et stratégie digitale avant-gardiste pour bâtir des marques qui laissent une empreinte durable en Afrique et au-delà.
              </p>
              <p>
                Notre approche repose sur l'asymétrie intentionnelle—trouver l'équilibre parfait entre des idées audacieuses et une exécution raffinée et minimaliste. Nous croyons que le meilleur travail naît de la tension entre l'art et l'analytique.
              </p>
            </div>
            
            <div className="mt-12 pt-12 border-t border-zinc-800 flex items-center gap-12">
              <div>
                <span className="block text-4xl font-black text-white mb-2">5+</span>
                <span className="text-sm text-zinc-500 uppercase tracking-wider">Années d'Exp.</span>
              </div>
              <div>
                <span className="block text-4xl font-black text-white mb-2">100+</span>
                <span className="text-sm text-zinc-500 uppercase tracking-wider">Projets</span>
              </div>
              <div>
                <span className="block text-4xl font-black text-[#F74E98] mb-2">5</span>
                <span className="text-sm text-zinc-500 uppercase tracking-wider">Prix</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
