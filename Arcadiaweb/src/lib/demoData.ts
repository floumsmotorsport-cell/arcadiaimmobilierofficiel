import { Listing, Agent, BlogArticle } from '../types';

const CITIES = ['Paris', 'Lyon', 'Marseille', 'Bordeaux', 'Nice', 'Nantes', 'Strasbourg', 'Montpellier', 'Lille', 'Toulouse'];
const TYPES: Listing['type'][] = ['house', 'apartment', 'villa', 'land', 'office', 'commercial', 'parking'];
const STATUSES: Listing['status'][] = ['sale', 'rent', 'investment'];
const FEATURES = ['Piscine', 'Jardin', 'Terrasse', 'Garage', 'Vue mer', 'Climatisation', 'Ascenseur', 'Cuisine équipée', 'Cheminée', 'Domotique'];

export const generateDemoListings = (count: number): Listing[] => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `listing-${i}`,
    title: `${TYPES[i % TYPES.length].charAt(0).toUpperCase() + TYPES[i % TYPES.length].slice(1)} de prestige à ${CITIES[i % CITIES.length]}`,
    description: "Une propriété d'exception offrant des prestations haut de gamme dans un environnement privilégié. Idéal pour les amateurs de luxe et de confort.",
    price: Math.floor(Math.random() * 5000000) + 200000,
    type: TYPES[i % TYPES.length],
    status: STATUSES[i % STATUSES.length],
    surface: Math.floor(Math.random() * 400) + 30,
    rooms: Math.floor(Math.random() * 8) + 1,
    bathrooms: Math.floor(Math.random() * 4) + 1,
    bedrooms: Math.floor(Math.random() * 6) + 1,
    location: CITIES[i % CITIES.length],
    address: `${Math.floor(Math.random() * 100)} Rue de la Paix, ${CITIES[i % CITIES.length]}`,
    images: [
      `https://picsum.photos/seed/prop-${i}-1/1200/800`,
      `https://picsum.photos/seed/prop-${i}-2/1200/800`,
      `https://picsum.photos/seed/prop-${i}-3/1200/800`
    ],
    features: FEATURES.sort(() => 0.5 - Math.random()).slice(0, 4),
    agentId: `agent-${i % 5}`,
    isPremium: i % 10 === 0,
    isExclusive: i % 15 === 0,
    isUrgent: i % 20 === 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }));
};

export const demoAgents: Agent[] = Array.from({ length: 10 }).map((_, i) => ({
  id: `agent-${i}`,
  name: `Agent ${i + 1}`,
  email: `agent${i + 1}@arcadia.com`,
  phone: `+33 6 ${Math.floor(Math.random() * 90000000 + 10000000)}`,
  photo: `https://i.pravatar.cc/150?u=agent-${i}`,
  role: i === 0 ? 'admin' : 'agent',
  bio: "Expert immobilier passionné par l'excellence et le service client."
}));

export const demoArticles: BlogArticle[] = Array.from({ length: 10 }).map((_, i) => ({
  id: `article-${i}`,
  title: `Le marché immobilier à ${CITIES[i % CITIES.length]} en 2024`,
  content: "L'immobilier de luxe connaît une croissance sans précédent dans les grandes métropoles françaises...",
  author: `Agent ${i % 5 + 1}`,
  image: `https://picsum.photos/seed/blog-${i}/800/600`,
  category: "Marché",
  createdAt: new Date().toISOString()
}));
