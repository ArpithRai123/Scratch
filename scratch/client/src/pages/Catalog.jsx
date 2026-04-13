import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, Package, ChevronRight, Search, SlidersHorizontal } from 'lucide-react';
import { BRAND_DATA } from '../components/BrandBadge';

// Replaced BRAND_LOGOS and BRAND_FB with BRAND_DATA from BrandBadge

/* ─────────────────────────────────────────────
   CATEGORY METADATA
───────────────────────────────────────────── */
const CATEGORY_META = {
  'Wires':                      { priority:1,  icon:'⚡', desc:'Flexible, armoured & XLPE cables',          img:'https://home-run.co/cdn/shop/files/wires.png',                                                      accent:'#F97316', bg:'#FFF7ED' },
  'Lighting':                   { priority:2,  icon:'💡', desc:'LED panels, bulbs, tubes & strip lights',    img:'https://home-run.co/cdn/shop/files/lighting_97b07bd1-4bcd-42d6-9219-1c935855cd55.png',              accent:'#EAB308', bg:'#FEFCE8' },
  'Switches & Sockets':         { priority:3,  icon:'🔌', desc:'Modular switches, sockets & accessories',    img:'https://home-run.co/cdn/shop/files/switches_and_sockets.png',                                        accent:'#3B82F6', bg:'#EFF6FF' },
  'Conduits & GI Boxes':        { priority:4,  icon:'🔧', desc:'PVC conduits, GI boxes & cable management',  img:'https://home-run.co/cdn/shop/files/conduits_and_gi_boxes.png',                                      accent:'#22C55E', bg:'#F0FDF4' },
  'Plumbing':                   { priority:5,  icon:'🚿', desc:'CPVC, UPVC & PVC pipes and fittings',        img:'https://home-run.co/cdn/shop/files/cpvc_pipes_and_overhead_tanks.png',                              accent:'#0EA5E9', bg:'#F0F9FF' },
  'Sanitary & Bath Fittings':   { priority:6,  icon:'🛁', desc:'Wash basins, faucets, showers & fixtures',   img:'https://home-run.co/cdn/shop/files/sanitary_and_bath_fittings.png',                                 accent:'#A855F7', bg:'#FDF4FF' },
  'Painting':                   { priority:7,  icon:'🎨', desc:'Asian Paints, Berger, interior & exterior',  img:'https://home-run.co/cdn/shop/files/painting.png',                                                    accent:'#F43F5E', bg:'#FFF1F2' },
  'Tiling':                     { priority:8,  icon:'🏠', desc:'Kajaria, RAK & premium floor & wall tiles',  img:'https://home-run.co/cdn/shop/files/tiling.png',                                                     accent:'#64748B', bg:'#F8FAFC' },
  'Waterproofing':              { priority:9,  icon:'💧', desc:'Dr Fixit, Sika & waterproofing solutions',   img:'https://home-run.co/cdn/shop/files/water_proofing.png',                                             accent:'#06B6D4', bg:'#ECFEFF' },
  'Plywood':                    { priority:10, icon:'🪵', desc:'Marine ply, MDF, blockboard & laminates',    img:'https://home-run.co/cdn/shop/files/plywood_mdf_and_hdhmr.png',                                      accent:'#B45309', bg:'#FEF3C7' },
  'Fevicol':                    { priority:11, icon:'🔩', desc:'Fevicol SH, Marine & structural adhesives',   img:'https://home-run.co/cdn/shop/files/fevicol.png',                                                    accent:'#C2410C', bg:'#FFF7ED' },
  'Cement':                     { priority:12, icon:'🏗️', desc:'UltraTech, ACC, Dalmia & wall putty',        img:'https://home-run.co/cdn/shop/files/cement_0a0e4fd3-6cc9-4b20-ab1f-7ce4459cea39.png',                accent:'#64748B', bg:'#F1F5F9' },
  'Hinges, Channels & Handles': { priority:13, icon:'🔩', desc:'Hettich, Ebco & premium cabinet hardware',   img:'https://home-run.co/cdn/shop/files/hinges_channels_and_handles.png',                               accent:'#15803D', bg:'#F0FDF4' },
  'Door Locks & Hardware':      { priority:14, icon:'🔐', desc:'Yale, Godrej & premium door hardware',        img:'https://home-run.co/cdn/shop/files/general_hardware_and_tools.png',                                accent:'#334155', bg:'#F8FAFC' },
  'Kitchen Systems':            { priority:15, icon:'🍴', desc:'Modular kitchen fittings & accessories',      img:'https://home-run.co/cdn/shop/files/kitchen_systems_and_accessories.png',                           accent:'#BE185D', bg:'#FDF2F8' },
  'Wardrobe & Bed Fittings':    { priority:16, icon:'🚪', desc:'Wardrobe channels, slides & organizer fittings',img:'https://home-run.co/cdn/shop/files/wardrobe_and_bed_fittings.png',                              accent:'#1D4ED8', bg:'#EFF6FF' },
};

