import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Prints = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="min-h-screen bg-inshaDark text-white pt-32 pb-24 overflow-hidden relative flex items-center"
    >
       <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center flex-wrap">
         
         {/* Main hero print */}
         <div className="order-2 md:order-1 relative aspect-[4/5] overflow-hidden rounded-tr-[100px] rounded-bl-[100px] shadow-2xl group border border-white/10">
             <img src="https://inshastyle.my.canva.site/_assets/media/a00cd8a7e080288c896d3cf88ab7aa6a.jpg" alt="Floral Pattern" className="w-full h-full object-cover animate-slow-pan" />
         </div>

         <div className="order-1 md:order-2 flex flex-col items-start z-20">
             <motion.h1 
               initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
               className="text-6xl md:text-8xl font-serif text-inshaMatcha mb-6"
             >
               Floral <br/> <span className="text-outline text-white/10">Prints</span>
             </motion.h1>
             
             {/* Print swatches */}
             <div className="grid grid-cols-2 gap-4 w-full mb-16">
                <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="rounded-2xl overflow-hidden glass hover:scale-105 transition-transform duration-500 aspect-video">
                   <img src="https://inshastyle.my.canva.site/_assets/media/d25d8bb215a1d524a36b835b31698b68.jpg" className="w-full h-full object-cover mix-blend-overlay" alt="Print Application 1" />
                </motion.div>
                <div className="flex flex-col gap-4">
                  <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="rounded-2xl overflow-hidden glass hover:scale-105 transition-transform duration-500 flex-1">
                     <img src="https://inshastyle.my.canva.site/_assets/media/ee9af03219f32a68047283b627be6175.jpg" className="w-full h-full object-cover object-top filter contrast-125" alt="Print Details" />
                  </motion.div>
                  <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="rounded-2xl overflow-hidden glass hover:scale-105 transition-transform duration-500 flex-1">
                     <img src="https://inshastyle.my.canva.site/_assets/media/4c20aa60f7c54285f2cf96e336fca516.jpg" className="w-full h-full object-cover object-center filter contrast-125" alt="Print Texture" />
                  </motion.div>
                </div>
             </div>

             <Link to="/contact" className="group inline-flex items-center gap-4 text-white hover:text-inshaRust transition-all duration-500">
                <span className="font-sans uppercase tracking-[0.2em] text-xs font-bold border-b border-white/30 pb-1 group-hover:border-inshaRust">Next: Final Collection & Contact</span>
                <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
             </Link>

         </div>

       </div>
    </motion.div>
  );
};

export default Prints;
