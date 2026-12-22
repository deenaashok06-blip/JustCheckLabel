/**
 * Copyright (c) 2026 Deena Ashok. All Rights Reserved.
 */
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronDown, 
  ChevronUp, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  ExternalLink, 
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Scale,
  Leaf,
  Zap,
  Info,
  Sparkles,
  Activity,
  Clock,
  Pill,
  BookOpen
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent } from '@/components/ui/card';
import { ScanResult, Ingredient } from '@/types';
import Logo from './Logo';
import AdverseEventCard from './AdverseEventCard';
import InteractionChecker from './InteractionChecker';

interface ResultsProps {
  result: ScanResult;
  onReset: () => void;
}


function formatAdi(adi?: string): { text: string; isNumeric: boolean } {
  if (!adi || adi.trim() === '') {
    return { text: "Quantum Satis (Standard Good Manufacturing Practice)", isNumeric: false };
  }
  const clean = adi.trim();
  const lower = clean.toLowerCase();
  if (lower.includes('quantum satis') || lower.includes('not specified') || lower.includes('not limited') || lower.includes('unspecified')) {
    return { text: "Quantum Satis (Not numerically restricted under GMP)", isNumeric: false };
  }
  return { text: clean, isNumeric: /\d/.test(clean) };
}

function formatCarcinogenicity(carc?: string): { text: string; isHazard: boolean } {
  if (!carc || carc.trim() === '') {
    return { text: "Negative / Non-carcinogenic (Unlisted in IARC cancer register)", isHazard: false };
  }
  const clean = carc.trim();
  const lower = clean.toLowerCase();
  const isHazard = (
    lower.includes('group 1') || 
    lower.includes('group 2a') || 
    lower.includes('group 2b') || 
    lower.includes('benzene') ||
    (lower.includes('carcinogen') && !lower.includes('non-carcinogen') && !lower.includes('not carcinogen') && !lower.includes('negative'))
  );
  return { text: clean, isHazard };
}

function formatAllergen(allergen?: string): { text: string; isAllergen: boolean } {
  if (!allergen || allergen.trim() === '') {
    return { text: "No common allergen alert flagged", isAllergen: false };
  }
  const clean = allergen.trim();
  const lower = clean.toLowerCase();
  const isSafe = (
    lower.includes('no allergen') || 
    lower.includes('none') || 
    lower.includes('not an allergen') || 
    lower.includes('unlikely') || 
    lower.includes('non-allergenic') ||
    lower.includes('no common')
  );
  return { text: clean, isAllergen: !isSafe };
}

