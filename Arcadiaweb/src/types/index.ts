export type PropertyType = 'house' | 'apartment' | 'villa' | 'land' | 'office' | 'commercial' | 'parking';
export type ListingStatus = 'sale' | 'rent' | 'investment';

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  type: PropertyType;
  status: ListingStatus;
  surface: number;
  rooms: number;
  bathrooms: number;
  bedrooms: number;
  location: string;
  address: string;
  images: string[];
  features: string[];
  agentId: string;
  isPremium: boolean;
  isExclusive: boolean;
  isUrgent: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Agent {
  id: string;
  name: string;
  email: string;
  phone: string;
  photo: string;
  role: 'agent' | 'admin';
  bio: string;
}

export interface User {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  favorites: string[];
  role: 'client' | 'agent' | 'admin';
}

export interface Lead {
  id: string;
  listingId?: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  type: 'visit' | 'info' | 'estimation' | 'contact';
  status: 'new' | 'contacted' | 'closed';
  createdAt: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  content: string;
  author: string;
  image: string;
  category: string;
  createdAt: string;
}
