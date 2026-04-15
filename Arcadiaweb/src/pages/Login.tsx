import React from 'react';
import { auth, db } from '@/firebase';
import { GoogleAuthProvider, signInWithPopup, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { motion } from 'motion/react';
import { Home, LogIn } from 'lucide-react';
import { toast } from 'sonner';

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = React.useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // Check if user exists in Firestore
      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        // Create new user
        await setDoc(userRef, {
          uid: user.uid,
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
          favorites: [],
          role: 'client' // Default role
        });
      }

      toast.success(`Bienvenue, ${user.displayName} !`);
      navigate('/');
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Erreur lors de la connexion.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-gray-900/50 border border-gray-800 p-12 rounded-[3rem] text-center"
      >
        <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-8">
          <Home className="text-black" size={32} />
        </div>
        <h1 className="text-3xl font-bold text-white mb-4 tracking-tight">Espace Arcadia</h1>
        <p className="text-gray-400 mb-12 font-light">
          Connectez-vous pour accéder à vos favoris, vos alertes et vos documents.
        </p>

        <Button 
          onClick={handleGoogleLogin} 
          disabled={loading}
          className="w-full bg-white text-black hover:bg-gray-200 font-bold py-7 rounded-2xl flex items-center justify-center gap-3 text-lg transition-all"
        >
          <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
          {loading ? 'Connexion...' : 'Continuer avec Google'}
        </Button>

        <p className="mt-8 text-xs text-gray-500">
          En continuant, vous acceptez nos conditions d'utilisation et notre politique de confidentialité.
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
