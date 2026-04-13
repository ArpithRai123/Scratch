import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  Zap,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { BrandLogo } from '../components/BrandBadge';
import PremiumBrandMarquee from '../components/PremiumBrandMarquee';
import { SALES_EMAIL_GMAIL_URL, SALES_PHONE_DISPLAY, SALES_PHONE_HREF } from '../config/contact';

const Counter = ({ target, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        observer.disconnect();
        const numericTarget = parseInt(String(target).replace(/\D/g, ''), 10);
        const duration = 1500;
        const step = Math.ceil(numericTarget / (duration / 16));
        let current = 0;

        const timer = setInterval(() => {
          current = Math.min(current + step, numericTarget);
          setCount(current);
          if (current >= numericTarget) clearInterval(timer);
        }, 16);
      },
      { threshold: 0.35 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  const formatted = String(target).includes(',') ? count.toLocaleString() : count;

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
};

const heroSlides = [
  {
    img: 'https://msco.co.in/wp-content/uploads/2021/09/mobile_banner_slider1-1.png',
    headline: 'Build With Confidence',
    sub: 'Premium structural and finishing materials delivered to your site in Bangalore with dependable project support.',
    tag: 'Trusted by 500+ Contractors',
  },
  {
    img: 'https://msco.co.in/wp-content/uploads/2021/02/lv_switch_gear.jpg',
    headline: 'Interior Supply, Refined',
    sub: 'World-class plywood, hardware and painting solutions for residential, commercial and industrial interiors.',
    tag: '100% Genuine Products',
  },
  {
    img: 'https://msco.co.in/wp-content/uploads/2021/02/wires.jpg',
    headline: 'Electrical Procurement, Streamlined',
    sub: 'Wires, conduits, switches and certified electrical solutions for every project size and timeline.',
    tag: 'ISI Certified Stock',
  },
];

const categoryMeta = {
  Wires: {
    img: 'https://home-run.co/cdn/shop/files/wires.png',
    icon: '⚡',
    priority: 1,
    description: 'Cables, flexible wires and electrical stock for every project.',
  },
  Lighting: {
    img: 'https://home-run.co/cdn/shop/files/lighting_97b07bd1-4bcd-42d6-9219-1c935855cd55.png',
    icon: '💡',
    priority: 2,
    description: 'LED fixtures, panels, bulbs and commercial lighting solutions.',
  },
  'Switches & Sockets': {
    img: 'https://home-run.co/cdn/shop/files/switches_and_sockets.png',
    icon: '🔌',
    priority: 3,
    description: 'Modular switches, sockets and accessories from trusted brands.',
  },
  'Conduits & GI Boxes': {
    img: 'https://home-run.co/cdn/shop/files/conduits_and_gi_boxes.png',
    icon: '🧰',
    priority: 4,
    description: 'Cable routing, conduit systems and dependable GI box options.',
  },
  Plumbing: {
    img: 'https://home-run.co/cdn/shop/files/cpvc_pipes_and_overhead_tanks.png',
    icon: '🚿',
    priority: 5,
    description: 'Pipes, fittings and plumbing solutions for homes and projects.',
  },
  'Sanitary & Bath Fittings': {
    img: 'https://home-run.co/cdn/shop/files/sanitary_and_bath_fittings.png',
    icon: '🛁',
    priority: 6,
    description: 'Sanitaryware and bath fittings for premium residential spaces.',
  },
  Painting: {
    img: 'https://home-run.co/cdn/shop/files/painting.png',
    icon: '🎨',
    priority: 7,
    description: 'Interior and exterior painting systems from leading brands.',
  },
  Tiling: {
    img: 'https://home-run.co/cdn/shop/files/tiling.png',
    icon: '🏠',
    priority: 8,
    description: 'Tiles, finishes and surface materials with premium appeal.',
  },
  Waterproofing: {
    img: 'https://home-run.co/cdn/shop/files/water_proofing.png',
    icon: '💧',
    priority: 9,
    description: 'Waterproofing systems for durable, weather-ready structures.',
  },
  Plywood: {
    img: 'https://home-run.co/cdn/shop/files/plywood_mdf_and_hdhmr.png',
    icon: '🪵',
    priority: 10,
    description: 'Marine ply, MDF and panel solutions for interior execution.',
  },
  Fevicol: {
    img: 'https://home-run.co/cdn/shop/files/fevicol.png',
    icon: '🔩',
    priority: 11,
    description: 'Adhesives and bonding materials for dependable installations.',
  },
  Cement: {
    img: 'https://home-run.co/cdn/shop/files/cement_0a0e4fd3-6cc9-4b20-ab1f-7ce4459cea39.png',
    icon: '🏗️',
    priority: 12,
    description: 'Cement, putty and foundational building essentials in stock.',
  },
};

const features = [
  {
    icon: <BadgeCheck size={20} />,
    title: 'Quality',
    description: 'We focus on dependable product quality, durability and practical project performance.',
  },
  {
    icon: <Sparkles size={20} />,
    title: 'Wide Product Range',
    description: 'A broad catalog across electrical, plumbing, painting, hardware and project essentials.',
  },
  {
    icon: <Building2 size={20} />,
    title: 'Infrastructure',
    description: 'A structured supply setup built to support smooth procurement and reliable fulfillment.',
  },
  {
    icon: <ShieldCheck size={20} />,
    title: 'Satisfaction',
    description: 'Customer satisfaction stays central through responsive service and competitive pricing.',
  },
];

const stats = [
  { value: '500', suffix: '+', label: 'Satisfied Clients', icon: <Building2 size={20} /> },
  { value: '10000', suffix: '+', label: 'Products in Stock', icon: <Award size={20} /> },
  { value: '15', suffix: '+', label: 'Years of Trust', icon: <Star size={20} /> },
  { value: '100', suffix: '%', label: 'Genuine Products', icon: <ShieldCheck size={20} /> },
];

const partners = [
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
  'Polycab',
  'UltraTech',
  'Merino',
];

const officialPartners = [
  {
    name: 'Wipro',
    copy: 'Trusted lighting and electrical solutions with a dependable brand presence across infrastructure needs.',
  },
  {
    name: 'Anchor',
    copy: 'Modular electrical systems and accessories presented with a cleaner, more premium storefront experience.',
  },
  {
    name: 'Syska',
    copy: 'Decorative and utility lighting products that support both retail-ready display and project execution.',
  },
];

const RANGE_HIGHLIGHTS = {
  Lighting: ['Indoor Lights', 'Outdoor Lights', 'Accessories'],
  Wires: ['House Wires', 'Multi-core Wires', 'Coaxial Cables'],
  'Switches & Sockets': ['Modular Switches', 'Sockets', 'Cover Plates'],
  'Conduits & GI Boxes': ['Conduits', 'GI Boxes', 'Accessories'],
  Plumbing: ['CPVC Pipes', 'Fittings', 'Water Flow Components'],
  'Sanitary & Bath Fittings': ['Faucets', 'Sinks', 'Bath Accessories'],
  Painting: ['Oil Paint', 'Enamel Paint', 'Emulsion Paint'],
  Tiling: ['Tile Adhesives', 'Tile Grout', 'Tile Accessories'],
  Waterproofing: ['Coatings', 'Primers', 'Protective Systems'],
  Plywood: ['Plywood', 'MDF', 'Laminates'],
  Fevicol: ['Wood Adhesives', 'Epoxy Adhesives', 'Sealants'],
  Cement: ['Grey Cement', 'White Cement', 'Wall Putty'],
};

const reviewHighlights = [
  {
    title: 'Reliable service',
    copy: 'Customers consistently value quick responses, dependable delivery and a smoother buying experience.',
    author: 'Corporate Buyers',
  },
  {
    title: 'Competitive pricing',
    copy: 'MSCO is often appreciated for fair pricing across repeat purchases and urgent project requirements.',
    author: 'Procurement Teams',
  },
  {
    title: 'Quality products',
    copy: 'The strongest feedback theme remains product quality backed by responsive post-sale support.',
    author: 'Project Clients',
  },
];

const HomePremium = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [categories, setCategories] = useState([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    const startTimer = () => {
      timerRef.current = setInterval(() => {
        setIsAnimating(true);
        setTimeout(() => {
          setCurrentSlide((value) => (value + 1) % heroSlides.length);
          setIsAnimating(false);
        }, 350);
      }, 5600);
    };

    startTimer();
    return () => clearInterval(timerRef.current);
  }, []);

  const goToSlide = (index) => {
    clearInterval(timerRef.current);
    setCurrentSlide(index);
    timerRef.current = setInterval(() => {
      setCurrentSlide((value) => (value + 1) % heroSlides.length);
    }, 5600);
  };

  const goPrev = () => {
    clearInterval(timerRef.current);
    setCurrentSlide((value) => (value - 1 + heroSlides.length) % heroSlides.length);
  };

  const goNext = () => {
    clearInterval(timerRef.current);
    setCurrentSlide((value) => (value + 1) % heroSlides.length);
  };

  useEffect(() => {
    fetch('http://localhost:5000/api/categories')
      .then((response) => response.json())
      .then((data) => {
        const mapped = data
          .map((category) => ({
            ...category,
            img:
              categoryMeta[category.name]?.img ||
              'https://msco.co.in/wp-content/uploads/2021/02/carpentery.jpg',
            icon: categoryMeta[category.name]?.icon || '📦',
            description:
              categoryMeta[category.name]?.description ||
              'Premium project materials curated for dependable site delivery.',
            priority: categoryMeta[category.name]?.priority || 99,
          }))
          .sort((a, b) => a.priority - b.priority);
        setCategories(mapped);
      })
      .catch(() => {});
  }, []);

  const activeSlide = heroSlides[currentSlide];
  const featuredCategories = categories
    .filter((category) => (categoryMeta[category.name]?.priority || 99) <= 12)
    .slice(0, 12);

  return (
    <div className="overflow-hidden bg-white selection:bg-mscoBlue/15">
      <section className="relative overflow-hidden pb-12 pt-28 sm:pb-16 sm:pt-32">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.headline}
            className={`absolute inset-0 transition-all duration-700 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.img}
              alt=""
              className="h-full w-full object-cover object-center animate-slow-zoom"
            />
            <div className="absolute inset-0 bg-white/50" />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/88 to-white/58 lg:to-white/30" />
          </div>
        ))}

        <div className="absolute inset-0 hero-grid opacity-25" />
        <div className="absolute -left-16 top-20 h-56 w-56 rounded-full bg-mscoBlue/10 blur-[90px]" />
        <div className="absolute bottom-10 right-0 h-64 w-64 rounded-full bg-mscoOrange/10 blur-[110px]" />

        <div className="page-shell relative">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div className="surface-card-soft p-8 sm:p-10 lg:p-12">
              <p className="section-kicker section-kicker-warm">
                <Sparkles size={14} />
                {activeSlide.tag}
              </p>

              <h1
                className={`mt-6 text-4xl font-bold leading-tight text-slate-950 sm:text-5xl lg:text-6xl ${
                  isAnimating ? 'opacity-70' : 'opacity-100'
                }`}
              >
                {activeSlide.headline}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                {activeSlide.sub}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/products" className="btn-primary">
                  Browse Catalog
                  <ArrowRight size={16} />
                </Link>
                <Link to="/contact-us" className="btn-secondary">
                  Get a Quote
                </Link>
              </div>

              <div className="mt-10 grid gap-4 border-t border-slate-200/80 pt-8 sm:grid-cols-3">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
                    Service
                  </p>
                  <p className="mt-2 text-base font-medium text-slate-700">
                    Delivery-ready procurement support.
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
                    Inventory
                  </p>
                  <p className="mt-2 text-base font-medium text-slate-700">
                    Broad stock across core project categories.
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
                    Trust
                  </p>
                  <p className="mt-2 text-base font-medium text-slate-700">
                    Genuine brands and consistent pricing support.
                  </p>
                </div>
              </div>
            </div>

            <div className="surface-card p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
                    Project Snapshot
                  </p>
                  <p className="mt-2 text-2xl font-bold text-slate-950">
                    Why teams stay with MSCO
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:border-mscoBlue/20 hover:text-mscoBlue"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:border-mscoBlue/20 hover:text-mscoBlue"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {stats.map(({ icon, label, value, suffix }) => (
                  <div
                    key={label}
                    className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-5"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-mscoBlue shadow-sm">
                      {icon}
                    </span>
                    <p className="mt-5 text-3xl font-bold text-slate-950">
                      <Counter target={value} suffix={suffix} />
                    </p>
                    <p className="mt-2 text-sm font-medium text-slate-500">{label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-[24px] border border-slate-200 bg-slate-50/80 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
                  Current focus
                </p>
                <p className="mt-3 text-base leading-7 text-slate-600">
                  {activeSlide.sub}
                </p>
              </div>

              <div className="mt-6 flex gap-2">
                {heroSlides.map((slide, index) => (
                  <button
                    key={slide.headline}
                    type="button"
                    onClick={() => goToSlide(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentSlide
                        ? 'w-10 bg-mscoOrange'
                        : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space bg-slate-50">
        <div className="page-shell">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="surface-card overflow-hidden">
              <div className="grid gap-0 lg:grid-cols-[0.96fr_1.04fr]">
                <div className="relative min-h-[320px] overflow-hidden bg-gradient-to-br from-mscoNavy to-mscoBlue">
                  <img
                    src="https://msco.co.in/wp-content/uploads/2021/09/about_us.png"
                    alt="About Mahendra Sales Corp"
                    className="h-full w-full object-cover opacity-30"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-mscoNavy via-mscoNavy/55 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 rounded-[28px] border border-white/10 bg-white/10 p-5 backdrop-blur">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-300">
                      We serve 500+ happy corporate clients
                    </p>
                    <p className="mt-3 text-sm leading-7 text-white">
                      Procurement support designed for infrastructure,
                      construction, interior and industrial buying teams.
                    </p>
                  </div>
                </div>

                <div className="p-8 sm:p-10">
                  <p className="section-kicker section-kicker-warm">About Us</p>
                  <h2 className="mt-5 text-3xl font-bold text-slate-950 sm:text-4xl">
                    Mahendra Sales Corp started operations in 2011 with a focus on dependable infrastructure supply.
                  </h2>
                  <div className="mt-6 space-y-5 text-base leading-8 text-slate-600">
                    <p>
                      We trade and supply a wide variety of electrical,
                      plumbing, painting, interior and project-support products
                      while carefully selecting ranges that suit different types
                      of jobs and budgets.
                    </p>
                    <p>
                      Our approach is centered on customer satisfaction through
                      better product selection, reliable quality, responsive
                      service and practical pricing for long-term business
                      relationships.
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-600">
                      Established 2011
                    </span>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-600">
                      500+ Corporate Clients
                    </span>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-600">
                      Genuine Brand Network
                    </span>
                  </div>

                  <div className="mt-8">
                    <Link to="/about-us" className="btn-dark">
                      Know More
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {stats.map(({ icon, label, value, suffix }) => (
                <div
                  key={label}
                  className="surface-card p-6"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mscoBlue/10 text-mscoBlue">
                    {icon}
                  </span>
                  <p className="mt-5 text-3xl font-bold text-slate-950">
                    <Counter target={value} suffix={suffix} />
                  </p>
                  <p className="mt-2 text-sm font-medium uppercase tracking-[0.18em] text-slate-500">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="section-kicker">Our Association With Top Brands</p>
                <h2 className="section-title">Our Official Brand Partners</h2>
              </div>
              <p className="max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                A premium presentation of the trusted manufacturers that define
                the MSCO catalog experience.
              </p>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {officialPartners.map((partner) => (
                <div key={partner.name} className="surface-card group p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-[22px] border border-slate-200 bg-white p-3 shadow-sm">
                      <BrandLogo
                        brandKey={partner.name}
                        size={40}
                        className="h-10 w-10 object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                        Official Partner
                      </p>
                      <h3 className="mt-2 text-2xl font-bold text-slate-950">
                        {partner.name}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-7 text-slate-600">
                    {partner.copy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="page-shell">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-kicker section-kicker-warm">
                <Sparkles size={14} />
                Inspiring New Products Range
              </p>
              <h2 className="section-title">Our Products Range</h2>
              <p className="section-copy">
                We organize the catalog around the same clear product families
                that make the original MSCO storefront easy to browse.
              </p>
            </div>
            <Link to="/catalog" className="btn-dark">
              View Full Catalog
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {featuredCategories.length === 0
              ? Array.from({ length: 8 }).map((_, index) => (
                  <div key={index} className="surface-card h-[320px] shimmer" />
                ))
              : featuredCategories.map((category) => (
                  <button
                    key={category.name}
                    type="button"
                    onClick={() =>
                      navigate('/products', { state: { category: category.name } })
                    }
                    className="surface-card group overflow-hidden text-left"
                  >
                    <div className="flex h-44 items-center justify-center bg-slate-50 p-6">
                      <img
                        src={category.img}
                        alt={category.name}
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="border-t border-slate-100 p-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
                        {category.icon} Product Range
                      </p>
                      <h3 className="mt-3 text-xl font-bold text-slate-950 transition-colors group-hover:text-mscoBlue">
                        {category.name}
                      </h3>

                      <div className="mt-4 space-y-2">
                        {(RANGE_HIGHLIGHTS[category.name] || []).map((item) => (
                          <div key={item} className="flex items-center gap-2 text-sm text-slate-600">
                            <span className="h-1.5 w-1.5 rounded-full bg-mscoOrange" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-mscoBlue">
                        View More
                        <ArrowRight size={15} />
                      </div>
                    </div>
                  </button>
                ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-slate-50">
        <div className="page-shell">
          <div className="text-center">
            <p className="section-kicker">Why Mahendra Sales Corp?</p>
            <h2 className="section-title">
              Better in quality and cost-effective for serious project buying.
            </h2>
            <p className="section-copy mx-auto">
              A cleaner, more structured presentation of the qualities customers
              already associate with MSCO.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {features.map(({ icon, title, description }) => (
              <div key={title} className="surface-card p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mscoBlue/10 text-mscoBlue">
                  {icon}
                </span>
                <h3 className="mt-5 text-xl font-bold text-slate-950">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-mscoNavy">
        <div className="page-shell">
          <div className="surface-card-dark overflow-hidden">
            <div className="grid gap-0 lg:grid-cols-[1.02fr_0.98fr]">
              <div className="p-8 sm:p-10 lg:p-12">
                <p className="section-kicker section-kicker-warm border-white/10 bg-white/10 text-white">
                  Claims Express
                </p>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">
                  A MSCO Assurance
                </p>
                <h2 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
                  Faster support for urgent product and supply issues.
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                  Built to reflect the assurance-driven experience of the live
                  MSCO site, with cleaner presentation and quicker access to the
                  sales and support desk.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={SALES_PHONE_HREF}
                    className="btn-primary"
                  >
                    <Phone size={16} />
                    {SALES_PHONE_DISPLAY}
                  </a>
                  <a
                    href={SALES_EMAIL_GMAIL_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary border-white/15 bg-white/10 text-white hover:bg-white/15 hover:text-white"
                  >
                    <Mail size={16} />
                    info@msco.co.in
                  </a>
                </div>
              </div>

              <div className="border-t border-white/10 p-8 sm:p-10 lg:border-l lg:border-t-0">
                <div className="space-y-4">
                  {[
                    'Quick response for sales and material support',
                    'Cleaner escalation path for urgent project requirements',
                    'Premium assistance layer without changing current functionality',
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-[24px] border border-white/10 bg-white/5 px-5 py-4 backdrop-blur"
                    >
                      <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-mscoOrange">
                        <CheckCircle2 size={16} />
                      </span>
                      <p className="text-sm leading-7 text-slate-200">{item}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-[26px] border border-white/10 bg-white/5 p-5 backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-300">
                    Need full assistance?
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-200">
                    Reach the MSCO team for quotes, procurement planning and
                    after-sales support from a single contact point.
                  </p>
                  <div className="mt-5">
                    <Link
                      to="/contact-us"
                      className="btn-secondary border-white/15 bg-white/10 text-white hover:bg-white/15 hover:text-white"
                    >
                      Contact Sales
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="page-shell">
          <div className="text-center">
            <p className="section-kicker section-kicker-warm">Google Review Highlights</p>
            <h2 className="section-title">Confidence built through pricing, service and product quality.</h2>
            <p className="section-copy mx-auto">
              A cleaner credibility section inspired by the current MSCO home
              page without cluttering the experience.
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {reviewHighlights.map((review) => (
              <div key={review.title} className="surface-card p-6">
                <div className="flex items-center gap-1 text-mscoOrange">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={16} fill="currentColor" />
                  ))}
                </div>
                <h3 className="mt-5 text-2xl font-bold text-slate-950">
                  {review.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-slate-600">
                  {review.copy}
                </p>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                  {review.author}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-slate-200 bg-slate-50/90 py-16 sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,76,143,0.08),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,102,0,0.08),transparent_24%)]" />
        <div className="absolute inset-0 hero-grid opacity-20" />

        <div className="page-shell relative">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-kicker section-kicker-warm mx-auto">
              Featured Brands
            </p>
            <h2 className="section-title">A moving wall of real brand logos, just like the stronger parts of the original MSCO site.</h2>
            <p className="section-copy mx-auto">
              Real imagery, smoother motion and more visual consistency across
              the homepage.
            </p>
          </div>

          <div className="mt-10 rounded-[32px] border border-white/70 bg-white/55 p-4 shadow-[0_32px_70px_-42px_rgba(15,23,42,0.38)] backdrop-blur-xl sm:p-6">
            <PremiumBrandMarquee brands={partners} twoRows />
          </div>
        </div>
      </section>

      <section className="section-space bg-mscoNavy">
        <div className="page-shell">
          <div className="surface-card-dark p-8 text-center sm:p-10 lg:p-14">
            <p className="section-kicker section-kicker-warm border-white/10 bg-white/10 text-white">
              Ready To Build With MSCO?
            </p>
            <h2 className="mt-6 text-4xl font-bold text-white sm:text-5xl">
              Explore the catalog or connect with the team for your next requirement.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              The homepage now follows the familiar MSCO structure, but with
              cleaner spacing, better cards, real logos and a more premium
              overall finish.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/products" className="btn-primary">
                Shop Catalog
                <ArrowRight size={16} />
              </Link>
              <Link to="/contact-us" className="btn-secondary border-white/15 bg-white/10 text-white hover:bg-white/15 hover:text-white">
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePremium;
