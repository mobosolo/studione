import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

const services = [
  {
    title: "Production Vidéo",
    desc: "Storytelling cinématographique, tournages commerciaux et films de marque haut de gamme qui captent l'attention et suscitent l'émotion.",
    tag: "Signature"
  },
  {
    title: "Photographie",
    desc: "Photographie éditoriale, produit et lifestyle avec une touche sophistiquée. Chaque cliché est parfaitement conçu.",
    tag: "Craft"
  },
  {
    title: "Design Graphique",
    desc: "Typographie audacieuse, mises en page intentionnelles et identités visuelles qui se démarquent dans un paysage numérique saturé.",
    tag: "Brand"
  },
  {
    title: "Animation 3D",
    desc: "Motion design et animations 3D qui donnent vie à des idées statiques avec un mouvement fluide et élégant.",
    tag: "Motion"
  },
  {
    title: "Réseaux Sociaux",
    desc: "Gestion stratégique, création de contenu et développement de communauté conçus pour les marques modernes à forte croissance.",
    tag: "Growth"
  },
  {
    title: "Stratégie Digitale",
    desc: "Des feuilles de route basées sur les données qui alignent votre vision créative avec une croissance mesurable et l'engagement de l'audience.",
    tag: "Strategy"
  }
];

export const Services = () => {
  const reduceMotion = useReducedMotion();
  return (
    <section id="services" className="bg-zinc-950 relative py-32">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-16 lg:gap-20 items-start">
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 30 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="sticky top-24"
          >
            <h2 className="text-zinc-500 font-mono text-sm tracking-[0.2em] uppercase mb-4">Expertise</h2>
            <h3 className="text-5xl md:text-7xl font-black text-white tracking-tighter">
              Services premium,
              <span className="block text-zinc-500">exécution irréprochable.</span>
            </h3>
            <p className="mt-8 text-lg md:text-xl text-zinc-400 font-light leading-relaxed max-w-md">
              Une approche éditoriale et exigeante, pensée pour les marques qui
              veulent un rendu haut de gamme, cohérent et durable.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-6 text-zinc-500 text-sm font-mono uppercase tracking-widest">
              <div>
                <span className="block text-3xl font-black text-white">6</span>
                Domaines
              </div>
              <div>
                <span className="block text-3xl font-black text-white">100+</span>
                Projets
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="group relative overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-950/60 p-6 md:p-8"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(circle_at_20%_20%,rgba(247,78,152,0.15),transparent_55%)]"></div>
                <div className="relative z-10 flex items-start gap-6">
                  <div className="flex flex-col items-start">
                    <span className="text-[#F74E98] font-mono text-xs uppercase tracking-[0.3em]">
                      0{index + 1}
                    </span>
                    <span className="mt-3 inline-flex items-center rounded-full border border-zinc-800 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-zinc-400">
                      {service.tag}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-2xl md:text-3xl font-black text-white tracking-tight mb-3">
                      {service.title}
                    </h4>
                    <p className="text-zinc-400 font-light leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </div>
                <div className="relative z-10 mt-6 h-px w-full bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
