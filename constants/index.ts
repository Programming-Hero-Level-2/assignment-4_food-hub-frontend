export const ROUTES = {
  AUTH: {
    LOGIN: '/auth/login',
    SIGNUP: '/auth/signup',
    PROVIDER_SIGNUP: '/auth/provider-signup',
  },
  CUSTOMER: {
    HOME: '/customer/home',
    RESTAURANTS: '/customer/restaurants',
    RESTAURANT_DETAILS: (id: string, slug: string) => `/restaurants/${id}/${slug}`,
    CART: '/customer/cart',
    CHECKOUT: '/customer/checkout',
    ORDERS: '/customer/orders',
    PROFILE: '/customer/profile',
  },
  PROVIDER: {
    DASHBOARD: '/provider/dashboard',
    ORDERS: '/provider/dashboard/orders',
    CATEGORIES: '/provider/dashboard/categories',
    MEALS: '/provider/dashboard/meals',
    PROFILE: '/provider/dashboard/profile',
  },
  ADMIN: {
    DASHBOARD: '/admin/dashboard',
    USERS: '/admin/dashboard/users',
    ORDERS: '/admin/dashboard/orders',
    MEALS: '/admin/dashboard/meals',
    CATEGORIES: '/admin/dashboard/categories',
  },
};

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    SIGNUP: '/api/auth/signup',
    LOGOUT: '/api/auth/logout',
  },
  RESTAURANTS: '/api/restaurants',
  MEALS: '/api/meals',
  CATEGORIES: '/api/categories',
  ORDERS: '/api/orders',
  USERS: '/api/users',
};

export const ORDER_STATUS_COLORS: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-blue-100 text-blue-800',
  preparing: 'bg-purple-100 text-purple-800',
  ready: 'bg-green-100 text-green-800',
  delivered: 'bg-green-500 text-white',
  cancelled: 'bg-red-100 text-red-800',
};

export const MEALS_PER_PAGE = 12;
export const ORDERS_PER_PAGE = 10;
