import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Mail, Menu, Phone, ShieldCheck, X } from 'lucide-react';
import { SALES_EMAIL_GMAIL_URL, SALES_PHONE_DISPLAY, SALES_PHONE_HREF } from '../config/contact';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about-us' },
  { name: 'Catalog', path: '/catalog' },
  { name: 'Contact', path: '/contact-us' },
  { name: 'Admin', path: '/admin' },
];

const PremiumNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setScrollY(window.scrollY);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const isActive = (path) => location.pathname === path;
  const scrollHeight =
    typeof document !== 'undefined'
      ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      : 1;
  const progress = Math.min(100, (scrollY / scrollHeight) * 100);

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-300 ${
          scrolled ? 'pt-3' : 'pt-5'
        }`}
      >
        <div className="page-shell">
          <div
            className={`surface-card-soft relative overflow-hidden px-4 sm:px-5 lg:px-6 ${
              scrolled ? 'py-3' : 'py-4'
            }`}
          >
            <div className="absolute inset-0 hero-grid opacity-15" />
            <div className="absolute -left-8 top-0 h-28 w-28 rounded-full bg-mscoBlue/10 blur-3xl" />
            <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-mscoOrange/10 blur-3xl" />

            <div className="absolute inset-x-0 bottom-0 h-[2px] bg-slate-200/70">
              <div
                className="h-full bg-gradient-to-r from-mscoBlue via-[#1566ab] to-mscoOrange"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="relative flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                <Link
                  to="/"
                  className="flex items-center"
                  onClick={() => setIsOpen(false)}
                  aria-label="Mahendra Sales Corp home"
                >
                  <div className="rounded-[22px] border border-slate-200/90 bg-white px-3 py-2 shadow-[0_16px_30px_-24px_rgba(15,23,42,0.22)]">
                    <img
                      src="https://msco.co.in/wp-content/uploads/2021/09/MSCO_TM_Logo.jpg"
                      alt="Mahendra Sales Corp"
                      className="h-9 w-auto object-contain sm:h-10"
                    />
                  </div>
                </Link>

                <div className="hidden xl:flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/90 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-600">
                  <ShieldCheck size={14} className="text-mscoGreen" />
                  Bangalore supply since 2011
                </div>
              </div>

              <div className="hidden lg:flex items-center gap-1 rounded-full border border-slate-200/80 bg-white/95 p-1 shadow-[0_16px_30px_-24px_rgba(15,23,42,0.16)]">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                      isActive(link.path)
                        ? 'bg-mscoBlue text-white shadow-[0_16px_32px_-20px_rgba(0,76,143,0.85)]'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-mscoBlue'
                    } focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mscoBlue/15`}
                    aria-current={isActive(link.path) ? 'page' : undefined}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              <div className="hidden md:flex items-center gap-3">
                <a
                  href={SALES_PHONE_HREF}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-[0_14px_28px_-20px_rgba(15,23,42,0.2)] hover:-translate-y-0.5 hover:border-mscoBlue/20 hover:text-mscoBlue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mscoBlue/12"
                >
                  <Phone size={14} />
                  {SALES_PHONE_DISPLAY}
                </a>
                <Link to="/contact-us" className="btn-primary px-5 py-3 text-[13px]">
                  Get Quote
                </Link>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen((open) => !open)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm hover:border-mscoBlue/20 hover:text-mscoBlue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mscoBlue/12 md:hidden"
                aria-label="Toggle navigation menu"
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-[99] md:hidden ${
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <div
          className={`absolute inset-0 bg-slate-950/48 backdrop-blur-sm transition-opacity duration-300 ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsOpen(false)}
        />

        <div
          id="mobile-navigation"
          className={`absolute inset-x-4 top-24 overflow-hidden rounded-[30px] border border-white/70 bg-white shadow-[0_32px_80px_-36px_rgba(15,23,42,0.38)] transition-all duration-300 ${
            isOpen ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0'
          }`}
        >
          <div className="border-b border-slate-200/80 px-5 py-5">
            <p className="font-poppins text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
              Navigation
            </p>
            <p className="mt-2 text-sm text-slate-700">
              Browse products, brands and sales support from one place.
            </p>
          </div>

          <nav className="space-y-2 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm font-semibold ${
                  isActive(link.path)
                    ? 'bg-mscoBlue text-white shadow-[0_16px_30px_-22px_rgba(0,76,143,0.8)]'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-mscoBlue'
                } focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mscoBlue/12`}
                aria-current={isActive(link.path) ? 'page' : undefined}
              >
                <span>{link.name}</span>
                <ChevronRight size={16} />
              </Link>
            ))}
          </nav>

          <div className="grid gap-3 border-t border-slate-200/80 px-4 py-4">
            <a
              href={SALES_PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mscoBlue/12"
            >
              <Phone size={14} />
              Call Sales
            </a>
            <a
              href={SALES_EMAIL_GMAIL_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mscoBlue/12"
            >
              <Mail size={14} />
              Email Us
            </a>
            <Link
              to="/contact-us"
              onClick={() => setIsOpen(false)}
              className="btn-primary w-full justify-center text-[13px]"
            >
              Talk to Sales
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default PremiumNavbar;
