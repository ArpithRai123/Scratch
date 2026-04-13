import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Building2,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import PremiumPageHero from '../components/PremiumPageHero';

const stats = [
  { label: 'Products', value: '10,500+', icon: <Building2 size={20} /> },
  { label: 'Customer Satisfaction', value: '98%', icon: <Star size={20} /> },
  { label: 'Brands', value: '250+', icon: <Award size={20} /> },
  { label: 'Happy Clients', value: '500+', icon: <Users size={20} /> },
];

const valueProps = [
  'Extensive range of high-quality products',
  'Authorized partners with leading brands',
  'Competitive pricing strategy',
  '10+ years of industry experience',
  '500+ satisfied corporate clients',
];

const leadership = [
  {
    name: 'Mahendra Kumar Jain',
    title: 'Group Head, MSCO',
    copy: 'Pioneering the company vision with years of industry expertise and strategic business expansion.',
    image: '/images/mahendra_kumar.png',
    fallback:
      'https://ui-avatars.com/api/?name=Mahendra+Kumar+Jain&size=256&background=0b438a&color=fff',
    accent: 'from-mscoBlue to-[#1566ab]',
  },
  {
    name: 'Kuldeep Jain',
    title: 'COO & Co-Founder',
    copy: 'Overseeing operational excellence and ensuring seamless delivery across every supply category.',
    image: '/images/kuldeep_jain.jpeg',
    fallback:
      'https://ui-avatars.com/api/?name=Kuldeep+Jain&size=256&background=0b438a&color=fff',
    accent: 'from-mscoGreen to-[#6fa226]',
  },
];

const AboutPremiumV2 = () => {
  return (
    <div className="bg-transparent pt-24">
      <PremiumPageHero
        kicker="About Mahendra Sales Corp"
        title="A trusted supply partner built on service, genuine sourcing and project readiness."
        copy="Since 2011, MSCO has supported contractors, builders, procurement teams and homeowners with dependable product selection, responsive follow-up and a broader range of building materials under one roof."
        badges={['Established 2011', 'Bangalore-focused support', 'Authorised brand network']}
        actions={[
          { label: 'Explore Catalog', to: '/catalog', variant: 'primary', icon: <ArrowRight size={16} /> },
          { label: 'Contact Sales', to: '/contact-us', variant: 'secondary' },
        ]}
        stats={[
          { label: 'Clients', value: '500+' },
          { label: 'Brands', value: '250+' },
          { label: 'Response', value: '24 hrs' },
        ]}
      >
        <div className="grid gap-4">
          <div className="glass-dark rounded-[32px] p-5 text-white">
            <img
              src="https://msco.co.in/wp-content/uploads/2021/09/about_us.png"
              alt="Architecture and construction"
              className="h-60 w-full rounded-[24px] object-cover opacity-75"
            />
            <div className="mt-5 rounded-[26px] border border-white/10 bg-white/10 p-5 backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-200">
                Why customers stay with us
              </p>
              <p className="mt-3 text-base leading-7 text-white">
                Transparent sourcing, practical recommendations and dependable
                delivery for ongoing project requirements.
              </p>
            </div>
          </div>
        </div>
      </PremiumPageHero>

      <section className="section-space pt-8">
        <div className="page-shell">
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="surface-card p-8 sm:p-10">
              <p className="section-kicker">Our Story</p>
              <h2 className="section-title">
                Building long-term business relationships through clarity and consistency.
              </h2>
              <div className="mt-6 space-y-5 text-base leading-8 text-slate-700">
                <p>
                  Mahendra Sales Corp started business operations in 2011 with
                  the objective of supplying a wide variety of infrastructure
                  materials and equipment with a dependable service experience.
                </p>
                <p>
                  We curate products with a practical focus on quality,
                  durability and long-term value, helping customers move faster
                  without sacrificing trust.
                </p>
                <p className="font-medium text-mscoBlue">
                  Customer satisfaction remains central to how we source,
                  recommend and support every order.
                </p>
              </div>
            </div>

            <div className="surface-card overflow-hidden">
              <div className="grid gap-0 sm:grid-cols-2">
                {[
                  {
                    title: 'Our Vision',
                    copy:
                      'To provide superior products and services by adapting to industry advancements, adding value through transparency, and giving customers a dependable procurement experience.',
                  },
                  {
                    title: 'Our Mission',
                    copy:
                      'To lead in infrastructure, industrial and MRO products by providing value-added service that exceeds expectations and supports complete customer fulfillment.',
                  },
                ].map((item, index) => (
                  <div
                    key={item.title}
                    className={`p-8 ${
                      index === 0
                        ? 'border-b border-slate-200 sm:border-b-0 sm:border-r'
                        : ''
                    }`}
                  >
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-mscoBlue">
                      {item.title}
                    </p>
                <p className="mt-4 text-base leading-8 text-slate-700">
                      {item.copy}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space bg-white/70">
        <div className="page-shell">
          <div className="text-center">
            <p className="section-kicker section-kicker-warm mx-auto">Why Teams Choose MSCO</p>
            <h2 className="section-title">Practical strengths behind every order.</h2>
            <p className="section-copy mx-auto">
              A clearer, more dependable buying experience built around genuine
              products, responsive service and long-term trust.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {stats.map(({ label, value, icon }) => (
              <div key={label} className="surface-card hover-lift p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mscoBlue/10 text-mscoBlue">
                  {icon}
                </span>
                <p className="mt-5 text-3xl font-bold text-slate-950">{value}</p>
                    <p className="mt-2 text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
                  {label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 surface-card p-8 sm:p-10">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mscoGreen/10 text-mscoGreen">
                <ShieldCheck size={20} />
              </span>
              <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                  Value Proposition
                </p>
                <h3 className="mt-1 text-2xl font-bold text-slate-950">
                  Reliability that supports repeat business.
                </h3>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {valueProps.map((item) => (
                <div
                  key={item}
                  className="rounded-[24px] border border-slate-200 bg-slate-50/90 px-5 py-4 text-sm leading-7 text-slate-700"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="page-shell">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="section-kicker">Leadership Team</p>
              <h2 className="section-title">The people driving MSCO forward.</h2>
              <p className="section-copy">
                Leadership grounded in customer trust, operational discipline
                and long-term industry relationships.
              </p>
            </div>
            <Link to="/contact-us" className="btn-dark">
              Connect With Us
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {leadership.map((person) => (
              <div key={person.name} className="surface-card overflow-hidden">
                <div className={`h-36 bg-gradient-to-r ${person.accent}`} />
                <div className="px-8 pb-8">
                  <div className="-mt-16 flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-8 border-white bg-slate-100 shadow-lg">
                    <img
                      src={person.image}
                      alt={person.name}
                      className="h-full w-full object-cover"
                      onError={(event) => {
                        event.currentTarget.src = person.fallback;
                      }}
                    />
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-slate-950">
                    {person.name}
                  </h3>
                  <p className="mt-2 text-sm font-semibold uppercase tracking-[0.24em] text-mscoBlue">
                    {person.title}
                  </p>
                <p className="mt-4 text-base leading-7 text-slate-700">
                    {person.copy}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPremiumV2;
