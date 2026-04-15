import React from 'react';
import { motion } from 'motion/react';
import { DollarSign, Euro, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const CurrencyConverter = () => {
  const [amount, setAmount] = React.useState<number>(1000000);
  const [from, setFrom] = React.useState('EUR');
  const [to, setTo] = React.useState('USD');
  const [result, setResult] = React.useState<number | null>(null);

  const rates: Record<string, number> = {
    'EUR': 1,
    'USD': 1.08,
    'GBP': 0.85,
    'CHF': 0.97,
    'AED': 3.97
  };

  const handleConvert = () => {
    const baseAmount = amount / rates[from];
    const converted = baseAmount * rates[to];
    setResult(converted);
  };

  return (
    <div className="bg-gray-900/50 border border-gray-800 p-6 rounded-3xl">
      <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
        <RefreshCw size={20} className="text-amber-500" /> Convertisseur
      </h3>
      <div className="space-y-4">
        <Input 
          type="number" 
          value={amount} 
          onChange={(e) => setAmount(Number(e.target.value))}
          className="bg-black/50 border-gray-800"
        />
        <div className="grid grid-cols-2 gap-2">
          <Select value={from} onValueChange={setFrom}>
            <SelectTrigger className="bg-black/50 border-gray-800">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-black border-gray-800 text-white">
              {Object.keys(rates).map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={to} onValueChange={setTo}>
            <SelectTrigger className="bg-black/50 border-gray-800">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-black border-gray-800 text-white">
              {Object.keys(rates).map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <Button onClick={handleConvert} className="w-full bg-amber-500 text-black font-bold">
          CONVERTIR
        </Button>
        {result !== null && (
          <div className="mt-4 p-4 bg-amber-500/10 rounded-xl text-center">
            <div className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">Résultat</div>
            <div className="text-xl font-bold text-amber-500">
              {result.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {to}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CurrencyConverter;
