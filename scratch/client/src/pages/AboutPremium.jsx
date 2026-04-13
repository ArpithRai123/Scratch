import { Award, Building2, ShieldCheck, Star, Users } from 'lucide-react';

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
    image:
      '/images/mahendra_kumar.png',
    fallback:
      'https://ui-avatars.com/api/?name=Mahendra+Kumar+Jain&size=256&background=0b438a&color=fff',
    accent: 'from-mscoBlue to-[#1566ab]',
  },
  {
    name: 'Kuldeep Jain',
    title: 'COO & Co-Founder',
    copy: 'Overseeing operational excellence and ensuring seamless delivery across every supply category.',
    image:
      '/images/kuldeep_jain.jpeg',
    fallback:
      'https://ui-avatars.com/api/?name=Kuldeep+Jain&size=256&background=0b438a&color=fff',
    accent: 'from-mscoGreen to-[#6fa226]',
  },
];

const AboutPremium = () => {
  return (
    <div className="bg-slate-50 pt-24">
      <section className="relative overflow-hidden pb-20 pt-16 sm:pb-24 sm:pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,76,143,0.14),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(131,183,53,0.14),transparent_28%)]" />
        <div className="absolute inset-0 hero-grid opacity-25" />
        <div className="page-shell relative">
          <div className="surface-card overflow-hidden">
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div className="p-8 sm:p-10 lg:p-14">
                <p className="section-kicker">Our Heritage</p>
                <h1 className="mt-6 text-4xl font-bold leading-tight text-slate-950 sm:text-5xl lg:text-6xl">
                  Engineering supply excellence with reliability, reach and trust.
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                  Delivering robust infrastructure solutions since 2011. MSCO
                  continues to serve contractors, builders and procurement teams
                  with a dependable, project-focused supply experience.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600">
                    Established 2011
                  </span>
                  <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600">
                    Genuine brands
                  </span>
                  <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600">
                    Bangalore-focused service
                  </span>
                </div>
              </div>

              <div className="relative h-full min-h-[320px] overflow-hidden bg-gradient-to-br from-mscoNavy to-mscoBlue">
                <img
                  src="https://msco.co.in/wp-content/uploads/2021/09/about_us.png"
                  alt="Architecture and construction"
                  className="h-full w-full object-cover opacity-30"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-mscoNavy via-mscoNavy/40 to-transparent" />
                <div className="absolute inset-x-8 bottom-8 rounded-[28px] border border-white/10 bg-white/10 p-6 backdrop-blur">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">
                    Why customers stay with us
                  </p>
                  <p className="mt-3 text-base leading-7 text-white">
                    Transparent sourcing, responsive support and dependable
                    delivery for projects of every scale.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="page-shell">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div className="surface-card p-8 sm:p-10">
              <p className="section-kicker section-kicker-warm">Who We Are</p>
              <h2 className="section-title">Building sustainable business relationships.</h2>
              <div className="mt-6 space-y-5 text-base leading-8 text-slate-600">
                <p>
                  Mahendra Sales Corp started its business operations in 2011,
                  with the objective of trading and supplying a wide variety of
                  infrastructure products and equipment.
                </p>
                <p>
                  We carefully curate our product range to suit different
                  project models, always focusing on reliability, durability and
                  long-term value.
                </p>
                <p className="font-medium text-mscoBlue">
                  Customer satisfaction remains our highest priority, supported
                  by competitive pricing, responsive service and verified
                  sourcing.
                </p>
              </div>
            </div>

            <div className="surface-card p-8 sm:p-10">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mscoGreen/10 text-mscoGreen">
                  <ShieldCheck size={20} />
                </span>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
                    Why Choose Us
                  </p>
                  <h3 className="mt-1 text-2xl font-bold text-slate-950">
                    Practical strengths that support every order.
                  </h3>
                </div>
              </div>

              <ul className="mt-8 space-y-4">
                {valueProps.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-4"
                  >
                    <span className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-mscoGreen text-sm font-bold text-white">
                      ✓
                    </span>
                    <span className="text-sm leading-6 text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mscoNavy py-16">
        <div className="page-shell">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map(({ label, value, icon }) => (
              <div
                key={label}
                className="rounded-[28px] border border-white/10 bg-white/5 p-6 text-white backdrop-blur"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-mscoOrange">
                  {icon}
                </span>
                <p className="mt-5 text-3xl font-bold">{value}</p>
                <p className="mt-2 text-sm font-medium uppercase tracking-[0.2em] text-slate-300">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="page-shell">
          <div className="text-center">
            <p className="section-kicker">Our Core Philosophy</p>
            <h2 className="section-title">Vision and mission rooted in service.</h2>
            <p className="section-copy mx-auto">
              MSCO combines broad product knowledge with dependable execution to
              help customers procure smarter and build faster.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="surface-card p-8 sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-mscoBlue">
                Our Vision
              </p>
              <p className="mt-4 text-base leading-8 text-slate-600">
                To provide superior products and services by adapting to
                industry advancements, adding value through transparency, and
                giving customers a dependable, hassle-free procurement
                experience.
              </p>
            </div>

            <div className="surface-card p-8 sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-mscoGreen">
                Our Mission
              </p>
              <p className="mt-4 text-base leading-8 text-slate-600">
                To attain leadership in infrastructure, industrial,
                manufacturing and MRO products by providing value-added service
                that exceeds expectations and supports complete customer
                fulfillment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="page-shell">
          <div className="text-center">
            <p className="section-kicker section-kicker-warm">Leadership Team</p>
            <h2 className="section-title">The people driving MSCO forward.</h2>
            <p className="section-copy mx-auto">
              Leadership grounded in customer trust, operational discipline and
              long-term industry relationships.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {leadership.map((person) => (
              <div key={person.name} className="surface-card overflow-hidden">
                <div className={`h-32 bg-gradient-to-r ${person.accent}`} />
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
                  <p className="mt-4 text-base leading-7 text-slate-600">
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

export default AboutPremium;
