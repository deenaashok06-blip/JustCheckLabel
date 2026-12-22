/**
 * Copyright (c) 2026 Deena Ashok. All Rights Reserved.
 * Multi-Product Interaction & Routine Safety Matrix
 * Evaluates:
 *   - Drug-Drug interactions (e.g. Naproxen + Aspirin, Paracetamol + cold meds)
 *   - Drug-Food & Drink interactions (e.g. Alcohol, Milk/Calcium, Grapefruit, Meals)
 *   - Cosmetic active ingredient clashes (e.g. Retinoids + AHA/BHA, Vitamin C + Benzoyl Peroxide)
 *   - Cross-category interactions (e.g. Oral Accutane + Topical Acids)
 */

import { useState } from 'react';
import { 
  ShieldAlert, 
  ShieldCheck, 
  AlertTriangle, 
  Sparkles, 
  Pill, 
  Clock, 
  ArrowRight, 
  Loader2, 
  Info,
  X,
  PlusCircle,
  HelpCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { checkInteractions } from '@/services/geminiService';
import { InteractionReport } from '@/types';

interface InteractionCheckerProps {
  initialItemA?: string;
  initialCategoryA?: string;
  onClose?: () => void;
  isStandalone?: boolean;
}

const COMMON_MEDICINE_PRESETS = [
  { label: '🍷 Alcohol', query: 'Alcohol (Ethanol)', desc: 'Beer, wine, spirits' },
  { label: '💊 Aspirin', query: 'Aspirin (Disprin/Ecosprin)', desc: 'NSAID / blood thinner' },
  { label: '💊 Paracetamol', query: 'Paracetamol (Dolo/Crocin)', desc: 'Fever & pain reliever' },
  { label: '💊 Ibuprofen', query: 'Ibuprofen (Brufen/Combiflam)', desc: 'NSAID anti-inflammatory' },
  { label: '🥛 Milk / Dairy', query: 'Milk / Dairy (Calcium)', desc: 'Chelation risk' },
  { label: '☕ Coffee / Caffeine', query: 'Coffee (Caffeine)', desc: 'Gastric acid stimulant' },
  { label: '🍊 Grapefruit Juice', query: 'Grapefruit Juice', desc: 'CYP3A4 inhibitor' },
  { label: '💊 Omeprazole / Antacid', query: 'Pantoprazole / Omeprazole (PPI Antacid)', desc: 'Acid suppressor' }
];

const COMMON_COSMETIC_PRESETS = [
  { label: '🧪 Retinol / Retinoid', query: 'Retinol / Tretinoin', desc: 'Cell turnover active' },
  { label: '🧪 Glycolic Acid (AHA)', query: 'Glycolic Acid (AHA)', desc: 'Chemical exfoliant' },
  { label: '🧪 Salicylic Acid (BHA)', query: 'Salicylic Acid (BHA)', desc: 'Pore exfoliant' },
  { label: '🧪 Pure Vitamin C', query: 'Pure Vitamin C (L-Ascorbic Acid)', desc: 'Antioxidant active' },
  { label: '🧪 Benzoyl Peroxide', query: 'Benzoyl Peroxide', desc: 'Acne antimicrobial' },
  { label: '🧪 Niacinamide', query: 'Niacinamide (Vitamin B3)', desc: 'Barrier active' },
  { label: '🧪 Copper Peptides', query: 'Copper Peptides (GHK-Cu)', desc: 'Collagen signal' },
  { label: '☀️ Direct Sun Exposure', query: 'UV / Direct Sun Exposure', desc: 'Photosensitivity' }
];

export default function InteractionChecker({
  initialItemA = '',
  initialCategoryA = 'Medicine',
  onClose,
  isStandalone = false
}: InteractionCheckerProps) {
  const [itemA, setItemA] = useState(initialItemA);
  const [itemB, setItemB] = useState('');
  const [categoryA, setCategoryA] = useState(initialCategoryA);
  const [report, setReport] = useState<InteractionReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const presets = categoryA === 'Cosmetic' ? COMMON_COSMETIC_PRESETS : COMMON_MEDICINE_PRESETS;

  const handleRunCheck = async (targetB?: string) => {
    const candidateB = targetB !== undefined ? targetB : itemB;
    if (!itemA.trim() || !candidateB.trim()) {
      setErrorMsg('Please enter both items to run the safety interaction check.');
      return;
    }

    setErrorMsg(null);
    setIsLoading(true);

    try {
      const res = await checkInteractions(itemA.trim(), candidateB.trim(), categoryA, 'Auto');
      setReport(res);
      if (targetB) {
        setItemB(targetB);
      }
    } catch (err: any) {
      console.error('Interaction evaluation failed:', err);
      setErrorMsg('Could not complete interaction check. Please verify names and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePresetSelect = (presetQuery: string) => {
    setItemB(presetQuery);
    handleRunCheck(presetQuery);
  };

  return (
    <div className={`w-full ${isStandalone ? 'p-4 sm:p-6' : 'pt-2'}`}>
      <Card className="border border-slate-200/80 shadow-md rounded-3xl bg-white overflow-hidden">
        <CardContent className="p-4 sm:p-5 space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-brand/10 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 text-brand" />
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 truncate">
                  {categoryA === 'Cosmetic' 
                    ? 'Skincare Routine & Active Clashes' 
                    : 'Drug & Food Interaction Checker'}
                </h3>
                <p className="text-[10px] text-slate-400">
                  {categoryA === 'Cosmetic' 
                    ? 'Check layering compatibility, acid conflicts & photosensitivity' 
                    : 'Cross-check medications, food, alcohol, and supplements'}
                </p>
              </div>
            </div>

            {onClose && (
              <button 
                onClick={onClose}
                className="text-slate-400 hover:text-slate-700 p-1 rounded-full hover:bg-slate-100 transition-colors"
                aria-label="Close interaction checker"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Form Fields: Product A & Product B */}
          <div className="space-y-3">
            {/* Item A */}
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                Product A ({categoryA === 'Cosmetic' ? 'Cosmetic Active' : 'Medicine'})
              </label>
              <input
                type="text"
                value={itemA}
                onChange={(e) => setItemA(e.target.value)}
                placeholder="e.g. Naproxen 500mg, Paracetamol, Retinol"
                className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand/40 bg-slate-50/60"
              />
            </div>

            {/* Switch Category Pill if Standalone */}
            {isStandalone && (
              <div className="flex items-center gap-1.5 pt-0.5">
                <span className="text-[10px] text-slate-400 font-medium">Category:</span>
                <button
                  onClick={() => setCategoryA('Medicine')}
                  className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border transition-all ${
                    categoryA === 'Medicine'
                      ? 'bg-amber-100 border-amber-300 text-amber-900'
                      : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}
                >
                  💊 Medicine
                </button>
                <button
                  onClick={() => setCategoryA('Cosmetic')}
                  className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border transition-all ${
                    categoryA === 'Cosmetic'
                      ? 'bg-purple-100 border-purple-300 text-purple-900'
                      : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}
                >
                  💄 Cosmetic / Skincare
                </button>
              </div>
            )}

            {/* Item B */}
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                Cross-Check With (Product B / Food / Ingredient)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={itemB}
                  onChange={(e) => setItemB(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleRunCheck()}
                  placeholder={categoryA === 'Cosmetic' ? 'e.g. Glycolic Acid, Vitamin C, Sun' : 'e.g. Aspirin, Alcohol, Milk, Dolo'}
                  className="flex-1 text-xs font-semibold px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand/40 bg-white"
                />
                <Button
                  onClick={() => handleRunCheck()}
                  disabled={isLoading || !itemA.trim() || !itemB.trim()}
                  className="bg-brand hover:bg-brand-dark text-white text-xs font-bold px-4 rounded-xl shrink-0 cursor-pointer disabled:opacity-50"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <span>Check</span>
                  )}
                </Button>
              </div>
            </div>

            {/* Quick Presets / Co-Factors */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Quick Select Co-Factors:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {presets.map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handlePresetSelect(p.query)}
                    className="text-[10px] font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded-lg transition-colors cursor-pointer border border-slate-200/60"
                    title={p.desc}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {errorMsg && (
            <div className="bg-red-50 text-red-800 text-[11px] p-2.5 rounded-xl border border-red-200 flex items-center gap-2">
              <AlertTriangle className="w-3.5 h-3.5 text-red-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Results Display */}
          {report && (
            <div className="mt-4 pt-3 border-t border-slate-100 space-y-3">
              {/* Verdict Header */}
              <div className={`p-3.5 rounded-2xl border ${
                report.overallRisk === 'High Risk'
                  ? 'bg-red-50 border-red-200 text-red-950'
                  : report.overallRisk === 'Caution'
                  ? 'bg-amber-50 border-amber-200 text-amber-950'
                  : report.overallRisk === 'Synergistic'
                  ? 'bg-blue-50 border-blue-200 text-blue-950'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-950'
              }`}>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-1.5">
                    {report.overallRisk === 'High Risk' && <ShieldAlert className="w-4 h-4 text-red-600" />}
                    {report.overallRisk === 'Caution' && <AlertTriangle className="w-4 h-4 text-amber-600" />}
                    {report.overallRisk === 'Compatible' && <ShieldCheck className="w-4 h-4 text-emerald-600" />}
                    {report.overallRisk === 'Synergistic' && <Sparkles className="w-4 h-4 text-blue-600" />}
                    <span className="text-xs font-black tracking-wide">
                      {report.overallRisk === 'High Risk' && 'High Risk / Contraindicated'}
                      {report.overallRisk === 'Caution' && 'Caution / Stagger Dosing'}
                      {report.overallRisk === 'Compatible' && 'Compatible / Safe to Combine'}
                      {report.overallRisk === 'Synergistic' && 'Synergistic Combination'}
                    </span>
                  </div>
                  <Badge variant="outline" className="text-[9px] bg-white font-mono uppercase px-2 py-0 border-current opacity-80">
                    {report.category}
                  </Badge>
                </div>

                <p className="text-xs font-bold leading-snug mt-1">
                  {report.summary}
                </p>
              </div>

              {/* Detailed Alerts */}
              {report.alerts.map((alert, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${
                        alert.severity === 'High' ? 'bg-red-500' :
                        alert.severity === 'Moderate' ? 'bg-amber-500' : 'bg-emerald-500'
                      }`} />
                      {alert.headline}
                    </span>
                    <span className="text-[9px] font-mono text-slate-400 font-semibold uppercase">
                      {alert.severity} Severity
                    </span>
                  </div>

                  {/* Mechanism */}
                  <div className="text-[11px] text-slate-700 leading-relaxed bg-white p-2.5 rounded-lg border border-slate-100">
                    <strong className="text-slate-900 block text-[10px] uppercase font-bold text-slate-500 mb-0.5">
                      Biological / Chemical Mechanism:
                    </strong>
                    {alert.mechanism}
                  </div>

                  {/* Clinical Effect */}
                  <div className="text-[11px] text-slate-700 leading-relaxed bg-white p-2.5 rounded-lg border border-slate-100">
                    <strong className="text-slate-900 block text-[10px] uppercase font-bold text-slate-500 mb-0.5">
                      Potential Clinical Effect:
                    </strong>
                    {alert.clinicalEffect}
                  </div>

                  {/* Actionable Protocol & Timing Advice */}
                  <div className="bg-amber-50/70 border border-amber-200/60 p-2.5 rounded-lg text-[11px] text-amber-950 leading-relaxed">
                    <div className="flex items-center gap-1 text-[10px] font-bold text-amber-900 uppercase mb-0.5">
                      <Clock className="w-3 h-3 text-amber-700" />
                      <span>Actionable Protocol:</span>
                    </div>
                    {alert.actionableAdvice}
                  </div>

                  {alert.evidenceSource && (
                    <div className="text-[9px] text-slate-400 italic pt-0.5">
                      Reference: {alert.evidenceSource}
                    </div>
                  )}
                </div>
              ))}

              {/* Timing & Dietary rules if present */}
              {report.dietaryRules && report.dietaryRules.length > 0 && (
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Dietary Guidelines:
                  </span>
                  <ul className="list-disc pl-4 space-y-0.5 text-[11px] text-slate-700">
                    {report.dietaryRules.map((rule, rIdx) => (
                      <li key={rIdx}>{rule}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Footer note */}
          <div className="pt-2 text-center text-[10px] text-slate-400 leading-tight">
            Drug & cosmetic interaction screening is grounded in published pharmacopoeias, CDSCO, US FDA, & BIS standards. Informational screening only — always consult your healthcare provider or dermatologist for personalized medical care.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
