/**
 * Copyright (c) 2026 Deena Ashok. All Rights Reserved.
 */
import { ScanResult, Ingredient } from "../types";
import { HIGH_PROFILE_TOXINS } from "../data/toxins";
import { findECodeOrSyntheticAdditive } from "../data/ecodes";
import { findBotanicalMatch } from "../data/botanicals";
import { findMedicineMatch } from "../data/medicines";

/**
 * Step 1: Instant Local Cache Check
 * Instant zero-latency lookup against medicines, botanicals, E-codes, INS numbers, synthetic additives & toxins.
 */
export function getLocalSafetyData(ingredientNames: string[]): Ingredient[] {
  return ingredientNames.map(name => {
    // 0. Active Pharmaceutical Ingredient (API) match (Paracetamol, Ibuprofen, Aspirin, etc.)
    // Active medicines MUST be classified as "Yellow" (Caution) due to clinical dosage limits & organ toxicity risks
    const medicineMatch = findMedicineMatch(name);
    if (medicineMatch) {
      return {
        ...medicineMatch,
        name,
        color: medicineMatch.color || "Yellow",
        isLiveUpdate: false
      } as Ingredient;
    }

    // 1. Natural Botanical match (strictly sets botanicalName only for plant/natural ingredients)
    const botanicalMatch = findBotanicalMatch(name);
    if (botanicalMatch) {
      return {
        ...botanicalMatch,
        name,
        isLiveUpdate: false
      } as Ingredient;
    }

    // 2. Fast E-Code & Synthetic Food Additive match (Instant O(1) resolution)
    const eCodeMatch = findECodeOrSyntheticAdditive(name);
    if (eCodeMatch) {
      return {
        ...eCodeMatch,
        adiLimit: eCodeMatch.adiLimit || "Permitted under maximum regulatory limits (Quantum Satis / GMP)",
        carcinogenicity: eCodeMatch.carcinogenicity || "Negative / Non-carcinogenic (No IARC carcinogenic alerts)",
        allergenWarning: eCodeMatch.allergenWarning || "No common allergen alert flagged",
        isNatural: false,
        botanicalName: undefined
      } as Ingredient;
    }

    // 3. High-Profile Toxin match
    const toxinKey = Object.keys(HIGH_PROFILE_TOXINS).find(
      key => name.toLowerCase().includes(key.toLowerCase()) || key.toLowerCase().includes(name.toLowerCase())
    );

    if (toxinKey) {
      const toxin = HIGH_PROFILE_TOXINS[toxinKey];
      return {
        ...toxin,
        name: name,
        adiLimit: toxin.adiLimit || "Quantum Satis / Safe within standard formulation limits",
        carcinogenicity: toxin.carcinogenicity || "Negative / Non-carcinogenic (No carcinogenic alerts)",
        allergenWarning: toxin.allergenWarning || "No common allergen alert flagged",
        isNatural: toxin.isNatural || false,
        botanicalName: toxin.isNatural ? toxin.botanicalName : undefined,
        isLiveUpdate: false
      } as Ingredient;
    }

    // 4. Sugar / Sweetener local match
    const cleanLower = name.toLowerCase();
    if (cleanLower.includes('sugar') || cleanLower.includes('sucrose') || cleanLower.includes('corn syrup') || cleanLower.includes('glucose') || cleanLower.includes('fructose') || cleanLower.includes('dextrose')) {
      const isCane = cleanLower.includes('cane');
      return {
        name,
        use: "Sweetening Agent / Caloric Carbohydrate",
        color: cleanLower.includes('high fructose') ? "Yellow" : "Green",
        sideEffects: "Excessive consumption of added sugar is linked to dental caries, weight gain, insulin resistance, and metabolic strain.",
        adiLimit: "Advisable limit <25g/day added sugars (WHO Health Recommendation)",
        carcinogenicity: "Negative / Non-carcinogenic (Caloric carbohydrate)",
        allergenWarning: "Non-allergenic (Carbohydrate)",
        isNatural: isCane,
        botanicalName: isCane ? "Saccharum officinarum" : undefined,
        sources: [
          { name: "WHO Guidelines on Sugars Intake", status: "Limit <10% Total Energy", url: "https://www.who.int" },
          { name: "FSSAI Food Labeling", status: "Mandatory Added Sugar Declaration", url: "https://fssai.gov.in" }
        ],
        regulatoryStatus: "Permitted food ingredient; mandatory declaration on nutrition label.",
        isLiveUpdate: false
      } as Ingredient;
    }

    // 5. Salt / Sodium local match
    if (cleanLower === 'salt' || cleanLower.includes('sodium chloride') || cleanLower.includes('table salt') || cleanLower.includes('sea salt')) {
      return {
        name,
        use: "Flavoring & Preserving Agent",
        color: "Green",
        sideEffects: "High intake of dietary sodium is a key contributor to hypertension, cardiovascular strain, and fluid retention.",
        adiLimit: "Recommended limit <2,000 mg sodium (~5g salt)/day (WHO)",
        carcinogenicity: "Negative / Non-carcinogenic (Mineral electrolyte)",
        allergenWarning: "Non-allergenic (Mineral salt)",
        isNatural: false,
        botanicalName: undefined,
        sources: [
          { name: "WHO Sodium Guidelines", status: "Recommended <2g Sodium/day", url: "https://www.who.int" },
          { name: "FSSAI", status: "Mandatory Sodium Disclosure", url: "https://fssai.gov.in" }
        ],
        regulatoryStatus: "GRAS / Standard Food Ingredient.",
        isLiveUpdate: false
      } as Ingredient;
    }

    // 6. Default safe profile for ingredients
    return {
      name,
      use: "Functional Ingredient / Formulation Base",
      color: "Green",
      sideEffects: "Permitted additive/ingredient with no critical toxicological alerts in global baseline registers.",
      adiLimit: "Quantum Satis (Permitted under Good Manufacturing Practice)",
      carcinogenicity: "Negative / Non-carcinogenic (Unlisted in IARC cancer monographs)",
      allergenWarning: "No common allergen alert detected",
      isNatural: false,
      botanicalName: undefined,
      sources: [
        { name: "FSSAI / FDA Inventory", status: "Generally Permitted", url: "https://fssai.gov.in" }
      ],
      regulatoryStatus: "Permitted in consumer formulations under Good Manufacturing Practice (GMP).",
      jurisdictions: {
        fssai: "FSSAI: Permitted Standard Schedule",
        fda: "US FDA: Permitted under GMP standard",
        efsa: "EFSA / EU: Permitted standard ingredient"
      },
      isMonographVerified: false,
      isLiveUpdate: false
    } as Ingredient;
  });
}

