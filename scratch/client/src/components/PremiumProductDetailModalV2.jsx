import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Info,
  Phone,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import { SALES_PHONE_HREF } from '../config/contact';

const HIDDEN_BRANDS = new Set(['homerun', 'home run', 'home-run']);

const PremiumProductDetailModalV2 = ({ product, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  const buildInitialOptions = () => {
    if (!product?.options?.length) return {};
    const initial = {};
    product.options.forEach((option) => {
      if (option.values?.length) initial[option.name] = option.values[0];
    });
    return initial;
  };

  const [selectedOptions, setSelectedOptions] = useState(buildInitialOptions);
  const [imgError, setImgError] = useState(false);

  const matchedVariant = (() => {
    if (!product?.variants?.length) return null;
    const values = Object.values(selectedOptions);
    return (
      product.variants.find((variant) => {
        const variantValues = [
          variant.size,
          variant.color,
          variant.height,
          variant.length,
          variant.wattage,
        ].filter(Boolean);
        return values.every((selected) =>
          variantValues.some(
            (variantValue) =>
              variantValue.toString().toLowerCase() ===
              selected.toString().toLowerCase()
          )
        );
      }) || product.variants[0]
    );
  })();

  const displayPrice = matchedVariant?.price
    ? `Rs. ${matchedVariant.price}`
    : product?.price;

  const inStock = matchedVariant
    ? matchedVariant.stock == null || matchedVariant.stock > 0
    : true;

  if (!product) return null;

  const specEntries = (product.specs || [])
    .map((spec) => {
      const key = Object.keys(spec)[0];
      return { key: key?.replace(':', ''), value: spec[key] };
    })
    .filter((spec) => spec.key && spec.value);

  return (
    <div className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center">
      <div
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-t-[30px] bg-white shadow-[0_34px_90px_-34px_rgba(15,23,42,0.55)] sm:mx-4 sm:rounded-[34px] xl:flex-row">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm hover:border-red-100 hover:text-red-500"
        >
          <X size={18} />
        </button>

        <div className="relative flex min-h-[320px] w-full items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#f8fbff_0%,#edf4fa_100%)] p-8 xl:w-[42%]">
          <div className="absolute inset-0 hero-grid opacity-25" />
          <div className="absolute left-5 top-5 space-y-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600">
              <Tag size={11} />
              {product.parentCategory || 'Product'}
            </span>
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${
                inStock
                  ? 'border border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border border-red-200 bg-red-50 text-red-600'
              }`}
            >
              <CheckCircle2 size={11} />
              {inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>

          <div className="relative flex h-full w-full items-center justify-center rounded-[32px] border border-white/80 bg-white/85 p-6 shadow-[0_30px_60px_-36px_rgba(15,23,42,0.28)]">
            <img
              src={
                imgError || !product.image
                  ? 'https://images.unsplash.com/photo-1558442086-8b6c00222b40?w=600&q=70&auto=format&fit=crop'
                  : product.image
              }
              alt={product.title}
              onError={() => setImgError(true)}
              className="max-h-80 w-full object-contain drop-shadow-2xl transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          <div className="flex-1 p-6 sm:p-8">
            {product.brand &&
              !HIDDEN_BRANDS.has(product.brand.toLowerCase().trim()) && (
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-mscoBlue">
                  {product.brand}
                </p>
              )}

            <h2 className="mt-3 text-2xl font-bold leading-tight text-slate-950 sm:text-3xl">
              {product.title}
            </h2>

            {displayPrice && (
              <div className="mt-5 inline-flex items-baseline gap-2 rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-3">
                <span className="text-2xl font-bold text-mscoOrange">
                  {displayPrice}
                </span>
                <span className="text-sm text-slate-500">wholesale pricing</span>
              </div>
            )}

            {product.hasVariants && product.options?.length > 0 && (
              <div className="mt-8 space-y-5">
                {product.options.map((option) => (
                  <div key={option.name}>
                    <div className="mb-3 flex items-center justify-between gap-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                        {option.name}
                      </p>
                      {selectedOptions[option.name] && (
                        <span className="rounded-full bg-mscoBlue/10 px-3 py-1 text-xs font-semibold text-mscoBlue">
                          {selectedOptions[option.name]}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {option.values.map((value) => {
                        const active = selectedOptions[option.name] === value;
                        return (
                          <button
                            key={value}
                            type="button"
                            onClick={() =>
                              setSelectedOptions((current) => ({
                                ...current,
                                [option.name]: value,
                              }))
                            }
                            className={`rounded-2xl border px-4 py-2.5 text-sm font-semibold ${
                              active
                                ? 'border-mscoBlue bg-mscoBlue text-white shadow-[0_18px_34px_-24px_rgba(0,76,143,0.8)]'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-mscoBlue/30 hover:text-mscoBlue'
                            }`}
                          >
                            {value}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {product.description && (
              <div className="mt-8 rounded-[26px] border border-slate-200 bg-slate-50/80 p-5">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                  <Info size={13} />
                  Overview
                </p>
                <p className="mt-3 line-clamp-4 text-sm leading-7 text-slate-600 sm:text-base">
                  {product.description}
                </p>
              </div>
            )}

            {specEntries.length > 0 && (
              <div className="mt-8">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                  <ShieldCheck size={13} />
                  Specifications
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {specEntries.slice(0, 8).map((spec) => (
                    <div
                      key={`${spec.key}-${spec.value}`}
                      className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4"
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                        {spec.key}
                      </p>
                      <p className="mt-2 text-sm font-medium text-slate-800">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 rounded-[26px] border border-slate-200 bg-slate-50/80 p-5">
              <div className="flex items-start gap-3">
                <span className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-mscoBlue/10 text-mscoBlue">
                  <Sparkles size={18} />
                </span>
                <div>
                  <p className="font-semibold text-slate-900">
                    Premium support with every quote request
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Stock confirmation, delivery timelines and project-fit
                    recommendations from the MSCO sales team.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                className="btn-dark flex-1 justify-center rounded-[20px] px-5 py-3.5"
              >
                <ShoppingCart size={16} />
                Add to Quote Cart
              </button>
              <a
                href={SALES_PHONE_HREF}
                className="btn-secondary flex-1 justify-center rounded-[20px] px-5 py-3.5"
              >
                <Phone size={16} />
                Call for Best Price
              </a>
            </div>
            <p className="mt-3 text-center text-xs text-slate-400">
              Genuine product, project-ready support and verified brand sourcing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PremiumProductDetailModalV2;
