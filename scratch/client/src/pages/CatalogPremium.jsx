import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Package, Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { BrandLogo, getBrandInfo } from '../components/BrandBadge';
import PremiumBrandMarquee from '../components/PremiumBrandMarquee';
import { SALES_PHONE_HREF } from '../config/contact';
import { apiUrl } from '../config/api';

const CATEGORY_META = {
  Wires: {
    priority: 1,
    icon: '⚡',
    desc: 'Flexible, armoured and XLPE cables for residential and commercial jobs.',
    img: 'https://home-run.co/cdn/shop/files/wires.png',
  },
  Lighting: {
    priority: 2,
    icon: '💡',
    desc: 'LED panels, bulbs, strip lights and project-ready illumination.',
    img: 'https://home-run.co/cdn/shop/files/lighting_97b07bd1-4bcd-42d6-9219-1c935855cd55.png',
  },
  'Switches & Sockets': {
    priority: 3,
    icon: '🔌',
    desc: 'Modular switches, sockets and accessories from trusted brands.',
    img: 'https://home-run.co/cdn/shop/files/switches_and_sockets.png',
  },
  'Conduits & GI Boxes': {
    priority: 4,
    icon: '🧰',
    desc: 'Cable management, conduits and GI boxes for site readiness.',
    img: 'https://home-run.co/cdn/shop/files/conduits_and_gi_boxes.png',
  },
  Plumbing: {
    priority: 5,
    icon: '🚿',
    desc: 'CPVC, UPVC and PVC fittings for dependable plumbing execution.',
    img: 'https://home-run.co/cdn/shop/files/cpvc_pipes_and_overhead_tanks.png',
  },
  'Sanitary & Bath Fittings': {
    priority: 6,
    icon: '🛁',
    desc: 'Bath fittings, sanitaryware and premium finishing essentials.',
    img: 'https://home-run.co/cdn/shop/files/sanitary_and_bath_fittings.png',
  },
  Painting: {
    priority: 7,
    icon: '🎨',
    desc: 'Interior and exterior systems from leading paint manufacturers.',
    img: 'https://home-run.co/cdn/shop/files/painting.png',
  },
  Tiling: {
    priority: 8,
    icon: '🏠',
    desc: 'Tiles, surfaces and finish materials for clean project detailing.',
    img: 'https://home-run.co/cdn/shop/files/tiling.png',
  },
  Waterproofing: {
    priority: 9,
    icon: '💧',
    desc: 'Durable waterproofing systems for long-term structural protection.',
    img: 'https://home-run.co/cdn/shop/files/water_proofing.png',
  },
  Plywood: {
    priority: 10,
    icon: '🪵',
    desc: 'Marine ply, MDF and panel solutions for interior execution.',
    img: 'https://home-run.co/cdn/shop/files/plywood_mdf_and_hdhmr.png',
  },
  Fevicol: {
    priority: 11,
    icon: '🔩',
    desc: 'Adhesives and structural bonding products for project fit-outs.',
    img: 'https://home-run.co/cdn/shop/files/fevicol.png',
  },
  Cement: {
    priority: 12,
    icon: '🏗️',
    desc: 'Cement, putty and foundational materials ready for dispatch.',
    img: 'https://home-run.co/cdn/shop/files/cement_0a0e4fd3-6cc9-4b20-ab1f-7ce4459cea39.png',
  },
};

const ALL_BRANDS = [
  'Ebco',
  'Asian Paints',
  'Ashirvad',
  'Hettich',
  'MYK Laticrete',
  'Anchor',
  'Roff',
  'Philips',
  'Legrand',
  'Birla White',
  'Jaquar',
  'VIP',
  'Dr. Fixit',
  'Fevicol',
  'Action Tesa',
  'Finolex',
  'Godrej',
  'Greenply',
  'Century',
  'Havells',
  'Polycab',
  'UltraTech',
  'Merino',
  'Wipro',
  'Berger',
  'Bosch',
  'Crompton',
  'Supreme',
  'Kajaria',
  'Hafele',
  'Sika',
  'ACC',
  'Nippon',
];

const FEATURED_MARQUEE_BRANDS = [
  'Anchor',
  'Ashirvad',
  'Asian Paints',
  'Berger',
  'Bosch',
  'Crompton',
  'Ebco',
  'Fevicol',
  'Finolex',
  'Godrej',
  'Greenply',
  'Havells',
  'Hettich',
  'Jaquar',
  'Legrand',
  'Philips',
  'Polycab',
  'Syska',
  'Wipro',
];

