export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  comparePrice?: number;
  description: string;
  shortDescription: string;
  images: string[];
  category: string;
  tags: string[];
  inStock: boolean;
  stockQuantity: number;
  careLevel: 'easy' | 'moderate' | 'expert';
  lightRequirement: 'low' | 'medium' | 'bright-indirect' | 'direct';
  wateringFrequency: string;
  petFriendly: boolean;
  size: 'small' | 'medium' | 'large';
  potSize: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CareGuide {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  plantTypes: string[];
  image: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
}
