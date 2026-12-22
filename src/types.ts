/**
 * Copyright (c) 2026 Deena Ashok. All Rights Reserved.
 */
export type SafetyLevel = 'Safe' | 'Caution' | 'Unsafe';
export type IngredientColor = 'Green' | 'Yellow' | 'Red';

export interface SourceInfo {
  name: string;
  status: string;
  url?: string;
}

export interface Ingredient {
  name: string;
  use: string;
  color: IngredientColor;
  sideEffects: string;
  sources: SourceInfo[];
  adiLimit?: string;
  regulatoryStatus?: string;
  carcinogenicity?: string;
  allergenWarning?: string;
  isLiveUpdate?: boolean;
  botanicalName?: string;
  legalReferenceCode?: string;
  isNatural?: boolean;
  jurisdictions?: {
    fssai?: string; // India Food Authority
    cdsco?: string; // India Central Drugs Standard Control
    fda?: string;   // US Food & Drug Administration
    efsa?: string;  // European Food Safety Authority
  };
  regulatoryDivergence?: string;
  isMonographVerified?: boolean;
}

export type LevelRating = 'Low' | 'Moderate' | 'High' | 'Not Applicable';

export type AdverseEventSignal = 'Typical' | 'Elevated recent reports' | 'Limited data';

export interface AdverseEventReaction {
  reaction: string;
  count?: number;
  percentage?: number;
}

export interface AdverseEventData {
  substanceName: string;
  totalReports: number;
  indicator: AdverseEventSignal;
  trend: {
    direction: 'rising' | 'stable' | 'decreasing' | 'insufficient_data';
    percentageChange?: number;
    period: string;
    summary: string;
  };
  topReactions: AdverseEventReaction[];
  severityMix: {
    mildNonSeriousPercent: number;
    hospitalizationPercent: number;
    otherSeriousPercent: number;
  };
  surveillanceSource?: string;
  contextNote?: string;
}

export interface CosmeticProfile {
  isParabenFree: boolean;
  isSulfateFree: boolean;
  hasFragranceAllergens: boolean;
  detectedFragranceAllergens: string[];
  dermatologicalStandard: string;
  routineClashes?: string[];
  layeringRules?: string[];
}

export interface KeyUseCategory {
  category: string;
  items: string[];
}

export interface HowToTakeGuide {
  administration: string;
  withFood: string;
  dosageFrequency: string;
}

export interface StructuredMedicineWarning {
  topic: string;
  details: string;
  sourceJournal?: string;
}

export interface MedicineProfile {
  therapeuticPurpose: string;
  indication: string;
  medicineOverview?: string;
  howItWorks?: string;
  dosageWindow?: string;
  activeSubstances: string[];
  scheduleClass?: string;
  keyUses?: KeyUseCategory[];
  howToTake?: HowToTakeGuide;
  clinicalWarnings?: StructuredMedicineWarning[];
  knownDrugInteractions?: string[];
  foodInteractions?: string[];
}

export type InteractionSeverity = 'High' | 'Moderate' | 'Low' | 'Synergistic';

export interface InteractionAlert {
  itemA: string;
  itemB: string;
  severity: InteractionSeverity;
  headline: string;
  mechanism: string;
  clinicalEffect: string;
  actionableAdvice: string;
  evidenceSource?: string;
}

export interface InteractionReport {
  overallRisk: 'High Risk' | 'Caution' | 'Compatible' | 'Synergistic';
  summary: string;
  alerts: InteractionAlert[];
  dietaryRules?: string[];
  timingAdvice?: string;
  category: 'Medicine-Drug' | 'Medicine-Food' | 'Cosmetic-Skincare' | 'Cosmetic-Drug' | 'General';
}

export interface ScanResult {
  productName: string;
  category: string;
  overallScore: SafetyLevel;
  verdict: string;
  ingredients: Ingredient[];
  allergensFound: string[];
  warnings: string[];
  sugarLevel?: LevelRating;
  saltLevel?: LevelRating;
  sugarDetails?: string;
  saltDetails?: string;
  cosmeticProfile?: CosmeticProfile;
  medicineProfile?: MedicineProfile;
  adverseEvents?: AdverseEventData;
  timestamp?: string;
  evaluationBasis?: string;
  interactionReport?: InteractionReport;
}

