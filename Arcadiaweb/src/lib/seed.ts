import { db } from '../firebase';
import { collection, writeBatch, doc } from 'firebase/firestore';
import { generateDemoListings, demoAgents, demoArticles } from './demoData';

export const seedDatabase = async () => {
  const batch = writeBatch(db);

  // Seed Listings (130 as requested)
  const listings = generateDemoListings(130);
  listings.forEach((listing) => {
    const ref = doc(collection(db, 'listings'), listing.id);
    batch.set(ref, listing);
  });

  // Seed Agents
  demoAgents.forEach((agent) => {
    const ref = doc(collection(db, 'agents'), agent.id);
    batch.set(ref, agent);
  });

  // Seed Blog
  demoArticles.forEach((article) => {
    const ref = doc(collection(db, 'blog'), article.id);
    batch.set(ref, article);
  });

  await batch.commit();
  console.log('Database seeded successfully!');
};
