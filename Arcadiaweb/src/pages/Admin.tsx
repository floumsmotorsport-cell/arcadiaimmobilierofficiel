import React from 'react';
import { db, auth } from '@/firebase';
import { collection, query, getDocs, doc, deleteDoc, updateDoc, addDoc } from 'firebase/firestore';
import { Listing, Agent, Lead } from '@/types';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, Building2, Users, MessageSquare, 
  Settings, Plus, Edit, Trash2, TrendingUp, 
  Eye, DollarSign, CheckCircle, Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

const Admin = () => {
  const [listings, setListings] = React.useState<Listing[]>([]);
  const [leads, setLeads] = React.useState<Lead[]>([]);
  const [loading, setLoading] = React.useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const listingsSnap = await getDocs(collection(db, 'listings'));
      setListings(listingsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Listing)));

      const leadsSnap = await getDocs(collection(db, 'leads'));
      setLeads(leadsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Lead)));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  const handleDeleteListing = async (id: string) => {
    if (!confirm('Supprimer ce bien ?')) return;
    try {
      await deleteDoc(doc(db, 'listings', id));
      setListings(prev => prev.filter(l => l.id !== id));
      toast.success('Bien supprimé');
    } catch (error) {
      toast.error('Erreur lors de la suppression');
    }
  };

  return (
    <div className="pt-32 pb-20 bg-black min-h-screen text-white">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Panneau Administrateur</h1>
            <p className="text-gray-500">Gestion globale de la plateforme Arcadia.</p>
          </div>
          <Button className="bg-amber-500 text-black font-bold px-6 py-6 rounded-xl">
            <Plus size={20} className="mr-2" /> AJOUTER UN BIEN
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="bg-gray-900 border-gray-800 text-white">
            <CardContent className="pt-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 text-xs uppercase font-bold tracking-widest mb-1">Revenus</p>
                  <h3 className="text-3xl font-bold">1.2M €</h3>
                </div>
                <div className="p-3 bg-green-500/10 text-green-500 rounded-xl">
                  <DollarSign size={24} />
                </div>
              </div>
              <div className="mt-4 text-xs text-green-500 flex items-center gap-1">
                <TrendingUp size={14} /> +12% ce mois
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800 text-white">
            <CardContent className="pt-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 text-xs uppercase font-bold tracking-widest mb-1">Biens Actifs</p>
                  <h3 className="text-3xl font-bold">{listings.length}</h3>
                </div>
                <div className="p-3 bg-amber-500/10 text-amber-500 rounded-xl">
                  <Building2 size={24} />
                </div>
              </div>
              <div className="mt-4 text-xs text-amber-500 flex items-center gap-1">
                <CheckCircle size={14} /> 100% en ligne
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800 text-white">
            <CardContent className="pt-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 text-xs uppercase font-bold tracking-widest mb-1">Nouveaux Leads</p>
                  <h3 className="text-3xl font-bold">{leads.length}</h3>
                </div>
                <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl">
                  <MessageSquare size={24} />
                </div>
              </div>
              <div className="mt-4 text-xs text-blue-500 flex items-center gap-1">
                <Clock size={14} /> 5 en attente
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800 text-white">
            <CardContent className="pt-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 text-xs uppercase font-bold tracking-widest mb-1">Visites Site</p>
                  <h3 className="text-3xl font-bold">45.2K</h3>
                </div>
                <div className="p-3 bg-purple-500/10 text-purple-500 rounded-xl">
                  <Eye size={24} />
                </div>
              </div>
              <div className="mt-4 text-xs text-purple-500 flex items-center gap-1">
                <TrendingUp size={14} /> +24% vs hier
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="listings" className="space-y-8">
          <TabsList className="bg-gray-900 border-gray-800 p-1 rounded-xl">
            <TabsTrigger value="listings" className="data-[state=active]:bg-amber-500 data-[state=active]:text-black rounded-lg px-8 py-3">
              <Building2 size={18} className="mr-2" /> Biens
            </TabsTrigger>
            <TabsTrigger value="leads" className="data-[state=active]:bg-amber-500 data-[state=active]:text-black rounded-lg px-8 py-3">
              <MessageSquare size={18} className="mr-2" /> Leads
            </TabsTrigger>
            <TabsTrigger value="users" className="data-[state=active]:bg-amber-500 data-[state=active]:text-black rounded-lg px-8 py-3">
              <Users size={18} className="mr-2" /> Utilisateurs
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-amber-500 data-[state=active]:text-black rounded-lg px-8 py-3">
              <Settings size={18} className="mr-2" /> Paramètres
            </TabsTrigger>
          </TabsList>

          <TabsContent value="listings">
            <div className="bg-gray-900/50 border border-gray-800 rounded-3xl overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-black/50 border-b border-gray-800">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Bien</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Prix</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Statut</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {listings.map((listing) => (
                    <tr key={listing.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <img src={listing.images[0]} className="w-12 h-12 rounded-lg object-cover" />
                          <div>
                            <div className="font-bold">{listing.title}</div>
                            <div className="text-xs text-gray-500">{listing.location}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-bold">{listing.price.toLocaleString()} €</td>
                      <td className="px-6 py-4">
                        <Badge variant={listing.status === 'sale' ? 'default' : 'outline'} className="bg-amber-500/10 text-amber-500 border-amber-500/20">
                          {listing.status.toUpperCase()}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <Button variant="ghost" size="icon" className="hover:text-amber-500"><Edit size={18} /></Button>
                          <Button variant="ghost" size="icon" className="hover:text-red-500" onClick={() => handleDeleteListing(listing.id)}><Trash2 size={18} /></Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          <TabsContent value="leads">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {leads.map((lead) => (
                <Card key={lead.id} className="bg-gray-900 border-gray-800 text-white">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{lead.name}</CardTitle>
                      <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20">{lead.type.toUpperCase()}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">{lead.message}</p>
                    <div className="text-xs text-gray-500 flex flex-col gap-1">
                      <div>Email: {lead.email}</div>
                      <div>Tél: {lead.phone}</div>
                      <div className="mt-2 text-amber-500 font-bold">{new Date(lead.createdAt).toLocaleDateString()}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Admin;
