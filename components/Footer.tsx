'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Footer() {
  // Easter egg: Clicar na logo gigante do rodapé leva de volta ao topo
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="w-full h-[50vh] flex flex-col items-center justify-end pb-12 relative overflow-hidden bg-[#242424] border-t border-zinc-800/30">
      
      {/* Logo Gigante com Efeito Hover Magnético */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        whileInView={{ opacity: 0.15, scale: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        // O efeito de passar o mouse: acende, aproxima e ganha uma sombra azul
        whileHover={{ 
          opacity: 0.5, 
          scale: 1.05,
          filter: "drop-shadow(0px 0px 40px rgba(59, 130, 246, 0.4))",
          transition: { duration: 0.4, ease: "easeOut" }
        }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        onClick={scrollToTop}
        // Removido pointer-events-none para habilitar o mouse e adicionado cursor-pointer
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] max-w-[800px] h-[300px] flex items-center justify-center cursor-pointer z-10"
      >
        <Image
          src="/images/logo-branca.png"
          alt="Nascimento Logo Background"
          fill
          className="object-contain"
        />
      </motion.div>

      {/* Brilho sutil na base */}
      <div className="absolute bottom-0 w-full h-[150px] bg-blue-500/5 blur-[80px] pointer-events-none" />

      {/* Créditos Finais (Com z-20 para ficar acima da logo e pointer-events-none para não atrapalhar o hover da logo) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="z-20 text-center flex flex-col gap-4 pointer-events-none"
      >
        <div className="w-10 h-[1px] bg-blue-500/50 mx-auto mb-2" />
        <p className="text-[10px] font-black tracking-[0.4em] uppercase text-zinc-500">
          © 2026 NASCIMENTO. ALL RIGHTS RESERVED.
        </p>
      </motion.div>
      
    </footer>
  );
}