const CATEGORY_ACCENTS = {
  Wires: 'from-[#0b427a] via-[#0d5da9] to-[#1f7acb]',
  Lighting: 'from-[#ff7a00] via-[#ff9a1f] to-[#ffc366]',
  'Switches & Sockets': 'from-[#123b66] via-[#205b9b] to-[#2d78c7]',
  'Conduits & GI Boxes': 'from-[#0d3b63] via-[#18608e] to-[#3189bf]',
  Plumbing: 'from-[#004c8f] via-[#0c6bbc] to-[#4ea1e0]',
  'Sanitary & Bath Fittings': 'from-[#005a83] via-[#1778a8] to-[#66b5db]',
  Painting: 'from-[#ff6b00] via-[#ff8b1e] to-[#ffb34d]',
  Tiling: 'from-[#72532d] via-[#9a7041] to-[#d5a46a]',
  Waterproofing: 'from-[#0a3e72] via-[#0064b7] to-[#2b8fda]',
  Plywood: 'from-[#5a3a1a] via-[#8a5a24] to-[#c28749]',
  Fevicol: 'from-[#db3b2f] via-[#f05c2e] to-[#ffb15a]',
  Cement: 'from-[#394a5f] via-[#61758d] to-[#9aa8b6]',
};

const BrandFilterButton = ({ name, active, onClick }) => {
  const brand = getBrandInfo(name);

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex flex-shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
        active
          ? 'border-mscoBlue bg-mscoBlue text-white shadow-[0_18px_34px_-24px_rgba(0,76,143,0.8)]'
          : 'border-slate-200 bg-white text-slate-700 hover:-translate-y-0.5 hover:border-mscoBlue/20 hover:text-mscoBlue'
      }`}
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 p-1 shadow-sm">
        <BrandLogo
          brandKey={brand.key}
          size={18}
          className="h-[18px] w-[18px] object-contain"
        />
      </span>
      {name}
    </button>
  );
};

const CategoryCard = ({ category, onClick, featured = false, brandCount = 0 }) => {
  const accent = CATEGORY_ACCENTS[category.name] || 'from-mscoNavy via-mscoBlue to-[#1566ab]';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`surface-card page-motion group overflow-hidden text-left ${
        featured ? 'lg:col-span-2' : ''
      }`}
    >
      <div className={`${featured ? 'grid lg:grid-cols-[0.92fr_1.08fr]' : ''}`}>
        <div
          className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${accent} ${
            featured ? 'min-h-[320px] p-8 sm:p-10' : 'h-56 p-6'
          }`}
        >
          <img
            src={category.img}
            alt={category.name}
            className={`relative z-[1] w-full object-contain transition-transform duration-500 group-hover:scale-105 ${
              featured ? 'h-full max-h-[230px]' : 'h-full'
            }`}
          />
          <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-white backdrop-blur">
            Catalog Category
          </div>
          <div className="absolute -right-8 top-8 h-28 w-28 rounded-full bg-white/12 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-32 w-32 rounded-full bg-mscoOrange/20 blur-3xl" />
        </div>

        <div className={`${featured ? 'flex flex-col justify-between p-7 sm:p-9' : 'border-t border-slate-100 p-5'}`}>
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                  {featured ? 'Featured Section' : 'Product Category'}
                </p>
                <h3 className={`mt-3 font-bold text-slate-950 transition-colors group-hover:text-mscoBlue ${
                  featured ? 'text-3xl sm:text-4xl' : 'text-xl'
                }`}>
                  {category.name}
                </h3>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-all group-hover:bg-mscoOrange group-hover:text-white">
                <ArrowRight size={16} />
              </span>
            </div>

            <p className={`mt-4 text-slate-700 ${featured ? 'max-w-xl text-base leading-8' : 'text-sm leading-7'}`}>
              {category.desc}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700">
              {brandCount > 0 ? `${brandCount}+ brands` : 'Category range'}
            </span>
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700">
              Project-ready stock
            </span>
          </div>
        </div>
      </div>
    </button>
  );
};

const FeaturedBrandsGrid = () => (
  <section className="section-space bg-white">
    <div className="page-shell">
      <div className="text-center">
        <p className="section-kicker section-kicker-warm mx-auto">
          <Sparkles size={14} />
          Authorised Brands
        </p>
        <h2 className="section-title">Brands we carry</h2>
        <p className="section-copy mx-auto">
          Genuine, project-ready inventory from established manufacturers across
          core product categories.
        </p>
      </div>

      <div className="page-motion mt-12 rounded-[32px] border border-slate-200/80 bg-[linear-gradient(180deg,#fbfdff_0%,#f3f8fc_100%)] p-5 shadow-[0_26px_70px_-44px_rgba(15,23,42,0.3)] sm:p-7">
        <PremiumBrandMarquee brands={FEATURED_MARQUEE_BRANDS} twoRows />
      </div>
    </div>
  </section>
);

