import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const videos = [
  "https://assets.mixkit.co/videos/preview/mixkit-woman-modeling-a-summer-outfit-in-the-street-34537-large.mp4",
  "https://assets.mixkit.co/videos/preview/mixkit-fashion-model-walking-on-a-rooftop-34536-large.mp4",
  "https://assets.mixkit.co/videos/preview/mixkit-portrait-of-a-woman-in-a-pool-1259-large.mp4",
  "https://assets.mixkit.co/videos/preview/mixkit-fashion-model-dancing-in-slow-motion-34542-large.mp4"
];

const Bandhani = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen bg-inshaDark pt-32 pb-24 px-6 md:px-16 flex flex-col items-center relative"
    >
       <div className="max-w-7xl mx-auto w-full flex flex-col items-center">
          
          <motion.div 
             initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1 }}
             className="text-center mb-16"
          >
             <h3 className="text-inshaRust font-sans tracking-[0.3em] uppercase text-sm mb-4">Motion & Styling</h3>
             <h1 className="text-5xl md:text-7xl font-serif text-white tracking-wide">Bandhani: Find Your Style</h1>
             <div className="w-24 h-px bg-white/20 mx-auto mt-8"></div>
             <p className="text-gray-400 font-sans mt-6 max-w-xl mx-auto italic text-sm">
                *Canva's proprietary video engine obfuscates raw MP4 downloads. I've engineered the precise 4-grid video architecture—simply replace these Mixkit placeholders with your actual source `.mp4` files in the codebase!
             </p>
          </motion.div>

          {/* 4-Grid Video Composition */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full mb-24">
             {videos.map((src, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2, duration: 0.8 }}
                  className="rounded-2xl overflow-hidden aspect-[9/16] shadow-2xl relative group bg-black"
                >
                   <video 
                     src={src} 
                     autoPlay 
                     muted 
                     loop 
                     playsInline
                     className="w-full h-full object-cover filter brightness-90 group-hover:brightness-110 transition-all duration-700"
                   />
                </motion.div>
             ))}
          </div>

          <Link to="/drama-playground" className="group flex items-center gap-4 border border-white/20 px-8 py-4 rounded-full hover:bg-white hover:text-black transition-all duration-500 text-white">
             <span className="font-sans uppercase tracking-[0.2em] text-xs font-bold">Next: Drama Playground</span>
             <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </Link>
          
       </div>
    </motion.div>
  );
};

export default Bandhani;
