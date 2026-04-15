import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc, collection, query, limit, getDocs, where } from 'firebase/firestore';
import { db } from '@/firebase';
import { Listing, Agent } from '@/types';
import { motion } from 'motion/react';
import { 
  BedDouble, Bath, Square, MapPin, Heart, Share2, 
  Download, Calculator, Calendar, Phone, Mail, 
  ChevronLeft, ChevronRight, Star, CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import CurrencyConverter from '@/components/CurrencyConverter';
import MortgageCalculator from '@/components/MortgageCalculator';

const ListingDetail = () => {
  const { id } = useParams();
  const [listing, setListing] = React.useState<Listing | null>(null);
  const [agent, setAgent] = React.useState<Agent | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [activeImage, setActiveImage] = React.useState(0);

  React.useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      try {
        const docRef = doc(db, 'listings', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = { id: docSnap.id, ...docSnap.data() } as Listing;
          setListing(data);
          
          // Fetch agent
          const agentRef = doc(db, 'agents', data.agentId);
          const agentSnap = await getDoc(agentRef);
          if (agentSnap.exists()) {
            setAgent({ id: agentSnap.id, ...agentSnap.data() } as Agent);
          }
        }
      } catch (error) {
        console.error("Error fetching listing:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return <div className="pt-32 min-h-screen bg-black flex items-center justify-center text-white">Chargement...</div>;
  }

  if (!listing) {
    return <div className="pt-32 min-h-screen bg-black flex items-center justify-center text-white">Bien introuvable.</div>;
  }

  return (
    <div className="pt-24 pb-20 bg-black min-h-screen text-white">
      {/* Gallery Section */}
      <section className="container mx-auto px-6 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[600px]">
          <div className="lg:col-span-2 relative rounded-3xl overflow-hidden group">
            <img 
              src={listing.images[activeImage]} 
              alt={listing.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            
            <div className="absolute top-6 left-6 flex gap-2">
              {listing.isPremium && (
                <Badge className="bg-amber-500 text-black font-bold px-4 py-2">PRESTIGE</Badge>
              )}
              <Badge className="bg-white/20 backdrop-blur-md text-white border-none px-4 py-2">
                {listing.status === 'sale' ? 'À VENDRE' : listing.status === 'rent' ? 'À LOUER' : 'INVESTISSEMENT'}
              </Badge>
            </div>

            <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
              <div>
                <h1 className="text-4xl font-bold mb-2 tracking-tight">{listing.title}</h1>
                <div className="flex items-center gap-2 text-amber-500 font-medium">
                  <MapPin size={18} /> {listing.address}
                </div>
              </div>
              <div className="text-4xl font-black text-white">
                {listing.price.toLocaleString()} €
              </div>
            </div>
          </div>

          <div className="hidden lg:grid grid-rows-2 gap-4">
            {listing.images.slice(1, 3).map((img, i) => (
              <div 
                key={i} 
                className="relative rounded-3xl overflow-hidden cursor-pointer group"
                onClick={() => setActiveImage(i + 1)}
              >
                <img 
                  src={img} 
                  alt={`${listing.title} ${i + 2}`} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Key Features */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-gray-900/30 border border-gray-800 p-8 rounded-3xl">
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                  <Square size={24} />
                </div>
                <span className="text-gray-400 text-xs uppercase font-bold tracking-widest">Surface</span>
                <span className="text-xl font-bold">{listing.surface} m²</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                  <BedDouble size={24} />
                </div>
                <span className="text-gray-400 text-xs uppercase font-bold tracking-widest">Chambres</span>
                <span className="text-xl font-bold">{listing.bedrooms}</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                  <Bath size={24} />
                </div>
                <span className="text-gray-400 text-xs uppercase font-bold tracking-widest">Salles de bain</span>
                <span className="text-xl font-bold">{listing.bathrooms}</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                  <Star size={24} />
                </div>
                <span className="text-gray-400 text-xs uppercase font-bold tracking-widest">Pièces</span>
                <span className="text-xl font-bold">{listing.rooms}</span>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold border-l-4 border-amber-500 pl-4">Description du bien</h2>
              <p className="text-gray-400 leading-relaxed text-lg font-light">
                {listing.description}
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold border-l-4 border-amber-500 pl-4">Prestations & Équipements</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {listing.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 bg-gray-900/50 p-4 rounded-xl border border-gray-800">
                    <CheckCircle2 size={18} className="text-amber-500" />
                    <span className="text-gray-300 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold border-l-4 border-amber-500 pl-4">Localisation</h2>
              <div className="h-[400px] bg-gray-900 rounded-3xl overflow-hidden relative">
                <div className="absolute inset-0 flex items-center justify-center text-gray-500 flex-col gap-4">
                  <MapPin size={48} />
                  <p>Carte interactive (OpenStreetMap)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Actions */}
          <aside className="space-y-8">
            {/* Contact Form */}
            <div className="bg-gray-900/50 border border-gray-800 p-8 rounded-3xl sticky top-32">
              <div className="flex items-center gap-4 mb-8">
                <img src={agent?.photo} alt={agent?.name} className="w-16 h-16 rounded-full object-cover border-2 border-amber-500" />
                <div>
                  <h3 className="font-bold text-lg">{agent?.name}</h3>
                  <p className="text-amber-500 text-xs font-bold uppercase tracking-widest">Agent Expert</p>
                </div>
              </div>

              <div className="space-y-4">
                <Input placeholder="Votre nom" className="bg-black/50 border-gray-800" />
                <Input placeholder="Email" type="email" className="bg-black/50 border-gray-800" />
                <Input placeholder="Téléphone" className="bg-black/50 border-gray-800" />
                <Textarea placeholder="Je souhaite plus d'informations sur ce bien..." className="bg-black/50 border-gray-800 h-32" />
                <Button className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-6 rounded-xl">
                  DEMANDER UNE VISITE
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <Button variant="outline" className="border-gray-800 hover:bg-white/5">
                  <Phone size={18} className="mr-2" /> Appeler
                </Button>
                <Button variant="outline" className="border-gray-800 hover:bg-white/5">
                  <Mail size={18} className="mr-2" /> Email
                </Button>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-800 flex justify-between">
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                  <Heart size={18} className="mr-2" /> Favoris
                </Button>
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                  <Share2 size={18} className="mr-2" /> Partager
                </Button>
              </div>
            </div>

            <MortgageCalculator initialPrice={listing.price} />

            <CurrencyConverter />
          </aside>
        </div>
      </section>
    </div>
  );
};

export default ListingDetail;
