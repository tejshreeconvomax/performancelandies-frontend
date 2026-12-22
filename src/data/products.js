const catalog = [
  {
    id: '4in-led-light-square', name: '4in LED Light Square', price: 61.82, sku: 'LGH002',
    categories: ['Power & Lighting', 'Off-Road LEDs'], stock: 'In Stock – Ready to Ship', rating: 4.8, reviewCount: 24,
    image: 'led-light-square.jpg', gallery: ['led-light-square.jpg','led-light-square-side.jpg','led-light-square-back.jpg','led-light-square-kit.jpg','frontrunner-bsac003-1.jpg'],
    summary: 'Take on the late-night trails and brighten up your campsites with the 4” LED Light Square. This durable and versatile lighting solution is ideal for off-road builds, roof racks, bull bars, and all off-vehicle setups.',
    highlights: ['1620 Lumens Output / 6000K Flood Beam','Nine (9) High-Performance LEDs','30,000+ Hour Expected Lifespan','Die-Cast Aluminum Housing & Polycarbonate Lens','IP68 Waterproof & Shock Resistant'],
    specs: [['Lumens','1620 lm'],['Color Temp','6000K'],['LED Count','9 LEDs'],['Wattage','27W'],['Dimensions','4” × 4” (100mm)'],['IP Rating','IP68'],['Housing','Die-Cast Aluminum'],['Mount','Adjustable Bracket Included']],
    related: ['osram-round-led','led-headlamp','slim-light-bar','battery-bracket'],
  },
  { id:'osram-round-led', name:'10in OSRAM LED Light Round MX260-C8 / Combo Beam', price:512.73, sku:'LGH010', categories:['Power & Lighting','Driving Lights'], stock:'In Stock – Ready to Ship', rating:4.8, reviewCount:4, image:'frontrunner-bsac003-1.jpg', gallery:['frontrunner-bsac003-1.jpg'], summary:'A rugged round LED driving light built for touring and off-road visibility.', highlights:['Combo beam pattern','Weather-sealed housing','Designed for touring use'], specs:[['Beam','Combo'],['Housing','Sealed alloy']], related:['4in-led-light-square','led-headlamp','slim-light-bar','battery-bracket'] },
  { id:'led-headlamp', name:'LED Motion Sensor Headlamp', price:21.82, sku:'LED-HL01', categories:['Power & Lighting','Camping'], stock:'In Stock – Ready to Ship', rating:4.7, reviewCount:1, image:'frontrunner-bsac008-12.jpg', gallery:['frontrunner-bsac008-12.jpg'], summary:'Hands-free light for setting up camp and working around your vehicle.', highlights:['Motion sensor control','Adjustable head strap','Compact and lightweight'], specs:[['Use','Camping and workshop'],['Power','USB rechargeable']], related:['4in-led-light-square','osram-round-led','slim-light-bar','battery-bracket'] },
  { id:'slim-light-bar', name:'40in LED Slim Light Bar VX1000-C8 SM / 12V/24V', price:490.91, sku:'LGH040', categories:['Power & Lighting','Light Bars'], stock:'In Stock – Ready to Ship', rating:4.8, reviewCount:2, image:'frontrunner-bsac008-14.jpg', gallery:['frontrunner-bsac008-14.jpg'], summary:'A low-profile light bar for clear visibility across open tracks and trails.', highlights:['12V and 24V compatible','Slim profile','Built for off-road conditions'], specs:[['Voltage','12V / 24V'],['Profile','Slim']], related:['4in-led-light-square','osram-round-led','led-headlamp','battery-bracket'] },
  { id:'battery-bracket', name:'Toyota Hilux (2005–2015) 105A Battery Bracket', price:83.64, sku:'BAT105', categories:['Electrical','Battery Brackets'], stock:'In Stock – Ready to Ship', rating:4.6, reviewCount:0, image:'frontrunner-bsac008-16_1.jpg', gallery:['frontrunner-bsac008-16_1.jpg'], summary:'A vehicle-specific battery bracket for a secure auxiliary power installation.', highlights:['Vehicle-specific fit','Durable steel construction','Designed for touring setups'], specs:[['Vehicle','Toyota Hilux 2005–2015'],['Rating','105A']], related:['4in-led-light-square','osram-round-led','led-headlamp','slim-light-bar'] },
];

export const productsBySlug = Object.fromEntries(catalog.map((product) => [product.id, product]));
export const getProduct = (slug) => {
  if (productsBySlug[slug]) return productsBySlug[slug];
  const fallback = productsBySlug['4in-led-light-square'];
  const displayName = String(slug || '').replace(/[-_]+/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
  return displayName ? { ...fallback, id: String(slug), name: displayName } : fallback;
};
export default catalog;
