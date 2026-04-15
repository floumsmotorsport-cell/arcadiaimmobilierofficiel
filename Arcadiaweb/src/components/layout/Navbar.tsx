import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Home, Search, Heart, User, Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const location = useLocation();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Achat', path: '/search?status=sale' },
    { name: 'Location', path: '/search?status=rent' },
    { name: 'Luxe', path: '/search?premium=true' },
    { name: 'Investissement', path: '/search?status=investment' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  const isHome = location.pathname === '/';

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || !isHome ? 'bg-black/90 backdrop-blur-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center">
            <Home className="text-black" size={24} />
          </div>
          <span className="text-2xl font-bold tracking-tighter text-white">
            ARCADIA <span className="text-amber-500">IMMOBILIER</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-sm font-medium text-gray-300 hover:text-amber-500 transition-colors uppercase tracking-widest"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <Button variant="ghost" size="icon" className="text-white hover:text-amber-500">
            <Search size={20} />
          </Button>
          <Button variant="ghost" size="icon" className="text-white hover:text-amber-500">
            <Heart size={20} />
          </Button>
          <Link to="/login">
            <Button variant="outline" className="border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black">
              <User size={18} className="mr-2" /> Connexion
            </Button>
          </Link>
        </div>

        <div className="lg:hidden flex items-center gap-4">
          <Sheet>
            <SheetTrigger>
              <Button variant="ghost" size="icon" className="text-white">
                <Menu size={24} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-black border-gray-800 text-white">
              <div className="flex flex-col gap-6 mt-12">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className="text-xl font-medium hover:text-amber-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
                <hr className="border-gray-800" />
                <Button className="bg-amber-500 text-black hover:bg-amber-600">
                  <User size={18} className="mr-2" /> Mon Compte
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
