import { useState } from 'react';

const favicon = (domain) =>
  `https://www.google.com/s2/favicons?sz=256&domain_url=https://${domain}`;

/**
 * BrandBadge — renders brand logos using real image URLs.
 * Falls back to styled SVG if image fails to load.
 */

/* ── Brand data with real logo image URLs ──────────────────────────── */
export const BRAND_DATA = {
  'havells': {
    name: 'Havells',
    logo: '/brands/havells.jpg',
    bg: '#E8202A', text: '#fff', mark: 'H',
    tagline: 'Electrical',
  },
  'philips': {
    name: 'Philips',
    logo: '/brands/philips.jpg',
    bg: '#0089CF', text: '#fff', mark: 'P',
    tagline: 'Lighting',
  },
  'bosch': {
    name: 'Bosch',
    logo: '/brands/bosch.jpg',
    bg: '#E20015', text: '#fff', mark: 'B',
    tagline: 'Technology',
  },
  'asian paints': {
    name: 'Asian Paints',
    logo: '/brands/asian_paints.jpg',
    bg: '#E42529', text: '#fff', mark: 'AP',
    tagline: 'Paints',
  },
  'berger paints': {
    name: 'Berger Paints',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Berger_Paints_logo.svg/320px-Berger_Paints_logo.svg.png',
    bg: '#1B3F8B', text: '#fff', mark: 'BP',
    tagline: 'Paints',
  },
  'berger': {
    name: 'Berger',
    logo: '/brands/berger.jpg',
    bg: '#1B3F8B', text: '#fff', mark: 'BP',
    tagline: 'Paints',
  },
  'polycab': {
    name: 'Polycab',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Polycab_logo.svg/320px-Polycab_logo.svg.png',
    bg: '#E8202A', text: '#fff', mark: 'PC',
    tagline: 'Wires & Cables',
  },
  'syska': {
    name: 'Syska',
    logo: '/brands/syska.jpg',
    bg: '#000', text: '#fff', mark: 'SY',
    tagline: 'Lighting',
  },
  'hettich': {
    name: 'Hettich',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Hettich_logo.svg/320px-Hettich_logo.svg.png',
    bg: '#003DA5', text: '#fff', mark: 'HE',
    tagline: 'Hardware',
  },
  'crompton': {
    name: 'Crompton',
    logo: '/brands/crompton.jpg',
    bg: '#231F20', text: '#fff', mark: 'CR',
    tagline: 'Electrical',
  },
  'wipro': {
    name: 'Wipro',
    logo: '/brands/wipro.jpg',
    bg: '#4f3493', text: '#fff', mark: 'WL',
    tagline: 'Lighting',
  },
  'ultratech': {
    name: 'UltraTech',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/UltraTech_Cement_Logo.svg/320px-UltraTech_Cement_Logo.svg.png',
    bg: '#003087', text: '#fff', mark: 'UT',
    tagline: 'Cement',
  },
  'jaquar': {
    name: 'Jaquar',
    logo: '/brands/jaquar.jpg',
    bg: '#1A1A2E', text: '#C8A141', mark: 'JQ',
    tagline: 'Bath Fittings',
  },
  'finolex': {
    name: 'Finolex',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Finolex_Industries_Logo.svg/320px-Finolex_Industries_Logo.svg.png',
    bg: '#D62027', text: '#fff', mark: 'FX',
    tagline: 'Cables',
  },
  'supreme': {
    name: 'Supreme',
    logo: '/brands/supreme.jpg',
    bg: '#0033A0', text: '#fff', mark: 'SU',
    tagline: 'Pipes',
  },
  'ashirvad': {
    name: 'Ashirvad',
    logo: '/brands/ashirvad.jpg',
    bg: '#0072CE', text: '#fff', mark: 'AV',
    tagline: 'Plumbing',
  },
  'parryware': {
    name: 'Parryware',
    logo: '/brands/parryware.jpg',
    bg: '#E8202A', text: '#fff', mark: 'PW',
    tagline: 'Sanitaryware',
  },
  'ebco': {
    name: 'Ebco',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Ebco_logo.png/160px-Ebco_logo.png',
    bg: '#003DA5', text: '#fff', mark: 'EB',
    tagline: 'Hardware',
  },
  'fevicol': {
    name: 'Fevicol',
    logo: '/brands/fevicol.jpg',
    bg: '#E63027', text: '#fff', mark: 'FC',
    tagline: 'Adhesives',
  },
  'dr fixit': {
    name: 'Dr Fixit',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Pidilite_Logo.svg/320px-Pidilite_Logo.svg.png',
    bg: '#E8202A', text: '#fff', mark: 'DF',
    tagline: 'Waterproofing',
  },
  'anchor': {
    name: 'Anchor',
    logo: '/brands/anchor.jpg',
    bg: '#003DA5', text: '#fff', mark: 'AN',
    tagline: 'Electrical',
  },
  'legrand': {
    name: 'Legrand',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Legrand_logo.svg/320px-Legrand_logo.svg.png',
    bg: '#00205B', text: '#fff', mark: 'LG',
    tagline: 'Electrical',
  },
  'godrej': {
    name: 'Godrej',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Godrej_logo.svg/320px-Godrej_logo.svg.png',
    bg: '#1B3F8B', text: '#fff', mark: 'GD',
    tagline: 'Locks & Security',
  },
  'yale': {
    name: 'Yale',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Yale_Lock_Logo.svg/320px-Yale_Lock_Logo.svg.png',
    bg: '#00205B', text: '#fff', mark: 'YL',
    tagline: 'Locks',
  },
  'hafele': {
    name: 'Häfele',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/H%C3%A4fele_logo.svg/320px-H%C3%A4fele_logo.svg.png',
    bg: '#E20015', text: '#fff', mark: 'HF',
    tagline: 'Hardware',
  },
  'kajaria': {
    name: 'Kajaria',
    logo: '/brands/kajaria.jpg',
    bg: '#1B3F8B', text: '#fff', mark: 'KJ',
    tagline: 'Tiles',
  },
  'roca': {
    name: 'Roca',
    logo: '/brands/roca.jpg',
    bg: '#000', text: '#fff', mark: 'RO',
    tagline: 'Sanitaryware',
  },
  'stanley': {
    name: 'Stanley',
    logo: '/brands/stanley.jpg',
    bg: '#000', text: '#fff', mark: 'ST',
    tagline: 'Tools',
  },
  'taparia': {
    name: 'Taparia',
    logo: '/brands/taparia.jpg',
    bg: '#000', text: '#fff', mark: 'TA',
    tagline: 'Tools',
  },
  'karam': {
    name: 'Karam',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/Karam_Logo.png/320px-Karam_Logo.png',
    bg: '#000', text: '#fff', mark: 'KA',
    tagline: 'Safety',
  },
  'greenply': {
    name: 'Greenply',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Greenply_logo.svg/240px-Greenply_logo.svg.png',
    bg: '#007A3D', text: '#fff', mark: 'GP',
    tagline: 'Plywood',
  },
  'century': {
    name: 'Century',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Century_Plyboards_logo.png/240px-Century_Plyboards_logo.png',
    bg: '#C8102E', text: '#fff', mark: 'CP',
    tagline: 'Plywood',
  },
  'cera': {
    name: 'Cera',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Cera_Sanitaryware_Logo.png/240px-Cera_Sanitaryware_Logo.png',
    bg: '#0066B2', text: '#fff', mark: 'CE',
    tagline: 'Sanitaryware',
  },
  'nippon': {
    name: 'Nippon Paint',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Nippon_Paint_logo.svg/320px-Nippon_Paint_logo.svg.png',
    bg: '#D62027', text: '#fff', mark: 'NP',
    tagline: 'Paints',
  },
  'acc': {
    name: 'ACC',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/ACC_Limited_logo.svg/240px-ACC_Limited_logo.svg.png',
    bg: '#003087', text: '#fff', mark: 'AC',
    tagline: 'Cement',
  },
  'sika': {
    name: 'Sika',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Sika_AG_logo.svg/240px-Sika_AG_logo.svg.png',
    bg: '#C8102E', text: '#fff', mark: 'SK',
    tagline: 'Waterproofing',
  },
  'myk laticrete': {
    name: 'MYK Laticrete',
    logo: favicon('myklaticrete.com'),
    bg: '#d21f26', text: '#fff', mark: 'ML',
    tagline: 'Tiling',
  },
  'roff': {
    name: 'Roff',
    logo: favicon('roff.in'),
    bg: '#ff7a00', text: '#fff', mark: 'RF',
    tagline: 'Tile Solutions',
  },
  'birla white': {
    name: 'Birla White',
    logo: favicon('birlawhite.com'),
    bg: '#2d5ca6', text: '#fff', mark: 'BW',
    tagline: 'White Cement',
  },
  'vip': {
    name: 'VIP',
    logo: favicon('vippipes.com'),
    bg: '#bf0d3e', text: '#fff', mark: 'VI',
    tagline: 'Plumbing',
  },
  'action tesa': {
    name: 'Action Tesa',
    logo: favicon('actiontesa.com'),
    bg: '#007a3d', text: '#fff', mark: 'AT',
    tagline: 'Panels',
  },
  'araldite': {
    name: 'Araldite',
    logo: favicon('aralditeadhesives.com'),
    bg: '#e20015', text: '#fff', mark: 'AR',
    tagline: 'Adhesives',
  },
  'jsw': {
    name: 'JSW',
    logo: favicon('jswcement.in'),
    bg: '#004b8d', text: '#fff', mark: 'JS',
    tagline: 'Cement',
  },
  'ramco': {
    name: 'Ramco',
    logo: favicon('ramcocements.in'),
    bg: '#00a6e7', text: '#fff', mark: 'RC',
    tagline: 'Cement',
  },
  'maha': {
    name: 'Maha',
    logo: favicon('mahacement.com'),
    bg: '#1f6b48', text: '#fff', mark: 'MH',
    tagline: 'Cement',
  },
  'archidply': {
    name: 'Archidply',
    logo: favicon('archidply.com'),
    bg: '#145c38', text: '#fff', mark: 'AD',
    tagline: 'Plywood',
  },
  'bathla': {
    name: 'Bathla',
    logo: favicon('bathla.com'),
    bg: '#00205b', text: '#fff', mark: 'BA',
    tagline: 'Ladders',
  },
  'dowsil': {
    name: 'DOWSIL',
    logo: favicon('dow.com'),
    bg: '#d62027', text: '#fff', mark: 'DW',
    tagline: 'Sealants',
  },
  'futura': {
    name: 'Futura',
    logo: favicon('futurasinks.com'),
    bg: '#2f4858', text: '#fff', mark: 'FU',
    tagline: 'Sinks',
  },
  'merino': {
    name: 'Merino',
    logo: favicon('merinolaminates.com'),
    bg: '#d48b1f', text: '#fff', mark: 'ME',
    tagline: 'Laminates',
  },
  'viking': {
    name: 'Viking',
    logo: favicon('vikingindia.com'),
    bg: '#8a1538', text: '#fff', mark: 'VK',
    tagline: 'Drainage',
  },
  'wd-40': {
    name: 'WD-40',
    logo: favicon('wd40.com'),
    bg: '#0055a4', text: '#fff', mark: 'WD',
    tagline: 'Maintenance',
  },
  'homerun': {
    name: 'HomeRun',
    logo: favicon('home-run.co'),
    bg: '#004c8f', text: '#fff', mark: 'HR',
    tagline: 'Marketplace',
  },
};

