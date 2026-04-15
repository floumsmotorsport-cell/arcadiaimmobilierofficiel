import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ListingCard from '../listings/ListingCard';
import { Listing } from '@/types';
import { collection, query, limit, getDocs, where } from 'firebase/firestore';
import { db } from '@/firebase';
import { Link } from 'react-router-dom';

const FeaturedListings = () => {
  const [listings, setListings] = React.useState<Listing[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchListings = async () => {
      try {
        const q = query(collection(db, 'listings'), limit(6));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Listing));
        setListings(data);
      } catch (error) {
        console.error("Error fetching listings:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchListings();
  }, []);

  return (
    <section className="py-32 bg-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-amber-500 font-bold tracking-[0.3em] uppercase text-xs mb-4 block"
            >
              Sélection Exclusive
            </motion.span>
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter">
              Découvrez nos <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">
                biens d'exception
              </span>
            </h2>
          </div>
          <Link to="/search">
            <Button variant="outline" className="border-gray-800 text-white hover:bg-amber-500 hover:text-black hover:border-amber-500 px-8 py-6 rounded-xl transition-all">
              VOIR TOUT LE CATALOGUE <ArrowRight className="ml-2" size={18} />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-[500px] bg-gray-900/50 rounded-3xl animate-pulse" />
            ))
          ) : (
            listings.map((listing, index) => (
              <ListingCard key={listing.id} listing={listing} index={index} />
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default FeaturedListings;
