import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Search from './pages/Search';
import ListingDetail from './pages/ListingDetail';
import Login from './pages/Login';
import Admin from './pages/Admin';
import { seedDatabase } from './lib/seed';
import React from 'react';

// For demo purposes, we can provide a way to seed the database
// In a real app, this would be handled by an admin or a migration script
const SeedButton = () => {
  const [seeding, setSeeding] = React.useState(false);
  
  const handleSeed = async () => {
    setSeeding(true);
    try {
      await seedDatabase();
      alert('Base de données initialisée avec 130 biens !');
    } catch (error) {
      console.error(error);
      alert('Erreur lors de l\'initialisation');
    } finally {
      setSeeding(false);
    }
  };

  return (
    <button 
      onClick={handleSeed}
      disabled={seeding}
      className="fixed bottom-4 right-4 z-[100] bg-amber-500 text-black px-4 py-2 rounded-full text-xs font-bold shadow-2xl hover:bg-amber-600 transition-all"
    >
      {seeding ? 'Initialisation...' : 'Initialiser Démo (130 biens)'}
    </button>
  );
};

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/listing/:id" element={<ListingDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/blog" element={<div className="pt-32 text-white text-center">Blog en cours de création...</div>} />
          <Route path="/contact" element={<div className="pt-32 text-white text-center">Contact en cours de création...</div>} />
        </Routes>
      </Layout>
      <SeedButton />
    </Router>
  );
}
