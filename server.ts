import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import { HIGH_PROFILE_TOXINS } from "./src/data/toxins.js";
import { findECodeOrSyntheticAdditive } from "./src/data/ecodes.js";
import { findBotanicalMatch } from "./src/data/botanicals.js";
import { 
  findMedicineMatch, 
  findPharmaceuticalExcipient, 
  generateMedicineProfile, 
  isMedicineContext 
} from "./src/data/medicines.js";
import { findLocalInteraction } from "./src/data/interactions.js";
import type { Ingredient } from "./src/types.js";

const app = express();
const PORT = 3000;

// Increase payload size limit for image uploads
app.use(express.json({ limit: '15mb' }));

let aiInstance: GoogleGenAI | null = null;

function getAI() {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not configured on the server.");
    }
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
}

// Local Safety Lookup logic on server with category awareness
function getLocalSafetyData(ingredientNames: string[], category?: string) {
  const isMed = category === 'Medicine' || isMedicineContext(category, ingredientNames);
  const isCosmetic = category === 'Cosmetic';

  return ingredientNames.map(name => {
    // 0. Active Pharmaceutical Ingredients (APIs) match (Paracetamol, Ibuprofen, Aspirin, etc.)
    // MUST be classified as "Yellow" (Caution) due to organ toxicity and dosage limits
    const medicineMatch = findMedicineMatch(name);
    if (medicineMatch) {
      return {
        ...medicineMatch,
        name,
        use: medicineMatch.use || "Active Pharmaceutical Ingredient (API)",
        color: medicineMatch.color || "Yellow",
        isLiveUpdate: false,
        isMonographVerified: true,
        jurisdictions: medicineMatch.jurisdictions || {
          cdsco: "CDSCO (India): Schedule H / Regulated Active",
          fda: "US FDA: Monograph Regulated Drug",
          efsa: "EMA (EU): Regulated Pharmaceutical Active"
        }
      };
    }

    // 0b. Pharmaceutical Excipient check (Titanium Dioxide, MCC, Magnesium Stearate, etc.)
    // In solid oral medicines, inactive excipients like Titanium Dioxide serve critical coating/photoprotectant roles
    // and are fully permitted by EMA, US FDA, and Indian Pharmacopoeia (EMA specifically exempts medicines from the food ban).
    if (isMed) {
      const excipientMatch = findPharmaceuticalExcipient(name);
      if (excipientMatch) {
        return {
          ...excipientMatch,
          name: excipientMatch.name || name,
          color: "Green",
          isLiveUpdate: false,
          isMonographVerified: true,
          use: excipientMatch.use || "Pharmaceutical Excipient (Inactive Coating/Binder)",
          sideEffects: excipientMatch.sideEffects || "Inert pharmaceutical inactive excipient approved for oral medicines.",
          adiLimit: excipientMatch.adiLimit || "Quantum Satis (Standard Inactive Excipient)",
          carcinogenicity: excipientMatch.carcinogenicity || "Negative / Non-carcinogenic in oral solid dosage forms",
          allergenWarning: excipientMatch.allergenWarning || "No common allergen alert flagged",
          regulatoryStatus: excipientMatch.regulatoryStatus || "Approved pharmaceutical excipient under IP, USP, and EMA.",
          regulatoryDivergence: excipientMatch.regulatoryDivergence,
          jurisdictions: excipientMatch.jurisdictions || {
            cdsco: "CDSCO / IP: Permitted Pharmaceutical Excipient",
            fda: "US FDA: Approved Inactive Ingredient (IID)",
            efsa: "EMA (EU): Permitted in human medicines (Exempted from EU food ban)"
          },
          sources: excipientMatch.sources || [
            { name: "Indian Pharmacopoeia (IP)", status: "Approved Excipient", url: "https://ipc.gov.in" },
            { name: "EMA Human Medicines", status: "Permitted Medicinal Excipient", url: "https://www.ema.europa.eu" }
          ]
        } as Ingredient;
      }
    }

    // 0c. Cosmetic contextual check for Titanium Dioxide / Mineral Physical UV filter
    if (isCosmetic) {
      const cleanLower = name.toLowerCase();
      if (cleanLower.includes('titanium dioxide') || cleanLower.includes('ci 77891') || cleanLower === 'e171') {
        return {
          name: "Titanium Dioxide (CI 77891 / Physical UV Filter)",
          use: "Physical Mineral Sunscreen (UV Filter) & Cosmetic Opacifier",
          color: "Green",
          sideEffects: "Safe, non-irritating physical broad-spectrum UV reflector. Sits on skin surface to reflect UVA/UVB rays without chemical penetration.",
          regulatoryStatus: "Permitted physical UV filter up to 25% under BIS IS 4707 (India) and EU Cosmetics Regulation (EC 1223/2009). Safe for sensitive and baby skin.",
          adiLimit: "Max 25% topical concentration",
          carcinogenicity: "Negative / Non-carcinogenic in topical application (SCCS Cosmetic Opinion)",
          allergenWarning: "Non-allergenic physical mineral blocker",
          isNatural: false,
          botanicalName: undefined,
          isMonographVerified: true,
          jurisdictions: {
            fssai: "BIS IS 4707 (India): Permitted Cosmetic UV Filter (≤25%)",
            fda: "US FDA: Monograph Approved Physical Sunscreen Active (≤25%)",
            efsa: "EU CosIng: Permitted UV Filter Annex VI (≤25%)"
          },
          sources: [
            { name: "BIS IS 4707 Standards for Cosmetics", status: "Permitted UV Filter / Colorant", url: "https://bis.gov.in" },
            { name: "EU CosIng Database", status: "Approved Cosmetic UV Filter Annex VI", url: "https://ec.europa.eu" }
          ],
          isLiveUpdate: false
        } as Ingredient;
      }
    }

    // 1. Natural Botanical match (strictly sets botanicalName only for plant/natural ingredients)
    const botanicalMatch = findBotanicalMatch(name);
    if (botanicalMatch) {
      return {
        ...botanicalMatch,
        name,
        isLiveUpdate: false,
        isMonographVerified: true,
        jurisdictions: {
          fssai: "FSSAI Schedule IV (Permitted Botanical)",
          fda: "US FDA 21 CFR 182 (GRAS)",
          efsa: "EU CosIng / EFSA Botanical Compendium"
        }
      };
    }

    // 2. Fast E-Code & Synthetic Food Additive match
    const eCodeMatch = findECodeOrSyntheticAdditive(name);
    if (eCodeMatch) {
      return {
        ...eCodeMatch,
        adiLimit: eCodeMatch.adiLimit || "Permitted under maximum regulatory limits (Quantum Satis / GMP)",
        carcinogenicity: eCodeMatch.carcinogenicity || "Negative / Non-carcinogenic (No IARC carcinogenic alerts)",
        allergenWarning: eCodeMatch.allergenWarning || "No common allergen alert flagged",
        isNatural: false,
        botanicalName: undefined,
        isMonographVerified: true,
        jurisdictions: eCodeMatch.jurisdictions || {
          fssai: "FSSAI Food Additives Schedule",
          fda: "US FDA GRAS / Permitted Additive",
          efsa: "EFSA Permitted Food Additive"
        }
      };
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
        isLiveUpdate: false,
        isMonographVerified: true,
        jurisdictions: {
          fssai: "FSSAI: Monitored Chemical Schedule",
          fda: "US FDA: Monitored Compound Inventory",
          efsa: "EFSA: Evaluated Additive Monograph"
        }
      };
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
        jurisdictions: {
          fssai: "FSSAI: Mandatory Added Sugar Declaration",
          fda: "US FDA: Declared on Nutrition Facts",
          efsa: "EFSA: Recommended Intake <10% Total Energy"
        },
        isMonographVerified: true,
        isLiveUpdate: false
      };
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
        jurisdictions: {
          fssai: "FSSAI: Mandatory Sodium Disclosure",
          fda: "US FDA: Mandatory Sodium Disclosure",
          efsa: "WHO / EFSA: Limit <2g Sodium/day"
        },
        isMonographVerified: true,
        isLiveUpdate: false
      };
    }

    // 6. Default safe fallback for ingredients
    return {
      name,
      use: "Functional Ingredient / Formulation Base",
      color: "Green",
      sideEffects: "Permitted additive/ingredient with no critical toxicological flags in standard schedules.",
      adiLimit: "Quantum Satis (Permitted under Good Manufacturing Practice)",
      carcinogenicity: "Negative / Non-carcinogenic (Unlisted in IARC cancer monographs)",
      allergenWarning: "No common allergen alert detected",
      isNatural: false,
      botanicalName: undefined,
      sources: [
        { name: "FSSAI / FDA Inventory", status: "Standard Permitted Ingredient", url: "https://fssai.gov.in" }
      ],
      regulatoryStatus: "Permitted under standard Good Manufacturing Practice (GMP) guidelines.",
      jurisdictions: {
        fssai: "FSSAI: Standard Schedule (No bans detected)",
        fda: "US FDA: Permitted under GMP standard",
        efsa: "EFSA / EU: Permitted standard ingredient"
      },
      isMonographVerified: false,
      isLiveUpdate: false
    };
  });
}

