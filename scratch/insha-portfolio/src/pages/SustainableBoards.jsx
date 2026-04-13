import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const SustainableBoards = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="min-h-screen bg-[#1c1c1c] text-inshaLight pt-32 pb-24 px-6 md:px-16"
    >
      <div className="max-w-7xl mx-auto">
         <div className="mb-16 text-center">
            <h1 className="text-5xl md:text-6xl font-serif mb-4 text-inshaMatcha">Mood & Sustainable Boards</h1>
            <p className="font-sans text-gray-400 max-w-2xl mx-auto text-lg tracking-wide">
               Addressing environmental impact through zero-waste patterning and conscious material selection.
            </p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto">
            <motion.div 
              initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }}
              className="md:col-span-8 overflow-hidden rounded-xl relative group shadow-2xl"
            >
               <img src="https://inshastyle.my.canva.site/_assets/media/aab7af40bbb61d00a8dd9195ac4a6478.jpg" alt="Mountains of Textile Waste & Concept" className="w-full h-full object-cover aspect-video group-hover:scale-105 transition-transform duration-1000" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
               <div className="absolute bottom-6 left-6 glass px-6 py-3 rounded-md border border-white/20">
                  <h3 className="font-serif text-xl font-bold text-white tracking-widest">Sustainability & Waste</h3>
               </div>
            </motion.div>

            <motion.div 
              initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="md:col-span-4 bg-inshaPlum/20 rounded-xl p-8 border border-white/5 flex flex-col justify-center"
            >
               <h3 className="text-2xl font-serif text-inshaRust mb-4">Color Palette</h3>
               <div className="space-y-4 font-sans text-sm">
                  <div className="flex items-center gap-4"><div className="w-8 h-8 rounded-full bg-[#c5d5c5]"></div> <span>COOL MATCHA</span></div>
                  <div className="flex items-center gap-4"><div className="w-8 h-8 rounded-full bg-[#4a2537]"></div> <span>MIDNIGHT PLUM</span></div>
                  <div className="flex items-center gap-4"><div className="w-8 h-8 rounded-full bg-[#b84d31]"></div> <span>INTENSE RUST</span></div>
                  <div className="flex items-center gap-4"><div className="w-8 h-8 rounded-full bg-[#7a7a7a]"></div> <span>SUSTAINED GREY</span></div>
               </div>
            </motion.div>

            <motion.div 
              initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }}
              className="md:col-span-6 grid grid-cols-2 gap-4"
            >
              <div className="rounded-xl overflow-hidden aspect-square border border-white/10 group shadow-lg bg-white">
                <img src="https://inshastyle.my.canva.site/_assets/media/c6656a354df03b7ee591b1cfd9eb73aa.png" className="w-full h-full object-contain filter brightness-90 group-hover:brightness-110 transition-all duration-700" alt="Technical Layout" />
              </div>
              <div className="rounded-xl overflow-hidden aspect-square border border-white/10 group shadow-lg bg-white">
                <img src="https://inshastyle.my.canva.site/_assets/media/bfd5f3b2594ed555c060e82a4c27808b.png" className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-700" alt="Doodles & Sketches" />
              </div>
            </motion.div>

            <motion.div 
              initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="md:col-span-6 flex flex-col justify-center px-4"
            >
               <h3 className="text-3xl font-serif mb-6 text-white text-outline">Material Narrative</h3>
               <p className="text-gray-400 font-sans leading-relaxed mb-6">
                 Doodles and technical sketches demonstrating the pattern-making process aimed at absolute zero-waste construction.
               </p>
               <p className="text-gray-500 font-sans text-sm border-l-2 border-inshaRust pl-4 italic mb-12">
                  "The fashion industry generates 4-10% of global GHG emissions. Our technical sketches replace excess with Kantha patchwork and strategic flared cuts."
               </p>
               
               <div>
                  <Link to="/illustrations" className="group inline-flex items-center gap-4 text-white hover:text-inshaRust transition-all duration-500">
                     <span className="font-sans uppercase tracking-[0.2em] text-xs font-bold border-b border-white/30 pb-1 group-hover:border-inshaRust">Next: Final Illustrations</span>
                     <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                  </Link>
               </div>
            </motion.div>

         </div>
      </div>
    </motion.div>
  );
};

export default SustainableBoards;
