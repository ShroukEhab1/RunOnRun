export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductReview {
  id: string;
  author: string;
  avatar: string;
  date: string;
  rating: number;
  comment: string;
  helpful: number;
  notHelpful: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  subcategory: string;
  price: number;
  originalPrice?: number;
  salePercent?: number;
  image: string;
  images: string[];
  colors: ProductColor[];
  sizes: number[];
  description: string;
  details: string[];
  rating: number;
  reviewCount: number;
  reviews: ProductReview[];
  inStock: boolean;
  activity: 'running' | 'training' | 'lifestyle';
  gender: 'men' | 'women' | 'kids';
}
