import React, { useState, useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import brandLogo from "../../assets/e3e6c10be8ee4e32eb4c8ca91a9612da8dd2548e.png";

const navItems = [
  { label: "À propos", href: "#about" },
  { label: "Expertise", href: "#services" },
  { label: "Réalisations", href: "#work" },
  { label: "Processus", href: "#process" },
  { label: "Contact", href: "#contact-form" },
];

export const Navbar = () => {
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const isScrolled = window.scrollY > 50;
        setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
        ticking = false;
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navMotionProps = reduceMotion
    ? {}
    : {
        initial: { y: -100 },
        animate: { y: 0 },
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
      };

  return (
    <motion.nav
      {...navMotionProps}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800/50 py-4" : "bg-transparent py-6"}`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="flex items-center" aria-label="Retour en haut">
          <img
            src={brandLogo}
            alt="Studio One Logo"
            className="h-16 w-auto object-contain"
            width={256}
            height={64}
            decoding="async"
          />
        </a>

        <div className="hidden md:flex items-center gap-10">
          {navItems.slice(0, 4).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-400 hover:text-white transition-colors uppercase tracking-wider"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact-form"
            className="px-6 py-2.5 rounded-full bg-white text-black text-sm font-bold uppercase tracking-wider hover:bg-[#F74E98] hover:text-white transition-all duration-300"
          >
            Lancer un Projet
          </a>
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {menuOpen && (
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, height: 0 }}
          animate={reduceMotion ? undefined : { opacity: 1, height: "100vh" }}
          exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
          className="md:hidden absolute top-full left-0 right-0 bg-zinc-950 border-t border-zinc-900 flex flex-col items-center justify-center gap-8 pb-32"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-3xl font-bold text-white hover:text-[#F74E98] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
};
