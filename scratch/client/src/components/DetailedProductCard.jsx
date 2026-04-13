import React, { useState } from 'react';
import { Eye, Plus, Minus, ShoppingCart, Sparkles } from 'lucide-react';

const BRAND_COLORS = {
  havells:        { bg: '#e8f4fd', text: '#1565c0' },
  polycab:        { bg: '#fff3e0', text: '#e65100' },
  crompton:       { bg: '#e8f5e9', text: '#2e7d32' },
  philips:        { bg: '#e3f2fd', text: '#0277bd' },
  bosch:          { bg: '#fafafa', text: '#212121' },
  wipro:          { bg: '#e8eaf6', text: '#3949ab' },
  anchor:         { bg: '#f9fbe7', text: '#558b2f' },
  hettich:        { bg: '#fff8e1', text: '#f57f17' },
  'asian paints': { bg: '#fce4ec', text: '#ad1457' },
  berger:         { bg: '#e0f2f1', text: '#00695c' },
  ultratech:      { bg: '#ede7f6', text: '#512da8' },
  jaquar:         { bg: '#e3f2fd', text: '#1565c0' },
  parryware:      { bg: '#fff3e0', text: '#bf360c' },
  finolex:        { bg: '#fff9e6', text: '#c17900' },
  supreme:        { bg: '#e8f5e9', text: '#1b5e20' },
  godrej:         { bg: '#fafafa', text: '#212121' },
  hpl:            { bg: '#f1f8e9', text: '#33691e' },
};

// Brands that are data-source artifacts, not real distributor brands
const HIDDEN_BRANDS = new Set(['homerun', 'home run', 'home-run']);

const DetailedProductCard = ({ product, onClick }) => {
  const [quantity, setQuantity] = useState(0);
  const [imgError, setImgError] = useState(false);

  const fallback = `https://images.unsplash.com/photo-1558442086-8b6c00222b40?w=400&q=60&auto=format&fit=crop`;
  const brandKey   = product.brand?.toLowerCase()?.trim();
  // Suppress data-source artifacts from showing as brand badges
  const showBrand  = product.brand && !HIDDEN_BRANDS.has(brandKey);
  const brandColor = BRAND_COLORS[brandKey] || { bg: '#f1f5f9', text: '#475569' };

  return (
    <div
      onClick={() => onClick(product)}
      className="group relative bg-white rounded-2xl overflow-hidden cursor-pointer flex flex-col h-full transition-all duration-400 border border-gray-100/80 hover:border-mscoBlue/20 hover:shadow-card-hover hover:-translate-y-1.5"
      style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.03)' }}
    >
      {/* Gradient top accent */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-mscoBlue via-[#1d6fbf] to-mscoOrange opacity-0 group-hover:opacity-100 transition-opacity duration-400 z-10" />

      {/* ── Image area ── */}
      <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden" style={{ height: '196px' }}>
        <img
          src={imgError || !product.image ? fallback : product.image}
          alt={product.title}
          className="w-full h-full object-contain p-4 transition-transform duration-600 group-hover:scale-108 mix-blend-darken"
          style={{ transitionDuration: '600ms' }}
          onError={() => setImgError(true)}
        />

        {/* Subtle shimmer sheen on hover */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/0 to-white/0 group-hover:via-white/15 transition-all duration-600 pointer-events-none" />

        {/* Quick-view overlay */}
        <div className="absolute inset-0 bg-black/25 backdrop-blur-[1.5px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={e => { e.stopPropagation(); onClick(product); }}
            className="flex items-center gap-2 bg-white text-gray-900 text-[11px] font-poppins font-bold px-4 py-2 rounded-full shadow-lg translate-y-3 group-hover:translate-y-0 transition-transform duration-300 hover:bg-mscoBlue hover:text-white"
          >
            <Eye size={13} /> Quick View
          </button>
        </div>

        {/* Brand badge — only shown for real distributor brands */}
        {showBrand && (
          <div
            className="absolute top-2.5 left-2.5 text-[10px] font-poppins font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
            style={{ background: brandColor.bg, color: brandColor.text }}
          >
            {product.brand}
          </div>
        )}

        {/* In-stock pill */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1 bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-poppins font-bold px-2.5 py-1 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse inline-block" />
          In Stock
        </div>

        {/* Variants badge */}
        {product.hasVariants && (
          <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1 bg-mscoBlue/90 backdrop-blur-sm text-white text-[9px] font-poppins font-bold px-2 py-0.5 rounded-full">
            <Sparkles size={8} /> Multiple Variants
          </div>
        )}
      </div>

      {/* ── Body ── */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Category */}
        <p className="text-[10px] text-gray-400 font-poppins font-semibold uppercase tracking-[0.1em] mb-1.5">
          {product.parentCategory}
        </p>

        {/* Title */}
        <h3 className="font-poppins font-bold text-[13px] text-gray-900 line-clamp-2 leading-snug mb-2 group-hover:text-mscoBlue transition-colors duration-200 flex-grow">
          {product.title}
        </h3>

        {/* Price */}
        {product.price && (
          <p className="font-poppins font-black text-base text-mscoBlue mb-3">
            {product.price}
          </p>
        )}

        {/* Add to cart */}
        <div className="pt-3 border-t border-gray-50/80" onClick={e => e.stopPropagation()}>
          {quantity === 0 ? (
            <button
              onClick={e => { e.stopPropagation(); setQuantity(1); }}
              className="w-full flex items-center justify-center gap-2 bg-mscoBlue hover:bg-[#003e77] active:scale-[0.98] text-white font-poppins font-bold text-[12px] py-2.5 rounded-xl transition-all duration-200 hover:shadow-[0_4px_20px_rgba(0,76,143,0.4)]"
            >
              <ShoppingCart size={13} /> Add to Cart
            </button>
          ) : (
            <div className="flex items-center justify-between bg-mscoBlue/6 border border-mscoBlue/15 rounded-xl px-2 py-1.5">
              <button
                onClick={e => { e.stopPropagation(); setQuantity(q => Math.max(0, q - 1)); }}
                className="w-8 h-8 rounded-lg bg-white border border-gray-100 text-gray-700 flex items-center justify-center hover:bg-red-50 hover:border-red-100 hover:text-red-600 transition-all shadow-sm"
              >
                <Minus size={13} />
              </button>
              <span className="font-poppins font-black text-mscoBlue text-base w-8 text-center">{quantity}</span>
              <button
                onClick={e => { e.stopPropagation(); setQuantity(q => q + 1); }}
                className="w-8 h-8 rounded-lg bg-mscoBlue text-white flex items-center justify-center hover:bg-[#003e77] transition-all shadow-sm"
              >
                <Plus size={13} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DetailedProductCard;
