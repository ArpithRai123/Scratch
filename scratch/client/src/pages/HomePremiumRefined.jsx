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
  Droplets,
  Mail,
  Palette,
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
import { apiUrl } from '../config/api';

const heroSlides = [
  {
    img: 'https://msco.co.in/wp-content/uploads/2021/09/mobile_banner_slider1-1.png',
    headline: 'Build With Confidence',
    copy: 'Premium structural and finishing materials presented with a cleaner, more modern buying experience.',
    tag: 'Trusted by contractors and procurement teams',
  },
  {
    img: 'https://msco.co.in/wp-content/uploads/2021/02/lv_switch_gear.jpg',
    headline: 'Interior Supply, Refined',
    copy: 'Plywood, hardware, painting systems and finishing products organized for easier scanning.',
    tag: 'Curated product families',
  },
  {
    img: 'https://msco.co.in/wp-content/uploads/2021/02/wires.jpg',
    headline: 'Electrical Procurement, Simplified',
    copy: 'Wires, conduits, switches and allied products in a more structured premium storefront.',
    tag: 'Genuine supply across core categories',
  },
];

const stats = [
  { value: '500', suffix: '+', label: 'Corporate clients', icon: <Building2 size={18} /> },
  { value: '10,000', suffix: '+', label: 'Products in stock', icon: <Award size={18} /> },
  { value: '15', suffix: '+', label: 'Years of trust', icon: <Clock size={18} /> },
  { value: '100', suffix: '%', label: 'Genuine products', icon: <ShieldCheck size={18} /> },
];

const heroPillars = [
  {
    label: 'Electrical',
    detail: 'Wires, switches and conduits',
    meta: 'Core stock',
    icon: <Zap size={18} />,
    accent: 'from-[#61b7ff]/55 to-transparent',
    iconTone: 'bg-[#0f6db5]/30 text-white',
  },
  {
    label: 'Plumbing',
    detail: 'Pipes, fittings and sanitary',
    meta: 'Site-ready',
    icon: <Droplets size={18} />,
    accent: 'from-[#7ed6ff]/50 to-transparent',
    iconTone: 'bg-[#0d5ea1]/30 text-white',
  },
  {
    label: 'Interiors',
    detail: 'Plywood, paints and finishing',
    meta: 'Premium range',
    icon: <Palette size={18} />,
    accent: 'from-[#ffb96d]/55 to-transparent',
    iconTone: 'bg-[#ff7d22]/25 text-white',
  },
];

const procurementSignals = [
  {
    icon: <ShieldCheck size={16} className="text-mscoBlue" />,
    title: 'Verified sourcing',
    copy: 'Brand-backed supply for genuine, repeat and urgent buying.',
  },
  {
    icon: <Clock size={16} className="text-mscoOrange" />,
    title: 'Faster quote cycles',
    copy: 'Quicker coordination for pricing, stock checks and requirement matching.',
  },
];

const assistanceLanes = [
  {
    label: 'Sales desk',
    value: 'Urgent quote and product support',
    icon: <Phone size={16} />,
  },
  {
    label: 'Project help',
    value: 'Delivery and requirement coordination',
    icon: <Mail size={16} />,
  },
];

const promisePoints = [
  {
    title: 'Structured product selection',
    copy: 'Electrical, plumbing, interior and finishing materials grouped for easier browsing and faster discovery.',
  },
  {
    title: 'Dependable quotation support',
    copy: 'Responsive assistance for product selection, availability checks and urgent project requirements.',
  },
  {
    title: 'Brand-backed inventory',
    copy: 'A trusted manufacturer network with practical choices for homes, projects and commercial procurement.',
  },
];

const featureRows = [
  {
    icon: <BadgeCheck size={20} />,
    title: 'Genuine brands and dependable sourcing',
    copy: 'Products are chosen with a stronger emphasis on authenticity, quality and long-term confidence.',
  },
  {
    icon: <Truck size={20} />,
    title: 'Responsive project assistance',
    copy: 'From quotes to follow-up, the buying journey stays practical and service-led for repeat requirements.',
  },
  {
    icon: <Sparkles size={20} />,
    title: 'Cleaner buying experience',
    copy: 'Better spacing, clearer hierarchy and a more premium visual flow.',
  },
  {
    icon: <Zap size={20} />,
    title: 'Broad coverage under one roof',
    copy: 'Core categories across electrical, plumbing, interiors and finishing remain easy to access from one storefront.',
  },
];

