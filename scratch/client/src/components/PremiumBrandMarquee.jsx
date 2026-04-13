import { BrandLogo, getBrandInfo } from './BrandBadge';

const HIDDEN_KEYS = new Set(['homerun', 'home run', 'home-run', 'generic']);

const uniqueBrands = (brands = []) => {
  const seen = new Set();

  return brands
    .map((brand) => getBrandInfo(brand))
    .filter((brand) => brand?.name && !HIDDEN_KEYS.has(brand.key))
    .filter((brand) => {
      if (seen.has(brand.key)) return false;
      seen.add(brand.key);
      return true;
    });
};

const BrandTile = ({ brand, compact = false, prominent = false }) => (
  <div
    className={`group flex flex-shrink-0 items-center gap-3 rounded-[28px] border border-white/80 bg-[linear-gradient(180deg,#ffffff_0%,#f5f9fd_100%)] px-4 shadow-[0_22px_52px_-34px_rgba(15,23,42,0.42)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-mscoBlue/15 hover:shadow-[0_28px_55px_-30px_rgba(0,76,143,0.34)] ${
      compact
        ? 'h-[74px] min-w-[196px]'
        : prominent
          ? 'h-[96px] min-w-[248px] px-5'
          : 'h-[84px] min-w-[220px]'
    }`}
  >
    <div
      className={`flex items-center justify-center rounded-[20px] border border-slate-200/80 bg-white shadow-[0_16px_34px_-24px_rgba(15,23,42,0.2)] ${
        compact
          ? 'h-12 w-12 p-2'
          : prominent
            ? 'h-[68px] w-[68px] p-3'
            : 'h-[58px] w-[58px] p-2.5'
      }`}
    >
      <BrandLogo
        brandKey={brand.key}
        size={compact ? 32 : prominent ? 44 : 38}
        className="h-full w-full object-contain"
      />
    </div>

    <div className="min-w-0">
      <p
        className={`truncate font-semibold tracking-[-0.01em] text-slate-800 ${
          prominent ? 'text-base' : 'text-sm'
        }`}
      >
        {brand.name}
      </p>
      <p className={`truncate text-slate-500 ${prominent ? 'text-[13px]' : 'text-xs'}`}>
        {brand.tagline || 'Authorized Brand'}
      </p>
    </div>
  </div>
);

const BrandTrack = ({ brands, reverse = false, compact = false, prominent = false }) => {
  const items = [...brands, ...brands, ...brands];

  return (
    <div
      className={`brand-marquee-track ${reverse ? 'animate-brand-marquee-reverse' : 'animate-brand-marquee'}`}
      style={{
        animationDuration: reverse
          ? prominent
            ? '70s'
            : compact
              ? '46s'
              : '58s'
          : prominent
            ? '62s'
            : compact
              ? '42s'
              : '52s',
        animationTimingFunction: 'linear',
      }}
    >
      {items.map((brand, index) => (
        <BrandTile
          key={`${brand.key}-${index}`}
          brand={brand}
          compact={compact}
          prominent={prominent}
        />
      ))}
    </div>
  );
};

const PremiumBrandMarquee = ({
  brands,
  compact = false,
  twoRows = false,
  dark = false,
  className = '',
}) => {
  const items = uniqueBrands(brands);
  const prominent = twoRows && !compact;

  if (!items.length) return null;

  return (
    <div className={`relative overflow-hidden py-1 ${className}`}>
      <div
        className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-24 ${
          dark
            ? 'bg-gradient-to-r from-[#002f5d] via-[#002f5d]/85 to-transparent'
            : 'bg-gradient-to-r from-white/95 to-transparent'
        }`}
      />
      <div
        className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-24 ${
          dark
            ? 'bg-gradient-to-l from-[#002f5d] via-[#002f5d]/85 to-transparent'
            : 'bg-gradient-to-l from-white/95 to-transparent'
        }`}
      />

      <BrandTrack brands={items} compact={compact} prominent={prominent} />

      {twoRows && items.length > 4 ? (
        <div className="mt-4">
          <BrandTrack
            brands={[...items].reverse()}
            reverse
            compact={compact}
            prominent={prominent}
          />
        </div>
      ) : null}
    </div>
  );
};

export default PremiumBrandMarquee;
