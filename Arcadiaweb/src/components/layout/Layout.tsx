import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { Toaster } from '@/components/ui/sonner';
import ChatAssistant from '../ChatAssistant';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-black flex flex-col">
      <Navbar />
      <div className="flex-grow">
        {children}
      </div>
      <ChatAssistant />
      <Footer />
      <Toaster position="top-center" expand={true} richColors />
    </div>
  );
};

export default Layout;
