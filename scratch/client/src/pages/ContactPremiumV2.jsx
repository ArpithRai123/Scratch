import { ArrowRight, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import PremiumPageHero from '../components/PremiumPageHero';
import {
  OFFICE_ADDRESS_LINES,
  SALES_EMAIL_ALT_GMAIL_URL,
  SALES_EMAIL_GMAIL_URL,
  OFFICE_MAP_EMBED_URL,
  OFFICE_MAP_URL,
  SALES_PHONE_DISPLAY,
  SALES_PHONE_HREF,
} from '../config/contact';

const contactCards = [
  {
    icon: <MapPin size={20} />,
    title: 'Head Office',
    detail: (
      <a
        href={OFFICE_MAP_URL}
        target="_blank"
        rel="noreferrer"
        className="inline-block text-slate-700 underline-offset-4 hover:text-mscoBlue hover:underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mscoBlue/15"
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
    tone: 'text-mscoOrange bg-orange-50 border-orange-100',
  },
  {
    icon: <Phone size={20} />,
    title: 'Direct Lines',
    detail: (
      <a
        href={SALES_PHONE_HREF}
        className="inline-flex items-center gap-2 text-slate-700 underline-offset-4 hover:text-mscoBlue hover:underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mscoBlue/15"
        aria-label="Call sales"
      >
        {SALES_PHONE_DISPLAY}
      </a>
    ),
    tone: 'text-mscoBlue bg-mscoBlue/10 border-mscoBlue/10',
  },
  {
    icon: <Mail size={20} />,
    title: 'Digital Inquiries',
    detail: (
      <>
        <a
          href={SALES_EMAIL_GMAIL_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-block text-slate-700 underline-offset-4 hover:text-mscoBlue hover:underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mscoBlue/15"
          aria-label="Email info@msco.co.in via Gmail"
        >
          info@msco.co.in
        </a>
        <br />
        <a
          href={SALES_EMAIL_ALT_GMAIL_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-block text-slate-700 underline-offset-4 hover:text-mscoBlue hover:underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mscoBlue/15"
          aria-label="Email sales@msco.co.in via Gmail"
        >
          sales@msco.co.in
        </a>
      </>
    ),
    tone: 'text-mscoOrange bg-orange-50 border-orange-100',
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
    tone: 'text-mscoGreen bg-mscoGreen/10 border-mscoGreen/10',
  },
];

const ContactPremiumV2 = () => {
  return (
    <div className="bg-transparent pt-24">
      <PremiumPageHero
        kicker="Contact Sales"
        title="Let&apos;s plan your next project with a cleaner, faster supply process."
        copy="Reach our team for bulk pricing, procurement support and project-specific recommendations across electrical, infrastructure and interior supply categories."
        badges={['Bulk pricing support', 'Project recommendation help', '24-hour response on working days']}
        actions={[
          { label: 'Call Sales', href: SALES_PHONE_HREF, variant: 'primary', icon: <Phone size={16} /> },
          { label: 'Email Us', href: SALES_EMAIL_GMAIL_URL, variant: 'secondary', icon: <Mail size={16} /> },
        ]}
        stats={[
          { label: 'Response Time', value: '24 hrs' },
          { label: 'Working Days', value: 'Mon-Sat' },
          { label: 'Support', value: 'B2B + Retail' },
        ]}
      >
        <div className="grid gap-4">
          <div className="glass-dark rounded-[32px] p-5 text-white">
            <div className="relative overflow-hidden rounded-[24px]">
              <iframe
                src={OFFICE_MAP_EMBED_URL}
                title="Office location on Google Maps"
                className="h-64 w-full opacity-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href={OFFICE_MAP_URL}
                target="_blank"
                rel="noreferrer"
                className="group absolute inset-0 rounded-[24px] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/15"
                aria-label="Open office location in Google Maps"
              >
                <div className="pointer-events-none absolute inset-0 bg-slate-950/10 transition-colors duration-500 group-hover:bg-slate-950/20" />
                <div className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white backdrop-blur">
                  Open in Google Maps
                  <ArrowRight size={14} />
                </div>
              </a>
            </div>
            <div className="mt-5 rounded-[26px] border border-white/10 bg-white/10 p-5 backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-200">
                Typical response time
              </p>
              <p className="mt-3 text-base leading-7 text-white">
                We usually respond to quote and product requests within 24 hours
                on working days.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: 'Call Sales', value: SALES_PHONE_DISPLAY },
              { label: 'Email', value: 'info@msco.co.in' },
              { label: 'Visit Hours', value: 'Mon-Sat' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-[24px] border border-white/10 bg-white/10 px-4 py-4 text-white backdrop-blur"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-200">
                  {item.label}
                </p>
                {item.label === 'Call Sales' ? (
                  <a
                    href={SALES_PHONE_HREF}
                    className="mt-2 inline-flex text-sm font-semibold text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/15"
                    aria-label="Call sales"
                  >
                    {item.value}
                  </a>
                ) : null}
                {item.label === 'Email' ? (
                  <a
                    href={SALES_EMAIL_GMAIL_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex text-sm font-semibold text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/15"
                    aria-label="Email info@msco.co.in via Gmail"
                  >
                    {item.value}
                  </a>
                ) : null}
                {item.label === 'Visit Hours' ? (
                  <p className="mt-2 text-sm font-semibold text-white">{item.value}</p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </PremiumPageHero>

      <section className="section-space bg-[linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)] pt-8">
        <div className="page-shell">
          <div className="grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
            <div className="grid gap-4">
              <div className="surface-card-dark overflow-hidden p-6">
                <p className="section-kicker border-white/12 bg-white/10 text-white">
                  Priority Support
                </p>
                <h3 className="mt-5 text-3xl font-bold text-white">
                  Need a fast quotation or product recommendation?
                </h3>
                <p className="mt-4 text-base leading-8 text-slate-200">
                  Reach the sales team directly for urgent requirements,
                  category guidance and site-driven procurement support.
                </p>

                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {[
                    { label: 'Quotes', value: 'Bulk & project' },
                    { label: 'Response', value: '24 hrs' },
                    { label: 'Support', value: 'Mon-Sat' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-[20px] border border-white/10 bg-white/10 px-4 py-4 backdrop-blur"
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-200">
                        {item.label}
                      </p>
                      <p className="mt-2 text-sm font-semibold text-white">{item.value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid gap-3">
                  {[
                    'Bulk pricing and project quotations',
                    'Brand and category recommendations',
                    'Delivery and stock coordination',
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-[20px] border border-white/10 bg-white/10 px-4 py-3 text-sm leading-7 text-slate-100"
                    >
                      {item}
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-col gap-3">
                  <a href={SALES_PHONE_HREF} className="btn-primary">
                    <Phone size={16} />
                    Call Sales
                  </a>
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

              {contactCards.map(({ icon, title, detail, tone }) => (
                <div key={title} className="surface-card hover-lift p-6">
                <div className="flex items-start gap-4">
                  <span
                      className={`mt-1 flex h-12 w-12 items-center justify-center rounded-2xl border shadow-[0_18px_34px_-26px_rgba(15,23,42,0.26)] ${tone}`}
                    >
                      {icon}
                    </span>
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-600">
                        {title}
                      </p>
                      <div className="mt-3 text-base leading-7 text-slate-700">
                        {detail}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="surface-card overflow-hidden">
              <div className="border-b border-slate-200 bg-[linear-gradient(180deg,#f8fbff_0%,#eef4f9_100%)] p-8 sm:p-10">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <p className="section-kicker section-kicker-warm">Send a Message</p>
                    <h2 className="mt-5 text-3xl font-bold text-slate-950 sm:text-4xl">
                      Share your requirement and our team will follow up.
                    </h2>
                    <p className="mt-4 max-w-2xl text-base leading-8 text-slate-700">
                      Tell us what you need and we&apos;ll help with pricing,
                      category guidance and the next steps for your order.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    {[
                      { label: 'Quotes', value: 'Bulk and project' },
                      { label: 'Support', value: 'Category guidance' },
                      { label: 'Response', value: 'Within 24 hrs' },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="rounded-[22px] border border-slate-200 bg-white px-4 py-4 shadow-[0_18px_32px_-28px_rgba(15,23,42,0.18)]"
                      >
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600">
                          {item.label}
                        </p>
                        <p className="mt-2 text-sm font-semibold text-slate-900">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid gap-0 lg:grid-cols-[0.38fr_0.62fr]">
                <div className="bg-[linear-gradient(180deg,#001e40_0%,#004c8f_100%)] p-8 text-white sm:p-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-200">
                    Why contact us
                  </p>
                  <div className="mt-5 grid gap-3">
                    {[
                      'Material selection support for active projects',
                      'Brand suggestions based on requirement and budget',
                      'Availability and delivery coordination before ordering',
                    ].map((item) => (
                      <div
                        key={item}
                        className="rounded-[22px] border border-white/10 bg-white/10 px-4 py-3 text-sm leading-7 text-slate-100"
                      >
                        {item}
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 rounded-[24px] border border-white/10 bg-white/10 p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-200">
                      Direct support
                    </p>
                    <a
                      href={SALES_PHONE_HREF}
                      className="mt-3 inline-flex items-center gap-2 text-base font-semibold text-white"
                    >
                      <Phone size={16} />
                      {SALES_PHONE_DISPLAY}
                    </a>
                    <a
                      href={SALES_EMAIL_GMAIL_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-2 text-sm text-slate-100"
                    >
                      <Mail size={15} />
                      info@msco.co.in
                    </a>
                  </div>
                </div>

                <div className="bg-white p-8 sm:p-10">
                  <form
                    className="space-y-6"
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

                    <button
                      type="submit"
                      className="btn-dark w-full justify-center rounded-[20px] py-4"
                    >
                      <Send size={16} />
                      Send Message
                    </button>

                    <div className="rounded-[22px] border border-slate-200 bg-slate-50 px-5 py-4">
                      <p className="text-sm font-semibold text-slate-900">
                        Need immediate help instead of filling the form?
                      </p>
                      <a
                        href={SALES_PHONE_HREF}
                        className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-mscoBlue"
                      >
                        Call the sales team now
                        <ArrowRight size={15} />
                      </a>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPremiumV2;
