import { useState } from 'react';
import { Eye, Minus, Plus, ShoppingCart, Sparkles } from 'lucide-react';

const BRAND_COLORS = {
  havells: { bg: '#e8f4fd', text: '#1565c0' },
  polycab: { bg: '#fff3e0', text: '#e65100' },
  crompton: { bg: '#e8f5e9', text: '#2e7d32' },
  philips: { bg: '#e3f2fd', text: '#0277bd' },
  bosch: { bg: '#fafafa', text: '#212121' },
  wipro: { bg: '#e8eaf6', text: '#3949ab' },
  anchor: { bg: '#f9fbe7', text: '#558b2f' },
  hettich: { bg: '#fff8e1', text: '#f57f17' },
  'asian paints': { bg: '#fce4ec', text: '#ad1457' },
  berger: { bg: '#e0f2f1', text: '#00695c' },
  ultratech: { bg: '#ede7f6', text: '#512da8' },
  jaquar: { bg: '#e3f2fd', text: '#1565c0' },
  parryware: { bg: '#fff3e0', text: '#bf360c' },
  finolex: { bg: '#fff9e6', text: '#c17900' },
  supreme: { bg: '#e8f5e9', text: '#1b5e20' },
  godrej: { bg: '#fafafa', text: '#212121' },
  hpl: { bg: '#f1f8e9', text: '#33691e' },
};

const HIDDEN_BRANDS = new Set(['homerun', 'home run', 'home-run']);

const PremiumDetailedProductCard = ({ product, onClick }) => {
  const [quantity, setQuantity] = useState(0);
  const [imgError, setImgError] = useState(false);

  const brandKey = product.brand?.toLowerCase()?.trim();
  const showBrand = product.brand && !HIDDEN_BRANDS.has(brandKey);
  const brandColor = BRAND_COLORS[brandKey] || { bg: '#f1f5f9', text: '#475569' };
  const fallback =
    'https://images.unsplash.com/photo-1558442086-8b6c00222b40?w=400&q=60&auto=format&fit=crop';

  return (
    <div
      onClick={() => onClick(product)}
      className="group surface-card flex h-full cursor-pointer flex-col overflow-hidden border-slate-200/70"
    >
      <div className="relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 p-6">
        <img
          src={imgError || !product.image ? fallback : product.image}
          alt={product.title}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
          onError={() => setImgError(true)}
        />

        <div className="absolute inset-0 bg-slate-950/35 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onClick(product);
            }}
            className="btn-secondary bg-white px-5 py-3 text-[13px]"
          >
            <Eye size={14} />
            Quick View
          </button>
        </div>

        {showBrand && (
          <div
            className="absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]"
            style={{ backgroundColor: brandColor.bg, color: brandColor.text }}
          >
            {product.brand}
          </div>
        )}

        <div className="absolute right-4 top-4 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-700">
          In Stock
        </div>

        {product.hasVariants && (
          <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-mscoBlue/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
            <Sparkles size={11} />
            Multiple Variants
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
          {product.parentCategory}
        </p>
        <h3 className="mt-3 line-clamp-2 text-base font-bold leading-7 text-slate-900 transition-colors group-hover:text-mscoBlue">
          {product.title}
        </h3>

        <div className="mt-4 flex items-end justify-between gap-4">
          <div>
            {product.price ? (
              <p className="text-xl font-bold text-mscoBlue">{product.price}</p>
            ) : (
              <p className="text-sm font-medium text-slate-500">Price on request</p>
            )}
          </div>
        </div>

        <div
          className="mt-5 border-t border-slate-100 pt-4"
          onClick={(event) => event.stopPropagation()}
        >
          {quantity === 0 ? (
            <button
              type="button"
              onClick={() => setQuantity(1)}
              className="btn-dark w-full justify-center rounded-2xl px-4 py-3 text-[13px]"
            >
              <ShoppingCart size={14} />
              Add to Cart
            </button>
          ) : (
            <div className="flex items-center justify-between rounded-2xl border border-mscoBlue/10 bg-mscoBlue/5 p-2">
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.max(0, value - 1))}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-red-100 hover:text-red-500"
              >
                <Minus size={14} />
              </button>
              <span className="w-10 text-center text-lg font-bold text-mscoBlue">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((value) => value + 1)}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-mscoBlue text-white hover:brightness-110"
              >
                <Plus size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PremiumDetailedProductCard;
