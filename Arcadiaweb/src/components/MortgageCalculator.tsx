import React from 'react';
import { Calculator } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';

const MortgageCalculator = ({ initialPrice = 1000000 }: { initialPrice?: number }) => {
  const [price, setPrice] = React.useState(initialPrice);
  const [deposit, setDeposit] = React.useState(200000);
  const [interest, setInterest] = React.useState(3.5);
  const [years, setYears] = React.useState(25);
  const [monthly, setMonthly] = React.useState<number | null>(null);

  const calculate = () => {
    const principal = price - deposit;
    const monthlyRate = interest / 100 / 12;
    const numberOfPayments = years * 12;
    
    if (monthlyRate === 0) {
      setMonthly(principal / numberOfPayments);
      return;
    }

    const x = Math.pow(1 + monthlyRate, numberOfPayments);
    const monthlyPayment = (principal * x * monthlyRate) / (x - 1);
    setMonthly(monthlyPayment);
  };

  React.useEffect(() => {
    calculate();
  }, [price, deposit, interest, years]);

  return (
    <div className="bg-amber-500/5 border border-amber-500/20 p-8 rounded-3xl">
      <h3 className="font-bold mb-6 flex items-center gap-2">
        <Calculator size={20} className="text-amber-500" /> Simulateur de prêt
      </h3>
      
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-gray-400">
            <span>Prix du bien</span>
            <span className="text-white">{price.toLocaleString()} €</span>
          </div>
          <Slider value={[price]} max={10000000} step={50000} onValueChange={(val) => setPrice(val[0])} />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-gray-400">
            <span>Apport</span>
            <span className="text-white">{deposit.toLocaleString()} €</span>
          </div>
          <Slider value={[deposit]} max={price} step={10000} onValueChange={(val) => setDeposit(val[0])} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-[10px] uppercase font-bold text-gray-400">Taux (%)</Label>
            <Input 
              type="number" 
              value={interest} 
              onChange={(e) => setInterest(Number(e.target.value))}
              className="bg-black/50 border-gray-800"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-[10px] uppercase font-bold text-gray-400">Durée (ans)</Label>
            <Input 
              type="number" 
              value={years} 
              onChange={(e) => setYears(Number(e.target.value))}
              className="bg-black/50 border-gray-800"
            />
          </div>
        </div>

        {monthly !== null && (
          <div className="mt-8 p-6 bg-amber-500 text-black rounded-2xl text-center">
            <div className="text-[10px] uppercase font-bold tracking-widest mb-1 opacity-70">Mensualité estimée</div>
            <div className="text-3xl font-black">
              {Math.round(monthly).toLocaleString()} €
            </div>
            <div className="text-[10px] mt-2 opacity-50 italic">* Hors assurance et frais de notaire</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MortgageCalculator;
