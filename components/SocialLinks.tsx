'use client';
import React from 'react';
import { FaInstagram, FaSpotify, FaYoutube, FaSoundcloud } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function SocialLinks() {
  // O Container gerencia o efeito "Cascata" (Stagger)
  const containerVariant = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15, // Atraso entre o aparecimento de cada botão
      }
    }
  };

  // Animação individual de cada botão grande
  const itemVariant = {
    hidden: { opacity: 0, y: 60, scale: 0.8 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 20 } 
    }
  };

  return (
    <motion.div 
      variants={containerVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="grid grid-cols-2 gap-8 md:gap-12 px-8 w-full max-w-lg mx-auto"
    >
      
      <SocialItem 
        href="https://www.instagram.com/nascimento.dj/" 
        icon={<FaInstagram size={48} />} 
        label="Instagram" 
        variant={itemVariant} 
      />
      
      <SocialItem 
        href="https://open.spotify.com/intl-pt/artist/7c8wtfEg8GnYH9SpUN8rZT?si=Z4f6F8TrRFa5N5ZsXoVxwQ" 
        icon={<FaSpotify size={48} />} 
        label="Spotify" 
        variant={itemVariant} 
      />
      
      <SocialItem 
        href="https://soundcloud.com/nascimento_dj" 
        icon={<FaSoundcloud size={48} />} 
        label="SoundCloud" 
        variant={itemVariant} 
      />
      
      <SocialItem 
        href="https://www.youtube.com/@nascimento_dj" 
        icon={<FaYoutube size={48} />} 
        label="YouTube" 
        variant={itemVariant} 
      />

    </motion.div>
  );
}

// Subcomponente isolado para manter o código limpo
function SocialItem({ href, icon, label, variant }: any) {
  return (
    <motion.a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      variants={variant}
      whileHover={{ y: -10, scale: 1.05 }}
      className="flex flex-col items-center justify-center gap-4 w-full aspect-square rounded-3xl bg-zinc-800/50 border border-zinc-700/50 text-gray-400 hover:text-blue-400 hover:border-blue-400 hover:bg-zinc-800 transition-colors shadow-lg group"
    >
      <div className="opacity-80 group-hover:opacity-100 transition-opacity drop-shadow-lg">
        {icon}
      </div>
      <span className="text-xs font-black tracking-[0.2em] uppercase opacity-70 group-hover:opacity-100 transition-opacity">
        {label}
      </span>
    </motion.a>
  );
}