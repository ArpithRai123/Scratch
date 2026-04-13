import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="min-h-screen bg-inshaLight pt-32 pb-24 px-6 md:px-16 flex flex-col lg:flex-row items-center justify-center gap-16 overflow-hidden relative"
    >
       {/* Background Typography */}
       <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[20vw] font-serif font-black text-gray-200 whitespace-nowrap z-0 pointer-events-none select-none">
          THANK YOU
       </div>

       {/* Left Collection Visual */}
       <motion.div 
         initial={{ x: -50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ duration: 1 }} viewport={{ once: true }}
         className="relative z-10 w-full lg:w-1/2 flex flex-col md:flex-row items-center justify-center gap-6"
       >
          <div className="w-full md:w-64 aspect-[3/4] bg-white p-2 shadow-2xl transform md:-rotate-6 hover:rotate-0 hover:scale-105 transition-all duration-500">
             <img src="https://inshastyle.my.canva.site/_assets/media/535057414c57f7378a15999666ceb21f.jpg" className="w-full h-full object-cover" alt="Final Collection Sketch" />
          </div>
          <div className="w-full md:w-80 aspect-[4/5] bg-white p-2 shadow-xl transform md:rotate-3 md:-mt-20 hover:rotate-0 hover:scale-105 transition-all duration-500">
             <img src="https://inshastyle.my.canva.site/_assets/media/8237d1f4d521f3a6d169efa383a23354.jpg" className="w-full h-full object-cover" alt="Final Collection Studio" />
          </div>
       </motion.div>

       {/* Right Contact Info */}
       <motion.div 
         initial={{ x: 50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ duration: 1 }} viewport={{ once: true }}
         className="relative z-10 w-full lg:w-1/3 flex flex-col glass-dark rounded-[3rem] p-12 text-white shadow-2xl"
       >
          <h2 className="text-4xl font-serif text-inshaMatcha mb-2">Insha Siddiqui</h2>
          <h3 className="text-sm font-sans tracking-[0.3em] text-gray-400 uppercase mb-10">Fashion Stylist</h3>

          <div className="space-y-6">
             <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                   <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                </div>
                <a href="tel:8400030232" className="font-sans text-lg text-gray-200 hover:text-white transition-colors">8400030232</a>
             </div>
             
             <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                   <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                </div>
                <a href="mailto:inshasiddiquimails@gmail.com" className="font-sans text-lg text-gray-200 hover:text-white transition-colors">inshasiddiquimails<br/>@gmail.com</a>
             </div>
          </div>
       </motion.div>
    </motion.div>
  );
};

export default Contact;
