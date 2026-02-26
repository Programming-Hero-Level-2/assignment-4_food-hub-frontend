// User Types
export type UserRole = 'customer' | 'provider' | 'admin';

export interface User {
  id: string;
  email: string;
  password?: string; // Only for signup/login payloads
  role: UserRole;
  createdAt: Date;
}

export interface UserProfile {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
}

// Restaurant Types
export interface Restaurant {
  id: string;
  name: string;
  description: string;
  image: string;
  address: string;
  city: string;
  cuisineType: string;
  providerId: string;
  rating: number;
  deliveryTime: number; // in minutes
  deliveryFee: number;
  minOrder: number;
  isOpen: boolean;
}

// Category Types
export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  restaurantId: string;
}

// Meal Types
export interface Meal {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  categoryId: string;
  restaurantId: string;
  isAvailable: boolean;
  preparationTime: number; // in minutes
}

// Cart Types
export interface CartItem {
  mealId: string;
  restaurantId: string;
  meal: Meal;
  quantity: number;
  price: number;
}

export interface CartState {
  items: CartItem[];
  selectedRestaurant: string | null;
  totalPrice: number;
}

// Order Types
export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'ready'
  | 'delivered'
  | 'cancelled';

export interface OrderItem {
  mealId: string;
  mealName: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  customerId: string;
  restaurantId: string;
  items: OrderItem[];
  totalPrice: number;
  deliveryFee: number;
  status: OrderStatus;
  deliveryAddress: string;
  phone: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  estimatedDelivery?: Date;
}

// Auth State
export interface AuthState {
  currentUser: User | null;
  token: string | null;
  role: UserRole | null;
  isLoading: boolean;
  error: string | null;
}

// Restaurant State
export interface RestaurantState {
  restaurants: Restaurant[];
  selectedRestaurant: Restaurant | null;
  isLoading: boolean;
  error: string | null;
}

// Order State
export interface OrderState {
  orders: Order[];
  currentOrder: Order | null;
  isLoading: boolean;
  error: string | null;
}

// User State
export interface UserState {
  users: User[];
  currentProfile: UserProfile | null;
  isLoading: boolean;
  error: string | null;
}

// Provider State
export interface ProviderStats {
  totalOrders: number;
  totalRevenue: number;
  totalMeals: number;
  averageRating: number;
}

export interface ProviderState {
  restaurant: Restaurant | null;
  meals: Meal[];
  categories: Category[];
  orders: Order[];
  stats: ProviderStats;
  isLoading: boolean;
  error: string | null;
}
