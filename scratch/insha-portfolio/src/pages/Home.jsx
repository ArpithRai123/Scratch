import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-black w-full overflow-hidden relative"
    >
      {/* Decorative Crosshair */}
      <div className="absolute top-20 left-20 z-20 hidden lg:flex items-center justify-center">
         <div className="w-[1px] h-10 bg-white/50 absolute"></div>
         <div className="h-[1px] w-10 bg-white/50 absolute"></div>
      </div>

      {/* Left Typography Side - Classic Stark Beauty */}
      <div className="flex flex-col justify-center items-center lg:items-start lg:pl-32 p-12 relative z-10 border-r border-white/10">
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1, delay: 0.3 }}
           className="text-center lg:text-left space-y-12"
        >
          <h1 className="text-6xl md:text-7xl lg:text-[5.5rem] font-serif text-white leading-tight tracking-wide">
            <span className="block">FASHION</span>
            <span className="block">STYLISTING</span>
            <span className="block">PORTFOLIO</span>
          </h1>

          <Link to="/about" className="group inline-flex items-center gap-4 text-white hover:text-inshaRust transition-all duration-500">
             <span className="font-sans uppercase tracking-[0.2em] text-xs font-bold border-b border-white/30 pb-1 group-hover:border-inshaRust">Next: About Insha</span>
             <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </Link>
        </motion.div>
      </div>

      {/* Right Image Side */}
      <div className="relative h-[60vh] lg:h-screen w-full overflow-hidden">
        <motion.img 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
          src="https://inshastyle.my.canva.site/_assets/media/cbe6e168140745a340e240b9c026ed20.jpg" 
          alt="Runway Model" 
          className="absolute inset-0 w-full h-full object-cover origin-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 lg:hidden"></div>
      </div>

    </motion.div>
  );
};

export default Home;
