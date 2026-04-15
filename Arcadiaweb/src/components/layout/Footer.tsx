import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t border-gray-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center">
                <Home className="text-black" size={24} />
              </div>
              <span className="text-2xl font-bold tracking-tighter">
                ARCADIA <span className="text-amber-500">IMMOBILIER</span>
              </span>
            </Link>
            <p className="text-gray-400 leading-relaxed">
              L'excellence immobilière au service de vos projets les plus ambitieux. 
              Achat, vente, location et gestion de biens d'exception.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center hover:bg-amber-500 hover:text-black transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center hover:bg-amber-500 hover:text-black transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center hover:bg-amber-500 hover:text-black transition-all">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center hover:bg-amber-500 hover:text-black transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-amber-500">Navigation</h4>
            <ul className="space-y-4">
              <li><Link to="/search?status=sale" className="text-gray-400 hover:text-white transition-colors">Acheter un bien</Link></li>
              <li><Link to="/search?status=rent" className="text-gray-400 hover:text-white transition-colors">Louer un bien</Link></li>
              <li><Link to="/search?premium=true" className="text-gray-400 hover:text-white transition-colors">Biens de prestige</Link></li>
              <li><Link to="/vendre" className="text-gray-400 hover:text-white transition-colors">Estimer mon bien</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-white transition-colors">Actualités</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-amber-500">Services</h4>
            <ul className="space-y-4">
              <li><Link to="/gestion" className="text-gray-400 hover:text-white transition-colors">Gestion locative</Link></li>
              <li><Link to="/investissement" className="text-gray-400 hover:text-white transition-colors">Conseil investissement</Link></li>
              <li><Link to="/financement" className="text-gray-400 hover:text-white transition-colors">Financement</Link></li>
              <li><Link to="/conciergerie" className="text-gray-400 hover:text-white transition-colors">Conciergerie</Link></li>
              <li><Link to="/juridique" className="text-gray-400 hover:text-white transition-colors">Accompagnement juridique</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-amber-500">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin size={20} className="text-amber-500 shrink-0" />
                <span>127 Avenue des Champs-Élysées, 75008 Paris</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone size={20} className="text-amber-500 shrink-0" />
                <span>+33 (0)1 23 45 67 89</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail size={20} className="text-amber-500 shrink-0" />
                <span>contact@arcadia-immobilier.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2024 Arcadia Immobilier. Tous droits réservés.</p>
          <div className="flex gap-6">
            <Link to="/mentions-legales" className="hover:text-white transition-colors">Mentions Légales</Link>
            <Link to="/confidentialite" className="hover:text-white transition-colors">Confidentialité</Link>
            <Link to="/cookies" className="hover:text-white transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
