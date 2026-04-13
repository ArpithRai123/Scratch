import { Link } from 'react-router-dom';

const actionClassMap = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  dark: 'btn-dark',
};

const HeroAction = ({ action, dark = true }) => {
  const className =
    action.className ||
    `${actionClassMap[action.variant || 'primary']} ${
      dark && action.variant === 'secondary'
        ? 'border-white/15 bg-white/10 text-white hover:bg-white/15 hover:text-white'
        : ''
    }`;

  const content = (
    <>
      {action.icon}
      {action.label}
    </>
  );

  if (action.href) {
    return (
      <a href={action.href} className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link to={action.to} className={className}>
      {content}
    </Link>
  );
};

const PremiumPageHero = ({
  kicker,
  title,
  copy,
  badges = [],
  actions = [],
  stats = [],
  children,
  dark = true,
  className = '',
}) => {
  return (
    <section className={`relative overflow-hidden pb-12 pt-10 ${className}`}>
      <div className="page-shell">
        <div
          className={`page-hero-shell ${
            dark ? 'page-hero-shell-dark' : 'page-hero-shell-light'
          }`}
        >
          <div className="mesh-overlay opacity-90" />
          <div className={`absolute inset-0 hero-grid ${dark ? 'opacity-10' : 'opacity-30'}`} />
          <div
            className={`absolute -left-10 top-10 h-56 w-56 rounded-full blur-[110px] ${
              dark ? 'bg-white/12' : 'bg-mscoBlue/10'
            }`}
          />
          <div
            className={`absolute right-0 top-0 h-72 w-72 rounded-full blur-[130px] ${
              dark ? 'bg-mscoOrange/20' : 'bg-mscoOrange/12'
            }`}
          />

          <div className="relative grid gap-10 lg:grid-cols-[0.98fr_1.02fr] lg:items-center">
            <div className="max-w-3xl">
              <p
                className={`section-kicker ${
                  dark ? 'border-white/12 bg-white/10 text-white' : ''
                }`}
              >
                {kicker}
              </p>
              <h1
                className={`mt-6 text-4xl font-bold leading-[1.02] sm:text-5xl lg:text-[4rem] ${
                  dark ? 'text-white' : 'text-slate-950'
                }`}
              >
                {title}
              </h1>
              <p
                className={`mt-5 max-w-2xl text-base leading-8 sm:text-lg ${
                  dark ? 'text-slate-100' : 'text-slate-700'
                }`}
              >
                {copy}
              </p>

              {actions.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {actions.map((action) => (
                    <HeroAction
                      key={`${action.label}-${action.to || action.href || 'link'}`}
                      action={action}
                      dark={dark}
                    />
                  ))}
                </div>
              )}

              {badges.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {badges.map((badge) => (
                    <span
                      key={badge}
                      className={`rounded-full border px-4 py-2 text-sm font-medium ${
                        dark
                          ? 'border-white/14 bg-white/12 text-white'
                          : 'border-slate-200 bg-white text-slate-700'
                      }`}
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              )}

              {stats.length > 0 && (
                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className={`rounded-[24px] border px-4 py-4 ${
                        dark
                          ? 'border-white/12 bg-white/10 text-white backdrop-blur'
                          : 'border-slate-200 bg-white text-slate-950'
                      }`}
                    >
                      <p
                        className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${
                          dark ? 'text-slate-100' : 'text-slate-600'
                        }`}
                      >
                        {stat.label}
                      </p>
                      <p className="mt-2 text-2xl font-bold">{stat.value}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {children ? <div className="relative">{children}</div> : null}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PremiumPageHero;
