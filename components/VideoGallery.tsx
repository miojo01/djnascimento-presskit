'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { FaPlay, FaChevronDown, FaChevronUp, FaTimes } from 'react-icons/fa';

export default function VideoGallery() {
  const [showAll, setShowAll] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const videos = [
    { id: 1, title: "AFTERMOOVIE - ESTÚDIO 7", src: "https://res.cloudinary.com/dwajyarhb/video/upload/q_auto/f_auto/v1780341137/aftermovie1_lzyyvs.mp4" },
    { id: 2, title: "AFTERMOOVIE - KROKO PUB", src: "https://res.cloudinary.com/dwajyarhb/video/upload/q_auto/f_auto/v1780341647/aftermovie2_unilaz.mp4" },
    { id: 3, title: "DROP HOUSE NATION", src: "https://res.cloudinary.com/dwajyarhb/video/upload/q_auto/f_auto/v1780341785/drop-housenation1_cwqvhk.mp4" },
    // { id: 4, title: "VÍDEO EXTRA", src: "/videos/aftermovie1.mp4" },
  ];

  const showcaseVideos = videos.slice(0, 3);
  const carouselVideos = videos.slice(3);

  useEffect(() => {
    const navContainer = document.getElementById('floating-nav-container');

    if (selectedVideo !== null) {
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
      if (e.key === 'Escape') setSelectedVideo(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedVideo]);

  const handleShowLess = () => {
    const section = document.getElementById('videos');
    if (section) {
      const y = section.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setTimeout(() => setShowAll(false), 300);
    } else {
      setShowAll(false);
    }
  };

  const containerVariant: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariant: Variants = {
    hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: "easeOut" } 
    }
  };

  return (
    <>
      {/* Retornado de max-w-[680px] para max-w-lg para manter os cards compactos */}
      <div className="w-full flex flex-col gap-10 px-8 max-w-lg mx-auto">
        
        <motion.div 
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="w-full flex flex-col gap-10"
        >
          {showcaseVideos.map((video) => (
            <motion.div 
              key={video.id}
              variants={itemVariant}
              onClick={() => setSelectedVideo(video.src)}
              whileHover={{ y: -5, boxShadow: "0px 20px 40px rgba(0,0,0,0.8)" }}
              className="relative w-full aspect-video rounded-3xl overflow-hidden cursor-pointer group bg-zinc-900 border border-zinc-800/50 shadow-2xl transition-all duration-300"
            >
              <video 
                src={video.src}
                className="object-cover w-full h-full opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700 ease-out"
                muted
                loop
                playsInline
                onMouseEnter={(e) => e.currentTarget.play()}
                onMouseLeave={(e) => {
                  e.currentTarget.pause();
                  e.currentTarget.currentTime = 0;
                }}
              />
              
              <div className="absolute inset-0 bg-linear-to-t from-[#242424] via-transparent to-transparent opacity-80" />

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-16 h-16 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-[0_0_30px_rgba(59,130,246,0.4)] mb-4"
                >
                  <FaPlay size={20} className="ml-1" />
                </motion.div>
                <h3 className="text-sm font-black tracking-[0.2em] uppercase text-white drop-shadow-md translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {video.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {carouselVideos.length > 0 && (
          <AnimatePresence mode="wait">
            {!showAll ? (
              <motion.div 
                key="expand-btn"
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                className="w-full flex justify-center mt-4"
              >
                <button 
                  onClick={() => setShowAll(true)}
                  className="flex flex-col items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors group"
                >
                  <span className="text-[11px] font-black tracking-widest uppercase">More Videos</span>
                  <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}>
                    <FaChevronDown size={14} className="opacity-70 group-hover:opacity-100" />
                  </motion.div>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="carousel-view"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="w-full flex flex-col gap-8 mt-4"
              >
                <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-6 scrollbar-hide">
                  {carouselVideos.map((video) => (
                    <div 
                      key={video.id}
                      onClick={() => setSelectedVideo(video.src)}
                      className="min-w-[85%] md:min-w-[70%] snap-center relative aspect-video rounded-3xl overflow-hidden cursor-pointer group bg-zinc-900 border border-zinc-800/50 shadow-xl"
                    >
                      <video 
                        src={video.src}
                        className="object-cover w-full h-full opacity-60 group-hover:opacity-80 transition-opacity duration-700"
                        muted
                        loop
                        playsInline
                        onMouseEnter={(e) => e.currentTarget.play()}
                        onMouseLeave={(e) => e.currentTarget.pause()}
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-[#242424] to-transparent opacity-80" />
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-lg mb-2 group-hover:scale-110 transition-transform">
                          <FaPlay size={14} className="ml-1" />
                        </div>
                        <h3 className="text-xs font-black tracking-[0.1em] uppercase text-white drop-shadow-md">
                          {video.title}
                        </h3>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="w-full flex justify-center">
                  <button 
                    onClick={handleShowLess}
                    className="flex flex-col items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors group"
                  >
                    <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}>
                      <FaChevronUp size={14} className="opacity-70 group-hover:opacity-100" />
                    </motion.div>
                    <span className="text-[11px] font-black tracking-widest uppercase">Show Less</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>

      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVideo(null)}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4 md:p-12"
          >
            <button 
              onClick={() => setSelectedVideo(null)}
              className="absolute top-6 right-6 md:top-10 md:right-10 text-white hover:text-blue-400 transition-colors z-[10000]"
            >
              <FaTimes size={32} />
            </button>
            
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()} 
              className="relative w-full max-w-5xl aspect-video bg-black rounded-xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)]"
            >
              <video 
                src={selectedVideo}
                className="w-full h-full object-contain"
                controls
                autoPlay
                playsInline
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}