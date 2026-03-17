import { Product, Category, Icon } from '../types';

const TAG = 'jessescloset-20';

export const products: Product[] = [
  // ===== BAND TEES =====
  {
    id: '1', slug: 'nirvana-smiley-tee', name: 'Nirvana Smiley Face T-Shirt', brand: 'Nirvana Official',
    price: 22, category: 'band-tees', icon: 'kurt', iconName: 'Kurt Cobain',
    description: 'The most iconic band tee ever made. Kurt drew the smiley face himself. You literally cannot own a grunge wardrobe without this shirt.',
    tags: ['nirvana', 'smiley', 'kurt-cobain', 'iconic'],
    imageUrl: 'https://m.media-amazon.com/images/I/51zjCh6jeTL._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=nirvana+smiley+face+t+shirt+men&tag=${TAG}`,
    featured: true,
  },
  {
    id: '2', slug: 'nirvana-in-utero-tee', name: 'Nirvana "In Utero" Album Tee', brand: 'Nirvana Official',
    price: 22, category: 'band-tees', icon: 'kurt', iconName: 'Kurt Cobain',
    description: 'In Utero angel artwork tee. Kurt wore his own band shirts constantly — and this album cover is pure 90s art.',
    tags: ['nirvana', 'in-utero', 'album-art', 'angel'],
    imageUrl: 'https://m.media-amazon.com/images/I/51H85-tQbXL._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=nirvana+in+utero+t+shirt&tag=${TAG}`,
    featured: false,
  },
  {
    id: '3', slug: 'pearl-jam-stickman-tee', name: 'Pearl Jam Stickman T-Shirt', brand: 'Pearl Jam Official',
    price: 25, category: 'band-tees', icon: 'eddie', iconName: 'Eddie Vedder',
    description: 'The Pearl Jam alive stickman. Eddie Vedder practically lived in band tees and flannels. This is the one.',
    tags: ['pearl-jam', 'stickman', 'eddie-vedder', 'alive'],
    imageUrl: 'https://m.media-amazon.com/images/I/815GbgFcpxL._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=pearl+jam+stickman+t+shirt&tag=${TAG}`,
    featured: true,
  },
  {
    id: '4', slug: 'soundgarden-tee', name: 'Soundgarden Badmotorfinger Tee', brand: 'Soundgarden Official',
    price: 23, category: 'band-tees', icon: 'chris', iconName: 'Chris Cornell',
    description: 'Soundgarden Badmotorfinger artwork. Chris Cornell was the most stylish man in grunge — and he repped his own band hard.',
    tags: ['soundgarden', 'chris-cornell', 'badmotorfinger'],
    imageUrl: 'https://m.media-amazon.com/images/I/61vO9Yx3ZUL._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=soundgarden+t+shirt+men&tag=${TAG}`,
    featured: true,
  },
  {
    id: '5', slug: 'alice-in-chains-tee', name: 'Alice in Chains Sun Logo Tee', brand: 'Alice in Chains Official',
    price: 22, category: 'band-tees', icon: 'layne', iconName: 'Layne Staley',
    description: 'The Alice in Chains tri-color sun logo. Layne Staley was dark, haunting, and always in black band tees.',
    tags: ['alice-in-chains', 'layne-staley', 'sun-logo', 'seattle'],
    imageUrl: 'https://m.media-amazon.com/images/I/51owx7cRPrL._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=alice+in+chains+t+shirt+men&tag=${TAG}`,
    featured: true,
  },
  {
    id: '6', slug: 'mudhoney-tee', name: 'Mudhoney Band T-Shirt', brand: 'Mudhoney',
    price: 24, category: 'band-tees', icon: 'general', iconName: 'Grunge Essential',
    description: 'Mudhoney — the godfathers of grunge. They were doing it before Nirvana. Deep cut for real ones.',
    tags: ['mudhoney', 'sub-pop', 'deep-cut', 'OG-grunge'],
    imageUrl: 'https://m.media-amazon.com/images/I/619s7IH7PxL._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=mudhoney+band+t+shirt&tag=${TAG}`,
    featured: false,
  },
  // ===== FLANNELS =====
  {
    id: '7', slug: 'red-plaid-flannel', name: 'Red Plaid Flannel Shirt', brand: 'Various',
    price: 28, category: 'flannels', icon: 'kurt', iconName: 'Kurt Cobain',
    description: 'THE grunge shirt. Kurt Cobain made the red plaid flannel the most iconic garment of the 1990s. Wear it open over a band tee.',
    tags: ['flannel', 'red-plaid', 'kurt-cobain', 'iconic', 'layering'],
    imageUrl: 'https://m.media-amazon.com/images/I/81zmGWKUPzL._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=mens+flannel+shirt+red+plaid&tag=${TAG}`,
    featured: true,
  },
  {
    id: '8', slug: 'green-plaid-flannel', name: 'Green Plaid Flannel Shirt', brand: 'Various',
    price: 28, category: 'flannels', icon: 'eddie', iconName: 'Eddie Vedder',
    description: 'Eddie Vedder loved his green flannels. Layer it, tie it around your waist, wear it buttoned up — there is no wrong way.',
    tags: ['flannel', 'green-plaid', 'eddie-vedder', 'layering'],
    imageUrl: 'https://m.media-amazon.com/images/I/81bxVwYPVML._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=mens+flannel+shirt+green+plaid+cotton&tag=${TAG}`,
    featured: true,
  },
  {
    id: '9', slug: 'striped-long-sleeve', name: 'Black & White Striped Long Sleeve', brand: 'Various',
    price: 18, category: 'flannels', icon: 'kurt', iconName: 'Kurt Cobain',
    description: 'Kurt wore horizontal striped shirts constantly. Under a cardigan, under a flannel, or just by itself. Essential layering piece.',
    tags: ['striped', 'long-sleeve', 'kurt-cobain', 'layering'],
    imageUrl: 'https://m.media-amazon.com/images/I/91h3iiEn-hL._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=mens+striped+long+sleeve+shirt+black+white&tag=${TAG}`,
    featured: false,
  },
  {
    id: '10', slug: 'thermal-henley', name: 'Black Thermal Henley', brand: 'Various',
    price: 20, category: 'flannels', icon: 'layne', iconName: 'Layne Staley',
    description: 'Layne Staley lived in thermal henleys. Long sleeve, waffle knit, dark colors. The base layer of grunge.',
    tags: ['thermal', 'henley', 'waffle-knit', 'layne-staley', 'base-layer'],
    imageUrl: 'https://m.media-amazon.com/images/I/811gzSGwGKL._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=mens+thermal+henley+long+sleeve+black&tag=${TAG}`,
    featured: false,
  },
  // ===== BOTTOMS =====
  {
    id: '11', slug: 'levis-501-jeans', name: 'Levi\'s 501 Original Fit Jeans', brand: 'Levi\'s',
    price: 50, category: 'bottoms', icon: 'general', iconName: 'Grunge Essential',
    description: 'Every grunge icon wore 501s. Kurt, Eddie, Layne — all of them. Usually beat to hell, faded, sometimes with holes. THE jean of the 90s.',
    tags: ['levis', '501', 'original-fit', 'denim', 'essential'],
    imageUrl: 'https://m.media-amazon.com/images/I/41NgDv59BaL._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=levis+501+original+jeans+men&tag=${TAG}`,
    featured: true,
  },
  {
    id: '12', slug: 'ripped-black-jeans', name: 'Ripped Distressed Black Jeans', brand: 'Various',
    price: 35, category: 'bottoms', icon: 'layne', iconName: 'Layne Staley',
    description: 'Ripped black jeans — Layne Staley and the darker side of grunge. Distressed, slim, black as your soul.',
    tags: ['ripped', 'distressed', 'black', 'slim', 'dark-grunge'],
    imageUrl: 'https://m.media-amazon.com/images/I/61MRHKVxPvL._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=mens+ripped+distressed+jeans+black&tag=${TAG}`,
    featured: false,
  },
  {
    id: '13', slug: 'dickies-874', name: 'Dickies 874 Original Work Pants', brand: 'Dickies',
    price: 30, category: 'bottoms', icon: 'general', iconName: 'Grunge Essential',
    description: 'Dickies work pants — the working class backbone of grunge. Cheap, durable, looked better the more beat up they got.',
    tags: ['dickies', '874', 'work-pants', 'working-class'],
    imageUrl: 'https://m.media-amazon.com/images/I/61N7qODGOdL._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=dickies+874+original+work+pant+black&tag=${TAG}`,
    featured: false,
  },
  {
    id: '14', slug: 'cargo-shorts-olive', name: 'Olive Cargo Shorts', brand: 'Various',
    price: 22, category: 'bottoms', icon: 'eddie', iconName: 'Eddie Vedder',
    description: 'Eddie Vedder on stage in cargo shorts was a whole vibe. Olive green, baggy, pockets for days. Summer grunge essential.',
    tags: ['cargo', 'olive', 'eddie-vedder', 'summer', 'baggy'],
    imageUrl: 'https://m.media-amazon.com/images/I/71eLbdxxpdL._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=mens+cargo+shorts+olive+green&tag=${TAG}`,
    featured: false,
  },
  // ===== FOOTWEAR =====
  {
    id: '15', slug: 'doc-martens-1460', name: 'Dr. Martens 1460 Smooth Leather Boot', brand: 'Dr. Martens',
    price: 140, category: 'footwear', icon: 'general', iconName: 'Grunge Essential',
    description: 'THE grunge boot. Dr. Martens 1460 in black. Every single grunge icon wore these. Kurt, Layne, Eddie, Chris — all of them.',
    tags: ['doc-martens', '1460', 'boots', 'leather', 'iconic'],
    imageUrl: 'https://m.media-amazon.com/images/I/810eeJTINKL._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=dr+martens+1460+boot+black&tag=${TAG}`,
    featured: true,
  },
  {
    id: '16', slug: 'converse-chuck-taylor', name: 'Converse Chuck Taylor All Star', brand: 'Converse',
    price: 55, category: 'footwear', icon: 'kurt', iconName: 'Kurt Cobain',
    description: 'Kurt Cobain in beat-up Chucks is one of the most photographed looks in music history. Black hi-tops. Scuff them up.',
    tags: ['converse', 'chuck-taylor', 'all-star', 'kurt-cobain', 'sneakers'],
    imageUrl: 'https://m.media-amazon.com/images/I/716Ju-Nv07L._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=converse+chuck+taylor+all+star+black&tag=${TAG}`,
    featured: true,
  },
  {
    id: '17', slug: 'combat-boots', name: 'Black Leather Combat Boots', brand: 'Various',
    price: 65, category: 'footwear', icon: 'layne', iconName: 'Layne Staley',
    description: 'Heavy black combat boots. Layne and the darker grunge crowd lived in these. Lace them up or leave them loose.',
    tags: ['combat-boots', 'military', 'black', 'leather', 'heavy'],
    imageUrl: 'https://m.media-amazon.com/images/I/81M5L1iMvGL._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=combat+boots+men+black+leather&tag=${TAG}`,
    featured: false,
  },
  {
    id: '18', slug: 'vans-sk8-hi', name: 'Vans Sk8-Hi', brand: 'Vans',
    price: 75, category: 'footwear', icon: 'general', iconName: 'Grunge Essential',
    description: 'Where punk meets grunge meets skate. The Sk8-Hi in black/white was everywhere in the 90s Seattle scene.',
    tags: ['vans', 'sk8-hi', 'skate', 'punk', 'high-top'],
    imageUrl: 'https://m.media-amazon.com/images/I/613Os6w2j4L._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=vans+sk8+hi+black+white&tag=${TAG}`,
    featured: false,
  },
  // ===== OUTERWEAR =====
  {
    id: '19', slug: 'leather-moto-jacket', name: 'Black Leather Motorcycle Jacket', brand: 'Various',
    price: 90, category: 'outerwear', icon: 'chris', iconName: 'Chris Cornell',
    description: 'Chris Cornell in a leather jacket was lethal. Every grunge dude had one — worn open, collar up, over a band tee.',
    tags: ['leather', 'motorcycle', 'jacket', 'chris-cornell', 'biker'],
    imageUrl: 'https://m.media-amazon.com/images/I/71Tzkg33ILL._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=mens+leather+motorcycle+jacket+black&tag=${TAG}`,
    featured: true,
  },
  {
    id: '20', slug: 'corduroy-jacket', name: 'Brown Corduroy Jacket', brand: 'Various',
    price: 45, category: 'outerwear', icon: 'eddie', iconName: 'Eddie Vedder',
    description: 'Eddie Vedder in corduroy was peak Pacific Northwest energy. Brown, oversized, thrift store vibes.',
    tags: ['corduroy', 'brown', 'jacket', 'eddie-vedder', 'thrift'],
    imageUrl: 'https://m.media-amazon.com/images/I/61IAIR6Gb4L._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=mens+corduroy+jacket+brown&tag=${TAG}`,
    featured: false,
  },
  {
    id: '21', slug: 'denim-vest-patches', name: 'Denim Vest (Patch Ready)', brand: 'Various',
    price: 30, category: 'outerwear', icon: 'general', iconName: 'Grunge Essential',
    description: 'Sleeveless denim vest ready for band patches. The DIY spirit of grunge. Sew your own patches, make it yours.',
    tags: ['denim', 'vest', 'patches', 'DIY', 'punk'],
    imageUrl: 'https://m.media-amazon.com/images/I/61i9mVBDQAL._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=denim+vest+men+punk+patches&tag=${TAG}`,
    featured: false,
  },
  // ===== ACCESSORIES =====
  {
    id: '22', slug: 'carhartt-beanie-black', name: 'Carhartt Acrylic Watch Hat', brand: 'Carhartt',
    price: 17, category: 'accessories', icon: 'general', iconName: 'Grunge Essential',
    description: 'The Carhartt beanie. Cheap, warm, indestructible. Every grunge kid in Seattle owned one of these.',
    tags: ['carhartt', 'beanie', 'watch-hat', 'black', 'essential'],
    imageUrl: 'https://m.media-amazon.com/images/I/81W5UTTEaYL._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=carhartt+beanie+black+watch+hat&tag=${TAG}`,
    featured: true,
  },
  {
    id: '23', slug: 'black-choker', name: 'Black Leather Choker', brand: 'Various',
    price: 10, category: 'accessories', icon: 'layne', iconName: 'Layne Staley',
    description: 'Layne Staley made the choker a grunge staple. Black leather, tight around the neck. Dark and minimal.',
    tags: ['choker', 'leather', 'black', 'layne-staley', 'jewelry'],
    imageUrl: 'https://m.media-amazon.com/images/I/51fbc8UjbgL._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=black+choker+necklace+leather+men&tag=${TAG}`,
    featured: false,
  },
  {
    id: '24', slug: 'aviator-sunglasses', name: 'Gold Aviator Sunglasses', brand: 'Various',
    price: 15, category: 'accessories', icon: 'chris', iconName: 'Chris Cornell',
    description: 'Chris Cornell in aviators was iconic. Gold frame, dark lens. Add instant rockstar energy to any outfit.',
    tags: ['aviators', 'sunglasses', 'gold', 'chris-cornell', 'rockstar'],
    imageUrl: 'https://m.media-amazon.com/images/I/615GGhohreL._AC_SL1500_.jpg',
    affiliateUrl: `https://www.amazon.com/s?k=aviator+sunglasses+men+gold&tag=${TAG}`,
    featured: false,
  },
];

// Helper functions
export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getProductsByCategory(category: Category): Product[] {
  return products.filter(p => p.category === category);
}

export function getProductsByIcon(icon: Icon): Product[] {
  return products.filter(p => p.icon === icon);
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.featured);
}

export function getAllProducts(): Product[] {
  return products;
}