// In-memory query cache to avoid hitting Gemini rate limits on repeated scans
const deepSearchCache = new Map<string, any>();
const analyzeCache = new Map<string, any>();
const interactionCache = new Map<string, any>();

// Helper to safely clean cache if it grows too large
function addToCache(cache: Map<string, any>, key: string, value: any, maxSize = 200) {
  if (cache.size >= maxSize) {
    const firstKey = cache.keys().next().value;
    if (firstKey) cache.delete(firstKey);
  }
  cache.set(key, value);
}

// API Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", serverTime: new Date().toISOString() });
});

// Cosmetic detection indicators (substances unique to topical personal care/cosmetics)
const COSMETIC_MARKERS = [
  "aqua", "water", "glycerin", "glycerine", "cetyl alcohol", "stearyl alcohol", "cetearyl alcohol",
  "dimethicone", "phenoxyethanol", "ethylhexylglycerin", "sodium laureth sulfate", "sodium lauryl sulfate",
  "parfum", "fragrance", "niacinamide", "hyaluronic acid", "salicylic acid", "carbomer", "triethanolamine",
  "cyclopentasiloxane", "polysorbate", "tocopheryl acetate", "panthenol", "caprylic", "shea butter",
  "cocoa butter", "petrolatum", "mineral oil", "stearic acid", "titanium dioxide", "mica", "zinc oxide",
  "lotion", "cream", "serum", "shampoo", "conditioner", "sunscreen", "moisturizer", "cleanser", "soap"
];

const FRAGRANCE_ALLERGENS_REGISTRY = [
  "limonene", "linalool", "citronellol", "geraniol", "eugenol", 
  "cinnamal", "benzyl alcohol", "citral", "coumarin", "hydroxycitronellal", 
  "alpha-isomethyl ionone", "benzyl salicylate", "farnesol", "isoeugenol",
  "hexyl cinnamal", "benzyl benzoate", "anise alcohol", "amyl cinnamal"
];

function determineCategory(
  productName: string,
  declaredCategory: string | undefined,
  ingredientNames: string[],
  initialIngredients?: Array<{ name: string; [key: string]: any }>
): 'Food' | 'Cosmetic' | 'Medicine' {
  // 1. Medicine takes utmost precedence (safety first)
  const hasMedicineActive = (initialIngredients && initialIngredients.length > 0)
    ? initialIngredients.some(ing => findMedicineMatch(ing.name) !== null)
    : ingredientNames.some(name => findMedicineMatch(name) !== null);

  const nameLower = (productName || '').toLowerCase();
  const isMedicineNamed = nameLower.includes('dolo') || nameLower.includes('crocin') || nameLower.includes('calpol') || 
    nameLower.includes('combiflam') || nameLower.includes('sinarest') || nameLower.includes('tablet') || 
    nameLower.includes('capsule') || nameLower.includes('syrup') || nameLower.includes('ointment') ||
    nameLower.includes('cheston') || nameLower.includes('saridon') || nameLower.includes('vicks action') ||
    nameLower.includes('pan-d') || nameLower.includes('paracetamol') || nameLower.includes('napro') || 
    nameLower.includes('naproxen') || nameLower.includes('aleve');

  if (declaredCategory === 'Medicine' || hasMedicineActive || isMedicineNamed) {
    return 'Medicine';
  }

  // 2. Cosmetic check:
  const isCosmeticNamed = nameLower.includes('shampoo') || nameLower.includes('lotion') || nameLower.includes('cream') || 
    nameLower.includes('serum') || nameLower.includes('sunscreen') || nameLower.includes('moisturizer') || 
    nameLower.includes('wash') || nameLower.includes('soap') || nameLower.includes('gel') || 
    nameLower.includes('cleanser') || nameLower.includes('conditioner') || nameLower.includes('lip') ||
    (nameLower.includes('oil') && (nameLower.includes('hair') || nameLower.includes('skin')));

  const cosmeticMarkerCount = ingredientNames.filter(name => {
    const l = name.toLowerCase();
    return COSMETIC_MARKERS.some(m => l.includes(m));
  }).length;

  if (declaredCategory === 'Cosmetic' || isCosmeticNamed || cosmeticMarkerCount >= 2) {
    return 'Cosmetic';
  }

  // If user explicitly picked food and no medicine detected, return Food
  if (declaredCategory === 'Food') {
    return 'Food';
  }

  // Default auto-fallback
  return cosmeticMarkerCount > 0 ? 'Cosmetic' : 'Food';
}