const CATEGORY_BRANDS = {
  'Wires':'Havells,Polycab,Finolex','Lighting':'Havells,Philips,Crompton',
  'Switches & Sockets':'Havells,Legrand,Anchor','Conduits & GI Boxes':'Polycab,Finolex,Supreme',
  'Plumbing':'Supreme,Ashirvad,Finolex','Sanitary & Bath Fittings':'Jaquar,Parryware,Cera',
  'Painting':'Asian Paints,Berger,Nippon','Tiling':'Kajaria,RAK,Somany',
  'Waterproofing':'Dr Fixit,Sika,Fosroc','Plywood':'Greenply,Century,Kitply',
  'Fevicol':'Fevicol,Araldite,Pidilite','Cement':'UltraTech,ACC,Dalmia',
  'Hinges, Channels & Handles':'Hettich,Ebco,Hafele','Door Locks & Hardware':'Godrej,Yale,Dorset',
  'Kitchen Systems':'Hettich,Ebco,Hafele','Wardrobe & Bed Fittings':'Hettich,Ebco,Ozone',
};

const ALL_BRANDS = [
  'Havells','Polycab','Asian Paints','Philips','Bosch','Crompton','Hettich',
  'UltraTech','Jaquar','Finolex','Wipro','Berger','Supreme','Godrej','Legrand',
  'Greenply','Fevicol','Dr Fixit','Anchor','Kajaria','Hafele','Sika','ACC','Nippon',
];

