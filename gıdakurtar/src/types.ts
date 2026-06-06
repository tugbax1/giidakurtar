export interface Pack {
  id: string;
  title: string;
  storeName: string;
  originalPrice: number;
  discountPrice: number;
  discountPercentage: number;
  distance?: string;
  stockCount: number;
  pickupTime: string;
  imageUrl: string;
  category: 'bakery' | 'market' | 'cafe' | 'restaurant' | 'dessert' | 'fruitveg';
}

export interface Achievement {
  id: string;
  name: string;
  level?: number;
  iconName: string;
  isLocked: boolean;
}

export interface UserStats {
  mealsSaved: number;
  moneySaved: number;
  co2Saved: number;
  impactLevel: string;
}

export interface Order {
  id: string;
  title: string;
  store: string;
  price: string;
  saving: string;
  date: string;
  image: string;
}

export interface Address {
  id: string;
  title: string;
  fullAddress: string;
  city: string;
  isDefault: boolean;
}

