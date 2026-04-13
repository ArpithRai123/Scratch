import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Drama Playground', path: '/drama-playground' },
  { name: 'Sustainability', path: '/sustainable-boards' },
  { name: 'Illustrations', path: '/illustrations' },
  { name: 'Bani', path: '/project-bani' },
  { name: 'Prints', path: '/prints' },
  { name: 'Contact', path: '/contact' }
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-[100] top-0 transition-all duration-700 ease-smooth ${
      scrolled ? 'py-3 backdrop-blur-xl bg-inshaDark/80 border-b border-white/10 shadow-2xl' : 'py-6 bg-transparent mix-blend-difference'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="text-xl md:text-2xl font-serif font-bold tracking-widest text-shadow-sm text-white">
          INSHA.
        </Link>
        
        <div className="hidden lg:flex space-x-6">
          {navLinks.map((link) => {
             const isActive = location.pathname === link.path;
             return (
              <Link 
                key={link.path} 
                to={link.path}
                className={`text-xs font-sans tracking-wider uppercase transition-all duration-500 hover:text-inshaRust ${isActive ? 'text-inshaRust font-bold' : 'text-gray-300'}`}
              >
                {link.name}
              </Link>
             )
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
