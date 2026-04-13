import { ArrowRight, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { OFFICE_ADDRESS_LINES, OFFICE_MAP_URL } from '../config/contact';

const contactCards = [
  {
    icon: <MapPin size={20} />,
    title: 'Head Office',
    detail: (
      <a
        href={OFFICE_MAP_URL}
        target="_blank"
        rel="noreferrer"
        className="inline-block text-slate-600 underline-offset-4 hover:text-mscoBlue hover:underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mscoBlue/15"
        aria-label="Open office location in Google Maps"
      >
        {OFFICE_ADDRESS_LINES.map((line, index) => (
          <span key={line}>
            {line}
            {index < OFFICE_ADDRESS_LINES.length - 1 ? <br /> : null}
          </span>
        ))}
      </a>
    ),
    accent: 'text-mscoOrange',
  },
  {
    icon: <Phone size={20} />,
    title: 'Direct Lines',
    detail: (
      <>
        +91 9876543210
        <br />
        +91 9876543211
      </>
    ),
    accent: 'text-mscoBlue',
  },
  {
    icon: <Mail size={20} />,
    title: 'Digital Inquiries',
    detail: (
      <>
        info@msco.co.in
        <br />
        sales@msco.co.in
      </>
    ),
    accent: 'text-mscoOrange',
  },
  {
    icon: <Clock size={20} />,
    title: 'Operating Hours',
    detail: (
      <>
        Mon - Sat: 9:30 AM to 7:00 PM
        <br />
        Sunday: Closed
      </>
    ),
    accent: 'text-mscoGreen',
  },
];

const ContactPremium = () => {
  return (
    <div className="bg-slate-50 pt-24">
      <section className="relative overflow-hidden pb-16 pt-16 sm:pb-20 sm:pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,76,143,0.16),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,102,0,0.12),transparent_24%)]" />
        <div className="absolute inset-0 hero-grid opacity-20" />
        <div className="page-shell relative">
          <div className="surface-card overflow-hidden">
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div className="p-8 sm:p-10 lg:p-14">
                <p className="section-kicker">Contact Sales</p>
                <h1 className="mt-6 text-4xl font-bold leading-tight text-slate-950 sm:text-5xl lg:text-6xl">
                  Let&apos;s plan your next project with a cleaner supply process.
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                  Reach our team for bulk pricing, procurement support and
                  project-specific recommendations across electrical,
                  infrastructure and interior supply categories.
                </p>
              </div>

              <div className="relative h-full min-h-[320px] overflow-hidden bg-gradient-to-br from-mscoNavy to-mscoBlue">
                <a
                  href={OFFICE_MAP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group absolute inset-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/15"
                  aria-label="Open office location in Google Maps"
                >
                  <img
                    src="https://msco.co.in/wp-content/uploads/2022/06/Mahendra-Sales-Corp-On-Google-Map.png"
                    alt="Office location preview"
                    className="h-full w-full object-cover opacity-30 transition-transform duration-700 ease-smooth group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-slate-950/10 transition-colors duration-500 group-hover:bg-slate-950/20" />
                  <div className="pointer-events-none absolute left-8 top-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white backdrop-blur">
                    Open in Google Maps
                    <ArrowRight size={14} />
                  </div>
                </a>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-mscoNavy via-mscoNavy/45 to-transparent" />
                <div className="pointer-events-none absolute inset-x-8 bottom-8 rounded-[28px] border border-white/10 bg-white/10 p-6 backdrop-blur">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">
                    Typical response time
                  </p>
                  <p className="mt-3 text-base leading-7 text-white">
                    We usually respond to product and quote requests within 24
                    hours on working days.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="page-shell">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-4">
              {contactCards.map(({ icon, title, detail, accent }) => (
                <div key={title} className="surface-card p-6">
                  <div className="flex items-start gap-4">
                    <span
                      className={`mt-1 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 ${accent}`}
                    >
                      {icon}
                    </span>
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
                        {title}
                      </p>
                      <div className="mt-3 text-base leading-7 text-slate-600">
                        {detail}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="surface-card p-8 sm:p-10">
              <p className="section-kicker section-kicker-warm">Send a Message</p>
              <h2 className="mt-5 text-3xl font-bold text-slate-950">
                Share your requirement and we&apos;ll follow up.
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-600">
                We usually respond within 24 hours. This form keeps the current
                MVP behavior intact.
              </p>

              <form
                className="mt-8 space-y-6"
                onSubmit={(event) => {
                  event.preventDefault();
                  alert(
                    'Thanks for your inquiry. This is an MVP, so emails are not sent yet.'
                  );
                }}
              >
                <div>
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. John Doe"
                    required
                  />
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-input"
                      placeholder="john@example.com"
                      required
                    />
                  </div>

                  <div>
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      className="form-input"
                      placeholder="+91"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label">Your Requirements</label>
                  <textarea
                    rows="5"
                    className="form-textarea"
                    placeholder="I am looking for bulk material for a new project..."
                    required
                  />
                </div>

                <button type="submit" className="btn-dark w-full justify-center rounded-2xl py-4">
                  Send Message
                  <Send size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPremium;
