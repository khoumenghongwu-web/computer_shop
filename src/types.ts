export interface Product {
  id: string;
  name: string;
  category: 'laptops' | 'gaming-laptops' | 'ultrabooks' | 'peripherals' | 'accessories';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  features: string[];
  specs?: Record<string, string>;
  isNew?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  date: string;
  readTime: string;
  content: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
  verified: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSpecs?: {
    ram?: string;
    storage?: string;
    gpu?: string;
    switches?: string;
    color?: string;
  };
}