const CatalogPremium = () => {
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
        const response = await fetch(apiUrl('categories'));
        const data = await response.json();

        const enriched = data
          .map((category) => ({
            ...category,
            ...(CATEGORY_META[category.name] || {
              priority: 99,
              icon: '📦',
              desc: 'Premium project materials curated for dependable delivery.',
              img: 'https://msco.co.in/wp-content/uploads/2021/02/carpentery.jpg',
            }),
          }))
          .sort((a, b) => (a.priority || 99) - (b.priority || 99));

        setCategories(enriched);
        setLoading(false);

        const brandMap = {};
        await Promise.all(
          enriched.map(async (category) => {
            try {
              const brands = await (
                await fetch(
                  apiUrl(
                    `products/brands?category=${encodeURIComponent(category.name)}`
                  )
                )
              ).json();

              brandMap[category.name] = brands
                .filter(Boolean)
                .filter((name) => !/^home[\s-]?run$/i.test(name.trim()))
                .map((name) => ({ name }));
            } catch {
              brandMap[category.name] = [];
            }
          })
        );

        setBrandsByCategory(brandMap);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };

    load();
  }, []);

  const filtered = categories.filter((category) => {
    const matchesSearch =
      !search || category.name.toLowerCase().includes(search.toLowerCase());
    const matchesBrand =
      !activeBrandFilter ||
      (brandsByCategory[category.name] || []).some(
        (brand) => brand.name === activeBrandFilter
      );

    return matchesSearch && matchesBrand;
  });

  const spotlightCategories = filtered.slice(0, 8);
  const primaryCategory = spotlightCategories[0];
  const sideCategories = spotlightCategories.slice(1, 3);
  const lowerCategories = spotlightCategories.slice(3);
  const totalBrandsInView = new Set(
    filtered.flatMap((category) =>
      (brandsByCategory[category.name] || []).map((brand) => brand.name)
    )
  ).size;

  return (
    <div className="min-h-screen bg-transparent pt-24">
      <section className="relative overflow-hidden pb-14 pt-10">
        <div className="page-shell relative">
          <div className="page-motion relative overflow-hidden rounded-[40px] border border-white/40 bg-[linear-gradient(135deg,#001e40_0%,#003f76_44%,#005ba8_100%)] px-6 py-8 text-white shadow-[0_34px_90px_-44px_rgba(0,30,64,0.6)] sm:px-8 sm:py-10 lg:px-10 lg:py-12">
            <div className="absolute inset-0 hero-grid opacity-10" />
            <div className="absolute -left-14 top-10 h-60 w-60 rounded-full bg-white/10 blur-[110px]" />
            <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-mscoOrange/20 blur-[130px]" />

            <div className="relative grid gap-8 lg:grid-cols-[0.96fr_1.04fr] lg:items-center">
              <div className="max-w-3xl">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 font-poppins text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-100 backdrop-blur">
                  <Package size={14} />
                  Full Product Catalog
                </p>
                <h1 className="mt-6 text-4xl font-bold leading-[1.02] text-white sm:text-5xl lg:text-[4.2rem]">
                  Browse by category with better clarity and stronger visual hierarchy.
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
                  Explore project-ready categories, available brands and a more
                  structured catalog layout designed for quick scanning and easy discovery.
                </p>

                <div className="mt-8 relative w-full max-w-xl">
                  <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-200" />
                  <input
                    ref={searchRef}
                    type="text"
                    placeholder="Search categories"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    className="w-full rounded-full border border-white/15 bg-white/10 py-4 pl-11 pr-4 text-sm text-white placeholder:text-slate-200 backdrop-blur focus:border-white/25 focus:outline-none"
                  />
                </div>

                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {[
                    { label: 'Categories', value: loading ? '...' : String(categories.length) },
                    { label: 'Brands', value: String(ALL_BRANDS.length) },
                    { label: 'Filtered View', value: loading ? '...' : String(filtered.length) },
                  ].map((item) => (
                    <div key={item.label} className="rounded-[24px] border border-white/12 bg-white/10 px-4 py-4 backdrop-blur">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-200">
                        {item.label}
                      </p>
                      <p className="mt-2 text-2xl font-bold text-white">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[30px] border border-white/12 bg-white/10 p-6 backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-200">
                    Catalog Snapshot
                  </p>
                  <h2 className="mt-4 text-3xl font-bold text-white">
                    {loading ? 'Loading catalog...' : `${filtered.length} sections ready to browse`}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-slate-200">
                    Use search and brand filters to narrow down the exact category before you jump into products.
                  </p>
                </div>

                <div className="rounded-[30px] border border-white/12 bg-white/10 p-6 backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-200">
                    Active Filter
                  </p>
                  <h2 className="mt-4 text-3xl font-bold text-white">
                    {activeBrandFilter || 'All Brands'}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-slate-200">
                    {activeBrandFilter
                      ? `Showing categories that currently carry ${activeBrandFilter}.`
                      : 'Viewing the full catalog across all available brand ranges.'}
                  </p>
                </div>

                <div className="rounded-[30px] border border-white/12 bg-white/10 p-6 backdrop-blur sm:col-span-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-200">
                    Available Across Current View
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {(activeBrandFilter ? [activeBrandFilter] : ALL_BRANDS.slice(0, 8)).map((brand) => (
                      <span
                        key={brand}
                        className="rounded-full border border-white/12 bg-white/10 px-3 py-1.5 text-xs font-medium text-slate-100"
                      >
                        {brand}
                      </span>
                    ))}
                    {!activeBrandFilter && ALL_BRANDS.length > 8 ? (
                      <span className="rounded-full border border-white/12 bg-white/10 px-3 py-1.5 text-xs font-medium text-slate-100">
                        +{ALL_BRANDS.length - 8} more
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="sticky top-[88px] z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
        <div className="page-shell py-4">
          <div className="rounded-[28px] border border-slate-200 bg-slate-50/80 px-4 py-4 shadow-[0_18px_38px_-34px_rgba(15,23,42,0.22)]">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                <SlidersHorizontal size={14} />
                Brand Filters
              </div>
              <p className="text-sm text-slate-600">
                {loading ? 'Loading filters...' : `${totalBrandsInView || ALL_BRANDS.length} brands in current view`}
              </p>
            </div>

            <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => setActiveBrandFilter(null)}
                className={`flex-shrink-0 rounded-full border px-4 py-2 text-sm font-medium ${
                  !activeBrandFilter
                    ? 'border-mscoBlue bg-mscoBlue text-white shadow-[0_18px_34px_-24px_rgba(0,76,143,0.8)]'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                All Brands
              </button>

              {ALL_BRANDS.map((brand) => (
                <BrandFilterButton
                  key={brand}
                  name={brand}
                  active={activeBrandFilter === brand}
                  onClick={() =>
                    setActiveBrandFilter(
                      activeBrandFilter === brand ? null : brand
                    )
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="section-space pt-6">
        <div className="page-shell">
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-kicker section-kicker-warm">
                <Sparkles size={14} />
                {activeBrandFilter ? `${activeBrandFilter} Products` : 'All Categories'}
              </p>
              <h2 className="mt-5 text-3xl font-bold text-slate-950">
                {filtered.length} {filtered.length === 1 ? 'Category' : 'Categories'}
              </h2>
            </div>

            {(search || activeBrandFilter) && (
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setActiveBrandFilter(null);
                }}
                className="btn-secondary"
              >
                Clear Filters
              </button>
            )}
          </div>

          {loading ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="surface-card h-72 shimmer" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="surface-card flex flex-col items-center justify-center px-6 py-20 text-center">
              <Search size={28} className="text-slate-500" />
              <h3 className="mt-6 text-2xl font-bold text-slate-950">
                No categories found
              </h3>
              <p className="mt-3 max-w-md text-base leading-7 text-slate-700">
                Try another search term or brand filter to find the right
                section of the catalog.
              </p>
            </div>
          ) : (
            <>
              <div className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
                {primaryCategory ? (
                  <CategoryCard
                    key={primaryCategory.name}
                    category={primaryCategory}
                    featured
                    brandCount={(brandsByCategory[primaryCategory.name] || []).length}
                    onClick={() =>
                      navigate('/products', { state: { category: primaryCategory.name } })
                    }
                  />
                ) : null}

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                  {sideCategories.map((category) => (
                    <CategoryCard
                      key={category.name}
                      category={category}
                      brandCount={(brandsByCategory[category.name] || []).length}
                      onClick={() =>
                        navigate('/products', { state: { category: category.name } })
                      }
                    />
                  ))}
                </div>
              </div>

              {lowerCategories.length ? (
                <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {lowerCategories.map((category) => (
                    <CategoryCard
                      key={category.name}
                      category={category}
                      brandCount={(brandsByCategory[category.name] || []).length}
                      onClick={() =>
                        navigate('/products', { state: { category: category.name } })
                      }
                    />
                  ))}
                </div>
              ) : null}
            </>
          )}
        </div>
      </section>

      <FeaturedBrandsGrid />

      <section className="pb-20">
        <div className="page-shell">
          <div className="surface-card-dark page-motion flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <h3 className="text-3xl font-bold text-white">
                Need help choosing the right product?
              </h3>
              <p className="mt-3 max-w-2xl text-base leading-8 text-slate-200">
                Talk to our team for project-fit recommendations, wholesale
                pricing and category-specific guidance.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href="/contact-us" className="btn-primary">
                Get a Quote
                <ArrowRight size={16} />
              </a>
              <a
                href={SALES_PHONE_HREF}
                className="btn-secondary border-white/15 bg-white/10 text-white hover:bg-white/15 hover:text-white"
              >
                Call Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CatalogPremium;
