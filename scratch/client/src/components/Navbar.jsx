import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight, Zap } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen]       = useState(false);
  const [scrolled, setScrolled]   = useState(false);
  const [scrollY, setScrollY]     = useState(0);
  const location                  = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setIsOpen(false); }, [location.pathname]);

  const navLinks = [
    { name: 'Home',       path: '/' },
    { name: 'About Us',   path: '/about-us' },
    { name: 'Catalog',    path: '/catalog' },
    { name: 'Contact',    path: '/contact-us' },
    { name: 'Admin',      path: '/admin' },
  ];

  const isActive = (path) => location.pathname === path;


  return (
    <>
      <nav
        className={`fixed w-full z-[100] transition-all duration-500 ${
          scrolled
            ? 'py-2.5 bg-white/95 backdrop-blur-2xl shadow-[0_1px_0_rgba(0,0,0,0.06),0_8px_24px_rgba(0,0,0,0.06)]'
            : 'py-4 bg-white/80 backdrop-blur-xl shadow-[0_1px_0_rgba(0,0,0,0.05)]'
        }`}
      >
        {/* Progress bar */}
        <div
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-mscoBlue via-[#1d6fbf] to-mscoOrange transition-all duration-100"
          style={{ width: `${Math.min(100, (scrollY / (document.body.scrollHeight - window.innerHeight)) * 100)}%` }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12">

            {/* Logo */}
            <Link to="/" className="group flex-shrink-0">
              <div className={`relative rounded-xl overflow-hidden transition-all duration-300 group-hover:scale-105 bg-white shadow-sm border border-gray-100 p-1.5`}>
                <img
                  src="https://msco.co.in/wp-content/uploads/2021/09/MSCO_TM_Logo.jpg"
                  alt="Mahendra Sales Corp"
                  className="h-8 w-auto object-contain"
                />
              </div>
            </Link>

            {/* Desktop nav — floating pill */}
            <div className={`hidden md:flex items-center gap-0.5 rounded-full px-1.5 py-1.5 transition-all duration-500 bg-white/80 border border-gray-200/60 shadow-sm`}>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative px-4 py-2 rounded-full text-[13px] font-poppins font-semibold transition-all duration-300 ${
                    isActive(link.path)
                      ? 'bg-gradient-to-r from-mscoBlue to-[#1d6fbf] text-white shadow-md'
                      : 'text-gray-600 hover:text-mscoBlue hover:bg-gray-100'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                to="/contact-us"
                className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-poppins font-bold text-sm text-white overflow-hidden transition-all duration-300 hover:-translate-y-0.5 shadow-md shadow-mscoOrange/20"
              >
                {/* Gradient background */}
                <span className="absolute inset-0 bg-mscoOrange transition-all duration-300 group-hover:brightness-110" />
                <span className="relative flex items-center gap-2">
                  <Zap size={14} />
                  Get Quote
                </span>
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2.5 rounded-xl transition-all duration-300 bg-gray-100 text-gray-800 hover:bg-gray-200"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu — full-screen overlay */}
      <div
        className={`md:hidden fixed inset-0 z-[99] transition-all duration-500 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsOpen(false)} />

        {/* Panel */}
        <div
          className={`absolute top-0 right-0 h-full w-72 bg-white shadow-[0_0_60px_rgba(0,0,0,0.25)] transition-transform duration-500 ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
            <div className="flex items-center">
              <img src="https://msco.co.in/wp-content/uploads/2021/09/MSCO_TM_Logo.jpg" alt="Mahendra Sales Corp" className="h-8 w-auto" />
            </div>
            <button onClick={() => setIsOpen(false)} className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors">
              <X size={18} />
            </button>
          </div>

          <nav className="px-4 py-4 space-y-1">
            {navLinks.map((link, i) => (
              <Link
                key={link.name}
                to={link.path}
                style={{ animationDelay: `${i * 50}ms` }}
                className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-poppins font-semibold transition-all duration-300 ${
                  isActive(link.path)
                    ? 'bg-mscoOrange/10 text-mscoOrange border border-mscoOrange/20'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                {link.name}
                {isActive(link.path) && <ChevronRight size={14} className="text-mscoBlue" />}
              </Link>
            ))}
          </nav>

          <div className="px-4 pt-2 pb-6">
            <Link
              to="/contact-us"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-mscoOrange text-white font-poppins font-bold text-sm shadow-md hover:brightness-110 transition-all"
            >
              <Zap size={15} /> Get a Quote
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