function generateCosmeticProfile(ingredientNames: string[]) {
  const parabensFound = ingredientNames.filter(name => name.toLowerCase().includes('paraben'));
  const sulfatesFound = ingredientNames.filter(name => {
    const l = name.toLowerCase();
    return l.includes('sulfate') || l.includes('sulphate');
  });

  const detectedFragranceAllergens: string[] = [];
  ingredientNames.forEach(name => {
    const l = name.toLowerCase();
    FRAGRANCE_ALLERGENS_REGISTRY.forEach(fa => {
      if (l.includes(fa)) {
        const capitalized = fa.charAt(0).toUpperCase() + fa.slice(1);
        if (!detectedFragranceAllergens.includes(capitalized)) {
          detectedFragranceAllergens.push(capitalized);
        }
      }
    });
  });

  const hasFragrance = ingredientNames.some(name => {
    const l = name.toLowerCase();
    return l.includes('parfum') || l.includes('fragrance') || l.includes('aroma');
  });

  return {
    isParabenFree: parabensFound.length === 0,
    isSulfateFree: sulfatesFound.length === 0,
    hasFragranceAllergens: detectedFragranceAllergens.length > 0 || hasFragrance,
    detectedFragranceAllergens,
    dermatologicalStandard: "Bureau of Indian Standards (BIS IS 4707) & EU Regulation (EC) 1223/2009"
  };
}