const officialPartners = [
  {
    name: 'Wipro',
    title: 'Lighting and electrical essentials',
    copy: 'A dependable brand presence that supports project-ready inventory and customer confidence.',
  },
  {
    name: 'Anchor',
    title: 'Everyday modular electrical range',
    copy: 'Clearer visibility for switches, sockets and accessories that buyers often need on repeat.',
  },
  {
    name: 'Philips',
    title: 'Recognized lighting systems',
    copy: 'A familiar name that strengthens confidence across the lighting and project-ready product range.',
  },
];

const reviewHighlights = [
  {
    title: 'Reliable service',
    copy: 'Buyers consistently appreciate quick responses, better coordination and smooth procurement support.',
  },
  {
    title: 'Practical pricing',
    copy: 'The business is valued for pricing that feels competitive across both repeat and urgent project requirements.',
  },
  {
    title: 'Quality products',
    copy: 'Trust is built through genuine brands, dependable stock and a stronger focus on product quality.',
  },
];

const partners = [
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

const categoryMeta = {
  Wires: {
    img: 'https://home-run.co/cdn/shop/files/wires.png',
    priority: 1,
    copy: 'Electrical stock for residential and commercial projects.',
    chips: ['House Wires', 'Multi-core Wires'],
  },
  Lighting: {
    img: 'https://home-run.co/cdn/shop/files/lighting_97b07bd1-4bcd-42d6-9219-1c935855cd55.png',
    priority: 2,
    copy: 'Panels, fixtures and lighting products for modern spaces.',
    chips: ['Indoor Lights', 'Outdoor Lights'],
  },
  'Switches & Sockets': {
    img: 'https://home-run.co/cdn/shop/files/switches_and_sockets.png',
    priority: 3,
    copy: 'Modular switches and accessories from trusted brands.',
    chips: ['Switches', 'Sockets'],
  },
  'Conduits & GI Boxes': {
    img: 'https://home-run.co/cdn/shop/files/conduits_and_gi_boxes.png',
    priority: 4,
    copy: 'Structured routing and installation essentials.',
    chips: ['Conduits', 'GI Boxes'],
  },
  Plumbing: {
    img: 'https://home-run.co/cdn/shop/files/cpvc_pipes_and_overhead_tanks.png',
    priority: 5,
    copy: 'Pipes and fittings for home and project requirements.',
    chips: ['CPVC Pipes', 'Fittings'],
  },
  Painting: {
    img: 'https://home-run.co/cdn/shop/files/painting.png',
    priority: 6,
    copy: 'Interior and exterior painting systems from known names.',
    chips: ['Emulsion Paint', 'Enamel Paint'],
  },
  Plywood: {
    img: 'https://home-run.co/cdn/shop/files/plywood_mdf_and_hdhmr.png',
    priority: 7,
    copy: 'Panel products for carpentry and interior execution.',
    chips: ['Plywood', 'MDF'],
  },
  Waterproofing: {
    img: 'https://home-run.co/cdn/shop/files/water_proofing.png',
    priority: 8,
    copy: 'Protection systems designed for durable site performance.',
    chips: ['Coatings', 'Primers'],
  },
};

const categoryAccentClasses = {
  Wires: 'from-[#0b427a] via-[#0d5da9] to-[#1f7acb]',
  Lighting: 'from-[#ff7a00] via-[#ff9a1f] to-[#ffc366]',
  'Switches & Sockets': 'from-[#123b66] via-[#205b9b] to-[#2d78c7]',
  'Conduits & GI Boxes': 'from-[#0d3b63] via-[#18608e] to-[#3189bf]',
  Plumbing: 'from-[#004c8f] via-[#0c6bbc] to-[#4ea1e0]',
  Painting: 'from-[#ff6b00] via-[#ff8b1e] to-[#ffb34d]',
  Plywood: 'from-[#5a3a1a] via-[#8a5a24] to-[#c28749]',
  Waterproofing: 'from-[#0a3e72] via-[#0064b7] to-[#2b8fda]',
};

const Counter = ({ target, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const numericTarget = parseInt(String(target).replace(/\D/g, ''), 10);
      const step = Math.ceil(numericTarget / 70);
      let current = 0;
      const timer = setInterval(() => {
        current = Math.min(current + step, numericTarget);
        setCount(current);
        if (current >= numericTarget) clearInterval(timer);
      }, 16);
    });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {String(target).includes(',') ? count.toLocaleString() : count}
      {suffix}
    </span>
  );
};

