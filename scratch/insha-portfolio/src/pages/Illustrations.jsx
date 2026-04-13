import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const illustrations = [
  "https://inshastyle.my.canva.site/_assets/media/77de9d2321fb1cdea8c724d147f649b1.png",
  "https://inshastyle.my.canva.site/_assets/media/05a20bdeffa83536d37903fce7273376.png",
  "https://inshastyle.my.canva.site/_assets/media/7cad42d2734b9a2bd9f889f69d2a5daa.jpg"
];

const Illustrations = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-inshaGrey pt-32 pb-24 px-6 md:px-16"
    >
       <div className="max-w-7xl mx-auto flex flex-col items-center">
          <h1 className="text-6xl md:text-8xl font-serif font-black text-inshaDark mb-4 tracking-tighter mix-blend-overlay opacity-30 absolute top-24 pointer-events-none">SKETCH TO LIFE</h1>
          
          <div className="relative z-10 w-full text-center mt-12 mb-20">
             <h2 className="text-4xl font-serif text-inshaDark">Final Illustrations</h2>
             <div className="w-20 h-0.5 bg-inshaRust mx-auto mt-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full mb-24">
            {illustrations.map((src, index) => (
               <motion.div 
                 key={index}
                 initial={{ y: 100, opacity: 0 }}
                 whileInView={{ y: 0, opacity: 1 }}
                 viewport={{ once: true, margin: "-100px" }}
                 transition={{ duration: 0.8, delay: index * 0.2 }}
                 className="group cursor-default relative aspect-[3/4] overflow-hidden bg-white shadow-[0_20px_40px_rgba(0,0,0,0.1)] p-4 transform hover:-translate-y-4 hover:rotate-1 transition-all duration-500"
               >
                 <img src={src} className="w-full h-full object-contain filter contrast-[1.1] opacity-90 group-hover:opacity-100 transition-opacity" alt={`Fashion Sketch ${index + 1}`} />
                 <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-white via-white/80 to-transparent transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <p className="font-sans text-xs tracking-widest text-inshaDark uppercase font-bold text-center border-b border-inshaDark/20 pb-2">Look {index + 1}</p>
                 </div>
               </motion.div>
            ))}
          </div>

          <Link to="/project-bani" className="group inline-flex items-center gap-4 text-inshaDark hover:text-inshaRust transition-all duration-500">
             <span className="font-sans uppercase tracking-[0.2em] text-xs font-bold border-b border-black/30 pb-1 group-hover:border-inshaRust">Next: Project Bani</span>
             <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </Link>

       </div>
    </motion.div>
  );
};

export default Illustrations;