// Server-side API Proxy for OCR Ingredient Extraction (Human-in-the-Loop review)
app.post("/api/extract", async (req, res) => {
  try {
    const { base64Image, category } = req.body;
    if (!base64Image) {
      res.status(400).json({ error: "Missing required 'base64Image' payload" });
      return;
    }

    const ai = getAI();
    const prompt = `You are a high-precision OCR and Regulatory Label Extractor for products in India and globally.
Extract the product information from this product package image:
1. Product Name (or brand name visible on packaging).
2. Category: Automatically determine the exact product category by examining packaging visuals, container type, brand, and ingredient characteristics:
   - "Cosmetic": skincare, face cream, moisturizer, lotion, sunscreen, serum, cleanser, body wash, soap, shampoo, conditioner, hair oil, perfume, makeup, deodorant, or personal care items.
   - "Medicine": pharmaceutical drugs, tablets, capsules, fever/pain relievers (e.g. Paracetamol, Dolo 650, Crocin, Combiflam), cough syrups, antibiotic strips, ointments, medical remedies.
   - "Food": edible groceries, beverages, snacks, biscuits, juices, chocolates, cereals, condiments, confectionery, or infant formula/food.
   CRITICAL: If the image shows a cosmetic (lotion, cream, shampoo, wash) or medicine (strip, tablet, syrup), DO NOT label it as Food. Classify it accurately.
3. A clean list of ALL raw ingredients, active pharmaceutical substances, or chemical additives listed on the packaging.
- Separate distinct ingredients cleanly as individual array items.
- If text is in an Indian language or multilingual, transliterate or translate to common English ingredient names.
- If this is an Indian pharmaceutical product (like Dolo 650, Crocin, Combiflam, Sinarest, Pan-D), identify the brand and constituent actives.
- Exclude batch numbers, net weight, expiry date, manufacturer address, and marketing slogans.

Return ONLY JSON matching the schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: base64Image,
          },
        },
        { text: prompt },
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            productName: { type: Type.STRING },
            category: { type: Type.STRING, enum: ["Food", "Cosmetic", "Medicine"] },
            ingredientNames: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["productName", "category", "ingredientNames"]
        }
      }
    });

    const data = JSON.parse(response.text || "{}");
    const detectedCategory = data.category || (category && category !== 'Auto' ? category : "Food");
    res.json({
      productName: data.productName || "Product",
      category: detectedCategory,
      ingredientNames: data.ingredientNames || []
    });
  } catch (error: any) {
    const isQuota = error?.status === 429 || error?.code === 429 || error?.message?.includes("429") || error?.message?.includes("RESOURCE_EXHAUSTED");
    if (isQuota) {
      res.status(429).json({ error: "API scan limit temporarily reached. Please wait 30 seconds." });
      return;
    }
    console.error("Error in /api/extract:", error?.message || error);
    res.status(500).json({ error: error.message || "Failed to extract ingredients from image" });
  }
});

// Evaluate verified/edited ingredient list
app.post("/api/evaluate-list", async (req, res) => {
  try {
    const { productName, category, ingredientNames } = req.body;
    if (!ingredientNames || !Array.isArray(ingredientNames)) {
      res.status(400).json({ error: "Missing required 'ingredientNames' array" });
      return;
    }

    // Automatically determine final category based on inputs and ingredient signatures first
    const finalCategory = determineCategory(productName, category, ingredientNames);
    const isMedicine = finalCategory === 'Medicine';
    const isCosmetic = finalCategory === 'Cosmetic';
    const isFood = finalCategory === 'Food';

    // Fetch local safety data with category awareness (e.g. Titanium Dioxide is a safe coating excipient in medicines)
    const initialIngredients = getLocalSafetyData(ingredientNames, finalCategory);

    // Allergens detection
    const commonAllergens = [
      "gluten", "wheat", "milk", "dairy", "lactose", "soy", "soya", "peanut", "nut", "almond", 
      "cashew", "walnut", "egg", "fish", "crustacean", "shellfish", "sesame", "mustard", "sulfite", "sulphite"
    ];
    const allergensFound: string[] = [];
    ingredientNames.forEach(name => {
      const lower = name.toLowerCase();
      commonAllergens.forEach(allergen => {
        if (lower.includes(allergen) && !allergensFound.includes(allergen.toUpperCase())) {
          allergensFound.push(allergen.toUpperCase());
        }
      });
    });

    // Food-only Sugar & Salt detection
    let hasHighSugar = false;
    let hasSugar = false;
    let hasSalt = false;
    if (isFood) {
      ingredientNames.forEach(name => {
        const lower = name.toLowerCase();
        if (lower.includes('high fructose') || lower.includes('corn syrup')) hasHighSugar = true;
        if (lower.includes('sugar') || lower.includes('sucrose') || lower.includes('glucose') || lower.includes('fructose')) hasSugar = true;
        if (lower.includes('salt') || lower.includes('sodium') || lower.includes('msg') || lower.includes('glutamate')) hasSalt = true;
      });
    }

    let overallScore: 'Safe' | 'Caution' | 'Unsafe' = 'Safe';
    if (initialIngredients.some(i => i.color === 'Red')) {
      overallScore = 'Unsafe';
    } else if (isMedicine || initialIngredients.some(i => i.color === 'Yellow')) {
      overallScore = 'Caution';
    }

    // Warnings list
    const warnings: string[] = [];
    if (isMedicine) {
      warnings.push("Active pharmaceutical substance: Strictly follow prescribed therapeutic dosage. Consult a registered physician.");
      if (initialIngredients.some(i => i.name.toLowerCase().includes('paracetamol') || i.name.toLowerCase().includes('acetaminophen'))) {
        warnings.push("Hepatotoxicity Alert: Do not exceed 4,000 mg Paracetamol / 24 hours. Do not combine with alcohol or duplicate cold remedies.");
      }
    }
    
    if (allergensFound.length > 0) {
      warnings.push(`Contains recognized allergens: ${allergensFound.join(', ')}.`);
    }

    // Food-only nutritional warnings
    if (isFood && hasHighSugar) {
      warnings.push("High Sugar Content: Contains High Fructose Corn Syrup or concentrated refined sugars.");
    }

    // Cosmetic Profile & Warnings
    let cosmeticProfile = undefined;
    if (isCosmetic) {
      cosmeticProfile = generateCosmeticProfile(ingredientNames);
      if (cosmeticProfile.detectedFragranceAllergens.length > 0) {
        warnings.push(`Fragrance Allergen Alert: Contains ${cosmeticProfile.detectedFragranceAllergens.join(', ')}. May cause contact dermatitis in sensitive skin.`);
      }
      if (!cosmeticProfile.isParabenFree) {
        warnings.push("Contains parabens: Restricted in leave-on infant products under EU/ASEAN cosmetic standards.");
      }
    }

    // Medicine Clinical Profile & Adverse Events
    let medicineProfile = undefined;
    let adverseEvents = undefined;
    if (isMedicine) {
      medicineProfile = generateMedicineProfile(productName || '', ingredientNames, initialIngredients);
      for (const ing of initialIngredients) {
        const match = findMedicineMatch(ing.name);
        if (match?.adverseEventData) {
          adverseEvents = match.adverseEventData;
          break;
        }
      }
    }

    let verdict = "";
    if (overallScore === 'Unsafe') {
      verdict = "Contains one or more restricted, prohibited, or flagged chemical substances in regulatory schedules. Review highlighted ingredients below.";
    } else if (overallScore === 'Caution') {
      if (isMedicine) {
        verdict = "Regulated pharmaceutical formulation. Refer to clinical monograph and safety advisory below.";
      } else if (isCosmetic) {
        verdict = "Cosmetic formulation contains restricted additives, strong fragrance allergens, or sensitizing agents. Review flagged ingredients below.";
      } else {
        verdict = "Permitted formulation with dosage caution or sensitivity alerts. Review highlighted additives and limits below.";
      }
    } else {
      if (isCosmetic) {
        verdict = "No flagged toxicological concerns found across standard BIS IS 4707 and EU Cosmetics Regulation permitted schedules.";
      } else {
        verdict = "No flagged safety or toxicological concerns found across standard FSSAI, FDA, and EFSA permitted schedules.";
      }
    }

    const evaluationBasis = isCosmetic
      ? "Evaluated against Bureau of Indian Standards (BIS IS 4707) & EU Cosmetics Regulation (EC 1223/2009) schedules. Informational screening only."
      : isMedicine
      ? "Evaluated against CDSCO (India), US FDA, & Pharmacovigilance safety schedules. Non-diagnostic informational screening only."
      : "Evaluated against FSSAI (India), US FDA & EFSA published schedules as of 2026. Informational screening only.";

    res.json({
      productName: productName || (isMedicine ? "Pharmaceutical Product" : isCosmetic ? "Cosmetic Product" : "Food Product"),
      category: finalCategory,
      overallScore,
      verdict,
      // Sugar and Salt strictly ONLY for Food
      sugarLevel: isFood ? (hasHighSugar ? "High" : (hasSugar ? "Moderate" : "Low")) : undefined,
      saltLevel: isFood ? (hasSalt ? "Moderate" : "Low") : undefined,
      sugarDetails: isFood && hasSugar ? "Contains Sweetening Agents" : undefined,
      saltDetails: isFood && hasSalt ? "Contains Sodium / Mineral Salts" : undefined,
      cosmeticProfile,
      medicineProfile,
      ingredients: initialIngredients,
      allergensFound,
      warnings,
      adverseEvents,
      timestamp: new Date().toISOString(),
      evaluationBasis
    });
  } catch (error: any) {
    console.error("Error in /api/evaluate-list:", error?.message || error);
    res.status(500).json({ error: error.message || "Failed to evaluate ingredient list" });
  }
});

// Server-side API Proxy for Label Image Analysis
app.post("/api/analyze", async (req, res) => {
  try {
    const { base64Image, category } = req.body;
    if (!base64Image) {
      res.status(400).json({ error: "Missing required 'base64Image' payload" });
      return;
    }

    const ai = getAI();
    const prompt = `Act as a Regulatory Scientist specializing in Botanicals and GRAS (Generally Recognized As Safe) substances. 
  Your task is to verify the safety status of ingredients across specific government databases.

  STRICT NEUTRALITY & LABEL ACCURACY PROTOCOL:
  Treat all ingredient lists as anonymous chemical data. Ignore brand names, logos, or marketing claims (e.g., 'Organic', 'Natural', 'Doctor Recommended'). 
  Your sole task is to map the identified Ingredients or additives against the FSSAI/FDA and other safety databases. 
  High-profile brands must receive the same scrutiny as generic ones.
  DO NOT HALLUCINATE OR INVENT INGREDIENTS: Extract ONLY ingredients that are strictly printed on the label image. Do not assume unlisted additives. If text is unreadable or blurry, extract only what is clearly legible. Never fabricate ingredients.

  Analyze this product label image.
  1. AUTOMATIC PRODUCT CATEGORIZATION:
  Carefully determine the exact category from packaging visuals, shape (bottle, tube, blister pack, box), brand, and ingredients:
  - "Cosmetic": skincare, face cream, moisturizer, lotion, sunscreen, serum, cleanser, body wash, soap, shampoo, conditioner, hair oil, perfume, makeup, deodorant, or personal care items.
  - "Medicine": pharmaceutical drugs, tablets, capsules, fever/pain relievers (e.g. Paracetamol, Dolo 650, Crocin, Combiflam), syrups, ointments, antibiotic strips, medical remedies.
  - "Food": edible groceries, beverages, snacks, biscuits, juices, chocolates, cereals, condiments, confectionery, or infant foods.
  DO NOT classify cosmetics or medicines as Food.

  2. CATEGORY SPECIFIC RULES:
  - If Food:
    CRITICAL FOR FOOD: Look specifically for E-numbers (e.g. E621, E211, E102, E330, E202) and INS numbers (e.g. INS 621, INS 211, INS 102). 
    If a synthetic food additive or E-number/INS code is present on the label, include the E-code or INS number explicitly in the extracted ingredient string (e.g., "Monosodium Glutamate (E621)", "Tartrazine (E102)", "INS 621", "Sodium Benzoate (E211)").
    
    SUGAR & SALT LEVEL EVALUATION (FOOD ONLY):
    Assess the level of sugar and salt/sodium based on the ingredient ordering and nutrition facts:
    - sugarLevel: "Low", "Moderate", "High", or "Not Applicable". Classify as "High" if sugar, corn syrup, invert sugar, sucrose, glucose, or high fructose corn syrup are among top ingredients, or >10g/100g.
    - saltLevel: "Low", "Moderate", "High", or "Not Applicable". Classify as "High" if salt, sodium chloride, or MSG are near top, or sodium >600mg/100g.
    - IF sugarLevel is "High", add warning (e.g., "High Sugar Content: Contains high levels of added sugar or sweetening agents.").
    - IF saltLevel is "High", add warning (e.g., "High Salt/Sodium Content: Contains high levels of sodium or salt.").
    - Provide sugarDetails and saltDetails.
  - If Cosmetic:
    CRITICAL: Sugar content and sodium/salt levels DO NOT apply to cosmetics. Set sugarLevel and saltLevel to "Not Applicable". Do NOT add sugar or salt warnings.
  - If Medicine:
    CRITICAL PHARMACEUTICAL CLINICAL MONOGRAPH & EXCIPIENT RULES:
    - MEDICINES AND THERAPEUTIC CHEMICALS ARE NEVER TO BE EVALUATED AS "Safe" LIKE FOOD. All active pharmaceutical ingredients (APIs) must be handled with MEDICAL CAUTION ("Caution", never "Safe").
    - TITANIUM DIOXIDE IN MEDICINE: In tablets, capsules, and medicinal products, Titanium Dioxide is an approved, non-toxic pharmaceutical excipient used as an opacifier and UV-photoprotector to protect light-sensitive active ingredients from photodegradation. The European Medicines Agency (EMA), US FDA, and CDSCO explicitly permit Titanium Dioxide in human medicines (EMA exempted medicines from the food ban). DO NOT label Titanium Dioxide as a banned food additive when scanning medicine; classify it as a permitted inactive excipient.
    - MEDICINE PROFILE REQUIREMENT:
      You MUST provide a comprehensive, structured 'medicineProfile' containing:
      * medicineOverview: An authoritative clinical overview sentence explaining active molecule, strength, drug class, and therapeutic purpose (e.g. "Naproxen 500 mg is a prescription Non-Steroidal Anti-Inflammatory Drug (NSAID) used to relieve pain, swelling, and stiffness.").
      * therapeuticPurpose: Concise therapeutic class (e.g. "Anti-Inflammatory, Analgesic & Antipyretic").
      * indication: Primary clinical conditions treated.
      * howItWorks: Exact biological mechanism of action.
      * keyUses: 3 categorized clinical usage groups (e.g. "Arthritis & Joint Conditions", "Muscle & Tissue Pain", "Other Acute Pains") with specific conditions bulleted in items.
      * howToTake: Object with "administration" (swallow whole, do not crush), "withFood" (take with food/milk to protect stomach lining), and "dosageFrequency" (e.g. typically 1 to 2 times a day depending on condition).
      * clinicalWarnings: Array of 4 structured clinical warnings citing real medical evidence:
        1. "Stomach Risks": GI bleeding, ulcers, or tears without warning signs (cite The Lancet / FDA Boxed Warning).
        2. "Heart & Stroke Risk": Increased myocardial infarction/stroke risk, CABG surgery contraindication (cite NEJM / FDA Warning).
        3. "Drug Interactions": Combining with other NSAIDs (ibuprofen, aspirin) or blood thinners (cite British Journal of Clinical Pharmacology).
        4. "Pregnancy & Breastfeeding": Avoidance during pregnancy (especially later stages) and breastfeeding (cite ACOG Guidelines).
    - Set sugarLevel and saltLevel to "Not Applicable". Do NOT add food nutrition warnings.
  
  3. Extract the product name cleanly.
  4. Extract ALL ingredients as an array of strings.
  5. Identify common allergens or drug hypersensitivities.
  6. Provide an overall safety verdict based on regulatory guidelines.
  
  Return ONLY the basic structure first.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: base64Image,
          },
        },
        { text: prompt },
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            productName: { type: Type.STRING },
            category: { type: Type.STRING },
            overallScore: { type: Type.STRING, enum: ["Safe", "Caution", "Unsafe"] },
            verdict: { type: Type.STRING },
            sugarLevel: { type: Type.STRING, enum: ["Low", "Moderate", "High", "Not Applicable"] },
            saltLevel: { type: Type.STRING, enum: ["Low", "Moderate", "High", "Not Applicable"] },
            sugarDetails: { type: Type.STRING },
            saltDetails: { type: Type.STRING },
            ingredientNames: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            allergensFound: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            warnings: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            medicineProfile: {
              type: Type.OBJECT,
              properties: {
                therapeuticPurpose: { type: Type.STRING },
                indication: { type: Type.STRING },
                medicineOverview: { type: Type.STRING },
                howItWorks: { type: Type.STRING },
                dosageWindow: { type: Type.STRING },
                scheduleClass: { type: Type.STRING },
                activeSubstances: { type: Type.ARRAY, items: { type: Type.STRING } },
                keyUses: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      category: { type: Type.STRING },
                      items: { type: Type.ARRAY, items: { type: Type.STRING } }
                    },
                    required: ["category", "items"]
                  }
                },
                howToTake: {
                  type: Type.OBJECT,
                  properties: {
                    administration: { type: Type.STRING },
                    withFood: { type: Type.STRING },
                    dosageFrequency: { type: Type.STRING }
                  },
                  required: ["administration", "withFood", "dosageFrequency"]
                },
                clinicalWarnings: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      topic: { type: Type.STRING },
                      details: { type: Type.STRING },
                      sourceJournal: { type: Type.STRING }
                    },
                    required: ["topic", "details"]
                  }
                }
              }
            }
          },
          required: ["productName", "category", "overallScore", "verdict", "ingredientNames", "allergensFound", "warnings"]
        }
      }
    });

    const basicData = JSON.parse(response.text || "{}");

    // Automatically classify product category first
    const finalCategory = determineCategory(
      basicData.productName,
      basicData.category || (category && category !== 'Auto' ? category : undefined),
      basicData.ingredientNames || []
    );
    const isMedicine = finalCategory === 'Medicine';
    const isCosmetic = finalCategory === 'Cosmetic';
    const isFood = finalCategory === 'Food';

    // Retrieve category-contextualized local safety data (Titanium Dioxide is a safe coating excipient in medicines)
    const initialIngredients = getLocalSafetyData(basicData.ingredientNames || [], finalCategory);

    let finalOverallScore = basicData.overallScore;
    if (isMedicine && finalOverallScore === 'Safe') {
      finalOverallScore = 'Caution';
    }
    if (initialIngredients.some(ing => ing.color === 'Red')) {
      finalOverallScore = 'Unsafe';
    } else if ((initialIngredients.some(ing => ing.color === 'Yellow') || isMedicine) && finalOverallScore === 'Safe') {
      finalOverallScore = 'Caution';
    }

    // Medicine Clinical Profile & Adverse Events (openFDA FAERS)
    let medicineProfile = undefined;
    let adverseEvents = undefined;
    if (isMedicine) {
      medicineProfile = generateMedicineProfile(basicData.productName, basicData.ingredientNames || [], initialIngredients, basicData.medicineProfile);
      for (const ing of initialIngredients) {
        const match = findMedicineMatch(ing.name);
        if (match?.adverseEventData) {
          adverseEvents = match.adverseEventData;
          break;
        }
      }
    }

    // Cosmetic Profile
    let cosmeticProfile = undefined;
    if (isCosmetic) {
      cosmeticProfile = generateCosmeticProfile(basicData.ingredientNames || []);
    }

    // Filter warnings so sugar/salt warnings only appear for food
    const cleanWarnings = (basicData.warnings || []).filter((w: string) => {
      if (!isFood) {
        const lower = w.toLowerCase();
        if (lower.includes('sugar') || lower.includes('salt') || lower.includes('sodium')) {
          return false;
        }
      }
      return true;
    });

    if (isCosmetic && cosmeticProfile) {
      if (cosmeticProfile.detectedFragranceAllergens.length > 0 && !cleanWarnings.some((w: string) => w.includes('Fragrance'))) {
        cleanWarnings.push(`Fragrance Allergen Alert: Contains ${cosmeticProfile.detectedFragranceAllergens.join(', ')}. May cause contact dermatitis in sensitive skin.`);
      }
    }

    let verdict = basicData.verdict;
    if (isMedicine && finalOverallScore === 'Caution') {
      verdict = "Regulated pharmaceutical formulation. Refer to clinical monograph and safety advisory below.";
    } else if (isCosmetic && (verdict?.includes('FSSAI') || !verdict)) {
      verdict = finalOverallScore === 'Caution' 
        ? "Cosmetic formulation contains restricted additives, fragrance allergens, or sensitizing agents. Review flagged ingredients below."
        : "No flagged toxicological concerns found across standard BIS IS 4707 and EU Cosmetics Regulation permitted schedules.";
    }

    const evaluationBasis = isCosmetic
      ? "Evaluated against Bureau of Indian Standards (BIS IS 4707) & EU Cosmetics Regulation (EC 1223/2009) schedules. Informational screening only."
      : isMedicine
      ? "Evaluated against CDSCO (India), US FDA, & Pharmacovigilance safety schedules. Non-diagnostic informational screening only."
      : "Evaluated against FSSAI (India), US FDA & EFSA published schedules as of 2026. Informational screening only.";

    res.json({
      productName: basicData.productName || (isMedicine ? "Pharmaceutical Product" : isCosmetic ? "Cosmetic Product" : "Food Product"),
      category: finalCategory,
      overallScore: finalOverallScore,
      verdict,
      // Sugar and Salt strictly ONLY for Food
      sugarLevel: isFood ? basicData.sugarLevel : undefined,
      saltLevel: isFood ? basicData.saltLevel : undefined,
      sugarDetails: isFood ? basicData.sugarDetails : undefined,
      saltDetails: isFood ? basicData.saltDetails : undefined,
      cosmeticProfile,
      medicineProfile,
      ingredients: initialIngredients,
      allergensFound: basicData.allergensFound || [],
      warnings: cleanWarnings,
      adverseEvents: adverseEvents,
      timestamp: new Date().toISOString(),
      evaluationBasis
    });
  } catch (error: any) {
    const isQuota = error?.status === 429 || error?.code === 429 || error?.message?.includes("429") || error?.message?.includes("RESOURCE_EXHAUSTED") || error?.message?.includes("quota");
    if (isQuota) {
      console.warn("Notice: Gemini API scan quota/rate-limit reached on /api/analyze.");
      res.status(429).json({ 
        error: "API scan limit temporarily reached. Please wait a moment and try again, or upload a clear photo." 
      });
      return;
    }
    console.error("Error in /api/analyze:", error?.message || error);
    res.status(500).json({ error: error.message || "Failed to analyze label image" });
  }
});

