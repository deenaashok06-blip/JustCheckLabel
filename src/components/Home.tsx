/**
 * Copyright (c) 2026 Deena Ashok. All Rights Reserved.
 */
import { useState, useRef } from 'react';
import { Camera, Upload, Edit3, ShieldCheck, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Logo from './Logo';

interface HomeProps {
  onStartScan: (category: string) => void;
  onShowDisclaimer: () => void;
  onUpload: (category: string, base64Image: string) => void;
  onManualEntry?: (category: string) => void;
  onOpenInteractionChecker?: () => void;
}

const categories = [
  { id: 'Auto', name: 'Auto', icon: '✨' },
  { id: 'Food', name: 'Food', icon: '🍎' },
  { id: 'Cosmetic', name: 'Cosmetic', icon: '💄' },
  { id: 'Medicine', name: 'Medicine', icon: '💊' }
];

export default function Home({ 
  onStartScan, 
  onShowDisclaimer, 
  onUpload, 
  onManualEntry, 
  onOpenInteractionChecker 
}: HomeProps) {
  const [category, setCategory] = useState('Auto');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        onUpload(category, base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="h-full flex flex-col bg-white p-6">
      <header className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2.5">
          <Logo variant="icon" className="w-8 h-8" />
          <span className="font-black text-2xl tracking-tight">
            <span className="text-slate-900">Just</span>
            <span className="text-brand">Check</span>
          </span>
        </div>
        <div className="flex items-center gap-1 bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded-full text-[9px] font-bold text-emerald-800">
          <ShieldCheck className="w-3 h-3 text-emerald-600" />
          <span>DPDP Act (2023)</span>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center gap-8">
        <div className="flex flex-col items-center gap-4">
          <Button
            onClick={() => onStartScan(category)}
            className="w-44 h-44 rounded-full bg-brand hover:bg-brand-dark flex flex-col items-center justify-center gap-3 shadow-2xl shadow-brand/30 transition-all active:scale-95 border-8 border-brand-light cursor-pointer"
          >
            <Camera className="w-14 h-14 text-white" />
            <span className="text-white font-bold text-base">Tap to Scan</span>
          </Button>
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            className="hidden" 
          />

          <div className="flex items-center gap-3 text-xs font-semibold flex-wrap justify-center">
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-1.5 text-brand hover:underline cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              Upload Photo
            </button>
            <span className="text-slate-300">·</span>
            <button 
              onClick={() => onManualEntry?.(category)}
              className="flex items-center gap-1.5 text-slate-600 hover:text-brand hover:underline cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              Type / Paste
            </button>
            <span className="text-slate-300">·</span>
            <button 
              onClick={() => onOpenInteractionChecker?.()}
              className="flex items-center gap-1.5 text-amber-700 hover:text-amber-800 hover:underline cursor-pointer font-bold"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
              Interaction Checker
            </button>
          </div>
        </div>

        <div className="w-full max-w-sm">
          <div className="flex items-center justify-between mb-2.5 px-1">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-[0.15em]">Product Category</span>
            <span className="text-[10px] text-brand font-bold bg-brand/10 px-2 py-0.5 rounded-full">Smart Auto-Detect</span>
          </div>
          <div className="grid grid-cols-4 gap-2 w-full">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`flex flex-col items-center gap-1.5 py-3 px-2 rounded-2xl transition-all cursor-pointer ${
                  category === cat.id 
                    ? 'bg-brand text-white shadow-lg shadow-brand/20 scale-105' 
                    : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                }`}
              >
                <span className="text-2xl">{cat.icon}</span>
                <span className="text-[10px] font-bold uppercase tracking-wider">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </main>

      <footer className="py-2 text-center flex flex-col items-center gap-1">
        <button
          onClick={onShowDisclaimer}
          className="text-slate-400 hover:text-brand text-xs font-semibold underline underline-offset-4 transition-colors cursor-pointer"
        >
          Privacy Notice, DPDP Act & SaMD Advisory
        </button>
        <p className="text-slate-300 text-[10px] font-medium uppercase tracking-widest">© 2026 JustCheck · Know What's Inside</p>
      </footer>
    </div>
  );
}
