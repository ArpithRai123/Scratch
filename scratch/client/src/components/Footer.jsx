import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowRight, Instagram, Facebook, Linkedin, Zap, Shield, Award } from 'lucide-react';
import {
  OFFICE_ADDRESS_LINES,
  OFFICE_MAP_URL,
  SALES_EMAIL_GMAIL_URL,
  SALES_PHONE_DISPLAY,
  SALES_PHONE_HREF,
} from '../config/contact';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-mscoNavy text-gray-400 overflow-hidden">

      {/* ── Decorative background ──────────────────────────────── */}
      <div className="absolute inset-0 hero-grid opacity-20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-mscoBlue/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-mscoOrange/5 blur-[120px] pointer-events-none" />
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* ── Newsletter banner ─────────────────────────────────── */}
      <div className="relative z-10 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <div className="bg-gradient-to-br from-mscoBlue/20 to-mscoOrange/10 border border-white/8 rounded-3xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
            {/* Inner glow */}
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-mscoOrange/10 blur-[80px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-mscoBlue/20 blur-[80px] pointer-events-none" />

            <div className="relative z-10 lg:w-1/2">
              <div className="inline-flex items-center gap-2 text-mscoOrange text-[11px] font-poppins font-bold uppercase tracking-widest mb-3 bg-white/10 px-3 py-1.5 rounded-full border border-white/20">
                <Zap size={10} /> B2B Updates
              </div>
              <h3 className="text-2xl md:text-3xl font-poppins font-black text-white mb-2 tracking-tight">
                Stay ahead in Infrastructure.
              </h3>
              <p className="text-gray-400 font-inter text-sm max-w-sm leading-relaxed">
                Get the latest product drops, pricing alerts and exclusive B2B deals.
              </p>
            </div>

            <div className="relative z-10 lg:w-1/2 w-full flex max-w-md">
              <input
                type="email"
                placeholder="Enter your business email"
                className="w-full bg-white/6 border border-white/15 text-white placeholder-gray-500 px-5 py-3.5 rounded-l-2xl text-sm font-inter focus:outline-none focus:ring-2 focus:ring-mscoOrange/40 focus:border-mscoOrange/30 transition-all"
              />
              <button className="bg-mscoOrange hover:brightness-110 text-white px-6 py-3.5 rounded-r-2xl font-poppins font-bold text-sm transition-all hover:shadow-[0_0_24px_rgba(255,102,0,0.5)] whitespace-nowrap">
                Subscribe →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main footer grid ──────────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-5 group">
              <div className="bg-white rounded-xl p-2 shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_32px_rgba(0,76,143,0.4)] transition-shadow group-hover:scale-105 transform duration-300 inline-block">
                <img
                  src="https://msco.co.in/wp-content/uploads/2021/09/MSCO_TM_Logo.jpg"
                  alt="Mahendra Sales Corp"
                  className="h-9 w-auto object-contain"
                />
              </div>
            </Link>
            <p className="text-gray-500 font-inter text-[13px] leading-relaxed mb-6 max-w-[220px]">
              Trusted wholesale partner for premium infrastructure products since 2011. Serving 500+ contractors across Bangalore.
            </p>

            {/* Trust badges */}
            <div className="flex flex-col gap-2 mb-7">
              {[
                { icon: <Shield size={12} />, label: '100% Genuine Products' },
                { icon: <Award size={12} />,  label: '15+ Years of Trust' },
                { icon: <Zap size={12} />,    label: 'Same-Day Delivery' },
              ].map((b, i) => (
                <div key={i} className="flex items-center gap-2 text-[12px] text-gray-500 font-inter">
                  <span className="text-mscoOrange">{b.icon}</span>
                  {b.label}
                </div>
              ))}
            </div>

            {/* Social icons */}
            <div className="flex gap-2.5">
              {[
                { href: 'https://facebook.com', icon: <Facebook size={16} />, hoverBg: '#1877F2', shadow: '24,119,242' },
                { href: 'https://instagram.com', icon: <Instagram size={16} />, hoverBg: '#E1306C', shadow: '225,48,108' },
                { href: 'https://linkedin.com', icon: <Linkedin size={16} />, hoverBg: '#0A66C2', shadow: '10,102,194' },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center text-gray-500 hover:text-white transition-all duration-300 hover:-translate-y-1"
                  style={{
                    '--hover-bg': s.hoverBg,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.backgroundColor = s.hoverBg; e.currentTarget.style.boxShadow = `0 8px 20px rgba(${s.shadow},0.4)`; e.currentTarget.style.borderColor = 'transparent'; }}
                  onMouseLeave={e => { e.currentTarget.style.backgroundColor = ''; e.currentTarget.style.boxShadow = ''; e.currentTarget.style.borderColor = ''; }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-poppins font-bold text-[13px] uppercase tracking-widest mb-5 flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-mscoOrange inline-block" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Home',       path: '/' },
                { label: 'About Us',   path: '/about-us' },
                { label: 'Products',   path: '/products' },
                { label: 'Catalog',    path: '/catalog' },
                { label: 'Contact Us', path: '/contact-us' },
              ].map(link => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-2 text-[13px] font-inter text-gray-500 hover:text-white transition-all duration-300"
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-300 text-mscoOrange" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Top categories */}
          <div>
            <h4 className="text-white font-poppins font-bold text-[13px] uppercase tracking-widest mb-5 flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-mscoBlue inline-block" />
              Top Categories
            </h4>
            <ul className="space-y-3">
              {['Wires & Cables', 'LED Lighting', 'Plumbing', 'Sanitary Fittings', 'Painting', 'Plywood & Hardware'].map(cat => (
                <li key={cat}>
                  <Link
                    to="/products"
                    className="group inline-flex items-center gap-2 text-[13px] font-inter text-gray-500 hover:text-mscoOrange transition-all duration-300"
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-300 text-mscoOrange" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">{cat}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-poppins font-bold text-[13px] uppercase tracking-widest mb-5 flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-accent-amber inline-block" style={{ background: '#f59e0b' }} />
              Get In Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center text-mscoOrange flex-shrink-0 group-hover:bg-mscoOrange group-hover:text-white group-hover:border-transparent transition-all duration-300 mt-0.5">
                  <MapPin size={15} />
                </div>
                <a
                  href={OFFICE_MAP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[13px] font-inter leading-relaxed underline-offset-4 group-hover:text-white/80 hover:underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/15"
                  aria-label="Open office location in Google Maps"
                >
                  {OFFICE_ADDRESS_LINES.map((line, index) => (
                    <span key={line}>
                      {line}
                      {index < OFFICE_ADDRESS_LINES.length - 1 ? <br /> : null}
                    </span>
                  ))}
                </a>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center text-mscoBlue flex-shrink-0 group-hover:bg-mscoBlue group-hover:text-white group-hover:border-transparent transition-all duration-300">
                  <Phone size={15} />
                </div>
                <a
                  href={SALES_PHONE_HREF}
                  className="text-[13px] font-inter hover:text-white transition-colors"
                  aria-label="Call sales"
                >
                  {SALES_PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center text-amber-500 flex-shrink-0 group-hover:bg-amber-500 group-hover:text-white group-hover:border-transparent transition-all duration-300">
                  <Mail size={15} />
                </div>
                <a
                  href={SALES_EMAIL_GMAIL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[13px] font-inter hover:text-amber-400 transition-colors"
                  aria-label="Email info@msco.co.in via Gmail"
                >
                  info@msco.co.in
                </a>
              </li>
            </ul>

            {/* CTA */}
            <Link
              to="/contact-us"
              className="group mt-8 inline-flex items-center gap-2 bg-mscoOrange hover:brightness-110 text-white text-[12px] font-poppins font-bold px-5 py-3 rounded-xl transition-all duration-400 hover:shadow-md hover:-translate-y-0.5"
            >
              <Zap size={13} className="group-hover:animate-pulse" />
              Request a Quote
              <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ─────────────────────────────────────────── */}
      <div className="relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-gray-600 font-inter text-[12px]">
            © {year} <span className="text-mscoBlue font-poppins font-semibold">Mahendra Sales Corp</span>. All rights reserved.
          </p>
          <div className="flex gap-5 text-[12px] font-inter text-gray-600">
            {['Privacy Policy', 'Terms of Service', 'Sitemap'].map(l => (
              <a key={l} href="#" className="hover:text-white transition-colors animated-underline">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