const SectionHeading = ({
  kicker,
  title,
  copy,
  warm = false,
  center = false,
  inverse = false,
}) => (
  <div className={center ? 'text-center' : ''}>
    <p
      className={`${
        inverse
          ? 'inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/10 px-4 py-2 font-poppins text-[11px] font-semibold uppercase tracking-[0.24em] text-white'
          : `section-kicker ${warm ? 'section-kicker-warm' : ''}`
      } ${center ? 'mx-auto' : ''}`}
    >
      {warm ? <Sparkles size={14} /> : null}
      {kicker}
    </p>
    <h2
      className={`${
        inverse
          ? 'mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[3.25rem] lg:leading-[1.02]'
          : 'section-title'
      } ${center ? 'mx-auto max-w-3xl' : ''}`}
    >
      {title}
    </h2>
    {copy ? (
      <p
        className={`${
          inverse
            ? 'mt-5 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg'
            : 'section-copy'
        } ${center ? 'mx-auto' : ''}`}
      >
        {copy}
      </p>
    ) : null}
  </div>
);

const HomePremiumRefined = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [categories, setCategories] = useState([]);
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = window.setInterval(() => {
      setCurrentSlide((value) => (value + 1) % heroSlides.length);
    }, 5600);
    return () => window.clearInterval(timerRef.current);
  }, []);

  useEffect(() => {
    fetch(apiUrl('categories'))
      .then((response) => response.json())
      .then((data) => {
        setCategories(
          data
            .map((category) => ({
              ...category,
              img: categoryMeta[category.name]?.img || 'https://msco.co.in/wp-content/uploads/2021/02/carpentery.jpg',
              copy: categoryMeta[category.name]?.copy || 'Dependable materials for active project requirements.',
              chips: categoryMeta[category.name]?.chips || ['View Range'],
              priority: categoryMeta[category.name]?.priority || 99,
            }))
            .sort((a, b) => a.priority - b.priority)
        );
      })
      .catch(() => {});
  }, []);

  const resetSlides = () => {
    window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      setCurrentSlide((value) => (value + 1) % heroSlides.length);
    }, 5600);
  };

  const featuredCategories = categories.filter((item) => item.priority <= 8).slice(0, 8);
  const primaryCategory = featuredCategories[0];
  const sideCategories = featuredCategories.slice(1, 3);
  const lowerCategories = featuredCategories.slice(3, 7);
  const activeSlide = heroSlides[currentSlide];

  const openCategory = (name) => {
    navigate('/products', { state: { category: name } });
  };

  return (
    <div className="overflow-hidden bg-transparent">
      <section className="relative overflow-hidden pb-20 pt-28 sm:pb-24 sm:pt-32">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#f8fbff_0%,#eef4fa_48%,#ffffff_100%)]" />
        <div className="page-shell relative">
          <div className="slide-in relative overflow-hidden rounded-[46px] border border-white/40 bg-[linear-gradient(135deg,#001e40_0%,#003f76_46%,#005ba8_100%)] px-6 py-8 shadow-[0_42px_100px_-48px_rgba(0,30,64,0.64)] sm:px-8 sm:py-10 lg:px-10 lg:py-12">
            <div className="absolute inset-0 hero-grid opacity-10" />
            <div className="absolute -left-16 top-12 h-64 w-64 rounded-full bg-white/10 blur-[110px]" />
            <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-mscoOrange/20 blur-[130px]" />
            <div className="absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent" />

            <div className="relative grid gap-8 xl:grid-cols-[0.92fr_1.08fr] xl:items-start">
              <div className="max-w-3xl text-white">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 font-poppins text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-100 backdrop-blur">
                  <Sparkles size={14} />
                  Trusted building materials partner
                </p>
                <h1 className="mt-6 max-w-[12ch] text-4xl font-bold leading-[0.98] text-white sm:text-5xl lg:text-[4.25rem]">
                  Premium sourcing for electrical, plumbing and interior projects.
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
                  Mahendra Sales Corp supports contractors, procurement teams and homeowners with dependable brands, a broader product range and a cleaner way to discover the materials they need.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/products" className="btn-primary">
                    Browse Products
                    <ArrowRight size={16} />
                  </Link>
                  <Link to="/contact-us" className="btn-secondary border-white/15 bg-white/10 text-white hover:bg-white/15 hover:text-white">
                    Contact Sales
                  </Link>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  {['Established 2011', '500+ corporate clients', 'Genuine brand network'].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/12 bg-white/10 px-4 py-2 text-sm font-medium text-slate-100 backdrop-blur"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-8 overflow-hidden rounded-[30px] border border-white/12 bg-white/10 shadow-[0_24px_48px_-28px_rgba(0,0,0,0.28)] backdrop-blur">
                  <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-200">
                      Core Supply Segments
                    </p>
                    <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-slate-200">
                      Faster category discovery
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-3">
                    {heroPillars.map((item, index) => (
                      <div
                        key={item.label}
                        className={`group relative overflow-hidden px-4 py-4 sm:px-5 ${
                          index !== heroPillars.length - 1
                            ? 'border-b border-white/10 sm:border-b-0 sm:border-r'
                            : ''
                        } border-white/10`}
                      >
                        <div className={`absolute -right-10 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${item.accent} blur-2xl`} />

                        <div className="relative flex items-start justify-between gap-3">
                          <span className={`flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 ${item.iconTone}`}>
                            {item.icon}
                          </span>
                          <span className="rounded-full border border-white/12 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-200">
                            {item.meta}
                          </span>
                        </div>

                        <div className="relative mt-4">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-200">
                            {item.label}
                          </p>
                          <p className="mt-2 text-sm leading-6 text-slate-100">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid gap-4 xl:pt-2">
                <div className="overflow-hidden rounded-[36px] border border-white/10 bg-white/10 p-4 shadow-[0_30px_70px_-34px_rgba(0,0,0,0.28)] backdrop-blur-xl">
                  <div className="relative overflow-hidden rounded-[30px]">
                    <div className="aspect-[4/5] sm:aspect-[16/11]">
                      {heroSlides.map((slide, index) => (
                        <div
                          key={slide.headline}
                          className={`absolute inset-0 transition-all duration-700 ${
                            index === currentSlide ? 'opacity-100' : 'opacity-0'
                          }`}
                        >
                          <img
                            src={slide.img}
                            alt={slide.headline}
                            className="h-full w-full object-cover object-center"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/18 to-transparent" />
                        </div>
                      ))}
                    </div>

                    <div className="absolute right-4 top-4 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setCurrentSlide((value) => (value - 1 + heroSlides.length) % heroSlides.length);
                          resetSlides();
                        }}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-slate-950/25 text-white backdrop-blur hover:bg-slate-950/40"
                        aria-label="Previous slide"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCurrentSlide((value) => (value + 1) % heroSlides.length);
                          resetSlides();
                        }}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-slate-950/25 text-white backdrop-blur hover:bg-slate-950/40"
                        aria-label="Next slide"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                      <div className="max-w-lg rounded-[30px] border border-white/15 bg-slate-950/38 p-6 backdrop-blur-md">
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-200">
                          {activeSlide.tag}
                        </p>
                        <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                          {activeSlide.headline}
                        </h2>
                        <p className="mt-3 max-w-md text-sm leading-7 text-slate-200">
                          {activeSlide.copy}
                        </p>

                        <div className="mt-5 flex gap-2">
                          {heroSlides.map((slide, index) => (
                            <button
                              key={slide.headline}
                              type="button"
                              onClick={() => {
                                setCurrentSlide(index);
                                resetSlides();
                              }}
                              className={`h-2 rounded-full transition-all duration-300 ${
                                index === currentSlide
                                  ? 'w-10 bg-mscoOrange'
                                  : 'w-2 bg-white/40 hover:bg-white/65'
                              }`}
                              aria-label={`Show slide ${index + 1}`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-[1.02fr_0.98fr]">
                  <div className="relative overflow-hidden rounded-[32px] border border-slate-200/80 bg-[linear-gradient(180deg,#ffffff_0%,#f5f8fc_100%)] p-6 shadow-[0_30px_80px_-42px_rgba(15,23,42,0.28)]">
                    <div className="absolute -right-10 top-0 h-28 w-28 rounded-full bg-mscoBlue/10 blur-3xl" />
                    <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-mscoBlue/20 to-transparent" />

                  <div className="relative flex h-full flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                            Why Procurement Teams Stay
                          </p>
                          <h3 className="mt-3 text-2xl font-bold leading-tight text-slate-950">
                            A calmer, more dependable buying path.
                          </h3>
                          <p className="mt-3 max-w-sm text-sm leading-7 text-slate-700">
                            Cleaner coordination, stronger sourcing and quicker movement for active requirements.
                          </p>
                        </div>
                        <span className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-mscoBlue/10 text-mscoBlue shadow-[0_18px_28px_-24px_rgba(0,76,143,0.7)]">
                          <BadgeCheck size={20} />
                        </span>
                      </div>

                      <div className="mt-6 grid gap-3">
                        {procurementSignals.map((item) => (
                          <div
                            key={item.title}
                            className="rounded-[22px] border border-slate-200/80 bg-white/92 px-4 py-4 shadow-[0_16px_34px_-30px_rgba(15,23,42,0.22)]"
                          >
                            <div className="flex items-start gap-3">
                              <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100">
                                {item.icon}
                              </span>
                              <div>
                                <p className="font-semibold text-slate-950">{item.title}</p>
                                <p className="mt-1 text-sm leading-6 text-slate-700">{item.copy}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        {[
                          { label: 'Trusted brands', value: '250+' },
                          { label: 'Repeat clients', value: '500+' },
                        ].map((item) => (
                          <div
                            key={item.label}
                            className="rounded-[20px] border border-slate-200 bg-white px-4 py-4"
                          >
                            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                              {item.label}
                            </p>
                            <p className="mt-1 text-lg font-bold text-slate-950">{item.value}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-[32px] border border-white/8 bg-[linear-gradient(160deg,#001e40_0%,#003f76_58%,#005ba8_100%)] p-6 text-white shadow-[0_30px_80px_-36px_rgba(0,30,64,0.6)]">
                    <div className="absolute inset-0 hero-grid opacity-10" />
                    <div className="absolute -right-10 top-0 h-28 w-28 rounded-full bg-mscoOrange/20 blur-3xl" />
                    <div className="absolute left-0 bottom-0 h-24 w-24 rounded-full bg-white/10 blur-3xl" />

                    <div className="relative flex h-full flex-col">
                      <p className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-100">
                        Need project assistance?
                      </p>
                      <h3 className="mt-4 text-2xl font-bold leading-tight">
                        Talk to the team for urgent supply and quote support.
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-slate-200">
                        Get in touch for product selection, quote coordination and
                        site-driven buying requirements.
                      </p>

                      <div className="mt-5 grid gap-3">
                        {assistanceLanes.map((item) => (
                          <div
                            key={item.label}
                            className="rounded-[20px] border border-white/10 bg-white/10 px-4 py-4 backdrop-blur"
                          >
                            <div className="flex items-start gap-3">
                              <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-mscoOrange">
                                {item.icon}
                              </span>
                              <div>
                                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-200">
                                  {item.label}
                                </p>
                                <p className="mt-1 text-sm font-semibold leading-6 text-white">
                                  {item.value}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 rounded-[24px] border border-white/10 bg-white/10 p-4 backdrop-blur">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-200">
                          Direct support
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-100">
                          Share your requirement and the team will help with quote coordination and delivery clarity.
                        </p>
                      </div>

                      <div className="mt-6 flex flex-col gap-3">
                        <Link to="/contact-us" className="btn-primary">
                          <Phone size={16} />
                          Contact Sales
                        </Link>
                        <a
                          href={SALES_EMAIL_GMAIL_URL}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-secondary border-white/15 bg-white/10 text-white hover:bg-white/15 hover:text-white"
                        >
                          <Mail size={16} />
                          Email Us
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="-mt-8 grid gap-4 sm:-mt-10 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="surface-card hover-lift relative z-[1] px-5 py-5"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-mscoBlue/10 text-mscoBlue">
                  {stat.icon}
                </span>
                <p className="mt-4 text-3xl font-bold text-slate-950">
                  <Counter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-sm font-medium text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-[linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)] pt-6">
        <div className="page-shell">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="surface-card-dark slide-in overflow-hidden">
              <div className="relative min-h-[520px]">
                <img
                  src="https://msco.co.in/wp-content/uploads/2021/09/about_us.png"
                  alt="Mahendra Sales team and supply network"
                  className="h-full w-full object-cover opacity-45"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-mscoNavy via-mscoNavy/55 to-transparent" />

                <div className="absolute inset-x-6 top-6 grid gap-3 sm:grid-cols-3">
                  {[
                    { label: 'Since', value: '2011' },
                    { label: 'Clients', value: '500+' },
                    { label: 'Brands', value: '250+' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-[22px] border border-white/12 bg-white/10 px-4 py-4 backdrop-blur"
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-200">
                        {item.label}
                      </p>
                      <p className="mt-2 text-xl font-bold text-white">{item.value}</p>
                    </div>
                  ))}
                </div>

                <div className="absolute inset-x-6 bottom-6 rounded-[32px] border border-white/12 bg-white/10 p-6 backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-200">
                    Wild range of electrical products
                  </p>
                  <p className="mt-3 text-2xl font-bold text-white">
                    A practical supply partner for infrastructure, interiors and project buying teams.
                  </p>
                  <p className="mt-4 text-sm leading-7 text-slate-200">
                    Better product visibility, structured category flow and dependable follow-up for repeat and urgent requirements.
                  </p>
                </div>
              </div>
            </div>

            <div className="slide-in space-y-6">
              <div className="surface-card p-7 sm:p-8 lg:p-10">
                <SectionHeading
                  kicker="About Mahendra Sales"
                  title="Reliable procurement support with a stronger sense of clarity and trust."
                  copy="Mahendra Sales Corp supplies a wide range of electrical, plumbing, interior and project materials while maintaining a practical, service-led approach for ongoing requirements."
                />

                <div className="mt-8 space-y-4">
                  {promisePoints.map((point) => (
                    <div
                      key={point.title}
                      className="rounded-[26px] border border-slate-200 bg-slate-50/85 px-5 py-5 shadow-[0_18px_38px_-34px_rgba(15,23,42,0.28)]"
                    >
                      <div className="flex items-start gap-4">
                        <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full bg-mscoBlue/10 text-mscoBlue">
                          <CheckCircle2 size={18} />
                        </span>
                        <div>
                          <p className="text-lg font-semibold text-slate-950">{point.title}</p>
                          <p className="mt-2 text-sm leading-7 text-slate-700">{point.copy}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <Link to="/about-us" className="btn-dark">
                    Learn More About Us
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)]">
                <div className="grid sm:grid-cols-3">
                  {[
                    { label: 'Electrical', detail: 'Wires, switches, conduits and allied products' },
                    { label: 'Plumbing', detail: 'Pipes, fittings and sanitary project support' },
                    { label: 'Interiors', detail: 'Plywood, painting and finishing essentials' },
                  ].map((item, index) => (
                    <div
                      key={item.label}
                      className={`p-5 ${index !== 2 ? 'border-b border-slate-200 sm:border-b-0 sm:border-r' : ''} border-slate-200`}
                    >
                      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                        {item.label}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-slate-700">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space bg-mscoNavy">
        <div className="page-shell">
          <div className="surface-card-dark slide-in overflow-hidden">
            <div className="border-b border-white/10 px-6 py-8 sm:px-8 sm:py-10 lg:px-10">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <SectionHeading
                  kicker="Official Brand Partners"
                  title="Trusted brands that strengthen every part of the catalog."
                  copy="A cleaner, more premium presentation of the manufacturers behind the product range."
                  warm
                  inverse
                />
                <p className="max-w-xl text-sm leading-7 text-slate-200 sm:text-base">
                  Buyers can quickly recognize the brands behind the product range, helping build trust before they start browsing deeper.
                </p>
              </div>

              <div className="mt-8 rounded-[32px] border border-white/10 bg-white/5 p-5 backdrop-blur sm:p-7">
                <PremiumBrandMarquee brands={partners} twoRows dark />
              </div>
            </div>

            <div className="grid divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
              {officialPartners.map((partner) => (
                <div key={partner.name} className="px-6 py-7 sm:px-8">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-[22px] border border-white/10 bg-white/10 p-3">
                      <BrandLogo brandKey={partner.name} size={40} className="h-10 w-10 object-contain" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-200">
                        Official Partner
                      </p>
                      <h3 className="mt-2 text-2xl font-bold text-white">{partner.name}</h3>
                    </div>
                  </div>
                  <p className="mt-5 text-base font-semibold text-white/95">{partner.title}</p>
                  <p className="mt-3 text-sm leading-7 text-slate-200">{partner.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space bg-slate-50/90">
        <div className="page-shell">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              kicker="Our Product Range"
              title="Core categories highlighted with a stronger premium layout."
              copy="Key categories are highlighted with clearer hierarchy, better spacing and a more premium presentation."
            />
            <Link to="/products" className="btn-dark">
              Explore All Products
              <ArrowRight size={16} />
            </Link>
          </div>

          {featuredCategories.length === 0 ? (
            <div className="mt-12 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="surface-card h-[420px] shimmer" />
              <div className="grid gap-5 sm:grid-cols-2">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div key={index} className="surface-card h-[200px] shimmer" />
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="mt-12 grid gap-5 lg:grid-cols-[1.06fr_0.94fr]">
                {primaryCategory ? (
                  <button
                    type="button"
                    onClick={() => openCategory(primaryCategory.name)}
                    className="surface-card slide-in group relative overflow-hidden text-left"
                  >
                    <div className="grid min-h-[520px] lg:grid-cols-[0.95fr_1.05fr]">
                      <div
                        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${
                          categoryAccentClasses[primaryCategory.name] || 'from-mscoNavy via-mscoBlue to-mscoNavy'
                        } p-8 sm:p-10`}
                      >
                        <img
                          src={primaryCategory.img}
                          alt={primaryCategory.name}
                          className="relative z-[1] h-full max-h-[260px] w-full object-contain transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
                        <div className="absolute bottom-0 right-0 h-48 w-48 rounded-full bg-mscoOrange/20 blur-3xl" />
                      </div>

                      <div className="flex flex-col justify-between p-7 sm:p-9">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                            Featured category
                          </p>
                          <h3 className="mt-4 text-3xl font-bold text-slate-950 sm:text-4xl">
                            {primaryCategory.name}
                          </h3>
                          <p className="mt-5 max-w-xl text-base leading-8 text-slate-700">
                            {primaryCategory.copy}
                          </p>
                        </div>

                        <div className="mt-8">
                          <div className="flex flex-wrap gap-2">
                            {primaryCategory.chips.map((item) => (
                              <span
                                key={item}
                                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700"
                              >
                                {item}
                              </span>
                            ))}
                          </div>

                          <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-mscoBlue">
                            Explore Category
                            <ArrowRight size={15} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>
                ) : null}

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                  {sideCategories.map((category) => (
                    <button
                      key={category.name}
                      type="button"
                      onClick={() => openCategory(category.name)}
                      className="surface-card slide-in group overflow-hidden text-left"
                    >
                      <div className="grid md:grid-cols-[0.92fr_1.08fr] lg:grid-cols-[0.9fr_1.1fr]">
                        <div
                          className={`flex min-h-[210px] items-center justify-center bg-gradient-to-br ${
                            categoryAccentClasses[category.name] || 'from-slate-100 to-slate-50'
                          } p-6`}
                        >
                          <img
                            src={category.img}
                            alt={category.name}
                            className="h-full max-h-[140px] w-full object-contain transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-6">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                            Category
                          </p>
                          <h3 className="mt-3 text-2xl font-bold text-slate-950 transition-colors group-hover:text-mscoBlue">
                            {category.name}
                          </h3>
                          <p className="mt-3 text-sm leading-7 text-slate-700">
                            {category.copy}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {category.chips.map((item) => (
                              <span
                                key={item}
                                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                {lowerCategories.map((category) => (
                  <button
                    key={category.name}
                    type="button"
                    onClick={() => openCategory(category.name)}
                    className="surface-card slide-in group overflow-hidden text-left"
                  >
                    <div
                      className={`flex h-44 items-center justify-center bg-gradient-to-br ${
                        categoryAccentClasses[category.name] || 'from-slate-100 to-white'
                      } p-6`}
                    >
                      <img
                        src={category.img}
                        alt={category.name}
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="border-t border-slate-100 p-6">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                        Product family
                      </p>
                      <h3 className="mt-3 text-xl font-bold text-slate-950 transition-colors group-hover:text-mscoBlue">
                        {category.name}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-slate-700">{category.copy}</p>
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="page-shell">
          <div className="grid gap-8 lg:grid-cols-[0.96fr_1.04fr]">
            <div className="slide-in">
              <SectionHeading
                kicker="Why Teams Choose MSCO"
                title="A more dependable buying experience for serious project requirements."
                copy="The business combines dependable sourcing, practical support and a structured buying experience for ongoing project requirements."
              />

              <div className="mt-8 overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_24px_60px_-36px_rgba(15,23,42,0.24)]">
                {featureRows.map((feature, index) => (
                  <div
                    key={feature.title}
                    className={`flex gap-4 px-6 py-6 sm:px-7 ${
                      index !== featureRows.length - 1 ? 'border-b border-slate-200/80' : ''
                    }`}
                  >
                    <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-mscoBlue/10 text-mscoBlue">
                      {feature.icon}
                    </span>
                    <div>
                      <p className="text-lg font-semibold text-slate-950">{feature.title}</p>
                      <p className="mt-2 text-sm leading-7 text-slate-700">{feature.copy}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card-dark slide-in p-8 sm:p-10 lg:p-12">
              <p className="section-kicker section-kicker-warm border-white/10 bg-white/10 text-white">
                <Sparkles size={14} />
                Claims Express
              </p>
              <h2 className="mt-6 text-4xl font-bold text-white sm:text-5xl">
                Faster support for urgent product and supply requirements.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
                Reach the team for availability checks, quotations, buying guidance and project follow-up through a cleaner support path.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  'Quick response for sales and material support',
                  'Single contact path for quotes and urgent requirements',
                  'A clearer escalation route for active project buying',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-[24px] border border-white/10 bg-white/5 px-5 py-4 backdrop-blur">
                    <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-mscoOrange">
                      <CheckCircle2 size={16} />
                    </span>
                    <p className="text-sm leading-7 text-slate-200">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={SALES_PHONE_HREF} className="btn-primary">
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
          </div>
        </div>
      </section>

      <section className="section-space bg-slate-50/90">
        <div className="page-shell">
          <div className="surface-card slide-in overflow-hidden">
            <div className="grid lg:grid-cols-[0.94fr_1.06fr]">
              <div className="p-8 sm:p-10 lg:p-12">
                <SectionHeading
                  kicker="Google Review Highlights"
                  title="Confidence built through service, pricing and dependable product quality."
                  copy="A stronger trust section that feels cleaner, more structured and easier to scan."
                  warm
                />
                <div className="mt-8 flex items-center gap-1 text-mscoOrange">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={18} fill="currentColor" />
                  ))}
                </div>

                <div className="mt-8 grid gap-4">
                  {reviewHighlights.map((review) => (
                    <div
                      key={review.title}
                      className="rounded-[24px] border border-slate-200 bg-slate-50/80 px-5 py-5"
                    >
                      <p className="text-lg font-semibold text-slate-950">{review.title}</p>
                      <p className="mt-2 text-sm leading-7 text-slate-700">{review.copy}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-mscoNavy via-mscoBlue to-mscoNavy p-8 text-white sm:p-10 lg:p-12">
                <p className="section-kicker section-kicker-warm border-white/10 bg-white/10 text-white">
                  <Sparkles size={14} />
                  Ready To Build?
                </p>
                <h2 className="mt-6 text-4xl font-bold text-white sm:text-5xl">
                  Explore the catalog or connect with the team for your next requirement.
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
                  Discover product categories, browse trusted brands and reach out for project-oriented buying support whenever you need it.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePremiumRefined;