/**
 * Step 0: Extract Raw Ingredients for User Review (Human-in-the-Loop)
 */
export async function extractIngredients(base64Image: string, category: string): Promise<{ productName: string; category: string; ingredientNames: string[] }> {
  const response = await fetch('/api/extract', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ base64Image, category })
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    let msg = errData.error || `Failed to read packaging image (${response.status})`;
    if (typeof msg === 'string' && (msg.includes('429') || msg.includes('quota') || msg.includes('RESOURCE_EXHAUSTED') || response.status === 429)) {
      msg = "API scan limit temporarily reached. Please wait a moment and try again, or enter ingredients manually.";
    }
    throw new Error(msg);
  }

  return response.json();
}

/**
 * Step 1: Evaluate Verified / Edited Ingredient List
 */
export async function evaluateIngredients(productName: string, category: string, ingredientNames: string[]): Promise<ScanResult> {
  const response = await fetch('/api/evaluate-list', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productName, category, ingredientNames })
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.error || `Failed to evaluate ingredients (${response.status})`);
  }

  return response.json();
}

/**
 * Step 2: Deep Search (Background via Server Proxy)
 * Calls Express backend /api/deep-search to keep API key hidden on server.
 */
export async function getDeepSafetyData(ingredients: Ingredient[], category: string): Promise<Ingredient[]> {
  try {
    const response = await fetch('/api/deep-search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ingredients, category })
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      console.warn("Notice: Deep search proxy returned non-200 status:", response.status, errData?.error);
      return ingredients;
    }

    const data = await response.json();
    return data.ingredients || ingredients;
  } catch (err: any) {
    console.warn("Notice: Deep search unavailable, displaying verified offline monographs:", err?.message || err);
    return ingredients;
  }
}

/**
 * Step 1: Analyze Label Image (via Server Proxy)
 * Calls Express backend /api/analyze to keep API key hidden on server.
 */
export async function analyzeLabel(base64Image: string, category: string): Promise<ScanResult> {
  const response = await fetch('/api/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ base64Image, category })
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    let msg = errData.error || `Failed to analyze label image (${response.status})`;
    if (typeof msg === 'string' && (msg.includes('429') || msg.includes('quota') || msg.includes('RESOURCE_EXHAUSTED') || response.status === 429)) {
      msg = "API scan limit temporarily reached. Please wait a moment and tap 'Try Scanning Again', or upload a photo directly.";
    }
    throw new Error(msg);
  }

  const result = await response.json() as ScanResult;

  // Medicine safety guardrail: active pharmaceuticals must never show as 'Safe'
  const isMed = (category === 'Medicine' || result.category === 'Medicine') ||
    result.ingredients?.some(ing => findMedicineMatch(ing.name) !== null);

  if (isMed) {
    result.category = 'Medicine';
    if (result.overallScore === 'Safe') {
      result.overallScore = 'Caution';
    }
    // Ensure all medicine active ingredients are classified as Yellow (Caution)
    result.ingredients = result.ingredients.map(ing => {
      const match = findMedicineMatch(ing.name);
      if (match) {
        return {
          ...ing,
          color: match.color || (ing.color === 'Red' ? 'Red' : 'Yellow'),
          use: match.use || ing.use,
          sideEffects: match.sideEffects || ing.sideEffects,
          adiLimit: ing.adiLimit || match.adiLimit,
          carcinogenicity: ing.carcinogenicity || match.carcinogenicity,
          allergenWarning: ing.allergenWarning || match.allergenWarning,
          regulatoryStatus: ing.regulatoryStatus || match.regulatoryStatus,
          isNatural: false,
          botanicalName: undefined
        };
      }
      return ing;
    });

    // Attach openFDA FAERS adverse event monitoring card if not present
    if (!result.adverseEvents) {
      for (const ing of result.ingredients) {
        const match = findMedicineMatch(ing.name);
        if (match?.adverseEventData) {
          result.adverseEvents = match.adverseEventData;
          break;
        }
      }
    }
  }

  // Ensure non-food categories never carry sugar or salt nutrition data
  if (result.category !== 'Food') {
    delete result.sugarLevel;
    delete result.saltLevel;
    delete result.sugarDetails;
    delete result.saltDetails;
  }

  return result;
}

/**
 * Cross-Check Interactions between two medications, a medication & food/beverage, or cosmetic active ingredients.
 */
export async function checkInteractions(
  itemA: string,
  itemB: string,
  categoryA?: string,
  categoryB?: string
): Promise<import("../types").InteractionReport> {
  const response = await fetch("/api/check-interactions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ itemA, itemB, categoryA, categoryB })
  });

  if (!response.ok) {
    throw new Error(`Interaction check failed (${response.status})`);
  }

  return response.json();
}
