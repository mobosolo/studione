import React from 'react';

export const ContactForm = () => {
  return (
    <section
      id="contact-form"
      className="py-28 md:py-32 bg-zinc-950 border-t border-zinc-900"
      style={{ contentVisibility: "auto", containIntrinsicSize: "900px" }}
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 items-start">
          <div>
            <h2 className="text-zinc-500 font-mono text-sm tracking-[0.2em] uppercase mb-4">
              Contact
            </h2>
            <h3 className="text-4xl md:text-6xl font-black text-white tracking-tighter">
              Parlons de votre projet.
            </h3>
            <p className="mt-6 text-lg text-zinc-400 font-light max-w-md">
              Dites-nous où vous voulez aller. Nous reviendrons vers vous avec une
              proposition claire et alignée à votre vision.
            </p>
            <div className="mt-8 text-sm text-zinc-500 font-mono uppercase tracking-widest">
              Studio One — Lomé
            </div>
          </div>

          <form className="bg-black/40 border border-zinc-900 rounded-2xl p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-[0.25em] text-zinc-500 font-mono">
                  Nom complet
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Votre nom"
                  className="h-12 rounded-lg bg-zinc-950 border border-zinc-800 px-4 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#F74E98]/40"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-[0.25em] text-zinc-500 font-mono">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="vous@email.com"
                  className="h-12 rounded-lg bg-zinc-950 border border-zinc-800 px-4 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#F74E98]/40"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-[0.25em] text-zinc-500 font-mono">
                  Téléphone
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+228 ..."
                  className="h-12 rounded-lg bg-zinc-950 border border-zinc-800 px-4 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#F74E98]/40"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-[0.25em] text-zinc-500 font-mono">
                  Service
                </label>
                <select
                  name="service"
                  className="h-12 rounded-lg bg-zinc-950 border border-zinc-800 px-4 text-white focus:outline-none focus:ring-2 focus:ring-[#F74E98]/40"
                >
                  <option>Identité visuelle</option>
                  <option>Production vidéo</option>
                  <option>Photographie</option>
                  <option>Design graphique</option>
                  <option>Animation 3D</option>
                  <option>Stratégie digitale</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-2 mt-6">
              <label className="text-xs uppercase tracking-[0.25em] text-zinc-500 font-mono">
                Message
              </label>
              <textarea
                name="message"
                rows={5}
                placeholder="Parlez-nous de vos objectifs, délais, budget..."
                className="rounded-lg bg-zinc-950 border border-zinc-800 px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#F74E98]/40"
                required
              ></textarea>
            </div>

            <div className="mt-8 flex items-center justify-between gap-6">
              <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest">
                Réponse sous 48h
              </p>
              <button
                type="submit"
                className="px-8 py-3 rounded-full bg-[#F74E98] text-white font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300"
              >
                Envoyer
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