/* ── Fallback SVG badge ──────────────────────────────────────────────── */
const BRAND_ALIAS_MAP = {
  'berger paints': 'berger',
  'dr. fixit': 'dr fixit',
  'dr fixit': 'dr fixit',
  'dr-fixit': 'dr fixit',
  'myk laticrete': 'myk laticrete',
  'birla white': 'birla white',
  'action tesa': 'action tesa',
  'wd 40': 'wd-40',
  'wd-40': 'wd-40',
  'home run': 'homerun',
  'home-run': 'homerun',
};

const normalizeBrandKey = (brandKey = '') =>
  String(brandKey).toLowerCase().trim().replace(/\s+/g, ' ');

export const getBrandInfo = (brandKey = '') => {
  const normalized = normalizeBrandKey(brandKey);
  const resolvedKey = BRAND_ALIAS_MAP[normalized] || normalized;
  const brand = BRAND_DATA[resolvedKey];

  if (brand) {
    return { ...brand, key: resolvedKey };
  }

  return {
    key: resolvedKey,
    name: brandKey || 'Brand',
    logo: null,
    bg: '#004c8f',
    text: '#fff',
    mark: (brandKey || '?').slice(0, 2).toUpperCase(),
    tagline: '',
  };
};

const FallbackSVG = ({ bg, text, mark, size, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" className={className} style={{ flexShrink: 0, borderRadius: 8 }}>
    <rect width="48" height="48" rx="10" fill={bg} />
    <text x="24" y="31" textAnchor="middle"
      fontSize={mark.length > 1 ? '16' : '24'}
      fontWeight="900" fontFamily="sans-serif" fill={text}
      letterSpacing={mark.length > 1 ? '-1' : '0'}>
      {mark}
    </text>
  </svg>
);

/* ── BrandLogo: tries image then falls back to SVG ───────────────────── */
export const BrandLogo = ({ brandKey, size = 48, className = '' }) => {
  const [hasError, setHasError] = useState(false);
  const b = getBrandInfo(brandKey);

  if (!b.logo || hasError) {
    return (
      <FallbackSVG
        bg={b.bg}
        text={b.text}
        mark={b.mark}
        size={size}
        className={className}
      />
    );
  }

  return (
    <img
      src={b.logo}
      alt={b.name}
      width={size}
      height={size}
      className={className}
      style={{ objectFit: 'contain', borderRadius: 6, background: '#fff', flexShrink: 0 }}
      onError={() => setHasError(true)}
      loading="lazy"
    />
  );
};

/* ── BrandLogoSVG (legacy compat) ────────────────────────────────────── */
export const BrandLogoSVG = ({ brandKey, size = 48 }) => {
  const b = getBrandInfo(brandKey);
  return <FallbackSVG bg={b.bg} text={b.text} mark={b.mark} size={size} />;
};

/* ── BrandCard: logo + name + tagline ───────────────────────────────── */
export const BrandCard = ({ brandKey, showTagline = false, className = '' }) => {
  const b = getBrandInfo(brandKey);

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
        <BrandLogo
          brandKey={b.key}
          size={28}
          className="h-7 w-7 rounded-lg object-contain"
        />
      </div>
      <div className="min-w-0 flex flex-col leading-tight">
        <span className="truncate text-[12px] font-poppins font-bold text-gray-700 whitespace-nowrap">{b.name}</span>
        {showTagline && b.tagline && (
          <span className="truncate text-[10px] font-inter text-gray-400">{b.tagline}</span>
        )}
      </div>
    </div>
  );
};

export default BrandCard;
