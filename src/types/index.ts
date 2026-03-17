export type Category = 'band-tees' | 'flannels' | 'bottoms' | 'footwear' | 'outerwear' | 'accessories';

export type Icon = 'kurt' | 'layne' | 'eddie' | 'chris' | 'general';

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  price: number;
  description: string;
  category: Category;
  icon: Icon;
  iconName: string;
  tags: string[];
  imageUrl: string;
  affiliateUrl: string;
  featured: boolean;
}

export interface GrungeIcon {
  id: Icon;
  name: string;
  band: string;
  tagline: string;
  description: string;
  signaturePieces: string;
  colorHex: string;
}
