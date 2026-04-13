import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  Search, Package, ShieldCheck, X, ChevronDown, ChevronUp,
  SlidersHorizontal, ArrowLeft, BadgeCheck, Truck, Sparkles,
  LayoutGrid, Filter
} from 'lucide-react';
import DetailedProductCard from '../components/DetailedProductCard';
import ProductDetailModal from '../components/ProductDetailModal';
import { BRAND_DATA } from '../components/BrandBadge';

/* ── Skeleton ────────────────────────────────────────────────────── */
const ProductSkeleton = () => (
  <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
    <div className="h-48 shimmer" />
    <div className="p-4 space-y-3">
      <div className="h-2.5 shimmer rounded-full w-1/3" />
      <div className="h-4 shimmer rounded-full w-3/4" />
      <div className="h-4 shimmer rounded-full w-1/2" />
      <div className="h-9 shimmer rounded-xl mt-2" />
    </div>
  </div>
);

/* ── Brand logo lookup (now uses local BRAND_DATA SVG badges) ────── */
// Kept for legacy key lookups; rendering uses BRAND_DATA from BrandBadge
const getBrand = (name) => BRAND_DATA[(name || '').toLowerCase()] || null;

/* ── Collapsible filter group ──────────────────────────────────── */
const FilterGroup = ({ title, children, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-100 py-4 last:border-0">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center justify-between w-full text-left group mb-1"
      >
        <span className="text-[11px] font-poppins font-bold text-gray-500 uppercase tracking-[0.12em] group-hover:text-mscoBlue transition-colors">
          {title}
        </span>
        <span className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${open ? 'bg-mscoBlue/10 text-mscoBlue' : 'bg-gray-100 text-gray-400'}`}>
          {open ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="mt-3">{children}</div>
      </div>
    </div>
  );
};

/* ── Scrolling brand strip ──────────────────────────────────── */
const BrandStrip = ({ brands }) => {
  if (!brands || brands.length === 0) return null;
  const items = [...brands, ...brands, ...brands];
  return (
    <div className="relative overflow-hidden bg-white border-b border-gray-100 py-3">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
      <div className="flex gap-2.5" style={{ animation: 'brand-scroll 30s linear infinite', width: 'max-content' }}>
        {items.map((name, i) => {
          const bd = getBrand(name) || { bg: '#004c8f', text: '#fff', mark: (name || '?').slice(0,2).toUpperCase() };
          return (
            <div key={i} className="flex-shrink-0 flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-xl px-3 py-2 h-10 hover:bg-white hover:border-mscoBlue/20 transition-all duration-300">
              <svg width="24" height="24" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
                <rect width="48" height="48" rx="10" fill={bd.bg} />
                <text x="24" y="31" textAnchor="middle"
                  fontSize={bd.mark.length > 1 ? '18' : '28'}
                  fontWeight="900" fontFamily="sans-serif" fill={bd.text}
                  letterSpacing={bd.mark.length > 1 ? '-1' : '0'}>
                  {bd.mark}
                </text>
              </svg>
              <span className="text-[11px] font-poppins font-bold text-gray-500 whitespace-nowrap">{name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ── Chip ─────────────────────────────────────────────────────── */
const Chip = ({ label, onRemove }) => (
  <span className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm text-white text-[11px] font-poppins font-semibold px-3 py-1.5 rounded-full border border-white/25 hover:bg-white/25 transition-colors">
    {label}
    <button onClick={onRemove} className="hover:text-red-300 transition-colors rounded-full">
      <X size={10} />
    </button>
  </span>
);

/* ── Main Component ─────────────────────────────────────────────── */
const Products = () => {
  const location = useLocation();

  const [searchTerm,     setSearchTerm]     = useState(location.state?.search || '');
  const [activeCategory, setActiveCategory] = useState(location.state?.category || 'All');
  const [activeBrand,    setActiveBrand]    = useState('All');
  const [activeOptions,  setActiveOptions]  = useState({});

  const [allProducts,    setAllProducts]    = useState([]);
  const [filterOptions,  setFilterOptions]  = useState(['All']);
  const [brands,         setBrands]         = useState([]);
  const [optionGroups,   setOptionGroups]   = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [isLoading,   setIsLoading]   = useState(true);
  const [isTyping,    setIsTyping]    = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [page,        setPage]        = useState(1);
  const [totalPages,  setTotalPages]  = useState(1);
  const [totalCount,  setTotalCount]  = useState(0);
  const searchRef = useRef(null);

  useEffect(() => {
    if (location.state?.category) setActiveCategory(location.state.category);
    if (location.state?.search)   { setSearchTerm(location.state.search); setActiveCategory('All'); }
  }, [location.state]);

  const buildParams = useCallback((pg = 1) => {
    const sp = new URLSearchParams({ page: pg, limit: 16 });
    if (activeCategory !== 'All') sp.append('category', activeCategory);
    if (activeBrand    !== 'All') sp.append('brand', activeBrand);
    if (searchTerm)                sp.append('search', searchTerm);
    Object.entries(activeOptions).forEach(([k, v]) => { if (v) sp.append(`option_${k}`, v); });
    return sp;
  }, [activeCategory, activeBrand, searchTerm, activeOptions]);

  const fetchProducts = useCallback(async (pg = 1) => {
    if (pg === 1) setIsLoading(true);
    try {
      const res  = await fetch(`http://localhost:5000/api/products?${buildParams(pg)}`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      const mapped = (data.products || data).map(p => ({
        _id: p._id, title: p.name, description: p.description,
        price: p.price ? `₹ ${p.price}` : null,
        parentCategory: p.category || 'Uncategorized',
        brand: p.brand || '',
        image: p.images?.[0]
          ? (p.images[0].startsWith('/') ? `http://localhost:5000${p.images[0]}` : p.images[0])
          : '',
        specs: (p.features || []).map(f => {
          const parts = f.split(':');
          return parts.length > 1 ? { [parts[0].trim()]: parts.slice(1).join(':').trim() } : { Feature: f };
        }),
        hasVariants: p.variants?.length > 0,
        options: p.options || [],
        variants: p.variants || [],
      }));
      setAllProducts(mapped);
      setTotalPages(data.totalPages || 1);
      setTotalCount(data.totalProducts || mapped.length);
    } catch {}
    finally { setIsLoading(false); setIsTyping(false); }
  }, [buildParams]);

  useEffect(() => {
    const run = async () => {
      try {
        const [cRes, bRes] = await Promise.all([
          fetch('http://localhost:5000/api/categories'),
          fetch(activeCategory !== 'All'
            ? `http://localhost:5000/api/products/brands?category=${encodeURIComponent(activeCategory)}`
            : 'http://localhost:5000/api/products/brands'),
        ]);
        setFilterOptions(['All', ...(await cRes.json()).map(c => c.name)]);
        setBrands(['All', ...(await bRes.json())]);
      } catch {}
    };
    run();
  }, [activeCategory]);

  useEffect(() => {
    const run = async () => {
      try {
        const sp = new URLSearchParams();
        if (activeCategory !== 'All') sp.append('category', activeCategory);
        if (activeBrand    !== 'All') sp.append('brand', activeBrand);
        const data = await (await fetch(`http://localhost:5000/api/products/options?${sp}`)).json();
        setOptionGroups(data);
        setActiveOptions({});
      } catch {}
    };
    run();
  }, [activeCategory, activeBrand]);

  useEffect(() => { setPage(1); fetchProducts(1); }, [activeCategory, activeBrand, activeOptions]);

  const debounceRef    = useRef(null);
  const isFirstRender  = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) { isFirstRender.current = false; return; }
    clearTimeout(debounceRef.current);
    setIsTyping(true);
    debounceRef.current = setTimeout(() => { setPage(1); fetchProducts(1); }, 460);
    return () => clearTimeout(debounceRef.current);
  }, [searchTerm]);

  const handlePageChange = p => {
    setPage(p);
    fetchProducts(p);
    window.scrollTo({ top: 260, behavior: 'smooth' });
  };

  const toggleOption = (name, val) => {
    setActiveOptions(prev => ({ ...prev, [name]: prev[name] === val ? '' : val }));
  };

  const hasActiveFilters = searchTerm || activeCategory !== 'All' || activeBrand !== 'All' || Object.values(activeOptions).some(Boolean);
  const activeFilterCount = [
    activeCategory !== 'All',
    activeBrand    !== 'All',
    ...Object.values(activeOptions).map(Boolean),
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#f8fafc] selection:bg-mscoOrange/20">

      {/* ── Hero ────────────────────────────────────────────────── */}
      <div className="relative pt-32 pb-14 overflow-hidden" style={{ background: 'linear-gradient(135deg, #001e40 0%, #004c8f 55%, #0a5fa0 100%)' }}>
        {/* Grid pattern */}
        <div className="absolute inset-0 hero-grid opacity-30 pointer-events-none" />
        {/* Orbs */}
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-mscoOrange/15 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-56 h-56 rounded-full bg-white/5 blur-[80px] pointer-events-none" />
        {/* Top highlight line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6">
          {/* Back link */}
          <Link
            to="/catalog"
            className="inline-flex items-center gap-1.5 text-white/50 hover:text-white text-xs font-poppins font-semibold mb-4 transition-colors group"
          >
            <ArrowLeft size={12} className="group-hover:-translate-x-0.5 transition-transform" />
            All Categories
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              {activeCategory !== 'All' && (
                <div className="inline-flex items-center gap-1.5 text-mscoOrange text-[11px] font-poppins font-bold uppercase tracking-widest mb-2 bg-mscoOrange/10 border border-mscoOrange/20 px-3 py-1 rounded-full">
                  <Sparkles size={10} /> {activeCategory}
                </div>
              )}
              <h1 className="text-4xl md:text-5xl font-poppins font-black text-white leading-tight tracking-tighter">
                {activeCategory === 'All' ? 'All Products' : activeCategory}
              </h1>
              <p className="text-blue-200/70 font-inter text-sm mt-2">
                {isLoading || isTyping ? (
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full border-2 border-white/30 border-t-white animate-spin inline-block" />
                    Searching…
                  </span>
                ) : (
                  <span><span className="text-white font-bold">{totalCount.toLocaleString()}</span> products available</span>
                )}
              </p>
            </div>

            {/* Active filter chips */}
            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 items-center">
                {activeCategory !== 'All' && <Chip label={activeCategory} onRemove={() => setActiveCategory('All')} />}
                {activeBrand    !== 'All' && <Chip label={activeBrand}    onRemove={() => setActiveBrand('All')} />}
                {Object.entries(activeOptions).filter(([,v]) => v).map(([k,v]) => (
                  <Chip key={k} label={`${k}: ${v}`} onRemove={() => toggleOption(k, v)} />
                ))}
                <button
                  onClick={() => { setSearchTerm(''); setActiveCategory('All'); setActiveBrand('All'); setActiveOptions({}); }}
                  className="text-[11px] text-white/50 hover:text-white underline font-poppins font-bold transition-colors"
                >
                  Clear all
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Brand scroll strip ──────────────────────────────────── */}
      <BrandStrip brands={brands.filter(b => b !== 'All')} />

      {/* ── Sticky search + filter bar ──────────────────────────── */}
      <div className="bg-white/90 backdrop-blur-xl border-b border-gray-100 sticky top-[60px] z-40 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search
              size={15}
              className={`absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${
                isTyping ? 'text-mscoBlue animate-pulse' : 'text-gray-400'
              }`}
            />
            <input
              ref={searchRef}
              type="text"
              placeholder="Search products, brands, SKUs…"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-8 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-[13px] font-inter text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-mscoBlue/20 focus:border-mscoBlue/40 focus:bg-white transition-all duration-200"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-gray-200 hover:bg-red-100 text-gray-500 hover:text-red-500 flex items-center justify-center transition-all"
              >
                <X size={11} />
              </button>
            )}
          </div>

          {/* Filter toggle */}
          <button
            onClick={() => setSidebarOpen(o => !o)}
            className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl border text-[13px] font-poppins font-bold transition-all duration-200 ${
              sidebarOpen
                ? 'bg-mscoBlue text-white border-mscoBlue shadow-[0_4px_12px_rgba(0,76,143,0.35)]'
                : 'bg-white text-gray-700 border-gray-200 hover:border-mscoBlue/40 hover:text-mscoBlue'
            }`}
          >
            <SlidersHorizontal size={14} />
            <span className="hidden sm:inline">Filters</span>
            {activeFilterCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4.5 h-4.5 w-5 h-5 bg-mscoOrange text-white text-[9px] font-black rounded-full flex items-center justify-center border-2 border-white">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* ── Main layout ─────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 py-8 flex gap-6">

        {/* ── Sidebar ─────────────────────────────────────────── */}
        <aside
          className={`flex-shrink-0 transition-all duration-400 overflow-hidden ${
            sidebarOpen ? 'w-56 opacity-100' : 'w-0 opacity-0'
          }`}
        >
          <div className="sticky top-[130px] w-56 bg-white rounded-2xl border border-gray-100 overflow-hidden" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            {/* Sidebar header */}
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-gray-50 to-white">
              <div className="flex items-center gap-2">
                <Filter size={14} className="text-mscoBlue" />
                <span className="font-poppins font-bold text-gray-800 text-[13px]">Filters</span>
              </div>
              {hasActiveFilters && (
                <button
                  onClick={() => { setSearchTerm(''); setActiveCategory('All'); setActiveBrand('All'); setActiveOptions({}); }}
                  className="text-[11px] text-red-400 hover:text-red-600 font-poppins font-bold transition-colors"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="px-5 overflow-y-auto no-scrollbar" style={{ maxHeight: 'calc(100vh - 210px)' }}>

              {/* Category */}
              <FilterGroup title="Category">
                <div className="space-y-0.5">
                  {filterOptions.map(cat => (
                    <button
                      key={cat}
                      onClick={() => { setActiveCategory(cat); setActiveBrand('All'); setActiveOptions({}); }}
                      className={`w-full text-left text-[12px] px-3 py-2 rounded-lg font-inter transition-all duration-150 truncate ${
                        activeCategory === cat
                          ? 'bg-mscoBlue text-white font-bold'
                          : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </FilterGroup>

              {/* Brand */}
              {brands.length > 1 && (
                <FilterGroup title="Brand">
                  <div className="space-y-0.5">
                    {brands.map(b => (
                      <button
                        key={b}
                        onClick={() => setActiveBrand(b)}
                        className={`w-full text-left flex items-center gap-2.5 text-[12px] px-3 py-2 rounded-lg font-inter transition-all duration-150 ${
                          activeBrand === b
                            ? 'bg-blue-50 text-mscoBlue font-bold border border-mscoBlue/15'
                            : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                      >
                        {(() => {
                          const bd = getBrand(b);
                          return bd ? (
                            <svg width="18" height="18" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
                              <rect width="48" height="48" rx="8" fill={bd.bg} />
                              <text x="24" y="32" textAnchor="middle"
                                fontSize={bd.mark.length > 1 ? '18' : '28'}
                                fontWeight="900" fontFamily="sans-serif" fill={bd.text}
                                letterSpacing={bd.mark.length > 1 ? '-1' : '0'}>
                                {bd.mark}
                              </text>
                            </svg>
                          ) : null;
                        })()}
                        <span className="truncate">{b}</span>
                      </button>
                    ))}
                  </div>
                </FilterGroup>
              )}

              {/* Dynamic option groups */}
              {optionGroups.map(group => (
                <FilterGroup key={group.name} title={group.name} defaultOpen={group.values.length <= 10}>
                  <div className="flex flex-wrap gap-1.5">
                    {group.values.map(val => (
                      <button
                        key={val}
                        onClick={() => toggleOption(group.name, val)}
                        className={`px-3 py-1.5 rounded-lg text-[11px] font-poppins font-semibold border transition-all duration-150 ${
                          activeOptions[group.name] === val
                            ? 'bg-mscoBlue text-white border-mscoBlue shadow-sm'
                            : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-mscoBlue/40 hover:text-mscoBlue hover:bg-blue-50'
                        }`}
                      >
                        {val}
                      </button>
                    ))}
                  </div>
                </FilterGroup>
              ))}
            </div>
          </div>
        </aside>

        {/* ── Product grid ──────────────────────────────────────── */}
        <div className="flex-1 min-w-0">

          {/* Results info */}
          {!isLoading && !isTyping && allProducts.length > 0 && (
            <div className="flex items-center justify-between mb-5">
              <p className="text-[13px] text-gray-400 font-inter">
                Showing <span className="text-gray-700 font-semibold">{((page -1) * 16) + 1}–{Math.min(page * 16, totalCount)}</span> of <span className="text-gray-700 font-semibold">{totalCount.toLocaleString()}</span> products
              </p>
              <div className="flex items-center gap-2 text-[11px] text-gray-400 font-poppins">
                <LayoutGrid size={13} /> Grid view
              </div>
            </div>
          )}

          {/* Products */}
          {isLoading || isTyping ? (
            <div className={`grid gap-4 ${sidebarOpen ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-3' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'}`}>
              {[...Array(12)].map((_, i) => <ProductSkeleton key={i} />)}
            </div>
          ) : allProducts.length > 0 ? (
            <div className={`grid gap-4 ${sidebarOpen ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-3' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'}`}>
              {allProducts.map((product, idx) => (
                <div
                  key={product._id || idx}
                  style={{ animation: 'fade-in-up 0.4s ease both', animationDelay: `${(idx % 16) * 28}ms` }}
                >
                  <DetailedProductCard product={product} onClick={setSelectedProduct} />
                </div>
              ))}
            </div>
          ) : (
            /* Empty state */
            <div className="flex flex-col items-center justify-center py-24 text-center bg-white rounded-2xl border border-gray-100">
              <div className="w-16 h-16 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center mb-5">
                <Search size={26} className="text-gray-300" />
              </div>
              <h3 className="text-xl font-poppins font-black text-gray-800 mb-2">No Products Found</h3>
              <p className="text-gray-400 text-sm mb-7 max-w-xs leading-relaxed">Try adjusting your filters or search with a different keyword.</p>
              <button
                onClick={() => { setSearchTerm(''); setActiveCategory('All'); setActiveBrand('All'); setActiveOptions({}); }}
                className="px-6 py-2.5 bg-mscoBlue hover:bg-[#003e77] text-white text-sm rounded-full font-poppins font-bold transition-all hover:shadow-glow-blue"
              >
                Clear All Filters
              </button>
            </div>
          )}

          {/* ── Pagination ────────────────────────────────────── */}
          {totalPages > 1 && !isLoading && (
            <div className="mt-10 flex items-center justify-center gap-1.5">
              <button
                onClick={() => handlePageChange(page - 1)}
                disabled={page === 1}
                className="px-4 py-2 rounded-xl border border-gray-200 text-[13px] font-poppins font-bold text-gray-500 hover:bg-gray-100 hover:text-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                ← Prev
              </button>

              {[...Array(totalPages)].map((_, i) => {
                const p = i + 1;
                if (totalPages > 8 && Math.abs(page - p) > 2 && p !== 1 && p !== totalPages) {
                  if (p === 2 || p === totalPages - 1) return <span key={p} className="px-1 text-gray-400 text-sm">…</span>;
                  return null;
                }
                return (
                  <button
                    key={p}
                    onClick={() => handlePageChange(p)}
                    className={`w-9 h-9 rounded-xl font-poppins font-bold text-[13px] transition-all duration-200 ${
                      page === p
                        ? 'bg-mscoBlue text-white shadow-[0_4px_12px_rgba(0,76,143,0.4)]'
                        : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'
                    }`}
                  >
                    {p}
                  </button>
                );
              })}

              <button
                onClick={() => handlePageChange(page + 1)}
                disabled={page === totalPages}
                className="px-4 py-2 rounded-xl border border-gray-200 text-[13px] font-poppins font-bold text-gray-500 hover:bg-gray-100 hover:text-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Trust strip ─────────────────────────────────────────── */}
      <div className="bg-white border-t border-gray-100 py-8 mt-4">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          {[
            { icon: <BadgeCheck size={18} className="text-emerald-500" />, t: '100% Genuine', s: 'QR-verified & ISI certified products', bg: 'bg-emerald-50' },
            { icon: <Package   size={18} className="text-mscoBlue"    />, t: 'Direct from Brand', s: 'Authorised distributor for all brands', bg: 'bg-blue-50' },
            { icon: <Truck     size={18} className="text-violet-500"  />, t: 'Fast Delivery', s: 'Same-day dispatch across Bangalore', bg: 'bg-violet-50' },
          ].map((b, i) => (
            <div key={i} className="flex flex-col items-center gap-2 group">
              <div className={`w-10 h-10 rounded-xl ${b.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>{b.icon}</div>
              <p className="font-poppins font-bold text-gray-900 text-[13px]">{b.t}</p>
              <p className="text-gray-400 text-[11px] font-inter">{b.s}</p>
            </div>
          ))}
        </div>
      </div>

      {selectedProduct && <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
    </div>
  );
};

export default Products;
