export const SITE_NAME = 'Alfataawaa Dr. Jibriil';
export const SITE_URL = (process.env.SITE_URL || 'https://alfatawa.vercel.app').replace(/\/+$/, '');
export const LINKS = [
  { href: '/', label: 'Home', translationKey: 'nav.home' },
  { href: '/fatwas', label: 'Fatwaalee', translationKey: 'nav.fatwas' },
  { href: '/ask', label: 'Muftii Gaafadhu', translationKey: 'nav.ask' },
  { href: '/youtube', label: 'YouTube', translationKey: 'nav.youtube' },
  { href: '/about', label: 'Seenaa Gabaabaa', translationKey: 'nav.about' },
  
];