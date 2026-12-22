/**
 * Copyright (c) 2026 Deena Ashok. All Rights Reserved.
 * Human-in-the-Loop Ingredient Review & Correction Screen.
 * Prevents OCR misread errors from generating incorrect safety scores.
 */
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  X, 
  Plus, 
  Edit3, 
  ShieldCheck, 
  AlertCircle, 
  Sparkles,
  ArrowRight,
  RefreshCw,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import Logo from './Logo';

interface IngredientReviewProps {
  initialProductName: string;
  initialCategory: string;
  initialIngredients: string[];
  onConfirm: (productName: string, category: string, ingredients: string[]) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export default function IngredientReview({
  initialProductName,
  initialCategory,
  initialIngredients,
  onConfirm,
  onCancel,
  isLoading = false
}: IngredientReviewProps) {
  const [productName, setProductName] = useState(initialProductName || 'Scanned Product');
  const [category, setCategory] = useState(initialCategory && initialCategory !== 'Auto' ? initialCategory : 'Food');
  const [ingredients, setIngredients] = useState<string[]>(
    initialIngredients.length > 0 ? initialIngredients : []
  );
  const [newIngredient, setNewIngredient] = useState('');
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingText, setEditingText] = useState('');

  const handleAddIngredient = () => {
    const trimmed = newIngredient.trim();
    if (trimmed && !ingredients.includes(trimmed)) {
      setIngredients([...ingredients, trimmed]);
      setNewIngredient('');
    }
  };

  const handleRemoveIngredient = (index: number) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const handleStartEdit = (index: number) => {
    setEditingIndex(index);
    setEditingText(ingredients[index]);
  };

  const handleSaveEdit = (index: number) => {
    const trimmed = editingText.trim();
    if (trimmed) {
      const updated = [...ingredients];
      updated[index] = trimmed;
      setIngredients(updated);
    }
    setEditingIndex(null);
    setEditingText('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddIngredient();
    }
  };

  const categories = [
    { id: 'Food', label: 'Food / Drink', icon: '🥗' },
    { id: 'Cosmetic', label: 'Cosmetic / Skincare', icon: '✨' },
    { id: 'Medicine', label: 'Medicine / Pharma', icon: '💊' }
  ];

  return (
    <div className="h-full flex flex-col bg-slate-50 overflow-hidden">
      {/* Header */}
      <header className="bg-white p-5 flex justify-between items-center border-b border-slate-100 shrink-0 z-10">
        <div className="flex items-center gap-2">
          <Logo variant="icon" className="w-8 h-8" />
          <div>
            <h1 className="font-black text-lg tracking-tight text-slate-900 leading-tight">Review Ingredients</h1>
            <p className="text-[10px] text-slate-400 font-medium">Verify OCR extraction before safety analysis</p>
          </div>
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onCancel}
          className="rounded-full text-slate-400 hover:text-slate-700"
        >
          <X className="w-5 h-5" />
        </Button>
      </header>

      {/* Main Body */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-5 space-y-5 pb-24">
        {/* Optical Accuracy Notice */}
        <div className="bg-emerald-50 border border-emerald-100/80 rounded-2xl p-4 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="text-xs text-emerald-950 leading-relaxed">
            <span className="font-bold text-emerald-900 block mb-0.5">Human Verification Step</span>
            Camera glare, small print, or curved containers can occasionally misread text. Remove any unwanted artifacts or correct chemical names below.
          </div>
        </div>

        {/* Product Name & Category Card */}
        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-4">
          <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Product / Brand Name
            </label>
            <Input 
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="e.g., Paracetamol 500mg, Dolo, Britannia Biscuit"
              className="font-bold text-sm bg-slate-50/70 border-slate-200 rounded-xl"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Product Category
              </label>
              <span className="text-[9px] font-bold text-brand bg-brand/10 px-2 py-0.5 rounded-full">
                Auto-Detected: {category}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`py-2 px-2.5 rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 border ${
                    category === cat.id
                      ? 'bg-brand text-white border-brand shadow-sm shadow-brand/20'
                      : 'bg-slate-50 text-slate-600 border-slate-200/80 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-sm">{cat.icon}</span>
                  <span className="text-[11px] truncate w-full text-center">{cat.id}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Extracted Ingredients List */}
        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-bold text-sm text-slate-900">Extracted Ingredients</h3>
              <p className="text-[10px] text-slate-400">{ingredients.length} items detected</p>
            </div>
            <Badge variant="outline" className="text-[10px] text-slate-400 border-slate-200 font-mono">
              Tap item to edit
            </Badge>
          </div>

          {/* Quick Add Bar */}
          <div className="flex gap-2">
            <Input 
              value={newIngredient}
              onChange={(e) => setNewIngredient(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Add missed ingredient (e.g., Sucralose, E171)..."
              className="text-xs bg-slate-50 border-slate-200 rounded-xl"
            />
            <Button 
              type="button"
              onClick={handleAddIngredient}
              disabled={!newIngredient.trim()}
              className="bg-slate-900 text-white rounded-xl px-3 hover:bg-black shrink-0 text-xs font-bold"
            >
              <Plus className="w-4 h-4 mr-1" />
              Add
            </Button>
          </div>

          {/* Ingredients Chips */}
          {ingredients.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs bg-slate-50/70 rounded-2xl border border-dashed border-slate-200">
              No ingredients detected. Type an ingredient above and tap Add.
            </div>
          ) : (
            <div className="flex flex-wrap gap-2 pt-1 max-h-[320px] overflow-y-auto no-scrollbar">
              <AnimatePresence>
                {ingredients.map((ing, idx) => (
                  <motion.div
                    key={`${ing}-${idx}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.15 }}
                    className="group"
                  >
                    {editingIndex === idx ? (
                      <div className="flex items-center gap-1 bg-brand-light border border-brand p-1 rounded-xl">
                        <input 
                          type="text" 
                          value={editingText}
                          onChange={(e) => setEditingText(e.target.value)}
                          onBlur={() => handleSaveEdit(idx)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSaveEdit(idx);
                            if (e.key === 'Escape') setEditingIndex(null);
                          }}
                          autoFocus
                          className="text-xs font-semibold text-brand-dark bg-transparent outline-none px-1.5 w-36"
                        />
                        <button 
                          onClick={() => handleSaveEdit(idx)}
                          className="p-1 rounded-md bg-brand text-white text-[10px]"
                        >
                          <CheckCircle2 className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <div 
                        onClick={() => handleStartEdit(idx)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-medium border border-slate-200/60 cursor-pointer transition-colors"
                      >
                        <span className="max-w-[200px] truncate">{ing}</span>
                        <Edit3 className="w-2.5 h-2.5 text-slate-400 opacity-60 group-hover:opacity-100" />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveIngredient(idx);
                          }}
                          className="w-4 h-4 rounded-full flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 ml-0.5"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Sticky Action Footer */}
      <footer className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto p-5 bg-white/95 backdrop-blur-md border-t border-slate-100 z-20">
        <Button
          onClick={() => onConfirm(productName, category, ingredients)}
          disabled={isLoading || ingredients.length === 0}
          className="w-full bg-brand hover:bg-brand-dark text-white font-bold py-6 rounded-2xl text-base shadow-lg shadow-brand/20 flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Evaluating Safety Data...
            </>
          ) : (
            <>
              Analyze & Check Safety ({ingredients.length})
              <ArrowRight className="w-4 h-4 ml-1" />
            </>
          )}
        </Button>
      </footer>
    </div>
  );
}
