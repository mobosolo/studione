import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Search, PenTool, Video, Share2, BarChart2 } from 'lucide-react';

const steps = [
  { icon: Search, title: "Découverte", desc: "Plongée au cœur de l'ADN de votre marque, de votre audience et du marché africain." },
  { icon: PenTool, title: "Stratégie", desc: "Création du plan d'action : messages, direction visuelle et objectifs de campagne." },
  { icon: Video, title: "Production", desc: "Donner vie aux idées avec des tournages, du design et des animations haut de gamme." },
  { icon: Share2, title: "Distribution", desc: "Déploiement stratégique sur les plateformes pour maximiser la portée et l'impact." },
  { icon: BarChart2, title: "Analyse", desc: "Mesurer le succès et itérer pour une croissance continue." }
];

export const Process = () => {
  const reduceMotion = useReducedMotion();
  return (
    <section
      id="process"
      className="py-32 bg-zinc-950 border-y border-zinc-900"
      style={{ contentVisibility: "auto", containIntrinsicSize: "900px" }}
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <h2 className="text-zinc-500 font-mono text-sm tracking-[0.2em] uppercase mb-4">Méthodologie</h2>
          <h3 className="text-4xl md:text-6xl font-black text-white tracking-tighter">
            Comment nous créons <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F74E98] to-purple-500">la Magie.</span>
          </h3>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-700 to-transparent z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 relative z-10">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                initial={reduceMotion ? undefined : { opacity: 0, y: 30 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-8 relative transition-all duration-500 group-hover:bg-[#F74E98] group-hover:border-[#F74E98] group-hover:scale-110 shadow-lg">
                  <span className="absolute -top-3 -right-3 text-xs font-mono text-zinc-600 bg-zinc-950 px-2 rounded-full border border-zinc-800 group-hover:border-[#F74E98] group-hover:text-white transition-colors">
                    0{index + 1}
                  </span>
                  <step.icon size={32} className="text-zinc-400 group-hover:text-white transition-colors" strokeWidth={1.5} />
                </div>
                <h4 className="text-xl font-bold text-white mb-4">{step.title}</h4>
                <p className="text-sm text-zinc-500 font-light leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
