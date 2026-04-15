import React from 'react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const ChatAssistant = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<{ role: 'user' | 'assistant', content: string }[]>([
    { role: 'assistant', content: "Bonjour ! Je suis l'assistant virtuel d'Arcadia Immobilier. Comment puis-je vous aider dans votre projet immobilier aujourd'hui ?" }
  ]);
  const [input, setInput] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMessage,
        config: {
          systemInstruction: "Tu es l'assistant virtuel expert d'Arcadia Immobilier, une agence de luxe française. Tu aides les clients à trouver des biens, comprendre le marché, et réponds à leurs questions sur l'achat, la vente ou la location. Sois professionnel, élégant et serviable. Réponds toujours en français."
        }
      });

      const assistantMessage = response.text || "Désolé, je rencontre une petite difficulté technique. Pouvez-vous reformuler ?";
      setMessages(prev => [...prev, { role: 'assistant', content: assistantMessage }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: "Une erreur est survenue. Veuillez réessayer plus tard." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-20 right-6 z-[100] w-14 h-14 rounded-full bg-amber-500 text-black shadow-2xl hover:scale-110 transition-transform"
      >
        <MessageSquare size={24} />
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-24 right-6 z-[101] w-full max-w-[400px]"
          >
            <Card className="bg-gray-900 border-gray-800 shadow-2xl overflow-hidden rounded-3xl">
              <CardHeader className="bg-amber-500 text-black p-4 flex flex-row items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bot size={20} />
                  <CardTitle className="text-sm font-bold uppercase tracking-widest">Assistant Arcadia</CardTitle>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="text-black hover:bg-black/10">
                  <X size={20} />
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                <div 
                  ref={scrollRef}
                  className="h-[400px] overflow-y-auto p-4 space-y-4 scrollbar-hide"
                >
                  {messages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                        msg.role === 'user' 
                          ? 'bg-amber-500 text-black rounded-tr-none' 
                          : 'bg-gray-800 text-white rounded-tl-none'
                      }`}>
                        {msg.content}
                      </div>
                    </div>
                  ))}
                  {loading && (
                    <div className="flex justify-start">
                      <div className="bg-gray-800 text-white p-3 rounded-2xl rounded-tl-none animate-pulse">
                        En train d'écrire...
                      </div>
                    </div>
                  )}
                </div>
                <div className="p-4 bg-black/50 border-t border-gray-800 flex gap-2">
                  <Input 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Posez votre question..."
                    className="bg-gray-800 border-none text-white focus-visible:ring-amber-500"
                  />
                  <Button onClick={handleSend} className="bg-amber-500 text-black hover:bg-amber-600">
                    <Send size={18} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatAssistant;
