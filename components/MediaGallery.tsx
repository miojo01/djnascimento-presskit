'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { FaChevronDown, FaChevronUp, FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

export default function MediaGallery() {
  const [showAll, setShowAll] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  
  const photos = Array.from({ length: 10 }, (_, i) => `/images/foto${i + 1}.jpg`);
  const displayedPhotos = showAll ? photos : photos.slice(0, 3);

  useEffect(() => {
    const navContainer = document.getElementById('floating-nav-container');

    if (selectedIndex !== null) {
      document.body.style.overflow = 'hidden';
      if (navContainer) {
        navContainer.style.opacity = '0';
        navContainer.style.pointerEvents = 'none';
      }
    } else {
      document.body.style.overflow = 'auto';
      if (navContainer) {
        navContainer.style.opacity = '1';
        navContainer.style.pointerEvents = 'auto';
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'ArrowRight') handleNext(e as any);
      if (e.key === 'ArrowLeft') handlePrev(e as any);
      if (e.key === 'Escape') setSelectedIndex(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex !== null) setSelectedIndex((selectedIndex + 1) % photos.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex !== null) setSelectedIndex(selectedIndex === 0 ? photos.length - 1 : selectedIndex - 1);
  };

  // Correção da Rolagem Suave
  const handleShowLess = () => {
    const section = document.getElementById('videos');
    if (section) {
      const y = section.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
      
      // Espera 300ms (tempo para a rolagem iniciar) antes de colapsar a galeria
      setTimeout(() => {
        setShowAll(false);
      }, 300);
    } else {
      setShowAll(false);
    }
  };

  return (
    <>
      <section id="images" className="px-8 pb-12 w-full max-w-[680px] mx-auto">
        
        <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <AnimatePresence>
            {displayedPhotos.map((src, index) => (
              <motion.div
                key={src}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: index * 0.05, ease: "easeOut" }}
                onClick={() => setSelectedIndex(index)}
                whileHover={{ 
                  y: -10, 
                  boxShadow: "0px 20px 40px rgba(0,0,0,0.8)",
                  transition: { duration: 0.15, ease: "easeOut" }
                }}
                className="aspect-square relative cursor-pointer bg-zinc-800"
              >
                <Image src={src} alt={`Galeria ${index + 1}`} fill className="object-cover" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {!showAll ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full flex justify-center mt-12">
            <button 
              onClick={() => setShowAll(true)}
              className="flex flex-col items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors group"
            >
              <span className="text-[11px] font-black tracking-widest uppercase">Click to see more</span>
              <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}>
                <FaChevronDown size={14} className="opacity-70 group-hover:opacity-100" />
              </motion.div>
            </button>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full flex justify-center mt-12">
            <button 
              onClick={handleShowLess}
              className="flex flex-col items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors group"
            >
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}>
                <FaChevronUp size={14} className="opacity-70 group-hover:opacity-100" />
              </motion.div>
              <span className="text-[11px] font-black tracking-widest uppercase">Show Less</span>
            </button>
          </motion.div>
        )}
      </section>

      {/* Lightbox / Modal de Inspeção */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4 md:p-12 cursor-zoom-out"
          >
            <button 
              onClick={() => setSelectedIndex(null)}
              className="absolute top-6 right-6 md:top-10 md:right-10 text-white hover:text-blue-400 transition-colors z-[10000]"
            >
              <FaTimes size={32} />
            </button>

            <button 
              onClick={handlePrev}
              className="absolute left-4 md:left-12 text-white hover:text-blue-400 transition-colors z-[10000] p-4"
            >
              <FaChevronLeft size={40} />
            </button>
            
            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()} 
              className="relative w-full h-full max-w-6xl flex items-center justify-center cursor-default"
            >
              <Image 
                src={photos[selectedIndex]}
                alt="Zoom da Imagem"
                fill
                className="object-contain drop-shadow-2xl"
                priority
              />
            </motion.div>

            <button 
              onClick={handleNext}
              className="absolute right-4 md:right-12 text-white hover:text-blue-400 transition-colors z-[10000] p-4"
            >
              <FaChevronRight size={40} />
            </button>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}