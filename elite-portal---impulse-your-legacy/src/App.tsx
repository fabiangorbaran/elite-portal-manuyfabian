/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import {
  Instagram,
  Youtube,
  Linkedin,
  Globe,
  Home,
  Users,
  ArrowUpRight,
  ChevronRight,
  Mail,
  MessageCircle
} from "lucide-react";

interface LinkItem {
  title: string;
  description?: string;
  url: string;
  icon: React.ReactNode;
  category: "community" | "automotive" | "realestate" | "social";
}

const LINKS: LinkItem[] = [
  {
    title: "Comunidad de Negocios Privada",
    description: "Red exclusiva para emprendedores de alto nivel.",
    url: "#",
    icon: <Users className="w-5 h-5" />,
    category: "community",
  },
  {
    title: "Venta de Automóviles de Élite",
    description: "Búsqueda y venta de los vehículos de lujo más exclusivos del mundo.",
    url: "#",
    icon: <img src="/152693-200.png" alt="Auto" className="w-5 h-5 object-contain invert opacity-70 group-hover:opacity-100 transition-opacity" />,
    category: "automotive",
  },
  {
    title: "Portafolio Inmobiliario Premium",
    description: "Viviendas de lujo y oportunidades de inversión a nivel global.",
    url: "#",
    icon: <Home className="w-5 h-5" />,
    category: "realestate",
  },
  {
    title: "Residencia y fiscalidad paraguaya",
    description: "Asesoramiento experto en trámites de residencia y optimización fiscal.",
    url: "#",
    icon: <Globe className="w-5 h-5" />,
    category: "community",
  },
  {
    title: "Síguenos en Instagram",
    url: "https://www.instagram.com/manu.mvs/",
    icon: <Instagram className="w-5 h-5" />,
    category: "social",
  },
  {
    title: "Canal de YouTube",
    url: "https://www.youtube.com/@Unsecretoproject",
    icon: <Youtube className="w-5 h-5" />,
    category: "social",
  },
  {
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/manuel-alexander-mourenza-vivas",
    icon: <Linkedin className="w-5 h-5" />,
    category: "social",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function App() {
  return (
    <div className="min-h-screen bg-luxury-black selection:bg-gold selection:text-black">
      {/* Background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-gold/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-gold/5 blur-[120px]" />
      </div>

      <main className="relative max-w-2xl mx-auto px-6 pt-20 pb-24">
        {/* Profile Section */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <div className="relative inline-block mb-6">
            <div className="w-24 h-24 rounded-full border border-gold/30 p-1">
              <img
                src="/manu-traje.jpeg"
                alt="Perfil"
                className="w-full h-full rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-gold text-black p-1.5 rounded-full border-2 border-luxury-black">
              <Globe className="w-3 h-3" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-serif font-light tracking-tight mb-3">
            Impulse Your <span className="italic text-gold">Legacy</span>
          </h1>
          <p className="text-white/50 font-sans text-sm tracking-[0.2em] uppercase">
            Networking de Élite y Activos de Lujo
          </p>
        </motion.header>

        {/* Links Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-12"
        >
          {/* Main Services Section */}
          <section>
            <h2 className="text-xs font-sans font-semibold tracking-[0.3em] uppercase text-gold/60 mb-6 pl-1">
              Servicios Principales
            </h2>
            <div className="space-y-4">
              {LINKS.filter(l => l.category !== "social").map((link, idx) => (
                <motion.a
                  key={idx}
                  href={link.url}
                  variants={itemVariants}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="group relative flex items-center p-5 bg-luxury-gray/40 border border-white/5 rounded-2xl transition-all hover:border-gold/30 hover:bg-luxury-gray/60"
                >
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 text-white/70 group-hover:text-gold transition-colors">
                    {link.icon}
                  </div>
                  <div className="ml-5 flex-grow">
                    <h3 className="text-lg font-serif font-medium group-hover:text-gold transition-colors">
                      {link.title}
                    </h3>
                    {link.description && (
                      <p className="text-sm text-white/40 mt-0.5 line-clamp-1">
                        {link.description}
                      </p>
                    )}
                  </div>
                  <div className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="w-5 h-5 text-gold" />
                  </div>
                </motion.a>
              ))}
            </div>
          </section>

          {/* Social Links Section */}
          <section>
            <h2 className="text-xs font-sans font-semibold tracking-[0.3em] uppercase text-gold/60 mb-6 pl-1">
              Conectar
            </h2>
            <div className="grid grid-cols-3 gap-4">
              {LINKS.filter(l => l.category === "social").map((link, idx) => (
                <motion.a
                  key={idx}
                  href={link.url}
                  variants={itemVariants}
                  whileHover={{ y: -4 }}
                  className="flex flex-col items-center justify-center p-6 bg-luxury-gray/40 border border-white/5 rounded-2xl transition-all hover:border-gold/30 hover:bg-luxury-gray/60 group"
                >
                  <div className="text-white/60 group-hover:text-gold transition-colors mb-2">
                    {link.icon}
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-white/40 group-hover:text-white/60">
                    {link.title.split(' ').pop()}
                  </span>
                </motion.a>
              ))}
            </div>
          </section>
        </motion.div>

        {/* Footer */}
        <motion.footer 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-24 text-center"
        >
          <p className="text-[10px] uppercase tracking-[0.4em] text-white/20">
            © 2026 Impulse Your Legacy. Todos los derechos reservados.
          </p>
          <div className="mt-4 flex justify-center gap-6">
            <div className="h-px w-8 bg-gold/20" />
            <div className="h-px w-8 bg-gold/20" />
          </div>
        </motion.footer>
      </main>
    </div>
  );
}
