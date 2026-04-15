import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { collection, query, getDocs, where, orderBy } from 'firebase/firestore';
import { db } from '@/firebase';
import { Listing } from '@/types';
import ListingCard from '@/components/listings/ListingCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Search as SearchIcon, Filter, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [listings, setListings] = React.useState<Listing[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [showFilters, setShowFilters] = React.useState(false);

  // Filter states
  const [priceRange, setPriceRange] = React.useState([0, 5000000]);
  const [surfaceRange, setSurfaceRange] = React.useState([0, 500]);

  const fetchListings = async () => {
    setLoading(true);
    try {
      let q = query(collection(db, 'listings'));
      
      const status = searchParams.get('status');
      if (status) q = query(q, where('status', '==', status));

      const type = searchParams.get('type');
      if (type) q = query(q, where('type', '==', type));

      const premium = searchParams.get('premium');
      if (premium === 'true') q = query(q, where('isPremium', '==', true));

      const snapshot = await getDocs(q);
      let data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Listing));

      // Client-side filtering for ranges (Firestore has limitations on multiple inequality filters)
      data = data.filter(item => 
        item.price >= priceRange[0] && item.price <= priceRange[1] &&
        item.surface >= surfaceRange[0] && item.surface <= surfaceRange[1]
      );

      setListings(data);
    } catch (error) {
      console.error("Error fetching listings:", error);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchListings();
  }, [searchParams, priceRange, surfaceRange]);

  return (
    <div className="pt-32 pb-20 bg-black min-h-screen">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Sidebar Filters */}
          <aside className="lg:w-1/4 space-y-8">
            <div className="bg-gray-900/50 border border-gray-800 p-8 rounded-3xl sticky top-32">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Filter size={20} className="text-amber-500" /> Filtres
                </h2>
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white" onClick={() => setSearchParams({})}>
                  Réinitialiser
                </Button>
              </div>

              <div className="space-y-8">
                <div className="space-y-4">
                  <Label className="text-gray-400 uppercase tracking-widest text-[10px] font-bold">Type de transaction</Label>
                  <Select value={searchParams.get('status') || 'all'} onValueChange={(val) => setSearchParams(prev => {
                    if (val === 'all') prev.delete('status');
                    else prev.set('status', val);
                    return prev;
                  })}>
                    <SelectTrigger className="bg-black/50 border-gray-800 text-white">
                      <SelectValue placeholder="Tous les types" />
                    </SelectTrigger>
                    <SelectContent className="bg-black border-gray-800 text-white">
                      <SelectItem value="all">Tous les types</SelectItem>
                      <SelectItem value="sale">Achat</SelectItem>
                      <SelectItem value="rent">Location</SelectItem>
                      <SelectItem value="investment">Investissement</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  <Label className="text-gray-400 uppercase tracking-widest text-[10px] font-bold">Type de bien</Label>
                  <Select value={searchParams.get('type') || 'all'} onValueChange={(val) => setSearchParams(prev => {
                    if (val === 'all') prev.delete('type');
                    else prev.set('type', val);
                    return prev;
                  })}>
                    <SelectTrigger className="bg-black/50 border-gray-800 text-white">
                      <SelectValue placeholder="Tous les biens" />
                    </SelectTrigger>
                    <SelectContent className="bg-black border-gray-800 text-white">
                      <SelectItem value="all">Tous les biens</SelectItem>
                      <SelectItem value="house">Maison</SelectItem>
                      <SelectItem value="apartment">Appartement</SelectItem>
                      <SelectItem value="villa">Villa</SelectItem>
                      <SelectItem value="office">Bureaux</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <Label className="text-gray-400 uppercase tracking-widest text-[10px] font-bold">Prix max</Label>
                    <span className="text-amber-500 font-bold text-xs">{priceRange[1].toLocaleString()} €</span>
                  </div>
                  <Slider 
                    defaultValue={[5000000]} 
                    max={5000000} 
                    step={50000} 
                    onValueChange={(val) => setPriceRange([0, val[0]])}
                    className="py-4"
                  />
                </div>

                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <Label className="text-gray-400 uppercase tracking-widest text-[10px] font-bold">Surface min</Label>
                    <span className="text-amber-500 font-bold text-xs">{surfaceRange[0]} m²</span>
                  </div>
                  <Slider 
                    defaultValue={[0]} 
                    max={500} 
                    step={10} 
                    onValueChange={(val) => setSurfaceRange([val[0], 500])}
                    className="py-4"
                  />
                </div>

                <div className="space-y-4">
                  <Label className="text-gray-400 uppercase tracking-widest text-[10px] font-bold">Options</Label>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="premium" checked={searchParams.get('premium') === 'true'} onCheckedChange={(checked) => setSearchParams(prev => {
                        if (checked) prev.set('premium', 'true');
                        else prev.delete('premium');
                        return prev;
                      })} />
                      <label htmlFor="premium" className="text-sm text-gray-300 cursor-pointer">Prestige uniquement</label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="pool" />
                      <label htmlFor="pool" className="text-sm text-gray-300 cursor-pointer">Piscine</label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="garden" />
                      <label htmlFor="garden" className="text-sm text-gray-300 cursor-pointer">Jardin</label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Results Area */}
          <main className="lg:w-3/4">
            <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
              <div>
                <h1 className="text-3xl font-bold text-white tracking-tight">
                  {listings.length} {listings.length > 1 ? 'biens trouvés' : 'bien trouvé'}
                </h1>
                <p className="text-gray-500">Découvrez notre sélection de propriétés d'exception.</p>
              </div>
              
              <div className="flex items-center gap-4 w-full md:w-auto">
                <div className="relative flex-grow md:w-64">
                  <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <Input placeholder="Rechercher..." className="pl-10 bg-gray-900 border-gray-800 text-white" />
                </div>
                <Select defaultValue="recent">
                  <SelectTrigger className="w-40 bg-gray-900 border-gray-800 text-white">
                    <SelectValue placeholder="Trier par" />
                  </SelectTrigger>
                  <SelectContent className="bg-black border-gray-800 text-white">
                    <SelectItem value="recent">Plus récent</SelectItem>
                    <SelectItem value="price-asc">Prix croissant</SelectItem>
                    <SelectItem value="price-desc">Prix décroissant</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {loading ? (
                Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="h-[500px] bg-gray-900/50 rounded-3xl animate-pulse" />
                ))
              ) : listings.length > 0 ? (
                listings.map((listing, index) => (
                  <ListingCard key={listing.id} listing={listing} index={index} />
                ))
              ) : (
                <div className="col-span-full py-20 text-center">
                  <div className="text-gray-500 mb-4">Aucun bien ne correspond à vos critères.</div>
                  <Button variant="outline" onClick={() => setSearchParams({})}>Voir tous les biens</Button>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Search;
