import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const DramaPlayground = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      className="min-h-screen bg-inshaLight flex flex-col items-center pt-32 pb-24 px-6 md:px-16 overflow-hidden"
    >
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Visual Composition */}
        <div className="relative w-full aspect-square md:aspect-auto md:h-[600px] flex items-center justify-center">
           <div className="absolute inset-0 bg-inshaRust/5 rounded-full filter blur-3xl animate-blob"></div>
           
           <motion.div 
             initial={{ scale: 0.8, rotate: -5 }} animate={{ scale: 1, rotate: 0 }} transition={{ duration: 1 }}
             className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px] rounded-full overflow-hidden border-8 border-white shadow-2xl z-10"
           >
              <img src="https://inshastyle.my.canva.site/_assets/media/21606147639e70920b4b3b5be393a2ec.jpg" className="w-full h-full object-cover animate-kenburns" alt="Drama Core" />
           </motion.div>
           
           {/* Floating secondary image */}
           <motion.div 
             initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}
             className="absolute bottom-10 -right-10 md:right-0 w-[200px] h-[300px] bg-white p-2 shadow-xl z-20"
           >
             <img src="https://inshastyle.my.canva.site/_assets/media/7995fa6d6bdc4affde9594be55846132.jpg" className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700" alt="Project detail 1" />
           </motion.div>

           {/* Additional accent image to capture depth */}
           <motion.div 
             initial={{ x: -50, top: 0, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.7, duration: 0.8 }}
             className="absolute top-0 -left-10 w-[150px] h-[200px] bg-white p-2 shadow-xl z-30 transform -rotate-6"
           >
             <img src="https://inshastyle.my.canva.site/_assets/media/69ec961c28012a3956cdf56e7836d1e1.png" className="w-full h-full object-cover" alt="Project detail 2" />
           </motion.div>
        </div>

        {/* Text Area */}
        <div className="flex flex-col space-y-8 z-30">
           <div>
              <h2 className="text-sm tracking-widest text-inshaRust font-bold uppercase mb-2">Modern & Sustainable</h2>
              <h1 className="text-5xl lg:text-7xl font-serif text-inshaDark leading-none">Drama Playground</h1>
           </div>
           
           <div className="w-12 h-1 bg-inshaDark"></div>
           
           <div className="prose prose-lg text-gray-600 font-sans leading-relaxed">
             <p>Our focus transforms the magnificent <strong>Lal Taj Mahal</strong> into a theatrical stage for traditional Kathakali dancers, merging historical architecture with vivid performance art.</p>
             <p>We blend deep-rooted mythological storytelling with contemporary style, ensuring every garment respects its cultural origins while adopting an avant-garde approach.</p>
             <p>Committed to the future of fashion, this project rigorously implements eco-friendly materials and ethical manufacturing processes, proving that true luxury is sustainable.</p>
           </div>
           
           <div className="pt-8">
              <Link to="/sustainable-boards" className="group inline-flex items-center gap-4 text-inshaDark hover:text-inshaRust transition-all duration-500">
                 <span className="font-sans uppercase tracking-[0.2em] text-xs font-bold border-b border-black/30 pb-1 group-hover:border-inshaRust">Next: Sustainable Boards</span>
                 <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </Link>
           </div>
        </div>

      </div>
    </motion.div>
  );
};

export default DramaPlayground;
