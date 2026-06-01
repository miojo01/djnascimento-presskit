'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function AboutSection() {
  return (
    <section className="w-full px-8 max-w-lg mx-auto flex flex-col items-center">
      
      {/* Imagem do DJ */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-zinc-800 shadow-[0_0_40px_rgba(0,0,0,0.5)] mb-10"
      >
        <Image 
          src="/images/sobre-image.jpg" 
          alt="Pedro Nascimento"
          fill
          className="object-cover"
        />
      </motion.div>

      {/* Textos da Biografia */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="text-center flex flex-col gap-6 w-full"
      >
        <p className="text-gray-300 text-base md:text-lg leading-relaxed font-light">
          <strong className="text-white font-bold">Pedro Nascimento</strong>, DJ e produtor musical há mais de 7 anos, vem espalhando sua identidade sonora em apresentações por todo o Sul do Brasil.
        </p>
        <p className="text-gray-400 text-sm md:text-base leading-relaxed font-light">
          Marcando presença por onde passa e sempre inovando a cada lançamento, ele aprimora constantemente seu set, ditando e incluindo novas tendências no cenário do <strong className="text-blue-400 font-bold">Mega Funk</strong>.
        </p>
      </motion.div>

      {/* Destaque Massivo de Streams */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
        className="w-full mt-10 p-8 rounded-3xl bg-zinc-900 border border-blue-500/30 shadow-[0_0_40px_rgba(59,130,246,0.15)] flex flex-col items-center justify-center text-center group hover:border-blue-500/60 transition-colors"
      >
        <h3 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-blue-200 tracking-tighter drop-shadow-lg group-hover:scale-105 transition-transform duration-500">
          +2 MILHÕES
        </h3>
        <span className="text-xs md:text-sm font-black tracking-[0.3em] uppercase text-gray-400 mt-3">
          De Streams no Spotify
        </span>
      </motion.div>

      {/* Collabs e Top Cidades em Grid */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
        className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 w-full"
      >
        <div className="flex flex-col items-center md:items-start text-center md:text-left bg-zinc-800/30 p-6 rounded-2xl border border-zinc-800/50">
          <h4 className="text-blue-400 text-xs font-black tracking-widest uppercase mb-3">
            Collabs de Peso
          </h4>
          <p className="text-gray-400 text-sm leading-relaxed">
            Trabalhos ao lado dos maiores artistas da cena, incluindo <strong className="text-gray-200">Dj Ari SL, Sanchezz, Dj Bratti SC, Dj Fracari</strong>, entre outros.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-start text-center md:text-left bg-zinc-800/30 p-6 rounded-2xl border border-zinc-800/50">
          <h4 className="text-blue-400 text-xs font-black tracking-widest uppercase mb-3">
            Top Cidades
          </h4>
          <p className="text-gray-400 text-sm leading-relaxed">
            Seu público fiel está massivamente concentrado em <strong className="text-gray-200">Curitiba, Porto Alegre, São Paulo, Florianópolis e Joinville</strong>.
          </p>
        </div>
      </motion.div>

    </section>
  );
}