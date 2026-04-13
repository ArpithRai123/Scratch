import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import {
  OFFICE_ADDRESS_LINES,
  OFFICE_MAP_URL,
  SALES_EMAIL_GMAIL_URL,
  SALES_PHONE_DISPLAY,
  SALES_PHONE_HREF,
} from '../config/contact';

const linkGroups = {
  company: [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about-us' },
    { label: 'Catalog', path: '/catalog' },
    { label: 'Products', path: '/products' },
    { label: 'Contact Us', path: '/contact-us' },
  ],
  categories: [
    'Wires & Cables',
    'LED Lighting',
    'Plumbing',
    'Sanitary Fittings',
    'Painting',
    'Plywood & Hardware',
  ],
};

const socialLinks = [
  { href: 'https://facebook.com', icon: <Facebook size={18} />, label: 'Facebook' },
  { href: 'https://instagram.com', icon: <Instagram size={18} />, label: 'Instagram' },
  { href: 'https://linkedin.com', icon: <Linkedin size={18} />, label: 'LinkedIn' },
];

const PremiumFooterV2 = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-mscoNavy text-slate-200">
      <div className="absolute inset-0 hero-grid opacity-10" />
      <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-mscoBlue/20 blur-[130px]" />
      <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-mscoOrange/10 blur-[130px]" />

      <div className="relative border-b border-white/10">
        <div className="page-shell py-14">
          <div className="surface-card-dark overflow-hidden p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <p className="section-kicker section-kicker-warm border-white/10 bg-white/10 text-white">
                  Procurement Updates
                </p>
                <h3 className="mt-5 text-3xl font-bold text-white sm:text-4xl">
                  Stay ahead on pricing, launches and project-ready stock updates.
                </h3>
                <p className="mt-4 max-w-2xl text-base leading-8 text-slate-200">
                  Keep your procurement team informed with curated alerts across
                  electrical, plumbing, interiors and infrastructure materials.
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {[
                    { label: 'Genuine Brands', value: '250+' },
                    { label: 'Corporate Clients', value: '500+' },
                    { label: 'Fast Follow-up', value: '24 hrs' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-[24px] border border-white/10 bg-white/5 px-4 py-4 backdrop-blur"
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-200">
                        {item.label}
                      </p>
                      <p className="mt-2 text-2xl font-bold text-white">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[30px] border border-white/10 bg-white/5 p-5 backdrop-blur">
                <label
                  htmlFor="footer-email"
                  className="mb-3 block text-sm font-semibold text-slate-200"
                >
                  Business email
                </label>
                <div className="flex flex-col gap-3">
                  <input
                    id="footer-email"
                    type="email"
                    placeholder="Enter your business email"
                    className="form-input border-white/10 bg-white/10 text-white placeholder:text-slate-300 focus:border-white/20 focus:bg-white/15 focus:ring-white/10"
                  />
                  <button type="button" className="btn-primary justify-center">
                    Subscribe
                  </button>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  Receive stock alerts, pricing updates and curated wholesale
                  offers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="page-shell py-16">
          <div className="grid gap-10 xl:grid-cols-[1.15fr_0.8fr_0.8fr_1fr]">
            <div>
              <Link to="/" className="inline-flex items-center gap-3">
                <div className="rounded-[22px] bg-white px-3 py-2 shadow-sm">
                  <img
                    src="https://msco.co.in/wp-content/uploads/2021/09/MSCO_TM_Logo.jpg"
                    alt="Mahendra Sales Corp"
                    className="h-10 w-auto object-contain"
                  />
                </div>
              </Link>
              <p className="mt-5 max-w-sm text-base leading-8 text-slate-200">
                Trusted wholesale partner for premium building materials,
                electrical systems, plumbing solutions and interior supplies
                across Bangalore.
              </p>

              <div className="mt-6 grid gap-3">
                {[
                  { icon: <ShieldCheck size={16} />, label: '100% genuine products' },
                  { icon: <Truck size={16} />, label: 'Fast site delivery support' },
                  { icon: <Award size={16} />, label: '15+ years of industry trust' },
                ].map(({ icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-[22px] border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-mscoOrange">
                      {icon}
                    </span>
                    <span>{label}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-3">
                {socialLinks.map(({ href, icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-200 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/15"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="font-poppins text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">
                Quick Links
              </p>
              <ul className="mt-5 space-y-4">
                {linkGroups.company.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.path}
                      className="inline-flex items-center gap-2 text-sm text-slate-200 hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/15"
                    >
                      <ArrowRight size={14} className="text-mscoOrange" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-poppins text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">
                Top Categories
              </p>
              <ul className="mt-5 space-y-4">
                {linkGroups.categories.map((item) => (
                  <li key={item}>
                    <Link
                      to="/products"
                      className="inline-flex items-center gap-2 text-sm text-slate-200 hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/15"
                    >
                      <ArrowRight size={14} className="text-mscoOrange" />
                      <span>{item}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[30px] border border-white/10 bg-white/5 p-6 backdrop-blur">
              <p className="font-poppins text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">
                Contact
              </p>
              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3">
                  <span className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-mscoOrange">
                    <MapPin size={16} />
                  </span>
                  <a
                    href={OFFICE_MAP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm leading-6 text-slate-200 underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/15"
                    aria-label="Open office location in Google Maps"
                  >
                    {OFFICE_ADDRESS_LINES.map((line, index) => (
                      <span key={line}>
                        {line}
                        {index < OFFICE_ADDRESS_LINES.length - 1 ? <br /> : null}
                      </span>
                    ))}
                  </a>
                </div>

                <a
                  href={SALES_PHONE_HREF}
                  className="flex items-center gap-3 text-sm text-slate-200 hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/15"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-mscoBlue">
                    <Phone size={16} />
                  </span>
                  <span>{SALES_PHONE_DISPLAY}</span>
                </a>

                <a
                  href={SALES_EMAIL_GMAIL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm text-slate-200 hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/15"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-mscoOrange">
                    <Mail size={16} />
                  </span>
                  <span>info@msco.co.in</span>
                </a>
              </div>

              <Link to="/contact-us" className="btn-primary mt-6">
                Request a Quote
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="page-shell flex flex-col gap-3 py-6 text-sm text-slate-300 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {year}{' '}
            <span className="font-medium text-white">Mahendra Sales Corp</span>.
            All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {['Privacy Policy', 'Terms of Service', 'Sitemap'].map((item) => (
              <a
                key={item}
                href="#"
                className="animated-underline hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/15"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default PremiumFooterV2;
