import React from 'react';
import Hero from '@/components/home/Hero';
import Stats from '@/components/home/Stats';
import FeaturedListings from '@/components/home/FeaturedListings';
import { motion } from 'motion/react';
import { Calculator, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <main className="bg-black overflow-hidden">
      <Hero />
      <Stats />
      
      {/* About Section */}
      <section className="py-32 bg-black relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden aspect-[4/5]">
                <img 
                  src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200" 
                  alt="Luxury Interior" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-amber-500/10 blur-3xl rounded-full" />
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-amber-500/10 blur-3xl rounded-full" />
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="absolute -bottom-6 -left-6 bg-black/80 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-2xl z-20"
              >
                <div className="text-4xl font-bold text-amber-500 mb-1">20+</div>
                <div className="text-gray-400 text-xs uppercase tracking-widest font-bold">Années d'expertise</div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-amber-500 font-bold tracking-[0.3em] uppercase text-xs mb-6 block">Pourquoi nous choisir ?</span>
              <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-8 leading-tight">
                L'excellence au service de <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">
                  votre patrimoine
                </span>
              </h2>
              <p className="text-gray-400 text-lg mb-10 leading-relaxed font-light">
                Arcadia Immobilier redéfinit les standards de l'immobilier de luxe. 
                Notre approche personnalisée et notre connaissance approfondie du marché 
                nous permettent de vous accompagner dans chaque étape de votre projet.
              </p>

              <div className="space-y-6 mb-12">
                {[
                  "Accompagnement sur mesure par des experts dédiés",
                  "Accès exclusif à des biens 'Off-Market'",
                  "Expertise juridique et fiscale pointue",
                  "Réseau international de partenaires de prestige"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 text-white">
                    <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-500">
                      <CheckCircle size={16} />
                    </div>
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <Link to="/agence">
                <Button className="bg-amber-500 hover:bg-amber-600 text-black font-bold px-10 py-7 rounded-xl text-lg">
                  DÉCOUVRIR L'AGENCE
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <FeaturedListings />

      {/* Estimation CTA */}
      <section className="py-32 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-amber-500 rounded-[3rem] p-12 md:p-20 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12"
          >
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-black text-black tracking-tighter mb-6 leading-tight">
                Vendez votre bien <br /> au meilleur prix.
              </h2>
              <p className="text-black/70 text-xl font-medium mb-10">
                Obtenez une estimation gratuite et précise de votre propriété en moins de 2 minutes grâce à notre IA experte.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button className="bg-black text-white hover:bg-gray-800 font-bold px-8 py-6 rounded-xl text-lg">
                  ESTIMER MON BIEN <Calculator className="ml-2" size={20} />
                </Button>
                <Button variant="outline" className="border-black text-black hover:bg-black hover:text-white font-bold px-8 py-6 rounded-xl text-lg">
                  CONTACTER UN AGENT
                </Button>
              </div>
            </div>
            
            <div className="relative z-10 hidden lg:block">
              <div className="w-80 h-80 bg-black/10 rounded-full flex items-center justify-center animate-pulse">
                <Calculator size={120} className="text-black" />
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Home;
