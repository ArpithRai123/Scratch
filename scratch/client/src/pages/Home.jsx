import { useState, useEffect, useRef } from 'react';
import {
  ArrowRight, Sparkles, ShieldCheck, Zap, Truck, Phone,
  CheckCircle, ChevronLeft, ChevronRight, Star, Building2,
  BadgeCheck, Clock, Award
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { BRAND_DATA } from '../components/BrandBadge';

/* ── Animated counter ───────────────────────────────────────────────── */
const Counter = ({ target, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      observer.disconnect();
      const num = parseInt(String(target).replace(/\D/g, ''));
      const dur = 1500;
      const step = Math.ceil(num / (dur / 16));
      let cur = 0;
      const t = setInterval(() => {
        cur = Math.min(cur + step, num);
        setCount(cur);
        if (cur >= num) clearInterval(t);
      }, 16);
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  const formatted = String(target).includes(',')
    ? count.toLocaleString() : count;
  return <span ref={ref}>{formatted}{suffix}</span>;
};

const Home = () => {
  const navigate = useNavigate();

  const heroSliders = [
    {
      img: 'https://msco.co.in/wp-content/uploads/2021/09/mobile_banner_slider1-1.png',
      headline: 'Build With\nConfidence',
      sub: 'Premium structural & finishing materials delivered to your site in Bangalore.',
      tag: 'Trusted by 500+ Contractors',
      accent: '#004c8f',
    },
    {
      img: 'https://msco.co.in/wp-content/uploads/2021/02/lv_switch_gear.jpg',
      headline: 'Interior\nExcellence',
      sub: 'World-class plywood, hardware, and painting solutions for stunning interiors.',
      tag: '100% Genuine Products',
      accent: '#1d6fbf',
    },
    {
      img: 'https://msco.co.in/wp-content/uploads/2021/02/wires.jpg',
      headline: 'Precision\nEngineered',
      sub: 'Wires, conduits, switches & electrical solutions for every project scale.',
      tag: 'ISI Certified Stock',
      accent: '#004c8f',
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating]   = useState(false);
  const timerRef = useRef(null);

  const startTimer = () => { timerRef.current = setInterval(() => goNext(), 5500); };
  useEffect(() => { startTimer(); return () => clearInterval(timerRef.current); }, []);

  const goNext = () => {
    setIsAnimating(true);
    setTimeout(() => { setCurrentSlide(p => (p + 1) % heroSliders.length); setIsAnimating(false); }, 500);
  };
  const goPrev = () => {
    clearInterval(timerRef.current);
    setIsAnimating(true);
    setTimeout(() => { setCurrentSlide(p => (p - 1 + heroSliders.length) % heroSliders.length); setIsAnimating(false); startTimer(); }, 500);
  };
  const goSlide = (i) => { clearInterval(timerRef.current); setCurrentSlide(i); startTimer(); };

  const [categories, setCategories] = useState([]);
  const categoryMeta = {
    'Wires':                      { img: 'https://home-run.co/cdn/shop/files/wires.png',                                                      icon: '⚡', priority: 1, color: 'from-amber-500 to-yellow-400' },
    'Lighting':                   { img: 'https://home-run.co/cdn/shop/files/lighting_97b07bd1-4bcd-42d6-9219-1c935855cd55.png',              icon: '💡', priority: 2, color: 'from-yellow-400 to-orange-400' },
    'Switches & Sockets':         { img: 'https://home-run.co/cdn/shop/files/switches_and_sockets.png',                                        icon: '🔌', priority: 3, color: 'from-blue-500 to-cyan-400' },
    'Conduits & GI Boxes':        { img: 'https://home-run.co/cdn/shop/files/conduits_and_gi_boxes.png',                                      icon: '🔧', priority: 4, color: 'from-slate-500 to-gray-400' },
    'Plumbing':                   { img: 'https://home-run.co/cdn/shop/files/cpvc_pipes_and_overhead_tanks.png',                              icon: '🚿', priority: 5, color: 'from-cyan-500 to-blue-400' },
    'Sanitary & Bath Fittings':   { img: 'https://home-run.co/cdn/shop/files/sanitary_and_bath_fittings.png',                                 icon: '🛁', priority: 6, color: 'from-sky-500 to-blue-300' },
    'Painting':                   { img: 'https://home-run.co/cdn/shop/files/painting.png',                                                    icon: '🎨', priority: 7, color: 'from-rose-500 to-pink-400' },
    'Tiling':                     { img: 'https://home-run.co/cdn/shop/files/tiling.png',                                                     icon: '🏠', priority: 8, color: 'from-stone-500 to-amber-400' },
    'Waterproofing':              { img: 'https://home-run.co/cdn/shop/files/water_proofing.png',                                             icon: '💧', priority: 9, color: 'from-teal-500 to-emerald-400' },
    'Plywood':                    { img: 'https://home-run.co/cdn/shop/files/plywood_mdf_and_hdhmr.png',                                      icon: '🪵', priority: 10, color: 'from-amber-700 to-yellow-600' },
    'Fevicol':                    { img: 'https://home-run.co/cdn/shop/files/fevicol.png',                                                    icon: '🔩', priority: 11, color: 'from-red-500 to-rose-400' },
    'Cement':                     { img: 'https://home-run.co/cdn/shop/files/cement_0a0e4fd3-6cc9-4b20-ab1f-7ce4459cea39.png',                icon: '🏗️', priority: 12, color: 'from-gray-600 to-slate-500' },
    'Hinges, Channels & Handles': { img: 'https://home-run.co/cdn/shop/files/hinges_channels_and_handles.png',                               icon: '🔩', priority: 13, color: 'from-zinc-600 to-gray-500' },
    'Door Locks & Hardware':      { img: 'https://home-run.co/cdn/shop/files/general_hardware_and_tools.png',                                icon: '🔐', priority: 14, color: 'from-indigo-600 to-violet-500' },
    'Kitchen Systems':            { img: 'https://home-run.co/cdn/shop/files/kitchen_systems_and_accessories.png',                           icon: '🍴', priority: 15, color: 'from-orange-500 to-amber-400' },
    'Wardrobe & Bed Fittings':    { img: 'https://home-run.co/cdn/shop/files/wardrobe_and_bed_fittings.png',                                  icon: '🚪', priority: 16, color: 'from-violet-600 to-purple-500' },
  };

  useEffect(() => {
    fetch('http://localhost:5000/api/categories')
      .then(r => r.json())
      .then(data => {
        const mapped = data.map(c => ({
          ...c,
          img:      categoryMeta[c.name]?.img      || 'https://msco.co.in/wp-content/uploads/2021/02/carpentery.jpg',
          icon:     categoryMeta[c.name]?.icon     || '📦',
          color:    categoryMeta[c.name]?.color    || 'from-mscoBlue to-mscoGreen',
          priority: categoryMeta[c.name]?.priority || 99,
        })).sort((a, b) => a.priority - b.priority);
        setCategories(mapped);
      })
      .catch(() => {});
  }, []);

  const partners = [
    'Havells', 'Philips', 'Bosch', 'Asian Paints', 'Berger',
    'Polycab', 'Hettich', 'Crompton', 'Wipro', 'UltraTech', 'Jaquar', 'Finolex',
    'Syska', 'Anchor', 'Kajaria', 'Parryware', 'Roca', 'Ashirvad', 'Supreme', 
    'Stanley', 'Taparia', 'Karam'
  ];

  const features = [
    {
      icon: <Truck size={24} />,
      title: 'Same-Day Delivery',
      desc: 'Scheduled delivery across Bangalore & nearby areas.',
      gradient: 'from-blue-500 to-cyan-400',
      glow: 'rgba(59,130,246,0.35)',
    },
    {
      icon: <BadgeCheck size={24} />,
      title: '100% Genuine',
      desc: 'QR-verified, ISI-certified products from manufacturers.',
      gradient: 'from-emerald-500 to-green-400',
      glow: 'rgba(16,185,129,0.35)',
    },
    {
      icon: <Zap size={24} />,
      title: 'Wholesale Pricing',
      desc: 'Exclusive B2B rates for contractors, builders & firms.',
      gradient: 'from-amber-500 to-yellow-400',
      glow: 'rgba(245,158,11,0.35)',
    },
    {
      icon: <Clock size={24} />,
      title: '24 / 7 Support',
      desc: 'Dedicated account managers for every order & query.',
      gradient: 'from-violet-500 to-purple-400',
      glow: 'rgba(139,92,246,0.35)',
    },
  ];

  const stats = [
    { val: '500', suffix: '+', label: 'Satisfied Clients',   icon: <Building2 size={20} /> },
    { val: '10000', suffix: '+', label: 'Products in Stock', icon: <Award size={20} /> },
    { val: '15', suffix: '+',   label: 'Years of Trust',     icon: <Star size={20} /> },
    { val: '100', suffix: '%',  label: 'Genuine Products',   icon: <ShieldCheck size={20} /> },
  ];

  return (
    <div className="overflow-hidden bg-white selection:bg-mscoGreen/20 selection:text-mscoBlue">

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-white">

        {/* Slides */}
        {heroSliders.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${i === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
          >
            <img src={s.img} alt="" className="absolute w-full h-full object-cover object-center animate-slow-zoom" />
            <div className="absolute inset-0 bg-white/20 hover:bg-white/10 transition-colors duration-700" />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 lg:via-white/80 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-[25%] bg-gradient-to-t from-white to-transparent" />
          </div>
        ))}

        {/* Grid overlay */}
        <div className="absolute inset-0 hero-grid z-10 pointer-events-none opacity-30" />

        {/* Floating orbs */}
        <div className="absolute top-1/4 right-1/4 w-72 h-72 rounded-full bg-mscoBlue/10 blur-[100px] animate-blob z-10 pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/3 w-56 h-56 rounded-full bg-mscoOrange/10 blur-[80px] animate-blob z-10 pointer-events-none" style={{ animationDelay: '3s' }} />

        {/* Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-12 pt-36 pb-28 w-full">
          <div className="max-w-2xl">
            {/* Badge */}
            <div
              key={currentSlide + '-badge'}
              className={`inline-flex items-center gap-2.5 bg-white border border-gray-200 shadow-sm text-mscoOrange text-xs font-bold font-poppins uppercase tracking-widest px-4 py-2 rounded-full mb-7 ${isAnimating ? 'opacity-0' : 'slide-in'}`}
            >
              <span className="w-2 h-2 rounded-full bg-mscoOrange shadow-[0_0_6px_rgba(255,102,0,0.5)] animate-pulse inline-block flex-shrink-0" />
              {heroSliders[currentSlide].tag}
            </div>

            {/* Headline */}
            <h1
              key={currentSlide + '-h1'}
              className={`text-5xl sm:text-6xl lg:text-7xl font-poppins font-black text-mscoNavy leading-[1.05] tracking-tighter mb-6 whitespace-pre-line ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0 transition-all duration-700'}`}
            >
              {heroSliders[currentSlide].headline.split('\n').map((line, li) => (
                <span key={li} className={`block ${li === 1 ? 'text-mscoOrange' : ''}`}>{line}</span>
              ))}
            </h1>

            <p
              key={currentSlide + '-p'}
              className={`text-lg text-gray-600 leading-relaxed mb-10 max-w-md ${isAnimating ? 'opacity-0' : 'slide-in'}`}
              style={{ animationDelay: '80ms' }}
            >
              {heroSliders[currentSlide].sub}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <Link
                to="/products"
                className="group inline-flex items-center gap-2.5 bg-mscoOrange text-white font-poppins font-bold text-sm px-8 py-4 rounded-full transition-all duration-300 shadow-md shadow-mscoOrange/20 hover:-translate-y-0.5 hover:brightness-110"
              >
                Browse Catalog
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2.5 bg-white border border-gray-300 text-mscoNavy font-poppins font-semibold text-sm px-8 py-4 rounded-full shadow-sm transition-all duration-300 hover:bg-gray-50 hover:-translate-y-0.5"
              >
                Get a Quote
              </Link>
            </div>

            {/* Trust row */}
            <div className="flex items-center gap-5 mt-12 pt-8 border-t border-gray-200">
              <div className="flex -space-x-3">
                {[11, 12, 13, 14].map(i => (
                  <img key={i} className="w-9 h-9 rounded-full border-2 border-white object-cover ring-1 ring-gray-100 shadow-sm" src={`https://i.pravatar.cc/80?img=${i}`} alt="" />
                ))}
              </div>
              <div className="text-sm text-gray-600">
                <span className="text-mscoNavy font-bold">500+</span> contractors trust us
                <div className="flex gap-0.5 mt-1">
                  {[1,2,3,4,5].map(i => <Star key={i} size={11} fill="#ff6600" className="text-mscoOrange" />)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slide counter */}
        <div className="absolute bottom-12 right-12 z-30 hidden md:flex items-center gap-3">
          <span className="text-mscoOrange font-poppins font-black text-lg">0{currentSlide + 1}</span>
          <div className="w-12 h-px bg-gray-300" />
          <span className="text-gray-400 font-poppins text-sm">0{heroSliders.length}</span>
        </div>

        {/* Arrows */}
        <button onClick={goPrev} className="hidden md:flex absolute left-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/80 border border-gray-200 text-mscoNavy shadow-sm items-center justify-center hover:bg-white transition-all hover:scale-110">
          <ChevronLeft size={18} />
        </button>
        <button onClick={goNext} className="hidden md:flex absolute right-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/80 border border-gray-200 text-mscoNavy shadow-sm items-center justify-center hover:bg-white transition-all hover:scale-110">
          <ChevronRight size={18} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {heroSliders.map((_, i) => (
            <button key={i} onClick={() => goSlide(i)}
              className={`rounded-full transition-all duration-500 ${i === currentSlide ? 'w-8 h-2 bg-mscoOrange' : 'w-2 h-2 bg-gray-400/50 hover:bg-gray-600'}`}
            />
          ))}
        </div>
      </section>

      {/* ── STATS BAR ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(90deg, #001e40 0%, #004c8f 50%, #0a5fa0 100%)' }}>
        <div className="absolute inset-0 hero-grid opacity-30" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-white text-center">
          {stats.map((s, i) => (
            <div key={i} className="flex flex-col items-center gap-1 group">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-2 group-hover:bg-white/20 transition-colors">
                {s.icon}
              </div>
              <span className="text-3xl font-poppins font-black text-white">
                <Counter target={s.val} suffix={s.suffix} />
              </span>
              <span className="text-xs text-blue-200/80 font-inter mt-1 tracking-wide">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── CATEGORIES ────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#f8fafc] relative overflow-hidden">
        {/* Decorative orbs */}
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-mscoBlue/5 blur-[80px] pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-mscoOrange/5 blur-[80px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="inline-flex items-center gap-2 text-mscoOrange font-poppins font-bold text-xs uppercase tracking-widest mb-3 bg-mscoOrange/10 px-3 py-1.5 rounded-full">
                <Sparkles size={12} /> Shop by Category
              </p>
              <h2 className="text-4xl md:text-5xl font-poppins font-black text-gray-900 leading-tight tracking-tight">
                Everything You Need,<br />
                <span className="text-gradient-warm">All in One Place</span>
              </h2>
            </div>
            <Link
              to="/products"
              className="self-start md:self-auto inline-flex items-center gap-2 bg-mscoNavy hover:bg-mscoBlue text-white font-poppins font-bold text-sm px-6 py-3 rounded-full transition-all duration-300 hover:-translate-y-0.5 shadow-md"
            >
              View All <ArrowRight size={15} />
            </Link>
          </div>

          {categories.length === 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="rounded-2xl shimmer h-64 shadow-sm" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {categories.map((cat, i) => (
                <button
                  key={i}
                  onClick={() => navigate('/products', { state: { category: cat.name } })}
                  className="group relative bg-white rounded-2xl overflow-hidden cursor-pointer text-left border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-out focus:outline-none"
                  style={{ animationDelay: `${i * 30}ms` }}
                >
                  {/* High Quality Image Area */}
                  <div className="relative aspect-[4/3] bg-gray-50 flex items-center justify-center p-6 overflow-hidden">
                    <img
                      src={cat.img}
                      alt={cat.name}
                      className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Very subtle bottom fade for text area transition */}
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-white/80 to-transparent" />
                  </div>
                  
                  {/* Clean Content Area */}
                  <div className="p-6 bg-white border-t border-gray-50">
                    <div className="flex items-center gap-3 mb-2">
                       <span className="text-xl transform group-hover:scale-110 transition-transform duration-300">{cat.icon}</span>
                       <h3 className="font-poppins font-bold text-gray-900 group-hover:text-mscoBlue transition-colors duration-300 text-lg leading-tight">
                         {cat.name}
                       </h3>
                    </div>
                    <div className="flex items-center justify-between">
                       <span className="text-gray-400 text-sm font-inter group-hover:text-gray-600 transition-colors">
                         Explore Catalog
                       </span>
                       <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-mscoOrange group-hover:text-white transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                         <ArrowRight size={14} />
                       </div>
                    </div>
                  </div>

                  {/* Accent bar at bottom */}
                  <div className="absolute bottom-0 left-0 w-0 h-1 bg-mscoOrange group-hover:w-full transition-all duration-500" />
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── WHY CHOOSE US ──────────────────────────────────────────────── */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0 hero-grid opacity-20" />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-mscoBlue/5 blur-[120px] pointer-events-none animate-blob" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-mscoOrange/5 blur-[100px] pointer-events-none animate-blob" style={{ animationDelay: '4s' }} />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-mscoBlue/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-mscoOrange/10 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="inline-flex items-center gap-2 text-mscoOrange text-xs font-poppins font-bold uppercase tracking-widest mb-4 bg-mscoOrange/10 px-4 py-2 rounded-full border border-mscoOrange/20">
              <Sparkles size={12} /> Why Mahendra Sales
            </p>
            <h2 className="text-4xl md:text-5xl font-poppins font-black text-gray-900 leading-tight tracking-tight">
              The <span className="text-gradient">Difference</span> Is Clear
            </h2>
            <p className="text-gray-600 text-base mt-4 max-w-xl mx-auto">
              Trusted by 500+ contractors, builders and firms across Bangalore for over 15 years.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <div
                key={i}
                className="group relative bg-[#fafafa] border border-gray-100 rounded-2xl p-7 hover-lift cursor-default overflow-hidden shadow-sm hover:shadow-xl"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* Glow on hover */}
                <div
                  className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(135deg, ${f.glow}, transparent)` }}
                />
                
                <div className="relative z-10">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.gradient} text-white flex items-center justify-center mb-5 shadow-sm group-hover:scale-110 transition-transform duration-300`}
                  >
                    {f.icon}
                  </div>
                  <h3 className="font-poppins font-bold text-base text-mscoNavy mb-2">{f.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-800 transition-colors">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BRAND MARQUEE ──────────────────────────────────────────────── */}
      <section className="py-20 bg-gray-50/50 border-y border-gray-100 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 text-center mb-12">
          <h3 className="text-gray-900 font-poppins font-black text-2xl mb-2">Our Trusted Partners</h3>
          <p className="text-gray-400 font-poppins text-xs uppercase tracking-[0.2em] font-bold">
            Authorised Distributor of Leading Industry Brands
          </p>
        </div>
        
        <div className="relative">
          {/* Edge Fades for smooth look */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-50 via-gray-50/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-50 via-gray-50/80 to-transparent z-10 pointer-events-none" />
          
          <div className="flex animate-marquee whitespace-nowrap items-center gap-6 py-4">
            {[...Array(4)].map((_, ai) => (
              <div key={ai} className="flex gap-6 flex-shrink-0">
                {partners.map((name, bi) => {
                  const bInfo = BRAND_DATA[name.toLowerCase()] || { bg: '#004c8f', logo: null };
                  const logo = bInfo.logo;
                  return (
                    <div
                      key={bi}
                      className="flex-shrink-0 flex items-center justify-center p-6 bg-white rounded-2xl border border-gray-100 hover:border-mscoBlue/20 shadow-sm hover:shadow-md transition-all duration-300 group w-48 h-28"
                    >
                      {logo ? (
                        <img
                          src={logo}
                          alt={name}
                          className="max-w-[80%] max-h-[80%] object-contain transition-all duration-500 hover:scale-110"
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.parentElement.innerHTML = `<span class="text-gray-400 font-poppins font-bold text-sm opacity-50">${name}</span>`;
                          }}
                        />
                      ) : (
                        <span className="text-gray-400 font-poppins font-bold text-sm tracking-tight opacity-50">{name}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-12 text-center">
           <Link to="/catalog" className="text-mscoBlue hover:text-mscoOrange font-poppins font-bold text-sm flex items-center justify-center gap-2 group transition-colors">
              Explore Brand Catalog <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
           </Link>
        </div>
      </section>

      {/* ── CTA BANNER ──────────────────────────────────────────────────── */}
      <section className="relative py-32 overflow-hidden bg-mscoNavy">
        {/* Dynamic mesh background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-mscoBlue blur-[150px] animate-blob" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-mscoOrange blur-[160px] animate-blob animation-delay-2000" />
        </div>
        
        {/* Subtle grid */}
        <div className="absolute inset-0 hero-grid opacity-10" />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="bg-mscoNavy border border-white/10 rounded-[2.5rem] p-10 md:p-20 text-center shadow-ultra overflow-hidden relative group">
            
            {/* Inner dynamic light */}
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-white text-xs font-bold font-poppins uppercase tracking-widest px-5 py-2.5 rounded-full mb-10 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
              <span className="w-2 h-2 rounded-full bg-mscoOrange shadow-[0_0_10px_#ff6600] animate-pulse" />
              Express Delivery in Bangalore
            </div>

            <h2 className="text-5xl md:text-7xl font-poppins font-black text-white leading-[1.1] tracking-tighter mb-8 drop-shadow-2xl">
              Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-mscoBlue to-mscoOrange">Build?</span>
            </h2>

            <p className="text-gray-300 text-lg md:text-xl font-lato font-light mb-14 max-w-2xl mx-auto leading-relaxed">
              Step into the future of procurement. Get exclusive B2B pricing, instant project quotes, and priority support.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-5">
              <Link
                to="/products"
                className="w-full sm:w-auto inline-flex justify-center items-center gap-3 bg-mscoOrange text-white font-poppins font-bold text-lg px-10 py-5 rounded-full hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(255,102,0,0.4)] hover:brightness-110"
              >
                Shop Catalog <ArrowRight size={20} />
              </Link>
              <Link
                to="/contact-us"
                className="w-full sm:w-auto inline-flex justify-center items-center gap-3 bg-white/5 border border-white/20 hover:border-white/50 hover:bg-white/10 text-white font-poppins font-bold text-lg px-10 py-5 rounded-full backdrop-blur-md transition-all duration-300"
              >
                Contact Sales
              </Link>
            </div>

            {/* Premium Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 pt-12 border-t border-white/10">
              {[
                { icon: <ShieldCheck size={22} className="text-mscoOrange" />, label: '100% Genuine', sub: 'ISI Certified' },
                { icon: <Truck size={22} className="text-cyan-400" />, label: 'Fast Delivery', sub: 'Across Bangalore' },
                { icon: <BadgeCheck size={22} className="text-mscoBlue" />, label: 'Authorised', sub: 'Top Brands' },
              ].map((badge, i) => (
                <div key={i} className="flex items-center justify-center gap-4 text-left group/badge hover:-translate-y-1 transition-transform">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shadow-lg group-hover/badge:bg-white/10 transition-colors">
                    {badge.icon}
                  </div>
                  <div>
                    <div className="text-white font-poppins font-bold text-sm tracking-wide">{badge.label}</div>
                    <div className="text-gray-400 text-xs font-lato">{badge.sub}</div>
                  </div>
                </div>
              ))}
            </div>
            
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
