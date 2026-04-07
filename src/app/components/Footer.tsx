import React from 'react';
import brandLogo from "../../assets/e3e6c10be8ee4e32eb4c8ca91a9612da8dd2548e.png";
import { Instagram, Twitter, Linkedin, Facebook } from 'lucide-react';

export const Footer = () => {
  return (
    <footer
      className="bg-black text-white pt-24 pb-12 border-t border-zinc-900"
      style={{ contentVisibility: "auto", containIntrinsicSize: "500px" }}
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="mb-6 inline-block">
              <img
                src={brandLogo}
                alt="Studio One Logo"
                className="h-16 w-auto object-contain"
                width={256}
                height={64}
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="text-zinc-500 text-sm max-w-xs">
              Une agence créative et sociale premium qui construit les marques modernes pour un monde numérique.
            </p>
          </div>

          <div>
            <h5 className="font-bold uppercase tracking-widest text-sm mb-6 text-[#F74E98]">Localisation</h5>
            <ul className="space-y-4 text-zinc-400">
              <li>Lomé, Togo</li>
              <li>Quartier Nyékonakpoè</li>
              <li>BP 1234, Lomé</li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold uppercase tracking-widest text-sm mb-6 text-[#F74E98]">Réseaux Sociaux</h5>
            <ul className="space-y-4 text-zinc-400 flex flex-col">
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-3"><Instagram size={18} /> Instagram</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-3"><Twitter size={18} /> Twitter (X)</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-3"><Facebook size={18} /> Facebook</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-3"><Linkedin size={18} /> LinkedIn</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold uppercase tracking-widest text-sm mb-6 text-[#F74E98]">Contact</h5>
            <ul className="space-y-4 text-zinc-400">
              <li><a href="mailto:hello@studioone.tg" className="hover:text-white transition-colors">hello@studioone.tg</a></li>
              <li>+228 90 00 00 00</li>
            </ul>
          </div>

        </div>

        <div className="flex flex-col items-center pt-8 border-t border-zinc-900 text-xs text-zinc-600 font-mono uppercase tracking-wider text-center">
          <p>© {new Date().getFullYear()} Studio One Agency. Tous Droits Réservés.</p>
        </div>
      </div>
    </footer>
  );
};