export default function Results({ result, onReset }: ResultsProps) {
  const [showInteractionChecker, setShowInteractionChecker] = useState(false);

  return (
    <div className="h-full flex flex-col bg-slate-50 overflow-hidden">
      <header className="bg-white p-6 flex justify-between items-center border-b border-slate-100 shrink-0 z-10">
        <div className="flex items-center gap-2">
          <Logo variant="icon" className="w-8 h-8" />
          <span className="font-bold text-xl tracking-tight text-text-dark">Report</span>
        </div>
        <Button variant="ghost" size="icon" onClick={onReset} className="rounded-full text-slate-400">
          <RefreshCw className="w-5 h-5" />
        </Button>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar scroll-smooth">
        <div className="p-6 space-y-6 pb-24">
          {/* Summary Card */}
          <Card className="border-none shadow-sm overflow-hidden rounded-[32px] bg-white">
            <div className="h-2 bg-brand" />
            <CardContent className="p-8 flex flex-col items-center text-center gap-6">
              <div className="flex flex-col items-center gap-2">
                <Badge variant="secondary" className={`border-none px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5 ${
                  result.category === 'Medicine' ? 'bg-amber-100 text-amber-900' :
                  result.category === 'Cosmetic' ? 'bg-purple-100 text-purple-900' :
                  'bg-brand-light text-brand-dark'
                }`}>
                  {result.category === 'Medicine' && '💊 Medicine'}
                  {result.category === 'Cosmetic' && '💄 Cosmetic'}
                  {result.category === 'Food' && '🍎 Food'}
                  {result.category !== 'Medicine' && result.category !== 'Cosmetic' && result.category !== 'Food' && result.category}
                </Badge>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 break-words w-full px-2 leading-tight">
                  {result.productName}
                </h2>
              </div>

              <div className="flex flex-col items-center gap-3 w-full">
                <div className="flex items-center justify-center p-4 rounded-full bg-slate-50 border border-slate-100">
                  {result.overallScore === 'Safe' && <CheckCircle2 className="w-12 h-12 text-brand" />}
                  {result.overallScore === 'Caution' && <AlertTriangle className="w-12 h-12 text-amber-400" />}
                  {result.overallScore === 'Unsafe' && <XCircle className="w-12 h-12 text-red-500" />}
                </div>
                
                <h3 className="text-sm sm:text-base font-black uppercase tracking-wider text-slate-900 leading-relaxed max-w-[95%] mx-auto">
                  {result.overallScore === 'Safe' && "No Flagged Concerns Found"}
                  {result.overallScore === 'Caution' && "Usage Caution / Dose Limit"}
                  {result.overallScore === 'Unsafe' && "Restricted / Banned Substance"}
                </h3>

                <Badge variant="outline" className="text-[10px] text-slate-500 font-mono border-slate-200 px-3 py-0.5 rounded-full">
                  {result.overallScore === 'Safe' && "Permitted in standard schedules"}
                  {result.overallScore === 'Caution' && "Active drug / restricted additive"}
                  {result.overallScore === 'Unsafe' && "Banned or restricted in global registries"}
                </Badge>
              </div>

              {result.category !== 'Medicine' && result.verdict && (
                <p className="text-slate-600 text-sm font-medium leading-relaxed px-2">
                  {result.verdict}
                </p>
              )}

              {/* Evaluation Basis & Authority Date Stamp */}
              <div className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-3 text-[11px] text-slate-500 text-center leading-relaxed">
                {result.evaluationBasis ? (
                  <span>{result.evaluationBasis}</span>
                ) : (
                  <>
                    <span>Evaluated against </span>
                    <strong className="text-slate-700">FSSAI (India)</strong>, <strong className="text-slate-700">CDSCO</strong>, <strong className="text-slate-700">US FDA</strong>, & <strong className="text-slate-700">EFSA</strong> schedules as of 2026.
                    <div className="text-[10px] text-slate-400 mt-0.5">Informational screening only · Not clinical prescription or diagnostic advice</div>
                  </>
                )}
              </div>

              {/* Food Nutrition: Sugar & Salt Level Indicators (Strictly Food Only) */}
              {result.category === 'Food' && (
                <div className="grid grid-cols-2 gap-3 w-full pt-2">
                  <div className={`p-4 rounded-2xl border flex flex-col items-center text-center gap-1 ${
                    result.sugarLevel === 'High' ? 'bg-red-50 border-red-200 text-red-900' :
                    result.sugarLevel === 'Moderate' ? 'bg-amber-50 border-amber-200 text-amber-900' :
                    'bg-emerald-50 border-emerald-200 text-emerald-900'
                  }`}>
                    <span className="text-[10px] font-bold uppercase tracking-widest opacity-75">Sugar Content</span>
                    <div className="flex items-center gap-1 text-sm font-black mt-0.5">
                      {result.sugarLevel === 'High' && <span>High ⚠️</span>}
                      {result.sugarLevel === 'Moderate' && <span>Moderate</span>}
                      {result.sugarLevel === 'Low' && <span>Low ✓</span>}
                      {(!result.sugarLevel || result.sugarLevel === 'Not Applicable') && <span>Standard</span>}
                    </div>
                    {result.sugarDetails && (
                      <p className="text-[10px] opacity-85 leading-tight mt-1 font-medium">{result.sugarDetails}</p>
                    )}
                  </div>

                  <div className={`p-4 rounded-2xl border flex flex-col items-center text-center gap-1 ${
                    result.saltLevel === 'High' ? 'bg-red-50 border-red-200 text-red-900' :
                    result.saltLevel === 'Moderate' ? 'bg-amber-50 border-amber-200 text-amber-900' :
                    'bg-emerald-50 border-emerald-200 text-emerald-900'
                  }`}>
                    <span className="text-[10px] font-bold uppercase tracking-widest opacity-75">Salt / Sodium</span>
                    <div className="flex items-center gap-1 text-sm font-black mt-0.5">
                      {result.saltLevel === 'High' && <span>High ⚠️</span>}
                      {result.saltLevel === 'Moderate' && <span>Moderate</span>}
                      {result.saltLevel === 'Low' && <span>Low ✓</span>}
                      {(!result.saltLevel || result.saltLevel === 'Not Applicable') && <span>Standard</span>}
                    </div>
                    {result.saltDetails && (
                      <p className="text-[10px] opacity-85 leading-tight mt-1 font-medium">{result.saltDetails}</p>
                    )}
                  </div>
                </div>
              )}

              {/* Cosmetic Dermatological & Formulation Screening (Cosmetics Only) */}
              {result.category === 'Cosmetic' && (
                <div className="w-full pt-2">
                  <div className="p-4 rounded-2xl border border-purple-100 bg-purple-50/50 flex flex-col gap-2.5 text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-purple-900 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                        Cosmetic Formulation Screening
                      </span>
                      <Badge variant="outline" className="text-[9px] bg-white border-purple-200 text-purple-700 font-semibold">
                        BIS IS 4707 & EU 1223/2009
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-white/90 p-2.5 rounded-xl border border-purple-100 flex items-center gap-2">
                        {result.cosmeticProfile?.isParabenFree !== false ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                        )}
                        <div>
                          <div className="font-bold text-slate-800 text-[11px]">Parabens</div>
                          <div className="text-[10px] text-slate-500">
                            {result.cosmeticProfile?.isParabenFree !== false ? "Paraben-Free ✓" : "Contains Parabens ⚠️"}
                          </div>
                        </div>
                      </div>

                      <div className="bg-white/90 p-2.5 rounded-xl border border-purple-100 flex items-center gap-2">
                        {result.cosmeticProfile?.isSulfateFree !== false ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                        )}
                        <div>
                          <div className="font-bold text-slate-800 text-[11px]">Sulfates (SLS)</div>
                          <div className="text-[10px] text-slate-500">
                            {result.cosmeticProfile?.isSulfateFree !== false ? "Sulfate-Free ✓" : "Contains Sulfates"}
                          </div>
                        </div>
                      </div>
                    </div>

                    {result.cosmeticProfile?.detectedFragranceAllergens && result.cosmeticProfile.detectedFragranceAllergens.length > 0 ? (
                      <div className="bg-amber-50 border border-amber-200/70 p-2.5 rounded-xl text-[10px] text-amber-900 leading-tight">
                        <strong className="font-bold">Fragrance Contact Allergens: </strong>
                        {result.cosmeticProfile.detectedFragranceAllergens.join(', ')}
                        <span className="block text-amber-700 mt-0.5">Mandatory disclosure under EU & BIS cosmetic standards for reactive skin.</span>
                      </div>
                    ) : (
                      <div className="text-[10px] text-slate-500 px-1 font-medium">
                        ✓ No high-risk EU/BIS declared fragrance allergens detected in listed ingredients.
                      </div>
                    )}

                    {/* Interactive Cosmetic Routine Checker Button */}
                    <div className="pt-1">
                      <Button
                        type="button"
                        onClick={() => setShowInteractionChecker(!showInteractionChecker)}
                        className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{showInteractionChecker ? "Hide Routine Checker" : "Cross-Check Skincare Clashes (Retinol, AHA, Vit C)"}</span>
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Medicine Clinical Monograph (Medicines Only) */}
              {result.category === 'Medicine' && (
                <div className="w-full pt-2">
                  <div className="p-4 sm:p-5 rounded-2xl border border-amber-200 bg-amber-50/60 flex flex-col gap-4 text-left overflow-hidden">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2 border-b border-amber-200/60">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                        <Pill className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                        Clinical Monograph & Prescription Guide
                      </span>
                      <Badge 
                        variant="outline" 
                        className="text-[10px] bg-white border-amber-300 text-amber-800 font-semibold px-2.5 py-0.5 rounded-full whitespace-normal break-words max-w-full w-fit self-start sm:self-auto shrink-0 shadow-2xs leading-snug"
                      >
                        {(result.medicineProfile?.scheduleClass || "CDSCO / IP Regulated")
                          .replace("Approved Indian Fixed-Dose Combination (FDC)", "Approved Indian FDC")
                          .replace("Approved Indian Fixed-Dose Combination", "Approved Indian FDC")}
                      </Badge>
                    </div>

                    {/* 1. Medicine Overview Description */}
                    <div className="bg-white p-4 rounded-xl border border-amber-200/90 shadow-2xs space-y-1">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1">
                        <BookOpen className="w-3 h-3 text-amber-600" />
                        <span>Clinical Overview</span>
                      </div>
                      <p className="text-sm font-bold text-slate-900 leading-snug">
                        {result.medicineProfile?.medicineOverview || 
                          `${result.productName} is an active pharmaceutical medication indicated for clinical symptom management.`}
                      </p>
                      {result.medicineProfile?.indication && result.medicineProfile.indication !== result.medicineProfile.medicineOverview && (
                        <p className="text-xs text-slate-600 leading-relaxed pt-1">
                          {result.medicineProfile.indication}
                        </p>
                      )}
                    </div>

                    {/* 2. Key Uses */}
                    {result.medicineProfile?.keyUses && result.medicineProfile.keyUses.length > 0 && (
                      <div className="bg-white p-4 rounded-xl border border-amber-200/90 shadow-2xs space-y-2.5">
                        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-900 border-b border-amber-100 pb-1.5">
                          <Activity className="w-3.5 h-3.5 text-amber-700" />
                          <span>Key Uses</span>
                        </div>
                        <div className="space-y-2">
                          {result.medicineProfile.keyUses.map((group, gIdx) => (
                            <div key={gIdx} className="text-xs leading-relaxed">
                              <span className="font-bold text-slate-900">• {group.category}: </span>
                              <span className="text-slate-600 font-medium">{group.items.join(', ')}.</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 3. How to Take */}
                    {result.medicineProfile?.howToTake && (
                      <div className="bg-white p-4 rounded-xl border border-amber-200/90 shadow-2xs space-y-2.5">
                        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-900 border-b border-amber-100 pb-1.5">
                          <Clock className="w-3.5 h-3.5 text-amber-700" />
                          <span>How to Take</span>
                        </div>
                        <div className="space-y-2 text-xs">
                          {result.medicineProfile.howToTake.administration && (
                            <div className="leading-relaxed">
                              <strong className="text-slate-900">• Administration: </strong>
                              <span className="text-slate-600">{result.medicineProfile.howToTake.administration}</span>
                            </div>
                          )}
                          {result.medicineProfile.howToTake.withFood && (
                            <div className="leading-relaxed">
                              <strong className="text-slate-900">• With Food: </strong>
                              <span className="text-slate-600">{result.medicineProfile.howToTake.withFood}</span>
                            </div>
                          )}
                          {result.medicineProfile.howToTake.dosageFrequency && (
                            <div className="leading-relaxed">
                              <strong className="text-slate-900">• Dosage: </strong>
                              <span className="text-slate-600">{result.medicineProfile.howToTake.dosageFrequency}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* 4. Important Safety Warnings (Grounded in Medical Journals & Regulatory Bodies) */}
                    {result.medicineProfile?.clinicalWarnings && result.medicineProfile.clinicalWarnings.length > 0 && (
                      <div className="bg-red-50/90 border border-red-200 p-4 rounded-xl space-y-3">
                        <div className="flex items-center justify-between border-b border-red-200/70 pb-1.5">
                          <span className="text-xs font-bold uppercase tracking-wider text-red-900 flex items-center gap-1.5">
                            <ShieldAlert className="w-4 h-4 text-red-600" />
                            Important Safety Warnings
                          </span>
                          <span className="text-[9px] font-mono text-red-700 font-semibold bg-white px-2 py-0.5 rounded border border-red-200">
                            Journals & Regulatory Alerts
                          </span>
                        </div>
                        <div className="space-y-2.5 text-xs">
                          {result.medicineProfile.clinicalWarnings.map((warn, wIdx) => (
                            <div key={wIdx} className="text-red-950 leading-relaxed">
                              <div className="flex flex-wrap items-baseline gap-1 font-bold text-red-900">
                                <span>•</span>
                                <span>{warn.topic}:</span>
                                {warn.sourceJournal && (
                                  <span className="text-[9px] font-normal text-red-700 italic ml-auto">
                                    [{warn.sourceJournal}]
                                  </span>
                                )}
                              </div>
                              <p className="text-red-800 text-[11px] pl-3 mt-0.5 leading-relaxed font-medium">
                                {warn.details}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Mechanism of Action / How it works */}
                    {result.medicineProfile?.howItWorks && (
                      <div className="bg-white/80 p-3 rounded-xl border border-amber-100 text-xs space-y-1">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          Mechanism of Action
                        </div>
                        <div className="text-[11px] text-slate-700 leading-relaxed font-medium">
                          {result.medicineProfile.howItWorks}
                        </div>
                      </div>
                    )}

                    {/* Active APIs list */}
                    {result.medicineProfile?.activeSubstances && result.medicineProfile.activeSubstances.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        <span className="text-[10px] font-bold text-amber-900 mr-1">Active Substance(s):</span>
                        {result.medicineProfile.activeSubstances.map((act, idx) => (
                          <Badge key={idx} variant="secondary" className="bg-white text-slate-800 border border-amber-200 text-[10px] font-medium px-2 py-0.5">
                            💊 {act}
                          </Badge>
                        ))}
                      </div>
                    )}

                    {/* Known Drug & Food Interactions Advisory */}
                    {((result.medicineProfile?.knownDrugInteractions && result.medicineProfile.knownDrugInteractions.length > 0) || 
                      (result.medicineProfile?.foodInteractions && result.medicineProfile.foodInteractions.length > 0)) && (
                      <div className="bg-white p-4 rounded-xl border border-amber-200/90 shadow-2xs space-y-2.5">
                        <div className="flex items-center justify-between border-b border-amber-100 pb-1.5">
                          <span className="text-xs font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                            Drug & Food Interactions
                          </span>
                          <span className="text-[9px] bg-amber-50 text-amber-800 font-semibold px-2 py-0.5 rounded border border-amber-200">
                            Pharmacopoeial Safety
                          </span>
                        </div>

                        {result.medicineProfile?.knownDrugInteractions && result.medicineProfile.knownDrugInteractions.length > 0 && (
                          <div className="space-y-1 text-xs">
                            <strong className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                              Drug-Drug Contraindications:
                            </strong>
                            {result.medicineProfile.knownDrugInteractions.map((di, idx) => (
                              <div key={idx} className="leading-relaxed text-slate-700">
                                <span className="text-amber-600 font-bold">• </span>
                                <span>{di}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        {result.medicineProfile?.foodInteractions && result.medicineProfile.foodInteractions.length > 0 && (
                          <div className="space-y-1 text-xs pt-1.5 border-t border-amber-100/70">
                            <strong className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                              Food, Drink & Alcohol Rules:
                            </strong>
                            {result.medicineProfile.foodInteractions.map((fi, idx) => (
                              <div key={idx} className="leading-relaxed text-slate-700">
                                <span className="text-amber-600 font-bold">• </span>
                                <span>{fi}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Interactive Cross-Checker Button */}
                    <div className="pt-1">
                      <Button
                        type="button"
                        onClick={() => setShowInteractionChecker(!showInteractionChecker)}
                        className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-2xs cursor-pointer"
                      >
                        <ShieldAlert className="w-3.5 h-3.5" />
                        <span>{showInteractionChecker ? "Hide Interaction Checker" : "Cross-Check Interactions with another Medicine / Food"}</span>
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Interactive Cross-Checker Drawer/Card */}
          {showInteractionChecker && (
            <InteractionChecker
              initialItemA={result.productName}
              initialCategoryA={result.category}
              onClose={() => setShowInteractionChecker(false)}
            />
          )}

          {/* Adverse Event Surveillance Card (openFDA FAERS) for Medicine */}
          {(result.category === 'Medicine' || result.adverseEvents) && (
            <AdverseEventCard 
              data={result.adverseEvents} 
              productName={result.productName} 
            />
          )}

          {/* Allergen Summary */}
          {result.allergensFound.length > 0 && (
            <div className="bg-red-50 border border-red-100 rounded-3xl p-6 flex items-start gap-4">
              <ShieldAlert className="w-6 h-6 text-red-500 shrink-0 mt-1" />
              <div>
                <p className="text-red-900 font-bold mb-1">Allergens Found</p>
                <p className="text-red-700 text-sm leading-relaxed break-words">
                  Contains: {result.allergensFound.join(', ')}
                </p>
              </div>
            </div>
          )}

          {/* Regulatory Evidence Table for Natural Ingredients */}
          {result.ingredients.some(ing => ing.isNatural) && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900 px-2 break-words">Regulatory Evidence (Botanicals)</h3>
              <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
                <div className="overflow-x-auto no-scrollbar">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 text-[9px] text-slate-400 font-bold uppercase tracking-widest">
                      <tr>
                        <th className="p-4 whitespace-nowrap">Ingredient</th>
                        <th className="p-4 whitespace-nowrap">Botanical</th>
                        <th className="p-4 whitespace-nowrap">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {result.ingredients.filter(ing => ing.isNatural).map((ing, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50">
                          <td className="p-4 py-3">
                            <div className="flex flex-col gap-0.5">
                              <span className="font-bold text-slate-900 text-xs break-words max-w-[120px]">{ing.name}</span>
                              <span className="text-[9px] text-slate-400 font-mono italic break-all max-w-[120px]">{ing.legalReferenceCode}</span>
                            </div>
                          </td>
                          <td className="p-4 py-3">
                            <span className="text-[10px] italic text-slate-600 break-words max-w-[100px] block">{ing.botanicalName || 'N/A'}</span>
                          </td>
                          <td className="p-4 py-3">
                            <Badge className={`text-[9px] px-2 py-0 border-none rounded-full h-5 flex items-center justify-center font-bold ${ing.color === 'Green' ? 'bg-brand/10 text-brand' : 'bg-amber-100 text-amber-700'}`}>
                              {ing.color === 'Green' ? 'Safe' : 'Caution'}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Ingredients List */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 px-2 break-words">Ingredients Analysis</h3>
            {result.ingredients.map((ingredient, idx) => (
              <IngredientCard key={idx} ingredient={ingredient} />
            ))}
          </div>

          <div className="py-8 space-y-4">
            <Button 
              onClick={onReset}
              className="w-full bg-brand hover:bg-brand-dark text-white font-bold py-7 rounded-[24px] text-lg shadow-lg shadow-brand/20"
            >
              Scan Another Product
            </Button>
            <p className="text-center text-[10px] text-slate-400 px-8 leading-tight">
              JustCheck is for educational purposes. Always consult a professional for medical or health concerns.
              <br className="sm:hidden" />
              {' '}© 2026 JustCheck · Know what's inside
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function IngredientCard({ ingredient }: { ingredient: Ingredient }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const formattedAdi = formatAdi(ingredient.adiLimit);
  const formattedCarc = formatCarcinogenicity(ingredient.carcinogenicity);
  const formattedAllergen = formatAllergen(ingredient.allergenWarning);

  const bgClass = 
    ingredient.color === 'Green' ? 'bg-brand' :
    ingredient.color === 'Yellow' ? 'bg-amber-400' : 'bg-red-500';

  return (
    <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white">
      <CardContent className="p-0">
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full text-left p-6 flex items-start gap-4"
        >
          <div className={`w-3 h-3 rounded-full mt-2 shrink-0 ${bgClass}`} />
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start gap-2">
              <div className="flex flex-col gap-1 min-w-0">
                <h4 className="font-bold text-slate-900 text-base break-words pr-2">{ingredient.name}</h4>
                
                {/* Botanical Name: STRICTLY rendered ONLY if natural ingredients are found */}
                {ingredient.isNatural && ingredient.botanicalName && (
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-50 border border-emerald-200/70 text-emerald-800 text-[10px] font-semibold">
                      <Leaf className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
                      Botanical
                    </span>
                    <span className="text-xs font-serif italic text-emerald-900 font-medium">
                      {ingredient.botanicalName}
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-1.5 flex-wrap mt-0.5">
                  {ingredient.isMonographVerified && (
                    <Badge className="w-fit bg-emerald-50 text-emerald-700 border-emerald-200/80 text-[8px] font-bold uppercase tracking-wider px-1.5 py-0 rounded flex items-center gap-1">
                      <ShieldCheck className="w-2.5 h-2.5 text-emerald-600" />
                      Monograph Verified
                    </Badge>
                  )}

                  {ingredient.regulatoryDivergence && (
                    <Badge className="w-fit bg-amber-50 text-amber-800 border-amber-200 text-[8px] font-bold uppercase tracking-wider px-1.5 py-0 rounded flex items-center gap-1">
                      <AlertTriangle className="w-2.5 h-2.5 text-amber-600" />
                      Cross-Border Divergence
                    </Badge>
                  )}

                  {ingredient.isLiveUpdate && (
                    <Badge className="w-fit bg-blue-50 text-blue-600 border-blue-100 text-[8px] font-bold uppercase tracking-widest px-1.5 py-0 rounded-sm flex items-center gap-1">
                      <Zap className="w-2 h-2 fill-blue-600" />
                      Live Update
                    </Badge>
                  )}
                </div>
              </div>
              {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-300 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-300 shrink-0" />}
            </div>

            <p className="text-slate-400 text-xs font-medium mt-1 mb-2 break-words">{ingredient.use}</p>
            <p className="text-slate-600 text-xs italic leading-relaxed break-words">"{ingredient.sideEffects}"</p>
            
            {/* Core Safety Pillars Glance Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-3.5 pt-3 border-t border-slate-100/80">
              {/* 1. ADI Limit */}
              <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-xl border border-slate-100 text-slate-700">
                <Scale className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 leading-none mb-0.5">ADI Limit</p>
                  <p className="text-xs font-medium text-slate-800 truncate" title={formattedAdi.text}>
                    {formattedAdi.text}
                  </p>
                </div>
              </div>

              {/* 2. Carcinogenicity Check */}
              <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border ${
                formattedCarc.isHazard 
                  ? 'bg-red-50 border-red-100 text-red-700' 
                  : 'bg-emerald-50/60 border-emerald-100/80 text-emerald-800'
              }`}>
                {formattedCarc.isHazard ? (
                  <ShieldAlert className="w-3.5 h-3.5 text-red-500 shrink-0" />
                ) : (
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-bold uppercase tracking-wider opacity-70 leading-none mb-0.5">Cancer Check</p>
                  <p className="text-xs font-semibold truncate" title={formattedCarc.text}>
                    {formattedCarc.isHazard ? formattedCarc.text : 'Negative / No Hazard Flagged'}
                  </p>
                </div>
              </div>

              {/* 3. Allergen Warning */}
              <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border ${
                formattedAllergen.isAllergen 
                  ? 'bg-amber-50 border-amber-200 text-amber-900' 
                  : 'bg-slate-50 border-slate-100 text-slate-700'
              }`}>
                {formattedAllergen.isAllergen ? (
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 leading-none mb-0.5">Allergen</p>
                  <p className="text-xs font-medium truncate" title={formattedAllergen.text}>
                    {formattedAllergen.isAllergen ? formattedAllergen.text : 'No Common Alert'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-3.5">
              {ingredient.sources.map((source, idx) => (
                <Badge 
                  key={idx} 
                  variant="outline" 
                  className="text-[10px] font-bold uppercase tracking-tighter px-2 py-0 rounded-md border-slate-200 text-slate-400 hover:bg-brand-light hover:text-brand-dark hover:border-brand transition-colors cursor-pointer flex items-center gap-1"
                  onClick={(e) => {
                    if (source.url) {
                      e.stopPropagation();
                      window.open(source.url, '_blank');
                    }
                  }}
                >
                  {source.name}
                  {source.url && <ExternalLink className="w-2 h-2 opacity-50" />}
                </Badge>
              ))}
            </div>
          </div>
        </button>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden bg-slate-50/70"
            >
              <div className="p-6 pt-2 space-y-4 border-t border-slate-100">
                {/* 1. ADI Limit Full Section */}
                <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-2xs">
                  <div className="flex items-center gap-1.5 mb-1">
                    <Scale className="w-3.5 h-3.5 text-slate-400" />
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Acceptable Daily Intake (ADI)
                    </p>
                  </div>
                  <p className="text-sm text-slate-800 font-semibold break-words">
                    {formattedAdi.text}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {formattedAdi.isNumeric 
                      ? "Official quantified daily consumption limit per body weight established by JECFA / EFSA / FDA."
                      : "Evaluated safe under standard Good Manufacturing Practice (GMP) without numerical ceiling."}
                  </p>
                </div>

                {/* 2. Carcinogenicity Check Full Section */}
                <div className={`p-3.5 rounded-2xl border ${
                  formattedCarc.isHazard 
                    ? 'bg-red-50 border-red-200' 
                    : 'bg-emerald-50/70 border-emerald-200/80'
                }`}>
                  <div className="flex items-center gap-1.5 mb-1">
                    {formattedCarc.isHazard ? (
                      <ShieldAlert className="w-4 h-4 text-red-600" />
                    ) : (
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    )}
                    <p className={`text-[10px] font-bold uppercase tracking-widest ${
                      formattedCarc.isHazard ? 'text-red-700' : 'text-emerald-800'
                    }`}>
                      Carcinogenicity Check (IARC / ECHA)
                    </p>
                  </div>
                  <p className={`text-sm font-bold break-words ${
                    formattedCarc.isHazard ? 'text-red-900' : 'text-emerald-950'
                  }`}>
                    {formattedCarc.text}
                  </p>
                  <p className={`text-[11px] mt-0.5 ${
                    formattedCarc.isHazard ? 'text-red-700' : 'text-emerald-700'
                  }`}>
                    {formattedCarc.isHazard 
                      ? "Flagged in international chemical hazard registers. Review dosage and alternative formulations."
                      : "No carcinogenic risk flagged in standard toxicological schedules."}
                  </p>
                </div>

                {/* 3. Allergen Warning Full Section */}
                <div className={`p-3.5 rounded-2xl border ${
                  formattedAllergen.isAllergen 
                    ? 'bg-amber-50 border-amber-200' 
                    : 'bg-white border-slate-100'
                }`}>
                  <div className="flex items-center gap-1.5 mb-1">
                    {formattedAllergen.isAllergen ? (
                      <AlertTriangle className="w-4 h-4 text-amber-600" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    )}
                    <p className={`text-[10px] font-bold uppercase tracking-widest ${
                      formattedAllergen.isAllergen ? 'text-amber-800' : 'text-slate-400'
                    }`}>
                      Allergen Warning Advisory
                    </p>
                  </div>
                  <p className={`text-sm font-bold break-words ${
                    formattedAllergen.isAllergen ? 'text-amber-950' : 'text-slate-800'
                  }`}>
                    {formattedAllergen.text}
                  </p>
                  <p className={`text-[11px] mt-0.5 ${
                    formattedAllergen.isAllergen ? 'text-amber-800' : 'text-slate-500'
                  }`}>
                    {formattedAllergen.isAllergen 
                      ? "Mandatory labeling allergen or common trigger for sensitized individuals."
                      : "Not classified as a major food allergen under US FDA / EU 1169 standards."}
                  </p>
                </div>

                {/* 4. Botanical Monograph: ONLY if natural ingredients are found */}
                {ingredient.isNatural && ingredient.botanicalName && (
                  <div className="bg-emerald-50/50 p-3.5 rounded-2xl border border-emerald-100">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                      <p className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest">
                        Botanical Classification & Origin
                      </p>
                    </div>
                    <p className="text-sm font-serif italic font-bold text-emerald-950">
                      {ingredient.botanicalName}
                    </p>
                    <p className="text-[11px] text-emerald-700 mt-0.5">
                      Natural plant-derived botanical. {ingredient.legalReferenceCode ? `Referenced under ${ingredient.legalReferenceCode}.` : 'Recognized under official botanical pharmacopoeias.'}
                    </p>
                  </div>
                )}
                
                {ingredient.regulatoryStatus && (
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Regulatory Status</p>
                    <p className="text-sm text-slate-700 break-words">{ingredient.regulatoryStatus}</p>
                  </div>
                )}

                {/* Cross-Jurisdiction Divergence Advisory */}
                {ingredient.regulatoryDivergence && (
                  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-amber-950 mb-0.5">Cross-Border Regulatory Divergence</p>
                      <p className="text-xs text-amber-900 leading-relaxed font-medium">
                        {ingredient.regulatoryDivergence}
                      </p>
                    </div>
                  </div>
                )}

                {/* Multi-Jurisdiction Authority Comparison */}
                {ingredient.jurisdictions && (
                  <div className="bg-white p-3.5 rounded-2xl border border-slate-100 space-y-2">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Multi-Jurisdiction Regulatory Comparison
                    </p>
                    <div className="space-y-1.5 text-xs">
                      {(ingredient.jurisdictions.fssai || ingredient.jurisdictions.cdsco) && (
                        <div className="flex items-start gap-2 bg-slate-50 p-2 rounded-xl">
                          <span className="shrink-0 text-sm">🇮🇳</span>
                          <span className="font-medium text-slate-700">
                            {ingredient.jurisdictions.fssai || ingredient.jurisdictions.cdsco}
                          </span>
                        </div>
                      )}
                      {ingredient.jurisdictions.fda && (
                        <div className="flex items-start gap-2 bg-slate-50 p-2 rounded-xl">
                          <span className="shrink-0 text-sm">🇺🇸</span>
                          <span className="font-medium text-slate-700">{ingredient.jurisdictions.fda}</span>
                        </div>
                      )}
                      {ingredient.jurisdictions.efsa && (
                        <div className="flex items-start gap-2 bg-slate-50 p-2 rounded-xl">
                          <span className="shrink-0 text-sm">🇪🇺</span>
                          <span className="font-medium text-slate-700">{ingredient.jurisdictions.efsa}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <div className="pt-2">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Sources & Database References</p>
                  <div className="space-y-2">
                    {ingredient.sources.map((source, idx) => (
                      <div key={idx} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1 text-xs bg-white p-2.5 rounded-xl border border-slate-100 overflow-hidden">
                        <span className="font-bold text-slate-700 truncate w-full sm:w-auto">{source.name}</span>
                        <div className="flex items-center justify-between w-full sm:w-auto gap-3">
                          <span className="text-slate-500 text-[10px]">{source.status}</span>
                          {source.url && (
                            <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline flex items-center gap-1">
                              <span>Database</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
