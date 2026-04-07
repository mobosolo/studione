import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import imageBeanie from "../../assets/Img/01-Free-Beanie-Hat-Mockup.jpg";
import imageCard from "../../assets/Img/Business_Card_Mockup_4.jpg";
import imageSign from "../../assets/Img/Exterior-Square-Sign.jpg";
import imageTote from "../../assets/Img/Free-Hanging-Tote-Bag-Mockup.jpg";
import imagePoster from "../../assets/Img/Free-Outdoor-Poster-Mockup.jpg";
import imagePhone from "../../assets/Img/iPhone_Mockup_3.jpg";

const portfolioItems = [
  {
    id: 1,
    img: imageBeanie,
    title: "Noir Collection",
    category: "Identité visuelle",
  },
  {
    id: 2,
    img: imageCard,
    title: "Form & Void",
    category: "Identité visuelle",
  },
  {
    id: 3,
    img: imageSign,
    title: "Neon Pulse",
    category: "Identité visuelle",
  },
  {
    id: 4,
    img: imageTote,
    title: "Aura Fragrance",
    category: "Identité visuelle",
  },
  {
    id: 5,
    img: imagePoster,
    title: "Type 01",
    category: "Identité visuelle",
  },
  {
    id: 6,
    img: imagePhone,
    title: "Midnight Run",
    category: "Identité visuelle",
  },
];

export const Portfolio = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="work"
      className="py-32 bg-black"
      style={{ contentVisibility: "auto", containIntrinsicSize: "1000px" }}
    >
      <div className="container mx-auto px-6 md:px-12 mb-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, x: -30 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-zinc-500 font-mono text-sm tracking-[0.2em] uppercase mb-4">Identité visuelle</h2>
            <h3 className="text-5xl md:text-7xl font-black text-white tracking-tighter">
              Nos Réalisations.
            </h3>
          </motion.div>
        </div>
      </div>

      <div className="px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={reduceMotion ? undefined : { opacity: 0, y: 50 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="relative group overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-950/40"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100"></div>
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <p className="text-[#F74E98] font-mono text-xs uppercase tracking-widest mb-2">
                  {item.category}
                </p>
                <h4 className="text-2xl font-bold text-white">{item.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
