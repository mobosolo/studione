import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import heroImage from "../../assets/Img/final.jpg";

export const Hero = () => {
  const reduceMotion = useReducedMotion();
  const revealProps = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
      };
  const titleProps = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] },
      };
  const bodyProps = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] },
      };
  const ctaProps = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] },
      };
  const scrollProps = reduceMotion
    ? {}
    : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 0.8, duration: 0.8 } };

  return (
    <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
      {/* Background Video/Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Abstract dark fluid motion" 
          className="w-full h-full object-cover scale-105"
          width={2400}
          height={1600}
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/60 via-zinc-950/80 to-zinc-950"></div>
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-6 md:px-12 flex flex-col items-center text-center mt-20">
        <motion.div
          {...revealProps}
          className="mb-6 inline-block"
        >
          <span className="px-4 py-1.5 rounded-full border border-zinc-700/50 bg-zinc-900/30 backdrop-blur-md text-xs font-semibold tracking-widest text-[#F74E98] uppercase">
            Élevez votre marque
          </span>
        </motion.div>
        
        <motion.h1
          {...titleProps}
          className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-8 max-w-5xl"
        >
          AGENCE CRÉATIVE & <br className="hidden md:block"/> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">MÉDIAS SOCIAUX</span>
        </motion.h1>
        
        <motion.p
          {...bodyProps}
          className="text-lg md:text-xl text-zinc-400 font-light max-w-2xl mb-12"
        >
          Nous concevons des expériences digitales immersives, des visuels cinématographiques et des stratégies sociales basées sur les données pour les marques audacieuses prêtes à se démarquer.
        </motion.p>
        
        <motion.div
          {...ctaProps}
          className="flex flex-col sm:flex-row gap-6"
        >
          <a href="#contact" className="px-8 py-4 rounded-full bg-[#F74E98] text-white font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-500 hover:scale-105 shadow-[0_0_40px_-10px_rgba(247,78,152,0.5)]">
            Lancer un Projet
          </a>
          <a href="#work" className="px-8 py-4 rounded-full bg-transparent border border-zinc-700 text-white font-bold uppercase tracking-widest hover:bg-zinc-800 transition-all duration-500">
            Voir Nos Réalisations
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        {...scrollProps}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-zinc-500 to-transparent"></div>
      </motion.div>
    </section>
  );
};
