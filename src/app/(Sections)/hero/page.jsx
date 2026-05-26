"use client";

import React from 'react';
import { motion } from 'framer-motion';
import coverphoto from '../../../../public/assets/cover.jpg';
import Image from 'next/image';

const JerseyHero = () => {
  // Animation variants
  const containerVars = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const itemVars = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    // Changed h-screen to h-[60vh] (Approx 1/2 screen)
    <section className="relative h-[55vh] min-h-[400px] w-full overflow-hidden bg-[#020617]">
      {/* 1. BACKGROUND IMAGE */}
      <Image
        src={coverphoto}
        alt="Football Jerseys Collection"
        className="absolute inset-0 h-full w-full object-cover object-center scale-105"
        priority
      />

      {/* 2. GRADIENT OVERLAY (Darker for better text readability) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80 backdrop-blur-[2px]" />

      {/* 3. CONTENT LAYER */}
      <div className="relative z-10 flex h-full items-center justify-center px-4 text-center">
        <motion.div
          variants={containerVars}
          initial="hidden"
          animate="visible"
          className="max-w-5xl"
        >
          {/* Welcome Text */}
          <motion.p
            variants={itemVars}
            className="mb-1 text-xs font-bold uppercase tracking-[0.4em] text-cyan-400 md:text-sm"
          >
            Premium Quality
          </motion.p>

          {/* Brand Name - Styled like the logo */}
          <motion.h1
            variants={itemVars}
            className="mb-4 text-5xl font-black italic tracking-tighter text-white md:text-7xl lg:text-8xl"
          >
            JERSEY BROTHERS 
            <span className="ml-3 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              BD
            </span>
          </motion.h1>

          {/* Subtext and Line */}
          <motion.div
            variants={itemVars}
            className="flex flex-col items-center justify-center space-y-6"
          >
            {/* Gradient Line matching logo */}
            <div className="h-[3px] w-24 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full" />
            
            <p className="max-w-lg text-base font-light tracking-wide text-gray-200 md:text-xl uppercase">
              The Home of <span className="font-bold text-white">Authentic</span> Kits
            </p>

            {/* Call to Action Button */}
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(6, 182, 212, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="group relative overflow-hidden rounded-sm bg-white px-10 py-3 text-sm font-black uppercase tracking-widest text-black transition-all hover:text-white"
            >
              <span className="relative z-10">Explore Shop</span>
              <div className="absolute inset-0 z-0 translate-x-[-100%] bg-gradient-to-r from-cyan-500 to-purple-600 transition-transform duration-300 group-hover:translate-x-0" />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle Bottom Glow to blend with next section */}
      <div className="absolute bottom-0 h-24 w-full bg-gradient-to-t from-black to-transparent" />
    </section>
  );
};

export default JerseyHero;