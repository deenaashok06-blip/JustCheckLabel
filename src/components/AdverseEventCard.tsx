/**
 * Copyright (c) 2026 Deena Ashok. All Rights Reserved.
 */
import { useState } from 'react';
import { AdverseEventData } from '@/types';
import { 
  Activity, 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Info, 
  ShieldAlert, 
  HelpCircle,
  ExternalLink,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface AdverseEventCardProps {
  data?: AdverseEventData;
  productName?: string;
}

export default function AdverseEventCard({ data, productName }: AdverseEventCardProps) {
  const [showFaq, setShowFaq] = useState(false);

  // If no data is passed (or for preview), provide a default well-balanced representation
  const eventData: AdverseEventData = data || {
    substanceName: productName || 'Active Pharmaceutical Ingredient',
    totalReports: 14200,
    indicator: 'Typical',
    trend: {
      direction: 'stable',
      percentageChange: -2,
      period: 'Last 12–24 months',
      summary: 'Reporting volume is consistent with expected population-level prescription rates.'
    },
    topReactions: [
      { reaction: 'Nausea or upset stomach', percentage: 14 },
      { reaction: 'Headache', percentage: 11 },
      { reaction: 'Dizziness or lightheadedness', percentage: 8 },
      { reaction: 'Mild skin rash / itching', percentage: 6 }
    ],
    severityMix: {
      mildNonSeriousPercent: 76,
      hospitalizationPercent: 18,
      otherSeriousPercent: 6
    },
    surveillanceSource: 'openFDA FAERS Database'
  };

  const getIndicatorBadge = (indicator: AdverseEventData['indicator']) => {
    switch (indicator) {
      case 'Elevated recent reports':
        return {
          bg: 'bg-amber-50 border-amber-200/80 text-amber-900',
          dot: 'bg-amber-500',
          label: 'Elevated Recent Reports'
        };
      case 'Limited data':
        return {
          bg: 'bg-slate-100 border-slate-200 text-slate-700',
          dot: 'bg-slate-400',
          label: 'Limited Baseline Data'
        };
      case 'Typical':
      default:
        return {
          bg: 'bg-emerald-50 border-emerald-200/80 text-emerald-900',
          dot: 'bg-emerald-500',
          label: 'Typical Reporting Volume'
        };
    }
  };

  const indicatorConfig = getIndicatorBadge(eventData.indicator);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden text-slate-800">
      {/* Header Bar */}
      <div className="p-5 border-b border-slate-100 bg-slate-50/70 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Activity className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 leading-tight">
                US FDA FAERS Surveillance Signal (Reference Only)
              </h3>
              <p className="text-[11px] text-slate-500 font-medium">
                Voluntary US Post-Market Incident Registry · Non-Causal
              </p>
            </div>
          </div>

          {/* Single Risk Indicator (Framed purely as report volume, NOT danger score) */}
          <div className={`px-2.5 py-1 rounded-full border text-[11px] font-bold flex items-center gap-1.5 shrink-0 ${indicatorConfig.bg}`}>
            <span className={`w-2 h-2 rounded-full ${indicatorConfig.dot}`} />
            <span>{indicatorConfig.label}</span>
          </div>
        </div>

        {eventData.substanceName && (
          <p className="text-xs text-slate-500 mt-1">
            Monitoring active substance: <strong className="text-slate-800 font-semibold">{eventData.substanceName}</strong>
          </p>
        )}
      </div>

      <div className="p-5 space-y-6">
        {/* Metric 1: Report Volume Trend (12-24 Months) */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                12–24 Month Volume Trend
              </span>
              <button 
                onClick={() => setShowFaq(!showFaq)}
                className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                title="What does this mean?"
              >
                <HelpCircle className="w-3.5 h-3.5" />
              </button>
            </div>
            <span className="text-[11px] font-medium text-slate-500">
              {eventData.trend.period}
            </span>
          </div>

          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3.5 flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
              eventData.trend.direction === 'rising' 
                ? 'bg-amber-100 text-amber-800' 
                : eventData.trend.direction === 'decreasing'
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-slate-200/80 text-slate-700'
            }`}>
              {eventData.trend.direction === 'rising' && <TrendingUp className="w-5 h-5" />}
              {eventData.trend.direction === 'decreasing' && <TrendingDown className="w-5 h-5" />}
              {eventData.trend.direction === 'stable' && <Minus className="w-5 h-5" />}
              {eventData.trend.direction === 'insufficient_data' && <HelpCircle className="w-5 h-5" />}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-2">
                <span className="text-xs font-bold text-slate-900">
                  {eventData.trend.direction === 'stable' && 'Stable reporting rate'}
                  {eventData.trend.direction === 'rising' && `Modest increase (${eventData.trend.percentageChange ? `+${eventData.trend.percentageChange}%` : 'recent uptick'})`}
                  {eventData.trend.direction === 'decreasing' && `Decreasing trend (${eventData.trend.percentageChange}%)`}
                  {eventData.trend.direction === 'insufficient_data' && 'Limited historical data'}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 leading-snug mt-0.5">
                {eventData.trend.summary}
              </p>
            </div>
          </div>
        </div>

        {/* Metric 2: Top Reported Reactions (Plain Language) */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Commonly Reported Symptoms
            </span>
            <span className="text-[10px] text-slate-400">
              Plain-language translations
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {eventData.topReactions.map((item, idx) => (
              <div 
                key={idx}
                className="bg-slate-100/80 hover:bg-slate-100 border border-slate-200/60 px-3 py-1.5 rounded-xl text-xs font-medium text-slate-700 flex items-center gap-1.5 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <span>{item.reaction}</span>
                {item.percentage && (
                  <span className="text-[10px] text-slate-400 font-semibold ml-0.5">
                    (~{item.percentage}%)
                  </span>
                )}
              </div>
            ))}
          </div>
          <p className="text-[10px] text-slate-400 mt-2 leading-relaxed">
            *Observed in spontaneous voluntary submissions; does not establish medical causation.
          </p>
        </div>

        {/* Metric 3: Severity Mix (Calm Segmented Bar) */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Reported Outcome Breakdown
            </span>
            <span className="text-[11px] font-semibold text-slate-600">
              {eventData.severityMix.mildNonSeriousPercent}% Non-Serious
            </span>
          </div>

          {/* Segmented Bar */}
          <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden flex shadow-inner">
            <div 
              style={{ width: `${eventData.severityMix.mildNonSeriousPercent}%` }}
              className="bg-emerald-500 h-full transition-all duration-500"
              title={`Mild / Non-serious: ${eventData.severityMix.mildNonSeriousPercent}%`}
            />
            <div 
              style={{ width: `${eventData.severityMix.hospitalizationPercent}%` }}
              className="bg-amber-400 h-full transition-all duration-500"
              title={`Involving Hospital Care: ${eventData.severityMix.hospitalizationPercent}%`}
            />
            <div 
              style={{ width: `${eventData.severityMix.otherSeriousPercent}%` }}
              className="bg-slate-400 h-full transition-all duration-500"
              title={`Other Serious Outcomes: ${eventData.severityMix.otherSeriousPercent}%`}
            />
          </div>

          {/* Legend */}
          <div className="grid grid-cols-3 gap-2 mt-2.5 text-[11px]">
            <div className="flex items-center gap-1.5 text-slate-600">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
              <span className="truncate">Mild/Outpatient ({eventData.severityMix.mildNonSeriousPercent}%)</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-600">
              <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
              <span className="truncate">Hospital Care ({eventData.severityMix.hospitalizationPercent}%)</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-600">
              <span className="w-2 h-2 rounded-full bg-slate-400 shrink-0" />
              <span className="truncate">Other Serious ({eventData.severityMix.otherSeriousPercent}%)</span>
            </div>
          </div>
        </div>

        {/* Calm Clinical Reassurance Box */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 flex items-start gap-2.5">
          <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
          <div className="text-[11px] text-slate-600 leading-relaxed">
            <p className="font-semibold text-slate-800 mb-0.5">Understanding Surveillance Data:</p>
            <p>
              FAERS collects voluntary, spontaneous reports from doctors and patients in the United States. High report volume reflects high market usage, <strong>not proven causation</strong>.
              <strong> Never discontinue or alter prescribed medication without consulting your doctor or pharmacist.</strong>
            </p>
          </div>
        </div>

        {/* Indian Pharmacovigilance (PvPI) Context Box */}
        <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-3.5 flex items-start gap-2.5">
          <span className="text-base shrink-0">🇮🇳</span>
          <div className="text-[11px] text-amber-900 leading-relaxed">
            <p className="font-bold text-amber-950 mb-0.5">Indian Pharmacovigilance (PvPI / IPC) Advisory:</p>
            <p>
              In India, Adverse Drug Reactions (ADRs) are collected independently by the <strong>Indian Pharmacopoeia Commission (IPC / CDSCO)</strong> across medical centres. 
              Report adverse drug reactions in India via the national toll-free helpline <strong>1800-180-3024</strong> or the <strong>ADR PvPI mobile app</strong>.
            </p>
          </div>
        </div>

        {/* Collapsible Guidance Notes */}
        {showFaq && (
          <div className="border-t border-slate-100 pt-3 text-xs text-slate-500 space-y-2 animate-in fade-in duration-200">
            <p>
              <strong>Why does volume change?</strong> Trends can shift due to seasonal prescribing, media attention, or broad population usage, rather than product safety changes.
            </p>
            <p>
              <strong>Source:</strong> U.S. Food and Drug Administration (FDA) openFDA Drug Event Endpoint.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
