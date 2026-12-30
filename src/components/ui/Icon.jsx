const iconPaths = {
  shipping: ['M3 7h11v10H3z', 'M14 10h4l3 3v4h-7z', 'M7 20a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z', 'M18 20a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z'],
  quality: ['M12 3 20 6v5c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6z', 'm8.5 12 2.3 2.3 4.8-5'],
  support: ['M4 13v-2a8 8 0 0 1 16 0v2', 'M4 13h3v6H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 1-2Z', 'M20 13h-3v6h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-1-2Z', 'M17 19c-1 1.5-2.5 2-5 2'],
  search: ['m20 20-4.5-4.5', 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z'],
  phone: ['M6.6 3.5 9 3l2 4-2 1.6a14 14 0 0 0 6.4 6.4L17 13l4 2-.5 2.4a3 3 0 0 1-3.3 2.5A17 17 0 0 1 4.1 6.8a3 3 0 0 1 2.5-3.3Z'],
  account: ['M20 21a8 8 0 0 0-16 0', 'M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z'],
  cart: ['M3 4h2l2.2 11h10.9l2.1-8H6', 'M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z', 'M17 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z'],
  shoppingBag: ['M5 8h14l1 13H4L5 8Z', 'M9 9V6a3 3 0 0 1 6 0v3'],
  email: ['M3 5h18v14H3z', 'm3 6 9 7 9-7'],
  location: ['M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z', 'M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z'],
  clock: ['M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z', 'M12 7v5l3 2'],
  badge: ['M12 3 14.2 5l3-.2.8 2.9 2.5 1.7-1.1 2.8 1.1 2.8-2.5 1.7-.8 2.9-3-.2L12 21l-2.2-2-3 .2-.8-2.9-2.5-1.7 1.1-2.8-1.1-2.8L6 7.3l.8-2.9 3 .2z', 'm9 12 2 2 4-4'],
  tools: ['m14.5 6.5 3-3a5 5 0 0 0-6.4 6.4L4 17a2.1 2.1 0 0 0 3 3l7.1-7.1a5 5 0 0 0 6.4-6.4l-3 3z', 'm5 18 1 1'],
  australia: ['M3.2 9.4 5.4 7.8 6.1 5.7 8.8 5.9 10.4 4.1 13.1 5l2.1 1.8 2.6.3 1.7 2.2-.9 2.1 1.2 1.8-1.7 1.6-1.1 2.2-2.3-.5-1.5 2-2-.7-1.5 1-1.5-1.7-2.4-.1-.9-2.1-1.9-1.1.6-2.1-.9-1.5z', 'M17.7 19.2c.5-.5 1.3-.5 1.7 0-.1.8-.6 1.4-1.3 1.6-.5-.4-.6-1-.4-1.6Z'],
  users: ['M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1', 'M9.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z', 'M17 11a3.5 3.5 0 1 0-1-6.8', 'M21 20v-1a4 4 0 0 0-3-3.9'],
  menu: ['M4 6h16', 'M4 12h16', 'M4 18h16'],
  heart: ['M20.8 8.8c0 5.2-8.8 10.2-8.8 10.2S3.2 14 3.2 8.8A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z'],
  facebook: ['M14 8h3V4h-3a5 5 0 0 0-5 5v2H6v4h3v5h4v-5h3l1-4h-4V9a1 1 0 0 1 1-1Z'],
  instagram: ['M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Z', 'M16 11.5a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z', 'M17.5 6.7h.01'],
  warranty: ['M12 3 20 6v5c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6z', 'M12 7v5', 'M12 15h.01'],
  secure: ['M5 10h14v11H5z', 'M8 10V7a4 4 0 0 1 8 0v3', 'M12 14v3'],
  returns: ['M4 11a8 8 0 1 1 2 6', 'M4 5v6h6'],
  accessories: ['M4 7h16v13H4z', 'M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2', 'M4 12h16'],
  lighting: ['M9 18h6', 'M10 22h4', 'M8 14a7 7 0 1 1 8 0c-.8.6-1 1.3-1 2H9c0-.7-.2-1.4-1-2Z'],
  storage: ['M3 8h18v12H3z', 'M7 8V5h10v3', 'M9 13h6'],
  camp: ['M4 12h16l-2 7H6z', 'M7 12a5 5 0 0 1 10 0', 'M12 3v2'],
  water: ['M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11Z'],
  electrical: ['m13 2-9 12h7l-1 8 10-13h-7z'],
  hardware: ['m14 7 3-3 4 4-3 3', 'm5 16 7-7', 'M4 20l4-1 1-4-4 1z', 'm13 5 6 6'],
  recovery: ['M4 12a8 8 0 1 0 16 0 8 8 0 1 0-16 0', 'M12 8v4l3 2'],
  default: ['M12 3v18', 'M3 12h18', 'm5.6 5.6 12.8 12.8', 'M18.4 5.6 5.6 18.4'],
};

function iconFor(label = '') {
  const value = label.toLowerCase();
  if (value.includes('ship') || value.includes('delivery')) return 'shipping';
  if (value.includes('quality') || value.includes('genuine')) return 'quality';
  if (value.includes('support') || value.includes('advice')) return 'support';
  if (value.includes('search')) return 'search';
  if (value.includes('phone')) return 'phone';
  if (value.includes('account')) return 'account';
  if (value.includes('cart')) return 'cart';
  if (value.includes('shopping bag')) return 'shoppingBag';
  if (value.includes('email')) return 'email';
  if (value.includes('menu') || value.includes('navigation')) return 'menu';
  if (value.includes('wishlist') || value.includes('save')) return 'heart';
  if (value.includes('facebook')) return 'facebook';
  if (value.includes('instagram')) return 'instagram';
  if (value.includes('warranty')) return 'warranty';
  if (value.includes('secure')) return 'secure';
  if (value.includes('return')) return 'returns';
  if (value.includes('address') || value.includes('location')) return 'location';
  if (value.includes('hours') || value.includes('clock')) return 'clock';
  if (value.includes('year') || value.includes('experience')) return 'badge';
  if (value.includes('high-quality') || value.includes('parts')) return 'tools';
  if (value.includes('australia') || value.includes('serving')) return 'location';
  if (value.includes('trusted') || value.includes('owner')) return 'users';
  if (value.includes('light')) return 'lighting';
  if (value.includes('cargo') || value.includes('storage')) return 'storage';
  if (value.includes('camp')) return 'camp';
  if (value.includes('water')) return 'water';
  if (value.includes('electric')) return 'electrical';
  if (value.includes('hardware')) return 'hardware';
  if (value.includes('recovery')) return 'recovery';
  if (value.includes('accessor')) return 'accessories';
  return null;
}

export default function Icon({ label = '', className = '' }) {
  const name = iconFor(label);
  if (!name) return null;
  const paths = iconPaths[name];
  return <span className={`icon ${className}`.trim()} role="img" aria-label={label}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths.map((d, index) => <path key={index} d={d} />)}
    </svg>
  </span>;
}
