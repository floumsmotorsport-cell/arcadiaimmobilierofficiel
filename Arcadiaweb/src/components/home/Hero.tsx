import React from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, Euro, Home as HomeIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Parallax effect */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1920" 
          alt="Luxury Home" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="inline-block px-4 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-500 text-sm font-bold tracking-widest uppercase mb-6"
          >
            L'excellence immobilière
          </motion.span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 tracking-tighter leading-tight">
            Arcadia Immobilier, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-500 to-amber-200">
              l’excellence immobilière
            </span>
          </h1>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Découvrez une sélection exclusive de biens d'exception dans les plus beaux quartiers. 
            Votre futur commence ici, avec Arcadia.
          </p>

          {/* Search Bar */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="bg-white/10 backdrop-blur-xl p-2 rounded-2xl border border-white/20 shadow-2xl max-w-5xl mx-auto"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
              <div className="relative flex items-center px-4 py-3 bg-white/5 rounded-xl border border-white/10">
                <MapPin className="text-amber-500 mr-3" size={20} />
                <Input 
                  placeholder="Ville ou quartier" 
                  className="bg-transparent border-none text-white placeholder:text-gray-400 focus-visible:ring-0 h-auto p-0"
                />
              </div>
              
              <div className="relative flex items-center px-4 py-3 bg-white/5 rounded-xl border border-white/10">
                <HomeIcon className="text-amber-500 mr-3" size={20} />
                <Select>
                  <SelectTrigger className="bg-transparent border-none text-white focus:ring-0 h-auto p-0">
                    <SelectValue placeholder="Type de bien" />
                  </SelectTrigger>
                  <SelectContent className="bg-black/90 text-white border-gray-800">
                    <SelectItem value="house">Maison</SelectItem>
                    <SelectItem value="apartment">Appartement</SelectItem>
                    <SelectItem value="villa">Villa</SelectItem>
                    <SelectItem value="office">Bureaux</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="relative flex items-center px-4 py-3 bg-white/5 rounded-xl border border-white/10">
                <Euro className="text-amber-500 mr-3" size={20} />
                <Select>
                  <SelectTrigger className="bg-transparent border-none text-white focus:ring-0 h-auto p-0">
                    <SelectValue placeholder="Budget max" />
                  </SelectTrigger>
                  <SelectContent className="bg-black/90 text-white border-gray-800">
                    <SelectItem value="500k">Jusqu'à 500k€</SelectItem>
                    <SelectItem value="1m">Jusqu'à 1M€</SelectItem>
                    <SelectItem value="5m">Jusqu'à 5M€</SelectItem>
                    <SelectItem value="unlimited">Illimité</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button className="bg-amber-500 hover:bg-amber-600 text-black font-bold h-full py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02]">
                <Search className="mr-2" size={20} /> RECHERCHER
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Découvrir</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-amber-500 to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
