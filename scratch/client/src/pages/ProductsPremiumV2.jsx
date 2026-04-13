import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  BadgeCheck,
  ChevronDown,
  ChevronUp,
  Filter,
  LayoutGrid,
  Package,
  Search,
  SlidersHorizontal,
  Sparkles,
  Truck,
  X,
} from 'lucide-react';
import PremiumDetailedProductCardV2 from '../components/PremiumDetailedProductCardV2';
import PremiumProductDetailModal from '../components/PremiumProductDetailModalV2';
import PremiumPageHero from '../components/PremiumPageHero';
import { BrandLogo, getBrandInfo } from '../components/BrandBadge';
import PremiumBrandMarquee from '../components/PremiumBrandMarquee';
import { apiUrl, resolveImageUrl } from '../config/api';

const ProductSkeleton = () => (
  <div className="surface-card overflow-hidden">
    <div className="h-56 shimmer" />
    <div className="space-y-3 p-5">
      <div className="h-3 w-24 rounded-full shimmer" />
      <div className="h-5 w-3/4 rounded-full shimmer" />
      <div className="h-5 w-1/2 rounded-full shimmer" />
      <div className="mt-4 h-11 rounded-2xl shimmer" />
    </div>
  </div>
);

const FilterGroup = ({ title, children, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-slate-200/80 py-4 last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between text-left"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
          {title}
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600">
          {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="pt-4">{children}</div>
      </div>
    </div>
  );
};

const FilterChip = ({ label, onRemove }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white">
    {label}
    <button type="button" onClick={onRemove}>
      <X size={12} />
    </button>
  </span>
);

const BrandStrip = ({ brands }) => {
  if (!brands.length) return null;

  return (
    <div className="border-b border-slate-200 bg-white/90 py-4">
      <div className="page-shell">
        <PremiumBrandMarquee brands={brands} compact />
      </div>
    </div>
  );
};

const PAGE_SIZE = 16;
const LIGHTING_FETCH_LIMIT = 180;
const LIGHTING_INCLUDE_PATTERN =
  /\b(led|light|lights|bulb|lamp|tube|panel|spot|downlight|surface|cob|strip|rope)\b/i;
const LIGHTING_EXCLUDE_PATTERN =
  /\b(fan|cover|concealed|cistern|diverter|exhaust|flush|shower|faucet|tap|body)\b/i;

const isLightingDisplayProduct = (product) => {
  const haystack = [
    product?.name,
    product?.description,
    ...(product?.features || []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  return (
    LIGHTING_INCLUDE_PATTERN.test(haystack) &&
    !LIGHTING_EXCLUDE_PATTERN.test(haystack)
  );
};

const ProductsPremiumV2 = () => {
  const location = useLocation();

  const [searchTerm, setSearchTerm] = useState(location.state?.search || '');
  const [activeCategory, setActiveCategory] = useState(
    location.state?.category || 'All'
  );
  const [activeBrand, setActiveBrand] = useState('All');
  const [activeOptions, setActiveOptions] = useState({});
  const [allProducts, setAllProducts] = useState([]);
  const [filterOptions, setFilterOptions] = useState(['All']);
  const [brands, setBrands] = useState([]);
  const [optionGroups, setOptionGroups] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isDesktop, setIsDesktop] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const searchRef = useRef(null);

  useEffect(() => {
    const onResize = () => {
      const desktop = window.innerWidth >= 1024;
      setIsDesktop(desktop);
      setSidebarOpen(desktop);
    };

    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (location.state?.category) setActiveCategory(location.state.category);
    if (location.state?.search) {
      setSearchTerm(location.state.search);
      setActiveCategory('All');
    }
  }, [location.state]);

  const buildParams = useCallback(
    (currentPage = 1) => {
      const isLightingCategory = activeCategory === 'Lighting';
      const params = new URLSearchParams({
        page: isLightingCategory ? 1 : currentPage,
        limit: isLightingCategory ? LIGHTING_FETCH_LIMIT : PAGE_SIZE,
      });
      if (activeCategory !== 'All') params.append('category', activeCategory);
      if (activeBrand !== 'All') params.append('brand', activeBrand);
      if (searchTerm) params.append('search', searchTerm);
      Object.entries(activeOptions).forEach(([key, value]) => {
        if (value) params.append(`option_${key}`, value);
      });
      return params;
    },
    [activeBrand, activeCategory, activeOptions, searchTerm]
  );

  const fetchProducts = useCallback(
    async (currentPage = 1) => {
      if (currentPage === 1) setIsLoading(true);

      try {
        const response = await fetch(apiUrl(`products?${buildParams(currentPage)}`));

        if (!response.ok) throw new Error();
        const data = await response.json();
        const sourceProducts = data.products || data;
        const visibleProducts =
          activeCategory === 'Lighting'
            ? sourceProducts.filter(isLightingDisplayProduct)
            : sourceProducts;
        const pagedProducts =
          activeCategory === 'Lighting'
            ? visibleProducts.slice(
                (currentPage - 1) * PAGE_SIZE,
                currentPage * PAGE_SIZE
              )
            : visibleProducts;

        const mapped = pagedProducts.map((product) => ({
          _id: product._id,
          title: product.name,
          description: product.description,
          price: product.price ? `Rs. ${product.price}` : null,
          parentCategory: product.category || 'Uncategorized',
          brand: product.brand || '',
          image: product.images?.[0] ? resolveImageUrl(product.images[0]) : '',
          specs: (product.features || []).map((feature) => {
            const parts = feature.split(':');
            return parts.length > 1
              ? { [parts[0].trim()]: parts.slice(1).join(':').trim() }
              : { Feature: feature };
          }),
          hasVariants: product.variants?.length > 0,
          options: product.options || [],
          variants: product.variants || [],
        }));

        setAllProducts(mapped);
        setTotalPages(
          activeCategory === 'Lighting'
            ? Math.max(1, Math.ceil(visibleProducts.length / PAGE_SIZE))
            : data.totalPages || 1
        );
        setTotalCount(
          activeCategory === 'Lighting'
            ? visibleProducts.length
            : data.totalProducts || mapped.length
        );
      } catch {
        setAllProducts([]);
        setTotalPages(1);
        setTotalCount(0);
      } finally {
        setIsLoading(false);
        setIsTyping(false);
      }
    },
    [activeCategory, buildParams]
  );

  useEffect(() => {
    const fetchFilters = async () => {
      try {
        const [categoriesResponse, brandsResponse, lightingProductsResponse] =
          await Promise.all([
          fetch(apiUrl('categories')),
          fetch(
            activeCategory !== 'All'
              ? apiUrl(
                  `products/brands?category=${encodeURIComponent(activeCategory)}`
                )
              : apiUrl('products/brands')
          ),
          activeCategory === 'Lighting'
            ? fetch(
                apiUrl(
                  `products?category=Lighting&page=1&limit=${LIGHTING_FETCH_LIMIT}`
                )
              )
            : Promise.resolve(null),
        ]);

        const rawBrands = await brandsResponse.json();
        let visibleBrands = rawBrands;

        if (activeCategory === 'Lighting' && lightingProductsResponse?.ok) {
          const lightingData = await lightingProductsResponse.json();
          const allowedBrands = new Set(
            (lightingData.products || lightingData)
              .filter(isLightingDisplayProduct)
              .map((product) => product.brand)
              .filter(Boolean)
          );

          visibleBrands = rawBrands.filter((brand) => allowedBrands.has(brand));
        }

        setFilterOptions([
          'All',
          ...(await categoriesResponse.json()).map((category) => category.name),
        ]);
        setBrands(['All', ...visibleBrands]);
      } catch {
        setFilterOptions(['All']);
        setBrands(['All']);
      }
    };

    fetchFilters();
  }, [activeCategory]);

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const params = new URLSearchParams();
        if (activeCategory !== 'All') params.append('category', activeCategory);
        if (activeBrand !== 'All') params.append('brand', activeBrand);
        const data = await (
          await fetch(apiUrl(`products/options?${params}`))
        ).json();
        setOptionGroups(data);
        setActiveOptions({});
      } catch {
        setOptionGroups([]);
        setActiveOptions({});
      }
    };

    fetchOptions();
  }, [activeBrand, activeCategory]);

  useEffect(() => {
    setPage(1);
    fetchProducts(1);
  }, [activeBrand, activeCategory, activeOptions, fetchProducts]);

  const debounceRef = useRef(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    clearTimeout(debounceRef.current);
    setIsTyping(true);
    debounceRef.current = setTimeout(() => {
      setPage(1);
      fetchProducts(1);
    }, 420);

    return () => clearTimeout(debounceRef.current);
  }, [fetchProducts, searchTerm]);

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    fetchProducts(nextPage);
    window.scrollTo({ top: 220, behavior: 'smooth' });
  };

  const toggleOption = (name, value) => {
    setActiveOptions((current) => ({
      ...current,
      [name]: current[name] === value ? '' : value,
    }));
  };

  const clearAllFilters = () => {
    setSearchTerm('');
    setActiveCategory('All');
    setActiveBrand('All');
    setActiveOptions({});
  };

  const handleMobileFilterChange = (callback) => {
    callback();
    if (!isDesktop) setSidebarOpen(false);
  };

  const hasActiveFilters =
    searchTerm ||
    activeCategory !== 'All' ||
    activeBrand !== 'All' ||
    Object.values(activeOptions).some(Boolean);

  const activeFilterCount = [
    activeCategory !== 'All',
    activeBrand !== 'All',
    ...Object.values(activeOptions).map(Boolean),
  ].filter(Boolean).length;

  const filterPanel = (
    <div className="surface-card h-full p-5">
      <div className="flex items-center justify-between border-b border-slate-200/80 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-mscoBlue/10 text-mscoBlue">
            <Filter size={18} />
          </span>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
              Filters
            </p>
            <p className="text-base font-semibold text-slate-900">
              Refine the catalog
            </p>
          </div>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearAllFilters}
            className="text-sm font-medium text-red-500 hover:text-red-600"
          >
            Reset
          </button>
        )}
      </div>

      <div className="mt-4 rounded-[24px] border border-slate-200 bg-slate-50/80 p-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
          Active view
        </p>
        <p className="mt-2 text-sm leading-7 text-slate-700">
          {activeCategory === 'All'
            ? 'Browsing the full product inventory.'
            : activeCategory === 'Lighting'
              ? 'Focused on LED bulbs, strip lights, panels and other lighting products.'
              : `Focused on ${activeCategory}.`}
        </p>
      </div>

      <div className="mt-2 max-h-[calc(100vh-280px)] overflow-y-auto pr-1 no-scrollbar">
        <FilterGroup title="Category">
          <div className="space-y-2">
            {filterOptions.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() =>
                  handleMobileFilterChange(() => {
                    setActiveCategory(category);
                    setActiveBrand('All');
                    setActiveOptions({});
                  })
                }
                className={`w-full rounded-2xl px-4 py-3 text-left text-sm font-medium ${
                  activeCategory === category
                    ? 'bg-mscoBlue text-white shadow-[0_18px_32px_-24px_rgba(0,76,143,0.8)]'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-mscoBlue'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </FilterGroup>

        {brands.length > 1 && (
          <FilterGroup title="Brand">
            <div className="space-y-2">
              {brands.map((brand) => (
                <button
                  key={brand}
                  type="button"
                  onClick={() =>
                    handleMobileFilterChange(() => setActiveBrand(brand))
                  }
                  className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium ${
                    activeBrand === brand
                      ? 'border border-mscoBlue/10 bg-mscoBlue/5 text-mscoBlue'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-mscoBlue'
                  }`}
                >
                  {brand !== 'All' && (
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200/80 bg-white p-1 shadow-sm">
                      <BrandLogo
                        brandKey={getBrandInfo(brand).key}
                        size={20}
                        className="h-5 w-5 object-contain"
                      />
                    </span>
                  )}
                  <span>{brand}</span>
                </button>
              ))}
            </div>
          </FilterGroup>
        )}

        {optionGroups.map((group) => (
          <FilterGroup
            key={group.name}
            title={group.name}
            defaultOpen={group.values.length <= 10}
          >
            <div className="flex flex-wrap gap-2">
              {group.values.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() =>
                    handleMobileFilterChange(() => toggleOption(group.name, value))
                  }
                  className={`rounded-full border px-4 py-2 text-sm font-medium ${
                    activeOptions[group.name] === value
                      ? 'border-mscoBlue bg-mscoBlue text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-mscoBlue/30 hover:text-mscoBlue'
                  }`}
                >
                  {value}
                </button>
              ))}
            </div>
          </FilterGroup>
        ))}
      </div>
    </div>
  );

  const gridClass = sidebarOpen && isDesktop
    ? 'grid-cols-1 sm:grid-cols-2 2xl:grid-cols-3'
    : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4';

  return (
    <div className="min-h-screen bg-transparent pt-24">
      <PremiumPageHero
        kicker={activeCategory === 'All' ? 'Products Catalog' : activeCategory}
        title={
          activeCategory === 'All'
            ? 'Explore project-ready products with better clarity.'
            : activeCategory === 'Lighting'
              ? 'Browse LED and lighting products with better clarity.'
              : `${activeCategory} products`
        }
        copy={
          isLoading || isTyping
            ? 'Searching the latest catalog results...'
            : `${totalCount.toLocaleString()} products available across genuine brand inventory.`
        }
        badges={[
          hasActiveFilters ? `${activeFilterCount} active filters` : 'No filters applied',
          activeBrand === 'All' ? 'All brands' : activeBrand,
          searchTerm ? `Search: ${searchTerm}` : 'Browse full range',
        ]}
        actions={[
          { label: 'All Categories', to: '/catalog', variant: 'primary', icon: <ArrowLeft size={16} /> },
          { label: 'Contact Sales', to: '/contact-us', variant: 'secondary' },
        ]}
        stats={[
          { label: 'Products', value: isLoading ? '...' : totalCount.toLocaleString() },
          { label: 'Brands', value: String(Math.max(brands.length - 1, 0)) },
          { label: 'Page', value: `${page}/${Math.max(totalPages, 1)}` },
        ]}
      >
        <div className="grid gap-4">
          <div className="glass-dark rounded-[32px] p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-200">
              Current View
            </p>
            <h2 className="mt-4 text-3xl font-bold text-white">
              {activeBrand === 'All' ? 'All brands in view' : activeBrand}
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-200">
              Search products, compare filters and open quick product details
              without losing your place in the catalog.
            </p>
          </div>

          {hasActiveFilters && (
            <div className="glass-dark rounded-[32px] p-5 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-200">
                Active Filters
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {activeCategory !== 'All' && (
                  <FilterChip label={activeCategory} onRemove={() => setActiveCategory('All')} />
                )}
                {activeBrand !== 'All' && (
                  <FilterChip label={activeBrand} onRemove={() => setActiveBrand('All')} />
                )}
                {Object.entries(activeOptions)
                  .filter(([, value]) => value)
                  .map(([key, value]) => (
                    <FilterChip
                      key={key}
                      label={`${key}: ${value}`}
                      onRemove={() => toggleOption(key, value)}
                    />
                  ))}
              </div>
            </div>
          )}
        </div>
      </PremiumPageHero>

      <BrandStrip brands={brands.filter((brand) => brand !== 'All')} />

      <div className="sticky top-[88px] z-40 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
        <div className="page-shell flex flex-col gap-3 py-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              size={16}
              className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 ${
                isTyping ? 'text-mscoBlue' : 'text-slate-500'
              }`}
            />
            <input
              ref={searchRef}
              type="text"
              placeholder="Search products, brands or specifications"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="form-input pl-11 pr-10"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-slate-200 p-1 text-slate-600 hover:bg-red-50 hover:text-red-500"
              >
                <X size={12} />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setSidebarOpen((value) => !value)}
            className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold ${
              sidebarOpen
                ? 'bg-mscoBlue text-white shadow-[0_18px_34px_-22px_rgba(0,76,143,0.85)]'
                : 'border border-slate-200 bg-white text-slate-700'
            }`}
          >
            <SlidersHorizontal size={16} />
            Filters
            {activeFilterCount > 0 && (
              <span className="rounded-full bg-mscoOrange px-2 py-0.5 text-xs text-white">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {!isDesktop && sidebarOpen && (
        <div className="fixed inset-0 z-[120] lg:hidden">
          <div
            className="absolute inset-0 bg-slate-950/45 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-full max-w-sm p-4">
            {filterPanel}
          </div>
        </div>
      )}

      <section className="section-space pt-8">
        <div className="page-shell">
          <div className="flex flex-col gap-6 lg:flex-row">
            <aside
              className={`hidden transition-all duration-300 lg:block ${
                sidebarOpen ? 'w-[300px] flex-shrink-0' : 'w-0 overflow-hidden'
              }`}
            >
              {filterPanel}
            </aside>

            <div className="min-w-0 flex-1">
              <div className="mb-5 flex flex-col gap-4 rounded-[28px] border border-slate-200 bg-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-slate-600">
                    Showing{' '}
                    <span className="font-semibold text-slate-900">
                      {allProducts.length ? (page - 1) * PAGE_SIZE + 1 : 0}-
                      {Math.min(page * PAGE_SIZE, totalCount)}
                    </span>{' '}
                    of{' '}
                    <span className="font-semibold text-slate-900">
                      {totalCount.toLocaleString()}
                    </span>{' '}
                    products
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Better spacing, stronger hierarchy and quick view access
                    across the full product grid.
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 text-sm text-slate-500">
                  <LayoutGrid size={15} />
                  Grid view
                </div>
              </div>

              {isLoading || isTyping ? (
                <div className={`grid gap-5 ${gridClass}`}>
                  {Array.from({ length: 8 }).map((_, index) => (
                    <ProductSkeleton key={index} />
                  ))}
                </div>
              ) : allProducts.length > 0 ? (
                <div className={`grid gap-5 ${gridClass}`}>
                  {allProducts.map((product) => (
                    <PremiumDetailedProductCardV2
                      key={product._id}
                      product={product}
                      onClick={setSelectedProduct}
                    />
                  ))}
                </div>
              ) : (
                <div className="surface-card flex flex-col items-center justify-center px-6 py-20 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                    <Package size={28} />
                  </span>
                  <h3 className="mt-6 text-2xl font-bold text-slate-950">
                    No products found
                  </h3>
                  <p className="mt-3 max-w-md text-base leading-7 text-slate-700">
                    Try adjusting your filters or search with a different
                    keyword.
                  </p>
                  <button type="button" onClick={clearAllFilters} className="btn-dark mt-8">
                    Clear All Filters
                  </button>
                </div>
              )}

              {totalPages > 1 && !isLoading && (
                <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => handlePageChange(page - 1)}
                    disabled={page === 1}
                    className="btn-secondary disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Prev
                  </button>

                  {Array.from({ length: totalPages }).map((_, index) => {
                    const current = index + 1;
                    if (
                      totalPages > 8 &&
                      Math.abs(page - current) > 2 &&
                      current !== 1 &&
                      current !== totalPages
                    ) {
                      if (current === 2 || current === totalPages - 1) {
                        return (
                          <span key={current} className="px-2 text-slate-500">
                            ...
                          </span>
                        );
                      }
                      return null;
                    }

                    return (
                      <button
                        key={current}
                        type="button"
                        onClick={() => handlePageChange(current)}
                        className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold ${
                          page === current
                            ? 'bg-mscoBlue text-white shadow-[0_18px_34px_-22px_rgba(0,76,143,0.85)]'
                            : 'border border-slate-200 bg-white text-slate-700'
                        }`}
                      >
                        {current}
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => handlePageChange(page + 1)}
                    disabled={page === totalPages}
                    className="btn-secondary disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="page-shell">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: <BadgeCheck size={18} />,
                title: '100% Genuine',
                copy: 'QR-verified and ISI-certified product sourcing.',
                tone: 'text-emerald-600 bg-emerald-50',
              },
              {
                icon: <Package size={18} />,
                title: 'Direct from Brand',
                copy: 'Authorized distributor support across core categories.',
                tone: 'text-mscoBlue bg-mscoBlue/10',
              },
              {
                icon: <Truck size={18} />,
                title: 'Fast Delivery',
                copy: 'Same-day dispatch support across Bangalore.',
                tone: 'text-mscoOrange bg-orange-50',
              },
            ].map(({ icon, title, copy, tone }) => (
              <div key={title} className="surface-card p-6">
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${tone}`}>
                  {icon}
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-950">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedProduct && (
        <PremiumProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
};

export default ProductsPremiumV2;
