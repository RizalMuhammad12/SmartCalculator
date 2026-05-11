/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, 
  CreditCard, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight,
  TrendingUp,
  ShieldCheck,
  History,
  X
} from 'lucide-react';

type Plan = 'basic' | 'pro' | 'ultimate';

interface PlanDetails {
  name: string;
  price: string;
  features: string[];
  icon: typeof CreditCard;
  color: string;
}

const PLANS: Record<Plan, PlanDetails> = {
  basic: {
    name: 'Standard Result',
    price: '$0.99/calc',
    features: ['See the result', '2 decimal places', 'Ads included'],
    icon: CreditCard,
    color: 'bg-blue-500'
  },
  pro: {
    name: 'Precision Pro',
    price: '$4.99/mo',
    features: ['Unlimited calculations', 'Floating point precision', 'No ads', 'History (coming soon)'],
    icon: ShieldCheck,
    color: 'bg-purple-500'
  },
  ultimate: {
    name: 'Quantum Calculator',
    price: 'Your Soul',
    features: ['Instant results', 'Infinite precision', 'The meaning of life', 'Priority support'],
    icon: Sparkles,
    color: 'bg-amber-500'
  }
};

export default function App() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [showPaywall, setShowPaywall] = useState(false);
  const [isPaid, setIsPaid] = useState(false);
  const [calculatedValue, setCalculatedValue] = useState<number | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<Plan>('pro');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleNumber = (n: string) => {
    if (isPaid) setIsPaid(false); // Reset unlock state when new entry starts
    if (display === '0') {
      setDisplay(n);
    } else {
      setDisplay(display + n);
    }
  };

  const handleOperator = (op: string) => {
    if (op === '√') {
      setCalculatedValue(Math.sqrt(parseFloat(display)));
      setShowPaywall(true);
      return;
    }
    if (op === 'x²') {
      setCalculatedValue(Math.pow(parseFloat(display), 2));
      setShowPaywall(true);
      return;
    }
    if (op === '1/x') {
      setCalculatedValue(1 / parseFloat(display));
      setShowPaywall(true);
      return;
    }
    if (op === 'π') {
      setDisplay(Math.PI.toFixed(8));
      return;
    }
    setEquation(display + ' ' + op + ' ');
    setDisplay('0');
  };

  const handlePlusMinus = () => {
    setDisplay((prev) => (prev.startsWith('-') ? prev.slice(1) : '-' + prev));
  };

  const handlePercent = () => {
    setDisplay((prev) => (parseFloat(prev) / 100).toString());
  };

  const handleClear = () => {
    setDisplay('0');
    setEquation('');
    setCalculatedValue(null);
    setIsPaid(false);
  };

  const calculate = () => {
    if (!equation) return;
    try {
      const fullExpr = equation + display;
      // Use eval safely for a simple joke calculator
      // eslint-disable-next-line no-eval
      const result = eval(fullExpr);
      setCalculatedValue(result);
      setShowPaywall(true);
    } catch (e) {
      setDisplay('Error');
    }
  };

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setShowPaywall(false);
      setIsPaid(true);
      if (calculatedValue !== null) {
        setDisplay(calculatedValue.toString());
        setEquation('');
      }
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center p-4 font-sans selection:bg-purple-500/30">
      <div className="w-full max-w-md relative">
        {/* Subtle Background Glow */}
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between mb-6 px-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
              <TrendingUp size={18} className="text-white" />
            </div>
            <h1 className="font-bold text-xl tracking-tight text-white/90">SmartCalculator <span className="text-[10px] uppercase bg-white/10 px-1.5 py-0.5 rounded ml-1 text-white/60">Premium</span></h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="text-white/40 hover:text-white transition-colors">
              <History size={20} />
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-800 to-gray-700 flex items-center justify-center border border-white/10">
              <span className="text-[10px] font-bold">JD</span>
            </div>
          </div>
        </div>

        {/* Calculator Body */}
        <div className="bg-[#141414] border border-white/5 rounded-3xl overflow-hidden shadow-2xl relative">
          
          {/* Display Area */}
          <div className="p-8 text-right flex flex-col justify-end min-h-[160px] relative">
            <div className="text-white/30 text-sm font-mono mb-1 h-5 overflow-hidden">
              {equation}
            </div>
            <div className="text-6xl font-light tracking-tight truncate">
              {isPaid ? (
                <motion.span 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-emerald-400 font-medium"
                >
                  {display}
                </motion.span>
              ) : (
                display
              )}
            </div>

            {/* Unlocked Badge */}
            <AnimatePresence>
              {isPaid && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute bottom-4 left-8 flex items-center gap-1.5 text-emerald-400/80 text-[10px] font-bold uppercase tracking-widest border border-emerald-400/20 bg-emerald-400/5 px-2 py-1 rounded-full"
                >
                  <UnlockBadge />
                  Premium Result
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Keypad */}
          <div className="grid grid-cols-4 gap-px bg-white/5 border-t border-white/5 p-4">
            {/* Scientific Row (Premium Feel) */}
            <CalcButton label="√" onClick={() => handleOperator('√')} variant="scientific" />
            <CalcButton label="x²" onClick={() => handleOperator('x²')} variant="scientific" />
            <CalcButton label="π" onClick={() => handleOperator('π')} variant="scientific" />
            <CalcButton label="1/x" onClick={() => handleOperator('1/x')} variant="scientific" />

            {/* Row 1 */}
            <CalcButton label="AC" onClick={handleClear} variant="utility" />
            <CalcButton label="+/-" onClick={handlePlusMinus} variant="utility" />
            <CalcButton label="%" onClick={handlePercent} variant="utility" />
            <CalcButton label="÷" onClick={() => handleOperator('/')} variant="operator" />

            {/* Row 2 */}
            <CalcButton label="7" onClick={() => handleNumber('7')} />
            <CalcButton label="8" onClick={() => handleNumber('8')} />
            <CalcButton label="9" onClick={() => handleNumber('9')} />
            <CalcButton label="×" onClick={() => handleOperator('*')} variant="operator" />

            {/* Row 3 */}
            <CalcButton label="4" onClick={() => handleNumber('4')} />
            <CalcButton label="5" onClick={() => handleNumber('5')} />
            <CalcButton label="6" onClick={() => handleNumber('6')} />
            <CalcButton label="-" onClick={() => handleOperator('-')} variant="operator" />

            {/* Row 4 */}
            <CalcButton label="1" onClick={() => handleNumber('1')} />
            <CalcButton label="2" onClick={() => handleNumber('2')} />
            <CalcButton label="3" onClick={() => handleNumber('3')} />
            <CalcButton label="+" onClick={() => handleOperator('+')} variant="operator" />

            {/* Row 5 */}
            <CalcButton label="0" onClick={() => handleNumber('0')} className="col-span-2" />
            <CalcButton label="." onClick={() => handleNumber('.')} />
            <CalcButton label="=" onClick={calculate} variant="equals" />
          </div>
        </div>

        {/* Joke Disclaimer */}
        <div className="mt-6 flex items-center justify-center gap-2 text-white/20 text-xs text-center px-4">
          <AlertCircle size={14} />
          <p>By using this calculator, you agree to pay for every decimal digit.</p>
        </div>

        {/* Global Footer */}
        <div className="mt-auto pt-12 pb-4 text-center">
          <p className="text-white/10 text-[10px] uppercase tracking-[0.2em]">Designed by ruzengg Enterprise</p>
        </div>

        {/* Paywall Overlay */}
        <AnimatePresence>
          {showPaywall && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div 
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                onClick={() => setShowPaywall(false)}
              />
              <motion.div 
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                className="w-full max-w-sm bg-[#1a1a1a] border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative z-10"
              >
                <div className="p-6">
                  {/* Close button */}
                  <button 
                    onClick={() => setShowPaywall(false)}
                    className="absolute top-4 right-4 p-1 rounded-full hover:bg-white/10 text-white/40 hover:text-white transition-colors"
                  >
                    <X size={20} />
                  </button>

                  <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-amber-500/10 text-amber-500 mb-4">
                      <Lock size={24} />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Calculation Locked</h2>
                    <p className="text-white/50 text-sm">You've reached the limit of free logic. Unlock this result to continue your mathematical journey.</p>
                  </div>

                  {/* Plans */}
                  <div className="space-y-3 mb-6">
                    {(Object.keys(PLANS) as Plan[]).map((p) => (
                      <button
                        key={p}
                        onClick={() => setSelectedPlan(p)}
                        className={`w-full text-left p-4 rounded-2xl border transition-all ${
                          selectedPlan === p 
                            ? 'bg-white/5 border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.15)]' 
                            : 'bg-white/0 border-white/5 hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-xs font-bold uppercase tracking-wider ${
                            selectedPlan === p ? 'text-purple-400' : 'text-white/40'
                          }`}>
                            {PLANS[p].name}
                          </span>
                          <span className="font-mono text-sm">{PLANS[p].price}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 size={12} className={selectedPlan === p ? 'text-purple-500' : 'text-white/10'} />
                          <span className="text-[10px] text-white/50">{PLANS[p].features[0]}</span>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Payment Button */}
                  <button
                    onClick={handlePayment}
                    disabled={isProcessing}
                    className="w-full bg-white text-black font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
                  >
                    {isProcessing ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                        Processing...
                      </div>
                    ) : (
                      <>
                        Confirm {PLANS[selectedPlan].name === 'Quantum Calculator' ? 'Soul Transfer' : 'Payment'}
                        <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>

                  <div className="mt-4 flex items-center justify-center gap-4 text-white/20 text-[10px] uppercase font-bold tracking-widest">
                    <span className="flex items-center gap-1"><ShieldCheck size={12} /> Encrypted</span>
                    <span className="flex items-center gap-1"><CreditCard size={12} /> Visa/Master</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function CalcButton({ 
  label, 
  onClick, 
  variant = 'number',
  className = ''
}: { 
  label: string, 
  onClick: () => void, 
  variant?: 'number' | 'operator' | 'utility' | 'equals' | 'scientific',
  className?: string
}) {
  const styles = {
    number: 'bg-transparent text-white hover:bg-white/5',
    operator: 'bg-white/5 text-purple-400 hover:bg-purple-500/10 font-bold',
    utility: 'bg-transparent text-white/40 hover:text-white hover:bg-white/5',
    equals: 'bg-purple-600 text-white hover:bg-purple-500 shadow-lg shadow-purple-900/20',
    scientific: 'bg-white/[0.02] text-blue-400 hover:bg-blue-400/10 text-sm italic'
  };

  return (
    <button
      onClick={onClick}
      className={`h-16 flex items-center justify-center text-xl transition-all active:scale-95 ${styles[variant]} ${className}`}
    >
      {label}
    </button>
  );
}

function UnlockBadge() {
  return (
    <motion.div
      animate={{ 
        scale: [1, 1.2, 1],
        rotate: [0, 10, -10, 0]
      }}
      transition={{ 
        duration: 2, 
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      <Sparkles size={10} />
    </motion.div>
  );
}

