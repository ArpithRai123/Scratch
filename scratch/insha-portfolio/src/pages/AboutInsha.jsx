import React from 'react';
import { motion } from 'framer-motion';

const AboutInsha = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="min-h-screen grid grid-cols-1 lg:grid-cols-2 w-full overflow-hidden"
    >
      {/* Left Portrait Side - Black */}
      <div className="bg-black flex flex-col justify-center items-center p-12 lg:p-24 relative overflow-hidden border-r border-white/10">
        
        <motion.div 
           initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}
           className="relative z-10 flex flex-col items-center"
        >
          {/* Arched Portrait Container */}
          <div className="w-[300px] h-[400px] border border-white/30 rounded-t-[150px] overflow-hidden mb-8 shadow-2xl hover-lift">
             <img 
               src="https://inshastyle.my.canva.site/_assets/media/77861097c2da9a519be454ae56cbe8ba.jpg" 
               alt="Insha" 
               className="w-full h-full object-cover filter contrast-125"
             />
          </div>
          
          <h2 className="text-5xl font-serif text-white tracking-widest mb-2">INSHA</h2>
          <p className="text-gray-400 font-sans uppercase tracking-[0.2em] text-sm">Fashion Designer</p>
        </motion.div>

      </div>

      {/* Right Text Side - Slate Grey */}
      <div className="bg-[#1f2122] flex flex-col justify-center p-12 lg:p-24 text-gray-300">
         <motion.div 
           initial={{ x: 50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 }}
           className="mb-16"
         >
            <h3 className="text-sm font-sans tracking-[0.4em] uppercase text-white/60 mb-6 border-l border-white/30 pl-4">About</h3>
            <p className="font-serif leading-relaxed text-2xl text-white">
               A dedicated and innovative fashion stylist and designer with a passion for blending classical heritage narratives with avant-garde sustainability. With a profound understanding of textiles and silhouettes, my work aims to redefine structural aesthetics while keeping environmental consciousness at the absolute forefront.
            </p>
         </motion.div>

         <motion.div 
           initial={{ x: 50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.4 }}
         >
            <h3 className="text-sm font-sans tracking-[0.4em] uppercase text-white/60 mb-6 border-l border-white/30 pl-4">Skills</h3>
            
            <div className="space-y-6">
                <div>
                   <h4 className="font-sans font-bold text-white mb-2 tracking-widest uppercase text-xs">Styling & Creation</h4>
                   <ul className="flex flex-wrap gap-3">
                     {['Editorial Styling', 'Trend Forecasting', 'Garment Construction', 'Textile Selection', 'Pattern Making'].map(skill => (
                       <li key={skill} className="px-4 py-2 border border-white/10 rounded-full text-sm font-sans glass-dark hover:bg-white/10 transition-colors">{skill}</li>
                     ))}
                   </ul>
                </div>
                <div>
                   <h4 className="font-sans font-bold text-white mb-2 tracking-widest uppercase text-xs">Digital & Visual</h4>
                   <ul className="flex flex-wrap gap-3">
                     {['Creative Direction', 'Lookbook Curation', 'Adobe Creative Suite', 'Fashion Illustration'].map(skill => (
                       <li key={skill} className="px-4 py-2 border border-white/10 rounded-full text-sm font-sans glass-dark hover:bg-white/10 transition-colors">{skill}</li>
                     ))}
                   </ul>
                </div>
            </div>
            
            <div className="mt-16">
              <Link to="/bandhani" className="inline-flex items-center gap-4 border border-white/20 px-8 py-4 rounded-full hover:bg-white hover:text-black transition-all duration-500 text-white group">
                 <span className="font-sans uppercase tracking-[0.2em] text-xs font-bold">Next: Bandhani Video Collection</span>
                 <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </Link>
            </div>
         </motion.div>
      </div>

    </motion.div>
  );
};

export default AboutInsha;
