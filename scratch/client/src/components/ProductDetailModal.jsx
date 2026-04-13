import React, { useEffect, useState } from 'react';
import { X, ShoppingCart, ShieldCheck, Tag, Info, CheckCircle2, Phone, ChevronRight } from 'lucide-react';

const ProductDetailModal = ({ product, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'auto'; };
  }, []);

  // Build initial selected options from first values
  const buildInitialOptions = () => {
    if (!product?.options?.length) return {};
    const init = {};
    product.options.forEach(opt => {
      if (opt.values?.length) init[opt.name] = opt.values[0];
    });
    return init;
  };

  const [selectedOptions, setSelectedOptions] = useState(buildInitialOptions);
  const [imgError, setImgError] = useState(false);

  // Find matching variant based on selected options
  const matchedVariant = (() => {
    if (!product?.variants?.length) return null;
    const vals = Object.values(selectedOptions);
    return product.variants.find(v => {
      const vVals = [v.size, v.color, v.height, v.length, v.wattage].filter(Boolean);
      return vals.every(sv => vVals.some(vv => vv.toString().toLowerCase() === sv.toString().toLowerCase()));
    }) || product.variants[0];
  })();

  const displayPrice = matchedVariant?.price
    ? `₹ ${matchedVariant.price}`
    : product?.price;

  const inStock = matchedVariant
    ? (matchedVariant.stock == null || matchedVariant.stock > 0)
    : true;

  if (!product) return null;

  const specEntries = (product.specs || []).map(s => {
    const key = Object.keys(s)[0];
    return { key: key?.replace(':', ''), val: s[key] };
  }).filter(s => s.key && s.val);

  return (
    <div className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center font-lato">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white w-full max-w-5xl max-h-[95vh] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col sm:flex-row overflow-hidden animate-slide-up">

        {/* Close */}
        <button onClick={onClose}
          className="absolute top-4 right-4 z-50 w-9 h-9 bg-gray-100 hover:bg-red-50 rounded-full flex items-center justify-center text-gray-500 hover:text-red-500 transition-all duration-200 hover:rotate-90">
          <X size={18} />
        </button>

        {/* ── Left: Image ──────────────────────────────── */}
        <div className="w-full sm:w-5/12 bg-gray-50 flex items-center justify-center p-10 relative flex-shrink-0 border-b sm:border-b-0 sm:border-r border-gray-100 min-h-[280px]">
          {/* Subtle grid */}
          <div className="absolute inset-0 opacity-[0.04]"
            style={{ backgroundImage: 'radial-gradient(#004c8f 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            <span className="inline-flex items-center gap-1.5 bg-white border border-gray-100 text-gray-600 text-[10px] font-poppins font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm">
              <Tag size={10} /> {product.parentCategory || 'Product'}
            </span>
            <span className={`inline-flex items-center gap-1.5 text-[10px] font-poppins font-bold px-3 py-1.5 rounded-full ${
              inStock ? 'bg-green-50 border border-green-100 text-green-700' : 'bg-red-50 border border-red-100 text-red-600'
            }`}>
              <CheckCircle2 size={10} /> {inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>

          <img
            src={imgError || !product.image ? 'https://images.unsplash.com/photo-1558442086-8b6c00222b40?w=600&q=70&auto=format&fit=crop' : product.image}
            alt={product.title}
            onError={() => setImgError(true)}
            className="relative z-10 max-h-56 sm:max-h-72 w-full object-contain drop-shadow-xl mix-blend-darken transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* ── Right: Details ───────────────────────────── */}
        <div className="flex-1 flex flex-col overflow-y-auto max-h-[60vh] sm:max-h-[95vh]">
          <div className="p-6 sm:p-8 flex-1">

            {/* Brand + title */}
            {product.brand && !new Set(['homerun', 'home run', 'home-run']).has(product.brand.toLowerCase().trim()) && (
              <p className="text-xs font-poppins font-bold text-mscoBlue uppercase tracking-widest mb-2">{product.brand}</p>
            )}
            <h2 className="text-xl sm:text-2xl font-poppins font-black text-gray-900 leading-tight mb-4">
              {product.title}
            </h2>

            {/* Price */}
            {displayPrice && (
              <div className="inline-flex items-baseline gap-1.5 bg-green-50 border border-green-100 rounded-xl px-4 py-2.5 mb-6">
                <span className="text-2xl font-poppins font-black text-mscoOrange">{displayPrice}</span>
              </div>
            )}

            {/* ── Variant Swatches — HomeRun style ─────── */}
            {product.hasVariants && product.options?.length > 0 && (
              <div className="mb-6 space-y-5">
                {product.options.map((opt) => (
                  <div key={opt.name}>
                    <div className="flex items-center justify-between mb-2.5">
                      <p className="text-xs font-poppins font-bold text-gray-500 uppercase tracking-widest">
                        {opt.name}
                      </p>
                      {selectedOptions[opt.name] && (
                        <span className="text-xs font-poppins font-semibold text-mscoBlue bg-blue-50 px-2.5 py-1 rounded-full">
                          {selectedOptions[opt.name]}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {opt.values.map(val => {
                        const active = selectedOptions[opt.name] === val;
                        return (
                          <button key={val}
                            onClick={() => setSelectedOptions(prev => ({ ...prev, [opt.name]: val }))}
                            className={`px-3.5 py-2 rounded-xl text-sm font-poppins font-semibold border-2 transition-all duration-150 ${
                              active
                                ? 'bg-mscoBlue text-white border-mscoBlue shadow-md shadow-blue-200 scale-105'
                                : 'bg-white text-gray-700 border-gray-200 hover:border-mscoBlue/60 hover:bg-blue-50/50'
                            }`}>
                            {val}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Description */}
            {product.description && (
              <div className="mb-6">
                <p className="text-xs font-poppins font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                  <Info size={12} /> Overview
                </p>
                <p className="text-gray-600 font-lato text-sm leading-relaxed line-clamp-4">
                  {product.description}
                </p>
              </div>
            )}

            {/* Specs grid */}
            {specEntries.length > 0 && (
              <div>
                <p className="text-xs font-poppins font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                  <ShieldCheck size={12} /> Specifications
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {specEntries.slice(0, 8).map((s, i) => (
                    <div key={i} className="bg-gray-50 border border-gray-100 rounded-xl p-3 hover:border-mscoBlue/20 hover:bg-blue-50/30 transition-colors">
                      <p className="text-[10px] font-poppins font-semibold text-gray-400 uppercase tracking-wider mb-0.5 truncate">{s.key}</p>
                      <p className="text-sm font-lato font-bold text-gray-800 break-words">{s.val}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── Sticky footer actions ─────────────────── */}
          <div className="border-t border-gray-100 bg-white p-5 sm:p-6 flex flex-col gap-3">
            <button className="w-full flex items-center justify-center gap-2.5 bg-mscoBlue hover:bg-[#003e77] text-white font-poppins font-bold py-3.5 rounded-2xl transition-all duration-200 hover:shadow-lg shadow-blue-200 group">
              <ShoppingCart size={18} className="group-hover:-rotate-12 transition-transform duration-300" />
              Add to Quote Cart
            </button>
            <a href="tel:+91" className="w-full flex items-center justify-center gap-2 border border-gray-200 hover:border-mscoOrange text-gray-700 hover:text-mscoOrange font-poppins font-semibold text-sm py-3 rounded-2xl transition-all duration-200">
              <Phone size={15} /> Call for Best Price
            </a>
            <p className="text-center text-[11px] text-gray-400 font-lato flex items-center justify-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Genuine product — ISI Certified — Direct from Mahendra Sales
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slide-up { from { opacity:0; transform:translateY(40px); } to { opacity:1; transform:translateY(0); } }
        .animate-slide-up { animation: slide-up 0.35s cubic-bezier(0.16,1,0.3,1) both; }
      `}</style>
    </div>
  );
};

export default ProductDetailModal;
