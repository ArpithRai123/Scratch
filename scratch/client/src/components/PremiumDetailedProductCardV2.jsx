import { useState } from 'react';
import {
  ArrowRight,
  Eye,
  Minus,
  Plus,
  ShoppingCart,
  Sparkles,
} from 'lucide-react';
import { BrandLogo, getBrandInfo } from './BrandBadge';

const HIDDEN_BRANDS = new Set(['homerun', 'home run', 'home-run']);

const PremiumDetailedProductCardV2 = ({ product, onClick }) => {
  const [quantity, setQuantity] = useState(0);
  const [imgError, setImgError] = useState(false);

  const brandKey = product.brand?.toLowerCase()?.trim();
  const showBrand = product.brand && !HIDDEN_BRANDS.has(brandKey);
  const fallback =
    'https://images.unsplash.com/photo-1558442086-8b6c00222b40?w=600&q=60&auto=format&fit=crop';
  const brandInfo = getBrandInfo(product.brand || '');

  return (
    <article
      onClick={() => onClick(product)}
      className="group surface-card hover-lift card-shine flex h-full cursor-pointer flex-col overflow-hidden"
    >
      <div className="relative overflow-hidden border-b border-slate-100 bg-[linear-gradient(180deg,#f8fbff_0%,#eef4f9_100%)] p-5">
        <div className="absolute inset-0 hero-grid opacity-30" />
        <div className="absolute -right-8 top-0 h-28 w-28 rounded-full bg-mscoBlue/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-24 w-24 rounded-full bg-mscoOrange/12 blur-3xl" />

        <div className="relative flex items-start justify-between gap-3">
          {showBrand ? (
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600 shadow-sm">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-50">
                <BrandLogo
                  brandKey={brandInfo.key}
                  size={16}
                  className="h-4 w-4 object-contain"
                />
              </span>
              {product.brand}
            </div>
          ) : (
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-white/90 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500 shadow-sm">
              Catalog item
            </span>
          )}

          <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-700">
            In Stock
          </span>
        </div>

        <div className="relative mt-5 flex h-52 items-center justify-center rounded-[28px] border border-white/80 bg-white/90 p-5 shadow-[0_24px_40px_-32px_rgba(15,23,42,0.28)]">
          <img
            src={imgError || !product.image ? fallback : product.image}
            alt={product.title}
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
            onError={() => setImgError(true)}
          />
        </div>

        <div className="pointer-events-none absolute inset-0 bg-slate-950/0 transition-colors duration-300 group-hover:bg-slate-950/[0.03]" />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
              {product.parentCategory}
            </p>
            <h3 className="mt-3 line-clamp-2 text-lg font-bold leading-7 text-slate-950 transition-colors group-hover:text-mscoBlue">
              {product.title}
            </h3>
          </div>
          <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-400 transition-all group-hover:flex group-hover:bg-mscoBlue group-hover:text-white">
            <ArrowRight size={16} />
          </span>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-7 text-slate-600">
          {product.description || 'Project-ready wholesale product with dependable brand support.'}
        </p>

        <div className="mt-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
              Wholesale
            </p>
            {product.price ? (
              <p className="mt-2 text-2xl font-bold text-mscoBlue">{product.price}</p>
            ) : (
              <p className="mt-2 text-sm font-semibold text-slate-600">
                Price on request
              </p>
            )}
          </div>

          {product.hasVariants && (
            <div className="inline-flex items-center gap-2 rounded-full bg-mscoBlue/10 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-mscoBlue">
              <Sparkles size={12} />
              Variants
            </div>
          )}
        </div>

        <div className="mt-5 grid gap-2 rounded-[24px] border border-slate-200 bg-slate-50/90 p-3 text-sm text-slate-600">
          <div className="flex items-center justify-between gap-3">
            <span>Bulk pricing support</span>
            <span className="font-semibold text-slate-900">Available</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span>Quick view details</span>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onClick(product);
              }}
              className="inline-flex items-center gap-1 font-semibold text-mscoBlue"
            >
              <Eye size={14} />
              Open
            </button>
          </div>
        </div>

        <div
          className="mt-5 border-t border-slate-100 pt-5"
          onClick={(event) => event.stopPropagation()}
        >
          {quantity === 0 ? (
            <button
              type="button"
              onClick={() => setQuantity(1)}
              className="btn-dark w-full justify-center rounded-[20px] px-4 py-3 text-[13px]"
            >
              <ShoppingCart size={14} />
              Add to Cart
            </button>
          ) : (
            <div className="flex items-center justify-between rounded-[20px] border border-mscoBlue/10 bg-mscoBlue/5 p-2">
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.max(0, value - 1))}
                className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 hover:border-red-100 hover:text-red-500"
              >
                <Minus size={14} />
              </button>
              <span className="w-10 text-center text-lg font-bold text-mscoBlue">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((value) => value + 1)}
                className="flex h-10 w-10 items-center justify-center rounded-2xl bg-mscoBlue text-white hover:brightness-110"
              >
                <Plus size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export default PremiumDetailedProductCardV2;
