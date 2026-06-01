'use client';
import React, { useEffect, useState } from 'react';
import { FaWhatsapp, FaArrowUp, FaVideo, FaMusic, FaHashtag } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

export default function FloatingNav() {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTopBtn(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div id="floating-nav-container" className="transition-all duration-300">
      
      {/* NAVEGAÇÃO ESQUERDA MELHORADA */}
      <aside 
        className="hidden xl:flex flex-col fixed bottom-20 gap-8 text-[13px] font-black tracking-[0.2em] text-gray-500 z-50 w-48"
        style={{ left: 'calc(50vw - 340px - 160px)' }}
      >
        <a href="https://www.youtube.com/@nascimento_dj" className="flex items-center gap-4 group transition-all duration-300 cursor-pointer">
          <FaVideo className="text-blue-500 opacity-40 group-hover:opacity-100 group-hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.8)] transition-all duration-300" size={22} />
          <span className="group-hover:translate-x-3 group-hover:text-white transition-all duration-300 ease-out">VIDEOS</span>
        </a>
        <a href="https://open.spotify.com/intl-pt/artist/7c8wtfEg8GnYH9SpUN8rZT?si=Z4f6F8TrRFa5N5ZsXoVxwQ" className="flex items-center gap-4 group transition-all duration-300 cursor-pointer">
          <FaMusic className="text-blue-500 opacity-40 group-hover:opacity-100 group-hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.8)] transition-all duration-300" size={22} />
          <span className="group-hover:translate-x-3 group-hover:text-white transition-all duration-300 ease-out">MÚSICAS</span>
        </a>
        <a href="https://www.instagram.com/nascimento.dj/" className="flex items-center gap-4 group transition-all duration-300 cursor-pointer">
          <FaHashtag className="text-blue-500 opacity-40 group-hover:opacity-100 group-hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.8)] transition-all duration-300" size={22} />
          <span className="group-hover:translate-x-3 group-hover:text-white transition-all duration-300 ease-out">SOCIAL</span>
        </a>
      </aside>

      {/* DIREITA INTACTA */}
      <div 
        className="hidden xl:flex flex-col fixed bottom-16 items-center gap-4 z-50 w-20"
        style={{ left: 'calc(50vw + 340px + 40px)' }}
      >
        <AnimatePresence>
          {showTopBtn && (
            <motion.button 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={scrollToTop}
              className="cursor-pointer w-14 h-14 rounded-full border border-gray-700 text-gray-400 flex items-center justify-center bg-[#1f1f1f] hover:border-blue-500 hover:text-blue-400 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-all duration-300"
            >
              <FaArrowUp size={20} />
            </motion.button>
          )}
        </AnimatePresence>

        <a 
          href="https://wa.me/554799539208" 
          target="_blank"
          rel="noopener noreferrer"
          className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white hover:scale-110 hover:bg-blue-500 transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)]"
        >
          <FaWhatsapp size={32} />
        </a>
      </div>

    </div>
  );
}