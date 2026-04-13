export const SALES_PHONE_WHATSAPP = '919669756155';
export const SALES_PHONE_HREF = 'tel:+919669756155';
export const SALES_PHONE_DISPLAY = '+91 96697 56155';

export const SALES_EMAIL = 'info@msco.co.in';
export const SALES_EMAIL_ALT = 'sales@msco.co.in';

export const gmailComposeUrl = ({ to = SALES_EMAIL, subject = '', body = '' } = {}) => {
  const params = new URLSearchParams({ view: 'cm', fs: '1', to });
  if (subject) params.set('su', subject);
  if (body) params.set('body', body);
  return `https://mail.google.com/mail/?${params.toString()}`;
};

export const SALES_EMAIL_GMAIL_URL = gmailComposeUrl({
  to: SALES_EMAIL,
  subject: 'Website enquiry - Mahendra Sales Corp',
});

export const SALES_EMAIL_ALT_GMAIL_URL = gmailComposeUrl({
  to: SALES_EMAIL_ALT,
  subject: 'Website enquiry - Mahendra Sales Corp',
});

export const OFFICE_ADDRESS =
  '46-2-5/1, Pristine Heights, Chamrajpet Sirsi Circle, Mysore Rd, Bengaluru, Karnataka 560018';
export const OFFICE_ADDRESS_LINES = [
  '46-2-5/1, Pristine Heights',
  'Chamrajpet Sirsi Circle, Mysore Rd',
  'Bengaluru, Karnataka 560018',
];

export const OFFICE_MAP_COORDS = '12.961548803755656,77.5603888711644';
export const OFFICE_GOOGLE_MAPS_PLACE_URL =
  'https://www.google.com/maps/place/Mahendra+Sales+Corp/@12.9614303,77.5599354,16.07z/data=!4m14!1m7!3m6!1s0x3bae3fff7ec1675f:0x7ca78137d63d6f6b!2sMahendra+Sales+Corp!8m2!3d12.9613031!4d77.5603996!16s%2Fg%2F11s2yj23dm!3m5!1s0x3bae3fff7ec1675f:0x7ca78137d63d6f6b!8m2!3d12.9613031!4d77.5603996!16s%2Fg%2F11s2yj23dm';
export const OFFICE_MAP_URL = OFFICE_GOOGLE_MAPS_PLACE_URL;
export const OFFICE_MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(
  OFFICE_MAP_COORDS
)}&z=17&output=embed`;
