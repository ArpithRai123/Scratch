import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ProjectBani = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="min-h-screen bg-white pt-24 pb-20 overflow-hidden relative"
    >
       <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          <motion.div 
            initial={{ x: -100, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}
            className="lg:col-span-5 flex flex-col space-y-6"
          >
             <h1 className="text-5xl md:text-7xl font-serif text-inshaDark leading-none mb-4">
                Bani by Insha Zaahir
             </h1>
             
             <p className="text-lg text-gray-500 font-sans leading-relaxed border-l-2 border-inshaDark pl-6 py-2 italic mb-6">
                Honoring traditional art. Exploring rich tones, bridal aesthetics, and deep reds through experimental textiles and intricate jewelry.
             </p>

             <div className="grid grid-cols-2 gap-4 mt-8 mb-12">
                <div className="rounded-3xl overflow-hidden shadow-lg transform -rotate-2 hover:rotate-0 transition-all duration-500 h-40">
                   <img src="https://inshastyle.my.canva.site/_assets/media/25420ee0210fea17fae60660513bb468.jpg" className="w-full h-full object-cover relative -top-8" alt="Detail 1" />
                </div>
                <div className="rounded-3xl overflow-hidden shadow-lg transform rotate-2 hover:rotate-0 transition-all duration-500 h-40">
                   <img src="https://inshastyle.my.canva.site/_assets/media/c9ab1b89015966e8e3c78ecc1cc64684.jpg" className="w-full h-full object-cover relative -top-8" alt="Detail 2" />
                </div>
             </div>

             <Link to="/prints" className="group inline-flex items-center gap-4 text-inshaDark hover:text-inshaRust transition-all duration-500">
                <span className="font-sans uppercase tracking-[0.2em] text-xs font-bold border-b border-black/30 pb-1 group-hover:border-inshaRust">Next: Floral Prints</span>
                <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
             </Link>

          </motion.div>

          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 }}
            className="lg:col-span-7 flex flex-col md:flex-row gap-6 relative justify-center items-center"
          >
             <div className="w-full md:w-3/4 h-[500px] md:h-[700px] rounded-[2rem] overflow-hidden shadow-2xl relative group z-20">
                <img src="https://inshastyle.my.canva.site/_assets/media/c0a171236fa0b0970ea08c3b0cef10f1.jpg" className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-1000" alt="Bani Styling Center" />
             </div>
             
             <div className="absolute top-10 right-0 w-1/3 h-[50vh] rounded-[2rem] shadow-2xl z-10 transform translate-x-12 rotate-3 hover:translate-x-0 transition-all duration-700 hidden md:block overflow-hidden">
                <img src="https://inshastyle.my.canva.site/_assets/media/6148f3d25e2e2f02299148a09d769b28.jpg" className="w-full h-full object-cover" alt="Bani secondary shot" />
             </div>
          </motion.div>

       </div>
    </motion.div>
  );
};

export default ProjectBani;
