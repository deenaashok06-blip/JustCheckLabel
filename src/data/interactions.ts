/**
 * Copyright (c) 2026 Deena Ashok. All Rights Reserved.
 * Multi-Product Clinical & Dermatological Interaction Rules Matrix
 * Covers:
 *  - Drug-Drug Interactions (NSAIDs, Analgesics, Antibiotics, Antihypertensives, Antacids)
 *  - Drug-Food & Alcohol Interactions (Milk, Grapefruit, Alcohol, Caffeine, High-sodium)
 *  - Cosmetic Active Clashes (Retinol, AHA/BHA, Benzoyl Peroxide, Vitamin C, Peptides)
 *  - Cosmetic-Drug Cross-Interactions (Oral Retinoids + Topical Acids)
 */

import { InteractionAlert, InteractionReport } from "../types";

export interface KnownRule {
  keywordsA: string[];
  keywordsB: string[];
  alert: InteractionAlert;
  category: 'Medicine-Drug' | 'Medicine-Food' | 'Cosmetic-Skincare' | 'Cosmetic-Drug' | 'General';
}

export const KNOWN_INTERACTION_RULES: KnownRule[] = [
  // 1. NSAIDs + Aspirin
  {
    keywordsA: ["naproxen", "naprostrong", "ibuprofen", "combiflam", "brufen", "diclofenac", "voveran"],
    keywordsB: ["aspirin", "ecosprin", "disprin", "acetylsalicylic acid"],
    category: "Medicine-Drug",
    alert: {
      itemA: "NSAID Analgesic",
      itemB: "Aspirin",
      severity: "High",
      headline: "Severe Gastrointestinal Bleeding Hazard & Reduced Cardioprotection",
      mechanism: "Both substances concurrently inhibit cyclooxygenase-1 (COX-1) enzymes and gastric mucosal prostaglandin synthesis, while simultaneously suppressing platelet aggregation.",
      clinicalEffect: "Multiplies the risk of acute stomach ulceration, GI micro-bleeding, and perforation. Competitive binding to platelets can also negate the cardioprotective antiplatelet effect of daily low-dose aspirin.",
      actionableAdvice: "Do NOT take concurrently without direct physician instruction. If both are necessary, doctors typically co-prescribe a protective proton pump inhibitor (e.g. Omeprazole/Pantoprazole).",
      evidenceSource: "US FDA Boxed Warning on NSAIDs & The Lancet Gastroenterology Review"
    }
  },

  // 2. Dual NSAID co-ingestion
  {
    keywordsA: ["naproxen", "naprostrong"],
    keywordsB: ["ibuprofen", "brufen", "combiflam", "diclofenac", "voveran", "piroxicam", "aceclofenac"],
    category: "Medicine-Drug",
    alert: {
      itemA: "Naproxen",
      itemB: "Another NSAID (Ibuprofen / Diclofenac / Aceclofenac)",
      severity: "High",
      headline: "Dangerous Compounding NSAID Toxicity",
      mechanism: "Double inhibition of renal and gastric prostaglandins without any added therapeutic analgesic benefit.",
      clinicalEffect: "Exponentially increases the incidence of severe gastric ulceration, acute renal impairment, fluid retention, and blood pressure spikes.",
      actionableAdvice: "Never take two systemic NSAIDs together. Use only one NSAID at the lowest effective dose as prescribed by your doctor.",
      evidenceSource: "CDSCO Drug Safety Alert & British Journal of Clinical Pharmacology"
    }
  },

  // 3. Paracetamol + Alcohol
  {
    keywordsA: ["paracetamol", "acetaminophen", "dolo", "crocin", "calpol", "panadol", "pacimol"],
    keywordsB: ["alcohol", "beer", "wine", "liquor", "ethanol", "whiskey", "vodka"],
    category: "Medicine-Food",
    alert: {
      itemA: "Paracetamol (Acetaminophen)",
      itemB: "Alcohol",
      severity: "High",
      headline: "Acute Hepatic Necrosis & Liver Overload Risk",
      mechanism: "Alcohol induces the liver CYP2E1 enzyme pathway, dramatically accelerating the conversion of paracetamol into N-acetyl-p-benzoquinone imine (NAPQI), a potent hepatotoxin that depletes liver glutathione stores.",
      clinicalEffect: "Significant risk of acute liver injury, toxic hepatitis, and liver necrosis, even at standard therapeutic paracetamol doses.",
      actionableAdvice: "Avoid all alcoholic beverages while taking paracetamol or combination cold medications. Maintain total paracetamol intake below 2,000 mg/day if alcohol is consumed regularly.",
      evidenceSource: "American Association for the Study of Liver Diseases (AASLD) & CDSCO"
    }
  },

  // 4. NSAIDs + Alcohol
  {
    keywordsA: ["naproxen", "naprostrong", "ibuprofen", "combiflam", "aspirin", "diclofenac"],
    keywordsB: ["alcohol", "beer", "wine", "liquor", "whiskey", "vodka"],
    category: "Medicine-Food",
    alert: {
      itemA: "NSAID Pain Reliever",
      itemB: "Alcohol",
      severity: "High",
      headline: "Synergistic Stomach Lining Irritation & Ulcer Hemorrhage",
      mechanism: "Alcohol directly irritates the gastric mucosa and increases acid secretion, while NSAIDs inhibit protective gastric bicarbonate and mucus production.",
      clinicalEffect: "Greatly elevated incidence of severe stomach irritation, gastritis, acute acid reflux, and internal gastrointestinal bleeding.",
      actionableAdvice: "Do not consume alcoholic drinks while taking NSAIDs. Always take NSAIDs with a meal or glass of milk.",
      evidenceSource: "FDA NSAID Safety Monograph & European Medicines Agency (EMA)"
    }
  },

  // 5. Paracetamol + Duplicate Cold Remedies
  {
    keywordsA: ["paracetamol", "dolo", "crocin", "calpol"],
    keywordsB: ["sinarest", "cheston cold", "vicks action 500", "saridon", "sumo l", "coldarin"],
    category: "Medicine-Drug",
    alert: {
      itemA: "Paracetamol",
      itemB: "Combination Cold Formulation",
      severity: "High",
      headline: "Duplicate Paracetamol Overdose Alert (Ceiling > 4,000 mg)",
      mechanism: "Multi-symptom cold tablets already contain 325 mg to 650 mg of Paracetamol alongside decongestants and antihistamines.",
      clinicalEffect: "Taking an additional Paracetamol or Dolo tablet alongside cold medicine easily breaches the maximum 4,000 mg safe daily limit, triggering acute liver toxicity.",
      actionableAdvice: "Do not combine single-ingredient paracetamol with multi-symptom cold remedies. Check the 'Active Ingredients' box on cold packs before swallowing.",
      evidenceSource: "FDA Consumer Health Alert & Pharmacovigilance Programme of India (PvPI)"
    }
  },

  // 6. Antibiotics (Fluoroquinolones/Tetracyclines) + Dairy / Calcium
  {
    keywordsA: ["ciprofloxacin", "ofloxacin", "doxycycline", "tetracycline", "levofloxacin"],
    keywordsB: ["milk", "dairy", "calcium", "curd", "yogurt", "cheese", "calcium supplement"],
    category: "Medicine-Food",
    alert: {
      itemA: "Antibiotic Formulation",
      itemB: "Milk / Dairy Products (Calcium)",
      severity: "Moderate",
      headline: "Chelation Complex Formation & Antibiotic Absorption Failure",
      mechanism: "Divalent and trivalent calcium cations in dairy bind directly to antibiotic molecules in the gut, forming an unabsorbable insoluble chelate complex.",
      clinicalEffect: "Reduces antibiotic systemic absorption by up to 50%–70%, leading to sub-therapeutic blood levels and potential treatment failure or bacterial resistance.",
      actionableAdvice: "Consume milk and dairy products at least 2 hours before or 4 hours after taking your antibiotic dose.",
      evidenceSource: "British National Formulary (BNF) & Indian Pharmacopoeia"
    }
  },

  // 7. Statins + Grapefruit Juice
  {
    keywordsA: ["atorvastatin", "simvastatin", "lovastatin", "lipitor"],
    keywordsB: ["grapefruit", "grapefruit juice", "pomelo"],
    category: "Medicine-Food",
    alert: {
      itemA: "Cholesterol Statin",
      itemB: "Grapefruit Juice",
      severity: "High",
      headline: "CYP3A4 Inhibition Causing Severe Statin Toxicity (Rhabdomyolysis)",
      mechanism: "Furanocoumarins in grapefruit irreversibly inhibit intestinal cytochrome P450 3A4 enzymes that normally break down statins during first-pass digestion.",
      clinicalEffect: "Causes 3-fold to 5-fold higher statin concentration in blood circulation, dramatically increasing risk of rhabdomyolysis (skeletal muscle breakdown) and acute renal failure.",
      actionableAdvice: "Completely avoid eating grapefruit or drinking grapefruit juice while taking atorvastatin or simvastatin. Consult physician for alternatives like rosuvastatin if citrus is required.",
      evidenceSource: "FDA Drug Safety Communication & American Heart Association (AHA)"
    }
  },

  // 8. Antacids / PPIs + Iron Supplements
  {
    keywordsA: ["pantoprazole", "pan-d", "omeprazole", "rabeprazole", "antacid", "gelusil", "digene"],
    keywordsB: ["iron", "ferrous sulfate", "ferrous ascorbate", "iron supplement", "folic acid iron"],
    category: "Medicine-Drug",
    alert: {
      itemA: "Antacid / Proton Pump Inhibitor",
      itemB: "Iron Supplement",
      severity: "Moderate",
      headline: "Impaired Elemental Iron Dissolution & Non-Absorption",
      mechanism: "Suppression of gastric hydrochloric acid raises stomach pH. Elemental iron requires an acidic environment to remain in the absorbable ferrous (Fe2+) state.",
      clinicalEffect: "Iron passes through the intestine unabsorbed, reducing anemia treatment efficacy and increasing constipation/gastric irritation.",
      actionableAdvice: "Separate doses by at least 2 to 3 hours. Take iron supplements with vitamin C (ascorbic acid) or citrus water to enhance absorption.",
      evidenceSource: "Journal of Clinical Pharmacology"
    }
  },

  // 9. Skincare: Retinoids + AHA/BHA
  {
    keywordsA: ["retinol", "retinoid", "tretinoin", "retinal", "adapalene", "granactive retinoid"],
    keywordsB: ["glycolic acid", "salicylic acid", "lactic acid", "aha", "bha", "mandelic acid", "chemical peel"],
    category: "Cosmetic-Skincare",
    alert: {
      itemA: "Retinoid / Retinol Active",
      itemB: "AHA / BHA Exfoliating Acid",
      severity: "High",
      headline: "Severe Stratum Corneum Barrier Breakdown & Chemical Dermatitis",
      mechanism: "Retinoids dramatically accelerate basal cellular turnover, while alpha/beta hydroxy acids chemically dissolve the intercellular lipid bonds holding surface corneocytes together.",
      clinicalEffect: "Simultaneous application causes acute epidermal thinning, severe redness (erythema), flaking, burning sensations, broken capillaries, and heightened UV vulnerability.",
      actionableAdvice: "Never layer both in the same skincare routine. Cycle them on alternating evenings (e.g., AHA/BHA on Tuesday/Friday, Retinol on other nights), or use mild AHA/BHA in the morning and Retinol strictly at night followed by barrier repair ceramides.",
      evidenceSource: "Journal of the American Academy of Dermatology (JAAD) & BIS Cosmetic Standard IS 4707"
    }
  },

  // 10. Skincare: Retinol + Benzoyl Peroxide
  {
    keywordsA: ["retinol", "tretinoin", "retinal", "retinoid"],
    keywordsB: ["benzoyl peroxide", "panoxyl", "acnecide", "brevoxyl"],
    category: "Cosmetic-Skincare",
    alert: {
      itemA: "Retinoid Active",
      itemB: "Benzoyl Peroxide",
      severity: "Moderate",
      headline: "Oxidative Inactivation & Intense Cutaneous Dryness",
      mechanism: "Benzoyl peroxide is a potent oxidizing agent that directly degrades and oxidizes the fragile all-trans-retinol molecule, rendering both active ingredients ineffective.",
      clinicalEffect: "Deactivates anti-aging and anti-acne benefits while leaving behind excessive dryness, flaking, and irritation.",
      actionableAdvice: "Apply Benzoyl Peroxide in your morning skincare routine to target acne bacteria, and apply Retinol strictly at night. (Note: Adapalene is an exception and can be combined under prescription supervision).",
      evidenceSource: "British Journal of Dermatology"
    }
  },

  // 11. Skincare: Pure Vitamin C + AHA/BHA
  {
    keywordsA: ["vitamin c", "ascorbic acid", "l-ascorbic acid"],
    keywordsB: ["glycolic acid", "salicylic acid", "lactic acid", "aha", "bha"],
    category: "Cosmetic-Skincare",
    alert: {
      itemA: "Pure Vitamin C (L-Ascorbic Acid)",
      itemB: "AHA / BHA Chemical Exfoliant",
      severity: "Moderate",
      headline: "Acid Overload & Contact Sensitization in Reactive Skin",
      mechanism: "Both pure L-ascorbic acid (pH 2.5–3.5) and direct hydroxy acids have very low, acidic pH profiles. Layering both lowers epidermal pH excessively.",
      clinicalEffect: "Can trigger intense stinging, erythema, micro-inflammation, and compromise the skin's moisture barrier in all but the most resilient skin types.",
      actionableAdvice: "Use Vitamin C in your morning routine under a broad-spectrum sunscreen for antioxidant photo-protection. Reserve exfoliating AHA/BHA acids for nighttime use 2–3 times a week.",
      evidenceSource: "Dermatologic Surgery Journal & Indian Journal of Dermatology"
    }
  },

  // 12. Skincare: Vitamin C + Benzoyl Peroxide
  {
    keywordsA: ["vitamin c", "ascorbic acid", "l-ascorbic acid"],
    keywordsB: ["benzoyl peroxide"],
    category: "Cosmetic-Skincare",
    alert: {
      itemA: "Vitamin C Antioxidant",
      itemB: "Benzoyl Peroxide",
      severity: "High",
      headline: "Antioxidant Neutralization via Direct Chemical Oxidation",
      mechanism: "Benzoyl peroxide is a strong pro-oxidant, while Vitamin C is an antioxidant. Benzoyl peroxide rapidly oxidizes Vitamin C into inactive dehydroascorbic acid upon contact.",
      clinicalEffect: "Completely eliminates the brightening and collagen-protective benefits of Vitamin C and may cause temporary orange/brownish discoloration on skin pores.",
      actionableAdvice: "Use Vitamin C in the morning followed by SPF. Use Benzoyl Peroxide in the evening, or on alternating days.",
      evidenceSource: "Cosmetic Dermatology Guidelines"
    }
  },

  // 13. Skincare: Niacinamide + Low pH Pure Ascorbic Acid
  {
    keywordsA: ["niacinamide", "nicotinamide", "vitamin b3"],
    keywordsB: ["pure ascorbic acid", "l-ascorbic acid (high strength)"],
    category: "Cosmetic-Skincare",
    alert: {
      itemA: "Niacinamide",
      itemB: "Pure L-Ascorbic Acid (Low pH)",
      severity: "Low",
      headline: "Potential Facial Flushing (Niacin Complex in Sensitive Skin)",
      mechanism: "At high concentrations and prolonged contact under low acidic pH (< 3.5) and heat, niacinamide can hydrolyze into nicotinic acid (niacin).",
      clinicalEffect: "Temporary cutaneous vasodilation leading to brief facial redness, warmth, and tingling in sensitive or rosacea-prone skin.",
      actionableAdvice: "Modern stabilized formulas can generally be used together. If flushing occurs, separate applications by 15–20 minutes or apply Vitamin C in the morning and Niacinamide at night.",
      evidenceSource: "International Journal of Toxicology"
    }
  },

  // 14. Skincare: Copper Peptides + Direct Acids
  {
    keywordsA: ["copper peptide", "ghk-cu", "copper tripeptide"],
    keywordsB: ["glycolic acid", "salicylic acid", "lactic acid", "ascorbic acid"],
    category: "Cosmetic-Skincare",
    alert: {
      itemA: "Copper Peptides",
      itemB: "Direct Acids (AHA / BHA / Pure Vitamin C)",
      severity: "Moderate",
      headline: "Peptide Bond Hydrolysis & Copper Oxidation",
      mechanism: "Acidic environments cleave the peptide coordination bonds binding the copper ion, deactivating its biological signaling cascade.",
      clinicalEffect: "Destroys the anti-aging and wound-healing benefits of the copper peptide formula.",
      actionableAdvice: "Apply direct acids in a separate routine or on alternating days. Use copper peptides with neutral hydrating ingredients like Hyaluronic Acid and Ceramides.",
      evidenceSource: "Journal of Cosmetic Dermatology"
    }
  },

  // 15. Cross-Category: Oral Retinoids (Isotretinoin) + Topical Chemical Peels/Retinoids
  {
    keywordsA: ["isotretinoin", "accutane", "trettiva", "sotret"],
    keywordsB: ["retinol", "glycolic acid", "salicylic acid", "chemical peel", "microdermabrasion"],
    category: "Cosmetic-Drug",
    alert: {
      itemA: "Oral Isotretinoin (Systemic Retinoid)",
      itemB: "Topical Chemical Acids / Peels",
      severity: "High",
      headline: "Severe Epidermal Sloughing & Atypical Scarring Risk",
      mechanism: "Systemic isotretinoin halts sebaceous gland activity and profoundly thins the stratum corneum throughout the entire body.",
      clinicalEffect: "Applying strong topical chemical exfoliants or topical retinoids during oral isotretinoin therapy causes acute ulceration, chemical burns, and severe hypertrophic scarring.",
      actionableAdvice: "Strictly avoid all topical acids, retinoids, waxing, and chemical peels while on oral isotretinoin and for at least 6 months following cessation.",
      evidenceSource: "American Academy of Dermatology (AAD) Clinical Consensus & CDSCO"
    }
  }
];

/**
 * Fast lookup helper for known interaction rules.
 */
export function findLocalInteraction(itemA: string, itemB: string): InteractionReport | null {
  const normA = itemA.toLowerCase();
  const normB = itemB.toLowerCase();

  for (const rule of KNOWN_INTERACTION_RULES) {
    const matchForward = 
      rule.keywordsA.some(k => normA.includes(k)) && 
      rule.keywordsB.some(k => normB.includes(k));

    const matchReverse = 
      rule.keywordsA.some(k => normB.includes(k)) && 
      rule.keywordsB.some(k => normA.includes(k));

    if (matchForward || matchReverse) {
      return {
        overallRisk: rule.alert.severity === 'High' ? 'High Risk' : rule.alert.severity === 'Moderate' ? 'Caution' : 'Compatible',
        summary: rule.alert.headline,
        alerts: [rule.alert],
        timingAdvice: rule.alert.actionableAdvice,
        category: rule.category
      };
    }
  }

  return null;
}
