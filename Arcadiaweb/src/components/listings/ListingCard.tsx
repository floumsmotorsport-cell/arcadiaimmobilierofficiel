import React from 'react';
import { motion } from 'motion/react';
import { BedDouble, Bath, Square, MapPin, Heart, Star } from 'lucide-react';
import { Listing } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

interface ListingCardProps {
  listing: Listing;
  index?: number;
}

const ListingCard: React.FC<ListingCardProps> = ({ listing, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative bg-gray-900/50 border border-gray-800 rounded-3xl overflow-hidden hover:border-amber-500/50 transition-all duration-500"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <motion.img
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.8 }}
          src={listing.images[0]}
          alt={listing.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {listing.isPremium && (
            <Badge className="bg-amber-500 text-black font-bold border-none px-3 py-1">
              <Star size={12} className="mr-1 fill-black" /> PRESTIGE
            </Badge>
          )}
          {listing.isUrgent && (
            <Badge className="bg-red-500 text-white font-bold border-none px-3 py-1">
              URGENT
            </Badge>
          )}
          {listing.isExclusive && (
            <Badge className="bg-blue-600 text-white font-bold border-none px-3 py-1">
              EXCLUSIF
            </Badge>
          )}
          <Badge className="bg-black/40 backdrop-blur-md text-white border-none px-3 py-1">
            RENTABILITÉ: {(Math.random() * 5 + 3).toFixed(1)}%
          </Badge>
        </div>

        <Button 
          variant="ghost" 
          size="icon" 
          className="absolute top-4 right-4 bg-black/20 backdrop-blur-md text-white hover:text-red-500 rounded-full"
        >
          <Heart size={20} />
        </Button>

        <div className="absolute bottom-4 left-4">
          <div className="text-2xl font-bold text-white tracking-tight">
            {listing.price.toLocaleString('fr-FR')} €
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-2 text-amber-500 text-[10px] font-bold uppercase tracking-widest mb-2">
          <MapPin size={12} />
          {listing.location}
        </div>
        <h3 className="text-xl font-bold text-white mb-4 line-clamp-1 group-hover:text-amber-500 transition-colors">
          {listing.title}
        </h3>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-gray-400 text-xs">
              <BedDouble size={14} /> Chambres
            </div>
            <div className="text-white font-bold">{listing.bedrooms}</div>
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-gray-400 text-xs">
              <Bath size={14} /> Salles de bain
            </div>
            <div className="text-white font-bold">{listing.bathrooms}</div>
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-gray-400 text-xs">
              <Square size={14} /> Surface
            </div>
            <div className="text-white font-bold">{listing.surface} m²</div>
          </div>
        </div>

        <Link to={`/listing/${listing.id}`}>
          <Button className="w-full bg-white/5 hover:bg-amber-500 hover:text-black text-white border border-white/10 transition-all duration-300 rounded-xl">
            VOIR LE BIEN
          </Button>
        </Link>
      </div>
    </motion.div>
  );
};

export default ListingCard;
