const env = import.meta.env;

export const company = {
  name: 'SHINEPEB SOLUTIONS',
  shortName: 'Shinepeb',
  tagline: 'Engineering Smarter Buildings',
  location: 'Hyderabad, India',
  // Verified business details go here. Leave empty to hide the row.
  email: env.VITE_CONTACT_EMAIL || '',
  phone: env.VITE_CONTACT_PHONE || '',
  address: env.VITE_CONTACT_ADDRESS || 'Hyderabad, Telangana, India',
};

export const socials = [
  { label: 'LinkedIn', url: env.VITE_LINKEDIN_URL },
  { label: 'Instagram', url: env.VITE_INSTAGRAM_URL },
].filter((item) => item.url);

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/industries', label: 'Industries' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact' },
];