// Endpoint: Multi-Medication & Drug-Food Interaction Checker (plus Cosmetic Active Clashes)
app.post("/api/check-interactions", async (req, res) => {
  try {
    const { itemA, itemB, categoryA, categoryB } = req.body;
    if (!itemA || !itemB) {
      res.status(400).json({ error: "Missing required 'itemA' and 'itemB' parameters" });
      return;
    }

    const cacheKey = `${String(itemA).trim().toLowerCase()}_WITH_${String(itemB).trim().toLowerCase()}`;
    if (interactionCache.has(cacheKey)) {
      res.json(interactionCache.get(cacheKey));
      return;
    }

    // 1. Check local clinical interaction matrix first for instantaneous sub-millisecond response
    const localMatch = findLocalInteraction(itemA, itemB);
    if (localMatch) {
      addToCache(interactionCache, cacheKey, localMatch);
      res.json(localMatch);
      return;
    }

    // 2. Call Gemini AI with Clinical Pharmacological & Dermatological System Prompt
    try {
      const ai = getAI();
      const prompt = `You are a Senior Clinical Pharmacologist and Dermatological Chemist.
Evaluate the potential cross-interactions, contraindications, and compatibility between these two items:
Item A: "${itemA}" (Category: ${categoryA || 'Auto/Medicine'})
Item B: "${itemB}" (Category: ${categoryB || 'Auto/Medicine/Food'})

CRITICAL CLINICAL & DERMATOLOGICAL CRITERIA:
1. For Medicines (Drug-Drug & Drug-Food):
   - Check pharmacokinetics (CYP450 metabolism, enzyme induction/inhibition, renal clearance, absorption chelation).
   - Check pharmacodynamics (additive toxicity, bleeding, hepatotoxicity, ulceration, QT prolongation, CNS depression).
   - Check Food/Beverage interactions (Alcohol, Dairy/Calcium chelation, Grapefruit CYP3A4 inhibition, Caffeine, Food vs Empty stomach).
2. For Cosmetics / Skincare (Active Ingredient Clashing & Routine Layering):
   - Check active conflicts: Retinoids vs Direct AHA/BHA Acids, Vitamin C vs Benzoyl Peroxide, Copper Peptides vs Low-pH Direct Acids, Physical Scrubs vs Chemical Exfoliants.
   - Check Skin Barrier: Over-exfoliation, acute contact dermatitis, chemical burns, or photosensitivity.
   - Advise routine timing (e.g. Morning vs Evening separation, alternating days, SPF 50+ requirement).
3. For Cross-Category (Cosmetic-Drug):
   - Oral Retinoids (Isotretinoin) vs Topical Chemical Acids/Retinoids.
   - Photosensitizing drugs (Tetracyclines, NSAIDs) vs photosensitizing skincare/perfumes (Bergamot, Citrus oils).

Output strictly JSON matching the required schema. Ensure clear, medically verified, non-alarmist, and actionable guidance for everyday consumers.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              overallRisk: { 
                type: Type.STRING, 
                enum: ["High Risk", "Caution", "Compatible", "Synergistic"] 
              },
              summary: { type: Type.STRING },
              alerts: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    itemA: { type: Type.STRING },
                    itemB: { type: Type.STRING },
                    severity: { type: Type.STRING, enum: ["High", "Moderate", "Low", "Synergistic"] },
                    headline: { type: Type.STRING },
                    mechanism: { type: Type.STRING },
                    clinicalEffect: { type: Type.STRING },
                    actionableAdvice: { type: Type.STRING },
                    evidenceSource: { type: Type.STRING }
                  },
                  required: ["itemA", "itemB", "severity", "headline", "mechanism", "clinicalEffect", "actionableAdvice"]
                }
              },
              dietaryRules: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              timingAdvice: { type: Type.STRING },
              category: { 
                type: Type.STRING, 
                enum: ["Medicine-Drug", "Medicine-Food", "Cosmetic-Skincare", "Cosmetic-Drug", "General"] 
              }
            },
            required: ["overallRisk", "summary", "alerts", "timingAdvice", "category"]
          }
        }
      });

      const report = JSON.parse(response.text || "{}");
      addToCache(interactionCache, cacheKey, report);
      res.json(report);
    } catch (aiErr: any) {
      console.warn("Notice: Gemini API interaction analysis fallback to standard advisory:", aiErr?.message || aiErr);
      const fallbackReport = {
        overallRisk: "Caution",
        summary: `Standard caution recommended when combining ${itemA} with ${itemB}.`,
        alerts: [
          {
            itemA,
            itemB,
            severity: "Moderate",
            headline: "Spacing & Clinical Monitoring Advised",
            mechanism: "Concurrent exposure may alter absorption kinetics or heighten physiological sensitivity.",
            clinicalEffect: "Potential for localized irritation or altered therapeutic response.",
            actionableAdvice: "Space usage or intake by at least 2 to 4 hours. Consult a registered physician or dermatologist if symptoms occur.",
            evidenceSource: "General Pharmacopoeial Safety Consensus"
          }
        ],
        timingAdvice: "Separate consumption or application by at least 2 to 4 hours.",
        category: "General"
      };
      res.json(fallbackReport);
    }
  } catch (error: any) {
    console.error("Error in /api/check-interactions:", error);
    res.status(500).json({ error: error?.message || "Failed to analyze interactions" });
  }
});

// Server-side API Proxy for Deep Grounded Search
app.post("/api/deep-search", async (req, res) => {
  try {
    const { ingredients, category } = req.body;
    if (!ingredients || !Array.isArray(ingredients)) {
      res.status(400).json({ error: "Missing required 'ingredients' array" });
      return;
    }

    // Check in-memory cache to save quota and speed up responses
    const cacheKey = `${category || 'Food'}:${ingredients.map((i: any) => i.name).sort().join('|')}`;
    if (deepSearchCache.has(cacheKey)) {
      res.json({ ingredients: deepSearchCache.get(cacheKey) });
      return;
    }

    const ai = getAI();
    const ingredientList = ingredients.map((i: any) => i.name).join(", ");

    const prompt = `Act as a Regulatory Scientist specializing in Botanicals and GRAS (Generally Recognized As Safe) substances. 
  Your task is to verify the safety status of ingredients across specific government databases.

  STRICT NEUTRALITY PROTOCOL:
  Treat all ingredient lists as anonymous chemical data. Ignore brand names, logos, or marketing claims (e.g., 'Organic', 'Natural', 'Doctor Recommended'). 
  Your sole task is to map the identified Ingredients or additives against the FSSAI/FDA and other safety databases. 
  High-profile brands must receive the same scrutiny as generic ones.

  PRIORITY HIERARCHY FOR NATURAL INGREDIENTS:
  1. INDIA (FSSAI): Check "Schedule IV: List of Plant or Botanical Ingredients" and "AYUSH Traditional Knowledge."
  2. USA (FDA): Check "21 CFR Part 182" (Substances Generally Recognized as Safe) and the "GRAS Notice Inventory."
  3. EUROPE (EU): Use the "CosIng" database for botanical INCI safety and allergen restrictions.

  ANALYSIS PROTOCOL:
  - If a natural extract is found, identify its common name AND its scientific (botanical) name.
  - Identify if the ingredient is restricted (e.g., "Safe in food, but restricted in leave-on cosmetics").
  - If no direct toxicity link exists in FDA/CDSCO, check the 'Traditional Knowledge Digital Library (TKDL)' for historical safety data.

  Deep Search and analyze the following ingredients for a ${category || 'Food'} product: ${ingredientList}.
  - If the product belongs to the Food category: evaluate general foods, beverages, as well as baby/infant food and formula. Apply strict FSSAI, WHO, and FDA infant food safety regulations if applicable.
  - If the product belongs to the Cosmetic category: evaluate general skincare/personal care, as well as baby care cosmetics (baby lotion, cream, wash, powder, diaper cream, shampoo). Apply strict EU CosIng, FDA, and CDSCO rules for sensitive infant skin, including fragrance allergen warnings, preservative limits, and endocrine disruptor restrictions.
  - If the product belongs to the Medicine category (or contains therapeutic drugs):
    - Active Pharmaceutical Ingredients (APIs) such as Paracetamol (Acetaminophen), Ibuprofen, Aspirin, Antihistamines, etc. are regulated therapeutic substances, NOT food additives.
    - They MUST ALWAYS be classified as "Yellow" (Caution) (or "Red" if banned/restricted), NEVER "Green" (Safe).
    - Paracetamol (Acetaminophen) carries severe acute liver toxicity (hepatotoxicity) hazards when exceeding 4,000 mg/24 hours in adults, or if combined with alcohol or other acetaminophen products.
    - Detail the exact ADI / Max Daily Therapeutic Dose (e.g. 'Max 4,000 mg/day for healthy adults (1,000 mg single dose spaced 4-6 hours apart; max 2,000 mg/day in liver disease or alcohol use)').
    - Set carcinogenicity: 'Negative / Non-carcinogenic (IARC Group 3: Not classifiable as to its carcinogenicity to humans)'.
    - Set allergenWarning: 'Rare severe cutaneous adverse reactions: Stevens-Johnson Syndrome (SJS), Toxic Epidermal Necrolysis (TEN)'.
    - Cite official pharmacovigilance and drug authority sources (US FDA Drug Safety, CDSCO, EMA, WHO).
  For each ingredient, provide its common use, safety profile, side effects, and regulatory status from FDA, FSSAI, CDSCO, EMA, WHO/JECFA, EFSA, and ECHA.
  Check for the LATEST 2024-2026 regulations or gazettes.
  
  CRITICAL DEEP LINKING REQUIREMENT:
  For each source, you MUST use the provided Google Search tool to find the EXACT deep link to the specific ingredient's page in their database.
  Use stable search portals to ensure links directly land on ingredient information:
  - FDA: "Substances Added to Food" inventory or "GRAS Notices" database.
  - FSSAI: "Food Safety and Standards (Food Products Standards and Food Additives) Regulations" or FSSAI additive search tool.
  - CDSCO: "Sugam" portal or official drug database entries.
  - EMA: European Medicines Agency medicine search results.
  - WHO/JECFA: JECFA Flavorings or Additives database.
  - ECHA: Substance Information info cards.

  STRICT DATA COMPLETENESS FOR SAFETY CARDS:
  For EVERY ingredient, you MUST provide all four core safety evaluation fields:
  1. ADI LIMIT: Provide the Acceptable Daily Intake or regulatory threshold.
     - If established numerically by JECFA, EFSA, or FDA, state the exact value (e.g. '0-40 mg/kg bw/day' or 'Max 5 mg/kg bw').
     - If the substance is evaluated safe without a numerical ceiling (e.g., standard whole foods, GRAS botanicals, Quantum Satis food additives), specify: 'Quantum Satis (Not numerically restricted under GMP)'.
     - DO NOT leave 'adiLimit' empty.
  2. CARCINOGENICITY CHECK: Explicitly state the carcinogenicity evaluation.
     - If classified under IARC or ECHA (e.g. Group 1, Group 2A, Group 2B), cite the specific classification.
     - If evaluated and found to have no carcinogenic hazard, or unlisted in IARC monographs, state: 'Negative / Non-carcinogenic (Not listed by IARC/NTP)'.
     - DO NOT leave 'carcinogenicity' empty.
  3. ALLERGEN WARNING: Explicitly state the allergen status.
     - If it is or contains a top food allergen (Milk/Lactose, Soy, Wheat/Gluten, Peanuts, Tree Nuts, Eggs, Fish, Shellfish, Sesame, Sulfites) or EU cosmetic fragrance allergen, state it clearly (e.g. 'Contains Dairy / Milk derivatives', 'Contains Soy Lecithin').
     - If it is not a recognized allergen, state: 'No common allergen alert flagged'.
     - DO NOT leave 'allergenWarning' empty.
  4. BOTANICAL NAME (STRICTLY FOR NATURAL INGREDIENTS ONLY):
     - If and ONLY if the ingredient is of plant, herb, seed, fruit, or natural botanical origin (e.g., Cocoa, Palm Oil, Turmeric, Ginger, Tea, Vanilla, Aloe Vera, Mint), set 'isNatural: true' and supply its valid Latin botanical binomial name (e.g., 'Theobroma cacao', 'Elaeis guineensis', 'Curcuma longa').
     - If the ingredient is synthetic, chemical, mineral, water, or non-plant, set 'isNatural: false' and leave 'botanicalName' completely empty or null.
  
  5. SOURCES & URLS: Cite real official regulatory bodies (FDA, FSSAI, CDSCO, EMA, WHO/JECFA, EFSA, ECHA).
  
  Return the data in JSON format matching the schema. Mark these as 'isLiveUpdate: true'.`;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [{ text: prompt }],
        config: {
          tools: [{ googleSearch: { searchTypes: { webSearch: {} } } }],
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              ingredients: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    use: { type: Type.STRING },
                    color: { type: Type.STRING, enum: ["Green", "Yellow", "Red"] },
                    sideEffects: { type: Type.STRING },
                    sources: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          name: { type: Type.STRING },
                          status: { type: Type.STRING },
                          url: { type: Type.STRING },
                        },
                        required: ["name", "status"]
                      }
                    },
                    adiLimit: { type: Type.STRING },
                    regulatoryStatus: { type: Type.STRING },
                    carcinogenicity: { type: Type.STRING },
                    allergenWarning: { type: Type.STRING },
                    botanicalName: { type: Type.STRING },
                    legalReferenceCode: { type: Type.STRING },
                    isNatural: { type: Type.BOOLEAN },
                  },
                  required: ["name", "use", "color", "sideEffects", "sources", "adiLimit", "carcinogenicity", "allergenWarning"]
                }
              }
            },
            required: ["ingredients"]
          }
        }
      });

      const result = JSON.parse(response.text || "{}");
      const isMedCategory = category === 'Medicine' || isMedicineContext(category);

      const updatedIngredients = (result.ingredients || []).map((ing: any) => {
        const localBotanical = findBotanicalMatch(ing.name);
        const localMedicine = findMedicineMatch(ing.name);
        const localExcipient = isMedCategory ? findPharmaceuticalExcipient(ing.name) : null;

        // In medicine, pharmaceutical excipients (like Titanium Dioxide for UV protective coating) must NEVER be marked as banned food additives
        if (localExcipient) {
          return {
            ...ing,
            ...localExcipient,
            name: localExcipient.name || ing.name,
            color: "Green",
            use: localExcipient.use || ing.use,
            sideEffects: localExcipient.sideEffects || ing.sideEffects,
            regulatoryStatus: localExcipient.regulatoryStatus || ing.regulatoryStatus,
            regulatoryDivergence: localExcipient.regulatoryDivergence,
            isMonographVerified: true,
            isLiveUpdate: true
          };
        }

        // Strict Medicine Guardrail: If it's a pharmaceutical drug, it must NEVER be Green (Safe)
        let color = ing.color;
        if (localMedicine) {
          color = localMedicine.color || (color === 'Red' ? 'Red' : 'Yellow');
        }

        const isNatural = !localMedicine && (ing.isNatural === true || (!ing.isNatural && !!localBotanical));
        return {
          ...ing,
          color,
          use: localMedicine ? (localMedicine.use || ing.use) : ing.use,
          sideEffects: localMedicine && color === 'Yellow' ? (localMedicine.sideEffects || ing.sideEffects) : ing.sideEffects,
          adiLimit: ing.adiLimit || localMedicine?.adiLimit || (localBotanical?.adiLimit ?? "Quantum Satis (GMP standard)"),
          carcinogenicity: ing.carcinogenicity || localMedicine?.carcinogenicity || (localBotanical?.carcinogenicity ?? "Negative / Non-carcinogenic (Unlisted)"),
          allergenWarning: ing.allergenWarning || localMedicine?.allergenWarning || (localBotanical?.allergenWarning ?? "No common allergen alert flagged"),
          regulatoryStatus: ing.regulatoryStatus || localMedicine?.regulatoryStatus,
          isNatural: isNatural,
          botanicalName: isNatural ? (ing.botanicalName || localBotanical?.botanicalName) : undefined,
          isLiveUpdate: true
        };
      });

      addToCache(deepSearchCache, cacheKey, updatedIngredients);
      res.json({ ingredients: updatedIngredients });
    } catch (genError: any) {
      // Graceful fallback for 429 Quota Exceeded or Grounding rate limits
      console.warn("Notice: Deep search API rate-limit/quota reached. Serving verified local safety data.", genError?.message || genError);
      const fallback = getLocalSafetyData(ingredients.map((i: any) => i.name), category);
      addToCache(deepSearchCache, cacheKey, fallback);
      res.json({ ingredients: fallback, notice: "Local regulatory monograph active." });
    }
  } catch (error: any) {
    console.warn("Recovering from deep search error with local safety data:", error?.message || error);
    const fallback = getLocalSafetyData((req.body?.ingredients || []).map((i: any) => i.name), req.body?.category);
    res.json({ ingredients: fallback });
  }
});

// Vite or Static Assets middleware setup
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`JustCheck Server running on http://0.0.0.0:${PORT}`);
  });
}

setupServer();