/* ─────────────────────────────────────────────
   BRAND LOGO CHIP  (image + text, with fallback)
───────────────────────────────────────────── */
const BrandChip = ({ name, small = false }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const bInfo = BRAND_DATA[name.toLowerCase()] || {};
  const logo = bInfo.logo;
  const fb   = bInfo.bg || '#004c8f';
  const init = bInfo.mark || name.slice(0,2).toUpperCase();
  const sz   = small ? 24 : 32;

  return (
    <div className={`flex-shrink-0 flex items-center gap-2 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200 cursor-default ${small ? 'px-2.5 py-1.5' : 'px-3 py-2'}`}>
      {logo && !imgFailed ? (
        <img
          src={logo} alt={name} width={sz} height={sz}
          style={{ objectFit:'contain', borderRadius:4, background:'#fff', flexShrink:0 }}
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div style={{ width:sz, height:sz, background:fb, borderRadius:6, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
          <span style={{ color:'#fff', fontSize: small ? 9 : 11, fontWeight:900, letterSpacing:'-0.5px', fontFamily:'sans-serif' }}>{init}</span>
        </div>
      )}
      <span className={`font-poppins font-bold text-gray-600 whitespace-nowrap ${small ? 'text-[10px]' : 'text-[11px]'}`}>{name}</span>
    </div>
  );
};

/* ─────────────────────────────────────────────
   ANIMATED BRAND MARQUEE  (stub — no-op)
─────────────────────────────────────────────── */
const BrandMarquee = () => null;

/* ─────────────────────────────────────────────
   MINI CHIP — brand pill inside category card image
─────────────────────────────────────────────── */
const MiniChip = ({ name }) => {
  const [f, setF] = useState(false);
  const bInfo = BRAND_DATA[name.toLowerCase()] || {};
  const lg = bInfo.logo;
  const fb = bInfo.bg || '#004c8f';
  return (
    <div
      className="flex items-center gap-1.5 bg-white/90 backdrop-blur-sm rounded-full border border-white/80 shadow px-2 py-1"
      style={{ fontSize: 9 }}>
      {lg && !f ? (
        <img src={lg} alt={name} width={14} height={14}
          style={{ objectFit:'contain', borderRadius:2 }}
          onError={() => setF(true)} />
      ) : (
        <div style={{ width:14, height:14, background:fb, borderRadius:3, display:'flex', alignItems:'center', justifyContent:'center' }}>
          <span style={{ color:'#fff', fontSize:6, fontWeight:900 }}>{name.slice(0,1)}</span>
        </div>
      )}
      <span className="font-poppins font-bold text-gray-600 whitespace-nowrap" style={{ fontSize:9 }}>{name}</span>
    </div>
  );
};

/* ─────────────────────────────────────────────
   CATEGORY CARD  (full redesign)
─────────────────────────────────────────────── */
const CategoryCard = ({ cat, brands, onClick, idx }) => {
  const [imgOk, setImgOk] = useState(true);
  const meta = CATEGORY_META[cat.name] || { accent:'#004c8f', bg:'#F8FAFC', icon:'📦', desc:'Premium selection' };

  const brandList = (brands || []).slice(0, 3);

  return (
    <button
      onClick={() => onClick(cat.name)}
      className="group relative flex flex-col rounded-2xl overflow-hidden text-left bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-out focus:outline-none w-full border border-gray-100"
      style={{ animationDelay:`${idx*45}ms` }}
    >
      {/* Sharp Image Area */}
      <div 
        className="relative w-full h-48 flex items-center justify-center p-4 bg-gray-50/50" 
      >
        {imgOk ? (
          <img
            src={cat.img}
            alt={cat.name}
            className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
            onError={() => setImgOk(false)}
          />
        ) : (
           <div className="text-5xl">{meta.icon}</div>
        )}

        {/* Brand mini-chips - Clean & subtle */}
        {brandList.length > 0 && (
          <div className="absolute top-2 right-2 flex flex-col gap-1 z-20">
            {brandList.map((b, bi) => (
              <MiniChip key={bi} name={b.name} />
            ))}
          </div>
        )}
      </div>

      {/* Clean Text Area */}
      <div className="p-5 flex flex-col flex-1 border-t border-gray-50">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-poppins font-bold text-gray-900 group-hover:text-mscoBlue transition-colors duration-300 text-sm">
            {cat.name}
          </h3>
          <ArrowRight size={14} className="text-gray-300 group-hover:text-mscoOrange group-hover:translate-x-1 transition-all duration-300" />
        </div>
        <p className="text-[12px] text-gray-400 font-inter leading-relaxed line-clamp-2">
          {meta.desc || cat.desc}
        </p>
      </div>

      {/* Subtle indicator bar */}
      <div 
        className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500" 
        style={{ backgroundColor: meta.accent }} 
      />
    </button>
  );
};

const BrandGridCell = ({ name, idx }) => {
  const [f, setF] = useState(false);
  const bInfo = BRAND_DATA[name.toLowerCase()] || {};
  const logo = bInfo.logo;
  const fb = bInfo.bg || '#004c8f';
  const init = bInfo.mark || name.slice(0,2).toUpperCase();
  return (
    <div
      className="flex flex-col items-center gap-2.5 bg-gray-50 hover:bg-white rounded-2xl border border-gray-100 hover:border-blue-100 p-4 shadow-sm hover:shadow-lg transition-all duration-300 group cursor-default"
      style={{ animationDelay:`${idx*30}ms` }}>
      <div className="w-14 h-14 flex items-center justify-center bg-white rounded-xl border border-gray-100 shadow-sm group-hover:scale-105 transition-transform duration-300">
        {logo && !f ? (
          <img src={logo} alt={name} width={44} height={44}
            style={{ objectFit:'contain', padding:3 }}
            onError={() => setF(true)} />
        ) : (
          <div style={{ width:44, height:44, background:fb, borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center' }}>
            <span style={{ color:'#fff', fontSize:13, fontWeight:900, fontFamily:'sans-serif', letterSpacing:'-0.5px' }}>{init}</span>
          </div>
        )}
      </div>
      <span className="text-[11px] font-poppins font-bold text-gray-500 group-hover:text-gray-800 text-center whitespace-nowrap transition-colors">{name}</span>
    </div>
  );
};

/* ─────────────────────────────────────────────
   BRAND FILTER BUTTON — single brand in the sticky filter bar
─────────────────────────────────────────────── */
const BrandFilterBtn = ({ name, active, onClick }) => {
  const [f, setF] = useState(false);
  const bInfo = BRAND_DATA[name.toLowerCase()] || {};
  const logo = bInfo.logo;
  const fb   = bInfo.bg || '#004c8f';
  return (
    <button
      onClick={onClick}
      className={`flex-shrink-0 flex items-center gap-2 rounded-lg border px-3 py-1.5 text-[11px] font-poppins font-bold transition-all duration-200 ${active ? 'border-mscoBlue bg-mscoBlue text-white shadow-md' : 'border-gray-200 bg-white text-gray-500 hover:border-gray-400 hover:text-gray-900'}`}
    >
      {logo && !f ? (
        <img src={logo} alt={name} width={16} height={16}
          style={{ objectFit:'contain', borderRadius:2, background:'#fff' }}
          onError={() => setF(true)} />
      ) : (
        <div style={{ width:16, height:16, background:fb, borderRadius:3, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
          <span style={{ color:'#fff', fontSize:7, fontWeight:900 }}>{name.slice(0,1)}</span>
        </div>
      )}
      {name}
    </button>
  );
};

/* ─────────────────────────────────────────────
   FEATURED BRANDS GRID
─────────────────────────────────────────────── */
const FeaturedBrandsGrid = () => {
  const brands = ALL_BRANDS.slice(0, 12);
  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <p className="inline-flex items-center gap-2 text-mscoOrange font-poppins font-bold text-xs uppercase tracking-widest mb-3 bg-mscoOrange/10 px-3 py-1.5 rounded-full">
            <Sparkles size={11} /> Authorised Brands
          </p>
          <h2 className="text-3xl font-poppins font-black text-gray-900 tracking-tight">Brands We Carry</h2>
          <p className="text-gray-400 text-sm mt-2 font-inter">Genuine, ISI-certified products from India's leading manufacturers</p>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {brands.map((name, i) => (
            <BrandGridCell key={name} name={name} idx={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────────
   MAIN CATALOG PAGE
───────────────────────────────────────────── */
const Catalog = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [brandsByCategory, setBrandsByCategory] = useState({});
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeBrandFilter, setActiveBrandFilter] = useState(null);
  const searchRef = useRef(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res  = await fetch('http://localhost:5000/api/categories');
        const data = await res.json();

        const enriched = data
          .map(c => ({
            ...c,
            ...(CATEGORY_META[c.name] || { priority:99, icon:'📦', desc:'Premium selection', img:'https://msco.co.in/wp-content/uploads/2021/02/carpentery.jpg', accent:'#004c8f', bg:'#F8FAFC' }),
          }))
          .sort((a,b) => (a.priority||99) - (b.priority||99));

        setCategories(enriched);
        setLoading(false);

        /* Fetch per-category brands */
        const brandMap = {};
        await Promise.all(enriched.map(async cat => {
          try {
            const bd = await (await fetch(`http://localhost:5000/api/products/brands?category=${encodeURIComponent(cat.name)}`)).json();
            const real = bd.filter(Boolean).filter(n => !/^home[\s-]?run$/i.test(n.trim()));
            brandMap[cat.name] = real.length > 0
              ? real.map(n => ({ name: n }))
              : (CATEGORY_BRANDS[cat.name] || '').split(',').filter(Boolean).map(n => ({ name: n.trim() }));
          } catch {
            brandMap[cat.name] = (CATEGORY_BRANDS[cat.name] || '').split(',').filter(Boolean).map(n => ({ name: n.trim() }));
          }
        }));
        setBrandsByCategory(brandMap);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = categories.filter(c => {
    const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase());
    const matchBrand  = !activeBrandFilter || (brandsByCategory[c.name] || []).some(b => b.name === activeBrandFilter);
    return matchSearch && matchBrand;
  });

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ─── HERO ───────────────────────────────────────────── */}
      <div className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #000d1f 0%, #001e40 40%, #003a7a 80%, #004c8f 100%)', paddingTop: 100, paddingBottom: 80 }}>
        {/* Animated grid */}
        <div className="absolute inset-0 hero-grid opacity-25 pointer-events-none" />

        {/* Orbs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-mscoOrange/10 blur-[150px] pointer-events-none animate-blob" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full bg-blue-400/10 blur-[120px] pointer-events-none animate-blob" style={{ animationDelay:'3s' }} />
        <div className="absolute top-1/4 left-0 w-60 h-60 rounded-full bg-cyan-500/8 blur-[100px] pointer-events-none" />

        {/* Separator line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/8 border border-white/15 text-white/70 text-[11px] font-bold font-poppins uppercase tracking-widest px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
            <Package size={11} /> Full Product Catalog
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-5xl md:text-6xl font-poppins font-black text-white mb-4 tracking-tighter leading-none">
                Shop by<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-mscoOrange to-yellow-400">Category</span>
              </h1>
              <p className="text-blue-200/70 font-inter text-sm max-w-md leading-relaxed">
                {categories.length} product categories · 300+ products · Genuine brands from top manufacturers
              </p>
            </div>

            {/* Search bar */}
            <div className="relative w-full md:w-80">
              <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              <input
                ref={searchRef}
                type="text"
                placeholder="Search categories..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full bg-white/10 border border-white/15 text-white placeholder-white/40 text-sm font-inter pl-10 pr-4 py-3.5 rounded-xl backdrop-blur-sm focus:outline-none focus:border-mscoOrange/60 focus:bg-white/15 transition-all duration-200"
              />
            </div>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap gap-6 mt-10 pt-8 border-t border-white/10">
            {[
              { val: '16+', label: 'Categories' },
              { val: '300+', label: 'Products' },
              { val: '25+', label: 'Brands' },
              { val: '15+', label: 'Years of Trust' },
            ].map((s,i) => (
              <div key={i} className="flex items-baseline gap-2">
                <span className="text-2xl font-poppins font-black text-white">{s.val}</span>
                <span className="text-xs text-blue-300/70 font-inter uppercase tracking-wider">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── BRAND FILTER STRIP ─────────────────────────────── */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4 overflow-x-auto no-scrollbar">
            <div className="flex-shrink-0 flex items-center gap-2 text-gray-400 text-[10px] font-poppins font-bold uppercase tracking-widest">
              <SlidersHorizontal size={13} /> Filters
            </div>
            <div className="w-px h-5 bg-gray-200 flex-shrink-0" />
            <button
              onClick={() => setActiveBrandFilter(null)}
              className={`flex-shrink-0 text-[11px] font-poppins font-bold px-4 py-1.5 rounded-lg border transition-all duration-200 ${!activeBrandFilter ? 'bg-mscoBlue text-white border-mscoBlue shadow-md' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:text-gray-900'}`}
            >
              All Brands
            </button>
            {ALL_BRANDS.map(name => (
              <BrandFilterBtn
                key={name}
                name={name}
                active={activeBrandFilter === name}
                onClick={() => setActiveBrandFilter(activeBrandFilter === name ? null : name)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ─── BRAND MARQUEE ──────────────────────────────────── */}
      <BrandMarquee brands={[]} />

      {/* ─── CATEGORIES GRID ────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Section header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-mscoOrange font-poppins font-bold text-xs uppercase tracking-widest mb-1 flex items-center gap-1.5">
              <Sparkles size={12} />
              {activeBrandFilter ? `${activeBrandFilter} Products` : 'All Categories'}
            </p>
            <h2 className="text-2xl font-poppins font-black text-gray-900">
              {filtered.length} {filtered.length === 1 ? 'Category' : 'Categories'}
              {search && <span className="text-gray-400 font-medium text-lg ml-2">for "{search}"</span>}
            </h2>
          </div>
          {(search || activeBrandFilter) && (
            <button onClick={() => { setSearch(''); setActiveBrandFilter(null); }}
              className="text-xs font-poppins font-bold text-gray-400 hover:text-mscoBlue transition-colors border border-gray-200 hover:border-mscoBlue/30 px-3 py-1.5 rounded-full">
              Clear filters
            </button>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
            {[...Array(8)].map((_,i) => (
              <div key={i} className="rounded-2xl bg-gray-100 animate-pulse" style={{ height:280 }} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-gray-500 font-poppins font-bold text-lg mb-2">No categories found</p>
            <p className="text-gray-400 text-sm">Try a different search or brand filter</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
            {filtered.map((cat, i) => (
              <div key={cat._id || i}
                className="catalog-card-anim"
                style={{ animation:'cat-fadein 0.45s ease both', animationDelay:`${i*40}ms` }}>
                <CategoryCard
                  cat={cat}
                  brands={brandsByCategory[cat.name]}
                  onClick={name => navigate('/products', { state:{ category:name } })}
                  idx={i}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ─── FEATURED BRANDS GRID ───────────────────────────── */}
      <FeaturedBrandsGrid />

      {/* ─── CTA STRIP ──────────────────────────────────────── */}
      <div className="relative py-16 overflow-hidden" style={{ background:'linear-gradient(135deg, #001e40 0%, #004c8f 100%)' }}>
        <div className="absolute inset-0 hero-grid opacity-20" />
        <div className="relative max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h3 className="text-2xl md:text-3xl font-poppins font-black text-white mb-2">
              Need help choosing the right product?
            </h3>
            <p className="text-blue-200/70 font-inter text-sm">Talk to our experts for personalised recommendations and bulk pricing.</p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <a href="/contact-us"
              className="inline-flex items-center gap-2 bg-mscoOrange text-white font-poppins font-bold text-sm px-6 py-3 rounded-full hover:brightness-110 hover:-translate-y-0.5 transition-all shadow-md hover:shadow-[0_8px_25px_rgba(255,102,0,0.4)]">
              Get a Quote <ArrowRight size={14} />
            </a>
            <a href="tel:+919876543210"
              className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white font-poppins font-bold text-sm px-6 py-3 rounded-full hover:bg-white/15 hover:-translate-y-0.5 transition-all backdrop-blur-sm">
              Call Us
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes cat-fadein { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
        @keyframes catalog-marquee { 0%{transform:translateX(0)} 100%{transform:translateX(calc(-33.333%))} }
        .no-scrollbar::-webkit-scrollbar{display:none}
        .no-scrollbar{-ms-overflow-style:none;scrollbar-width:none}
      `}</style>
    </div>
  );
};

export default Catalog;
