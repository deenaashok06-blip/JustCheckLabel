/**
 * Copyright (c) 2026 Deena Ashok. All Rights Reserved.
 */
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ShieldCheck, FileText, Mail, Lock, UserCheck, BarChart3, DatabaseZap } from 'lucide-react';
import Logo from "./Logo";

interface DisclaimerProps {
  isOpen: boolean;
  onAccept: () => void;
}

export default function Disclaimer({ isOpen, onAccept }: DisclaimerProps) {
  const [activeTab, setActiveTab] = useState<'disclaimer' | 'dpdp'>('disclaimer');

  return (
    <Dialog open={isOpen}>
      <DialogContent className="sm:max-w-lg border-none shadow-2xl rounded-[32px] p-6 sm:p-8 bg-white max-h-[90vh] flex flex-col overflow-hidden">
        <DialogHeader className="flex flex-col items-center gap-3">
          <Logo variant="icon" className="w-12 h-12" />
          <DialogTitle className="text-xl sm:text-2xl font-black text-center text-slate-900 tracking-tight">
            Legal & Privacy Transparency
          </DialogTitle>
          
          {/* Tabs Selector */}
          <div className="flex bg-slate-100 p-1 rounded-2xl w-full max-w-sm mt-1">
            <button
              onClick={() => setActiveTab('disclaimer')}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'disclaimer'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              Safety Disclaimer
            </button>
            <button
              onClick={() => setActiveTab('dpdp')}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'dpdp'
                  ? 'bg-brand text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              DPDP Act Notice
            </button>
          </div>
        </DialogHeader>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto pr-1 my-4 text-slate-600 leading-relaxed text-sm">
          {activeTab === 'disclaimer' ? (
            <div className="space-y-4">
              <div className="bg-amber-50 border border-amber-200/60 rounded-2xl p-4 text-amber-950">
                <p className="font-semibold text-xs uppercase tracking-wider text-amber-800 mb-1">Non-Medical Reference Advisory (SaMD Notice)</p>
                <p className="text-xs leading-relaxed">
                  JustCheck is strictly an educational public reference tool. It is <strong>NOT a Medical Device or Software as a Medical Device (SaMD)</strong> under CDSCO Medical Device Rules (2017) or US FDA regulations. It does not provide medical diagnosis, clinical treatment recommendations, or personalized dosage prescriptions. Always consult a licensed medical doctor (MBBS/MD) or pharmacist for medication guidance.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 text-sm mb-1.5">Official Regulatory Grounding</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  All ingredient safety insights, E-codes, Acceptable Daily Intake (ADI) benchmarks, and warnings are sourced directly from publicly accessible regulatory gazettes and databases, including the <strong>FDA</strong> (United States), <strong>FSSAI</strong> (India), <strong>WHO/JECFA</strong>, <strong>EFSA</strong> (Europe), and <strong>ECHA</strong>.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 text-sm mb-1.5">Individual Allergies & Health Sensitivities</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Individual biochemical reactions to food additives, preservatives, and cosmetic ingredients vary. Always consult a qualified medical professional for specific allergies or dietary constraints.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 text-sm mb-1.5">Objective Regulatory Status</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  A "Caution" or "Unsafe" rating indicates an established regulatory limitation or scientific restriction by a recognized health authority, not a subjective opinion.
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">Authoritative Portals:</p>
                <p className="text-[11px] text-slate-400">
                  FDA (fda.gov) · FSSAI (fssai.gov.in) · WHO/JECFA (who.int) · EFSA (efsa.europa.eu) · ECHA (echa.europa.eu) · CDSCO (cdsco.gov.in)
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-emerald-50 border border-emerald-200/60 rounded-2xl p-4 text-emerald-950">
                <div className="flex items-center gap-2 mb-1">
                  <Lock className="w-4 h-4 text-emerald-700 shrink-0" />
                  <p className="font-bold text-xs uppercase tracking-wider text-emerald-800">DPDP Act (2023) Compliance</p>
                </div>
                <p className="text-xs text-emerald-900 leading-relaxed">
                  JustCheck is engineered with <strong>Privacy by Design</strong> under the Digital Personal Data Protection Act, 2023 (India).
                </p>
              </div>

              {/* Principle 1: Zero Personal Data & Zero Image Retention */}
              <div className="flex items-start gap-3 bg-slate-50 p-3.5 rounded-2xl">
                <DatabaseZap className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-xs mb-1">1. Zero Personal Data & Ephemeral Image Processing (Sec. 6 & 8)</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    We do <strong>NOT</strong> collect or retain any personal data—no user accounts, names, phone numbers, email addresses, device fingerprints, or user photos. Label images are processed ephemerally in volatile memory strictly to extract ingredient text during your scan session and are discarded immediately.
                  </p>
                </div>
              </div>

              {/* Principle 2: Non-Personal Product & Industry Research Data */}
              <div className="flex items-start gap-3 bg-slate-50 p-3.5 rounded-2xl">
                <BarChart3 className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-xs mb-1">2. Anonymized Product Trends & R&D Research Data</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    To support scientific food safety studies, clean-label initiatives, and consumer transparency research, JustCheck aggregates <strong>strictly non-personal, product-level intelligence</strong>. This includes general product names, categories (Food, Cosmetics, Household), detected ingredient compositions, regulatory safety ratings, and anonymized scan frequencies. This statistical data cannot be linked to any individual user and is utilized for research, academic benchmarking, and product formulation improvement by industry partners.
                  </p>
                </div>
              </div>

              {/* Principle 3: Children's Data Protection */}
              <div className="flex items-start gap-3 bg-slate-50 p-3.5 rounded-2xl">
                <ShieldCheck className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-xs mb-1">3. Children's Data Protection (Sec. 9)</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    JustCheck analyzes product formulations (including baby foods & infant skincare) for parent awareness. The app does not profile, target, or process any personal data of children.
                  </p>
                </div>
              </div>

              {/* App Support & Grievances */}
              <div className="bg-slate-900 text-white p-4 rounded-2xl border border-slate-800">
                <div className="flex items-center gap-2 mb-2">
                  <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                  <h4 className="font-bold text-xs uppercase tracking-wider text-emerald-400">
                    App Support & Grievances
                  </h4>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mb-2">
                  For any app-related queries, suggestions, or grievances, please reach out to us at:
                </p>
                <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/50 flex items-center justify-between">
                  <span className="text-xs text-slate-300">Contact Email:</span>
                  <a 
                    href="mailto:justchecklabel@gmail.com" 
                    className="text-emerald-400 underline font-semibold hover:text-emerald-300 text-xs"
                  >
                    justchecklabel@gmail.com
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="sm:justify-center mt-2">
          <Button 
            onClick={onAccept}
            className="w-full bg-brand hover:bg-brand-dark text-white font-bold py-6 rounded-2xl text-base shadow-lg shadow-brand/20 transition-all active:scale-95 cursor-pointer"
          >
            I Understand & Acknowledge
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

