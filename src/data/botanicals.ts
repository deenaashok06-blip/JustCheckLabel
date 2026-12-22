/**
 * Copyright (c) 2026 Deena Ashok. All Rights Reserved.
 *
 * Botanical & Natural Ingredients Monograph Database.
 * Accurately maps natural/plant-derived ingredients to their Latin botanical names,
 * traditional regulatory references (FSSAI Schedule IV, FDA GRAS, EU CosIng),
 * and standard acceptable exposure thresholds.
 */

import { Ingredient } from "../types";

export interface BotanicalEntry {
  commonName: string;
  botanicalName: string;
  family?: string;
  aliases: string[];
  use: string;
  legalReferenceCode: string;
  adiLimit: string;
  carcinogenicity: string;
  allergenWarning: string;
  sideEffects: string;
  sources: { name: string; status: string; url?: string }[];
}

export const BOTANICAL_REGISTRY: BotanicalEntry[] = [
  {
    commonName: "Cocoa",
    botanicalName: "Theobroma cacao",
    family: "Malvaceae",
    aliases: ["cocoa", "cacao", "cocoa powder", "cocoa butter", "cocoa mass", "chocolate", "chocolate liquor"],
    use: "Natural Flavoring, Confectionery Lipid & Flavonoid Source",
    legalReferenceCode: "FSSAI Schedule IV / FDA 21 CFR 163.111",
    adiLimit: "Quantum Satis (Standard Food Ingredient)",
    carcinogenicity: "Negative / Non-carcinogenic (IARC Unlisted)",
    allergenWarning: "Non-allergenic naturally (May contain milk/soy in processed chocolate)",
    sideEffects: "Generally recognized as safe; contains natural theobromine and minor caffeine.",
    sources: [
      { name: "FDA GRAS Inventory", status: "GRAS", url: "https://www.fda.gov" },
      { name: "FSSAI Botanical Schedule IV", status: "Approved Food", url: "https://fssai.gov.in" }
    ]
  },
  {
    commonName: "Palm Oil",
    botanicalName: "Elaeis guineensis",
    family: "Arecaceae",
    aliases: ["palm oil", "palmolein", "palm kernel oil", "palm stearin", "fractionated palm oil"],
    use: "Natural Vegetable Lipid & Texturizer",
    legalReferenceCode: "FSSAI Schedule IV / Codex Standard 210-1999",
    adiLimit: "Quantum Satis (Permitted Edible Vegetable Oil)",
    carcinogenicity: "Negative / Non-carcinogenic (IARC Unlisted)",
    allergenWarning: "No common allergen alert flagged",
    sideEffects: "High saturated fatty acid profile (palmitic acid); moderation advised for cardiovascular balance.",
    sources: [
      { name: "Codex Alimentarius", status: "Standard 210-1999", url: "https://www.fao.org" },
      { name: "FSSAI Edible Oils", status: "Permitted", url: "https://fssai.gov.in" }
    ]
  },
  {
    commonName: "Coffee",
    botanicalName: "Coffea arabica / Coffea canephora",
    family: "Rubiaceae",
    aliases: ["coffee", "coffee extract", "arabica", "robusta", "caffeine extract"],
    use: "Natural Flavoring & Polyphenolic Stimulant",
    legalReferenceCode: "FSSAI Schedule IV / FDA 21 CFR 182.20",
    adiLimit: "Up to 400 mg caffeine/day for healthy adults (EFSA / FDA)",
    carcinogenicity: "Negative / Inadequate evidence of carcinogenicity (IARC Group 3)",
    allergenWarning: "No common allergen alert flagged",
    sideEffects: "Excessive consumption may cause palpitations, nervousness, or sleep disruption.",
    sources: [
      { name: "EFSA Caffeine Assessment", status: "Safe <400mg/day", url: "https://www.efsa.europa.eu" },
      { name: "IARC Monograph", status: "Group 3 (Not Carcinogenic)", url: "https://www.iarc.who.int" }
    ]
  },
  {
    commonName: "Tea / Green Tea",
    botanicalName: "Camellia sinensis",
    family: "Theaceae",
    aliases: ["tea", "green tea", "black tea", "tea extract", "camellia sinensis extract"],
    use: "Antioxidant & Natural Botanical Beverage Extract",
    legalReferenceCode: "FSSAI Schedule IV / FDA 21 CFR 182.20",
    adiLimit: "Quantum Satis in standard beverages; <800 mg EGCG/day for extracts (EFSA)",
    carcinogenicity: "Negative / Non-carcinogenic (IARC Group 3)",
    allergenWarning: "No common allergen alert flagged",
    sideEffects: "Safe in typical dietary amounts; high-dose concentrated catechins may cause mild liver strain.",
    sources: [
      { name: "EFSA Green Tea Catechins", status: "Safe <800mg EGCG", url: "https://www.efsa.europa.eu" },
      { name: "FDA GRAS", status: "GRAS", url: "https://www.fda.gov" }
    ]
  },
  {
    commonName: "Turmeric",
    botanicalName: "Curcuma longa",
    family: "Zingiberaceae",
    aliases: ["turmeric", "curcumin", "turmeric extract", "haldi", "curcuma"],
    use: "Natural Food Color (E100), Spice & Phytochemical",
    legalReferenceCode: "FSSAI Schedule IV / JECFA INS 100(i)",
    adiLimit: "0–3 mg/kg body weight for curcumin (JECFA / EFSA)",
    carcinogenicity: "Negative / Non-carcinogenic (Antioxidant / Cytoprotective)",
    allergenWarning: "No common allergen alert flagged",
    sideEffects: "Well tolerated dietary botanical; high therapeutic doses may cause mild stomach upset.",
    sources: [
      { name: "JECFA Additive Monograph", status: "ADI 3 mg/kg bw", url: "https://www.who.int" },
      { name: "FSSAI Botanical Register", status: "Approved Schedule IV", url: "https://fssai.gov.in" }
    ]
  },
  {
    commonName: "Ginger",
    botanicalName: "Zingiber officinale",
    family: "Zingiberaceae",
    aliases: ["ginger", "ginger extract", "ginger oleoresin", "adrak"],
    use: "Natural Flavoring, Spice & Digestive Botanical",
    legalReferenceCode: "FSSAI Schedule IV / FDA 21 CFR 182.20",
    adiLimit: "Quantum Satis (Standard Dietary Herb / GRAS)",
    carcinogenicity: "Negative / Non-carcinogenic (IARC Unlisted)",
    allergenWarning: "No common allergen alert flagged",
    sideEffects: "Generally recognized as safe; very high doses may cause mild heartburn.",
    sources: [
      { name: "FDA 21 CFR 182.20", status: "GRAS Essential Oil / Extract", url: "https://www.fda.gov" },
      { name: "AYUSH / FSSAI", status: "Approved Traditional Botanical", url: "https://fssai.gov.in" }
    ]
  },
  {
    commonName: "Cardamom",
    botanicalName: "Elettaria cardamomum",
    family: "Zingiberaceae",
    aliases: ["cardamom", "green cardamom", "cardamom oil", "elaichi"],
    use: "Natural Aromatic Spice & Flavoring Agent",
    legalReferenceCode: "FSSAI Schedule IV / FDA 21 CFR 182.20",
    adiLimit: "Quantum Satis (Permitted Culinary Spice)",
    carcinogenicity: "Negative / Non-carcinogenic (Safe Botanical)",
    allergenWarning: "No common allergen alert flagged",
    sideEffects: "Safely consumed culinary spice with negligible adverse effect profile.",
    sources: [
      { name: "FDA GRAS", status: "GRAS Flavoring", url: "https://www.fda.gov" },
      { name: "FSSAI Spice Register", status: "Approved", url: "https://fssai.gov.in" }
    ]
  },
  {
    commonName: "Vanilla",
    botanicalName: "Vanilla planifolia",
    family: "Orchidaceae",
    aliases: ["vanilla", "vanilla extract", "natural vanilla", "vanilla bean", "vanillin natural"],
    use: "Natural Flavoring Agent",
    legalReferenceCode: "FDA 21 CFR 169.175 / FSSAI Schedule IV",
    adiLimit: "0–10 mg/kg body weight (JECFA for synthetic vanillin; Quantum Satis for natural bean)",
    carcinogenicity: "Negative / Non-carcinogenic (No carcinogenic alerts)",
    allergenWarning: "Rare contact sensitivity in sensitized cosmetic handlers",
    sideEffects: "Safe natural flavoring with historical multi-century culinary safety profile.",
    sources: [
      { name: "FDA Standards of Identity", status: "21 CFR 169.175", url: "https://www.fda.gov" },
      { name: "JECFA", status: "Evaluated Safe", url: "https://www.who.int" }
    ]
  },
  {
    commonName: "Aloe Vera",
    botanicalName: "Aloe barbadensis",
    family: "Asphodelaceae",
    aliases: ["aloe vera", "aloe", "aloe barbadensis leaf juice", "aloe extract"],
    use: "Moisturizing Botanical & Skin Conditioning Agent",
    legalReferenceCode: "EU CosIng / FDA 21 CFR 172.510",
    adiLimit: "Permitted topically; decolorized whole leaf extract only for oral food use",
    carcinogenicity: "Negative for decolorized gel; non-decolorized whole leaf is Group 2B (oral)",
    allergenWarning: "Rare contact dermatitis in sensitized individuals",
    sideEffects: "Topically soothing; non-purified outer leaf aloin has potent laxative properties.",
    sources: [
      { name: "EU CosIng Database", status: "Approved Cosmetic Botanical", url: "https://ec.europa.eu" },
      { name: "FDA CFR", status: "Approved Flavoring / GRAS", url: "https://www.fda.gov" }
    ]
  },
  {
    commonName: "Almond",
    botanicalName: "Prunus dulcis",
    family: "Rosaceae",
    aliases: ["almond", "almond oil", "sweet almond", "almond flour", "badam"],
    use: "Nutritional Lipid, Protein & Emollience",
    legalReferenceCode: "FSSAI Schedule IV / FDA Major Food Allergen",
    adiLimit: "Quantum Satis (Standard Food Ingredient)",
    carcinogenicity: "Negative / Non-carcinogenic (Nutrient Dense Whole Food)",
    allergenWarning: "POTENT ALLERGEN: Tree Nut (Anaphylaxis risk in sensitized individuals)",
    sideEffects: "Major common food allergen; requires mandatory label warnings.",
    sources: [
      { name: "FDA FALCPA / FASTER Act", status: "Major Food Allergen", url: "https://www.fda.gov" },
      { name: "FSSAI Food Safety", status: "Mandatory Allergen Declaration", url: "https://fssai.gov.in" }
    ]
  },
  {
    commonName: "Coconut",
    botanicalName: "Cocos nucifera",
    family: "Arecaceae",
    aliases: ["coconut", "coconut oil", "desiccated coconut", "coconut milk", "copra"],
    use: "Vegetable Fat, Emollient & Flavor Base",
    legalReferenceCode: "FSSAI Schedule IV / FDA 21 CFR 182.20",
    adiLimit: "Quantum Satis (Edible Vegetable Oil / Food)",
    carcinogenicity: "Negative / Non-carcinogenic (Safe Botanical)",
    allergenWarning: "Classified as a tree nut under US FDA labeling; low clinical allergy cross-reactivity",
    sideEffects: "High medium-chain saturated fat content (lauric acid); moderation advised.",
    sources: [
      { name: "FDA Food Allergen Guidance", status: "Regulated Labeling", url: "https://www.fda.gov" },
      { name: "FSSAI", status: "Standard Edible Oil", url: "https://fssai.gov.in" }
    ]
  },
  {
    commonName: "Soy / Soybean",
    botanicalName: "Glycine max",
    family: "Fabaceae",
    aliases: ["soy", "soya", "soybean", "soy lecithin", "soy protein", "soy oil"],
    use: "Natural Emulsifier (Lecithin), Vegetable Protein & Oil",
    legalReferenceCode: "FDA 21 CFR 184.1400 / FSSAI Schedule IV",
    adiLimit: "Quantum Satis for Lecithin (INS 322); Major whole food staple",
    carcinogenicity: "Negative / Non-carcinogenic (Protective Phytoestrogens)",
    allergenWarning: "MAJOR FOOD ALLERGEN: Contains Soy (Mandatory declaration)",
    sideEffects: "Major food allergen; soy lecithin generally contains very low allergen protein.",
    sources: [
      { name: "FDA Major Food Allergen", status: "Mandatory Labeling", url: "https://www.fda.gov" },
      { name: "EFSA", status: "Evaluated Safe / Allergen Mandatory", url: "https://www.efsa.europa.eu" }
    ]
  },
  {
    commonName: "Wheat",
    botanicalName: "Triticum aestivum",
    family: "Poaceae",
    aliases: ["wheat", "wheat flour", "maida", "atta", "wheat gluten", "semolina", "wheat starch"],
    use: "Staple Cereal Grain, Carbohydrate & Texture Matrix",
    legalReferenceCode: "FDA 21 CFR 137.105 / FSSAI Cereal Standards",
    adiLimit: "Quantum Satis (Primary Dietary Grain)",
    carcinogenicity: "Negative / Non-carcinogenic (Whole / Refined Grain)",
    allergenWarning: "MAJOR ALLERGEN: Contains Gluten (Triggers Celiac disease & wheat allergy)",
    sideEffects: "Contains gluten proteins; triggers gastrointestinal immune response in celiac patients.",
    sources: [
      { name: "FDA Gluten-Free Labeling", status: "21 CFR 101.91", url: "https://www.fda.gov" },
      { name: "FSSAI Labeling Standards", status: "Mandatory Gluten Declaration", url: "https://fssai.gov.in" }
    ]
  },
  {
    commonName: "Oat",
    botanicalName: "Avena sativa",
    family: "Poaceae",
    aliases: ["oat", "oats", "oat flour", "rolled oats", "oat beta-glucan"],
    use: "Whole Grain, Soluble Fiber Source & Skin Soother (Colloidal Oatmeal)",
    legalReferenceCode: "FDA 21 CFR 101.81 / EU CosIng",
    adiLimit: "Quantum Satis (Heart-Healthy Soluble Fiber Grain)",
    carcinogenicity: "Negative / Non-carcinogenic (Cardioprotective Food)",
    allergenWarning: "Naturally gluten-free; cross-contact with wheat possible if uncertified",
    sideEffects: "Well tolerated prebiotic soluble fiber; excellent gastrointestinal and dermatological safety.",
    sources: [
      { name: "FDA Health Claim", status: "Soluble Fiber / Heart Health", url: "https://www.fda.gov" },
      { name: "CosIng", status: "Approved Skin Protectant", url: "https://ec.europa.eu" }
    ]
  },
  {
    commonName: "Sunflower",
    botanicalName: "Helianthus annuus",
    family: "Asteraceae",
    aliases: ["sunflower", "sunflower oil", "sunflower lecithin", "sunflower seed"],
    use: "Vegetable Lipid, Natural Emulsifier & Vitamin E Carrier",
    legalReferenceCode: "FDA 21 CFR 182.20 / FSSAI Schedule IV",
    adiLimit: "Quantum Satis (Healthy Polyunsaturated Vegetable Oil)",
    carcinogenicity: "Negative / Non-carcinogenic (Safe Botanical Oil)",
    allergenWarning: "Hypoallergenic; rare allergy, preferred non-soy emulsifier",
    sideEffects: "Rich in linoleic acid and natural tocopherols with safe metabolic profile.",
    sources: [
      { name: "FDA GRAS", status: "GRAS", url: "https://www.fda.gov" },
      { name: "FSSAI", status: "Permitted Edible Oil", url: "https://fssai.gov.in" }
    ]
  },
  {
    commonName: "Olive",
    botanicalName: "Olea europaea",
    family: "Oleaceae",
    aliases: ["olive", "olive oil", "extra virgin olive oil", "olive leaf extract"],
    use: "Monounsaturated Lipid & Antioxidant (Oleic Acid & Hydroxytyrosol)",
    legalReferenceCode: "Codex Standard 33-1981 / FSSAI Schedule IV",
    adiLimit: "Quantum Satis (Cardioprotective Dietary Oil)",
    carcinogenicity: "Negative / Non-carcinogenic (Protective Lipid Profile)",
    allergenWarning: "No common allergen alert flagged",
    sideEffects: "Gold-standard cardiovascular health profile; very low allergenic or irritant potential.",
    sources: [
      { name: "EFSA Health Claims", status: "Olive Oil Polyphenols", url: "https://www.efsa.europa.eu" },
      { name: "FDA Qualified Claim", status: "Heart Health", url: "https://www.fda.gov" }
    ]
  },
  {
    commonName: "Mint / Peppermint",
    botanicalName: "Mentha piperita / Mentha spicata",
    family: "Lamiaceae",
    aliases: ["mint", "peppermint", "spearmint", "pudina", "mentha oil"],
    use: "Natural Cooling Flavor & Carminative Botanical",
    legalReferenceCode: "FDA 21 CFR 182.20 / FSSAI Schedule IV",
    adiLimit: "Quantum Satis (Permitted Culinary Herb & Flavoring)",
    carcinogenicity: "Negative / Non-carcinogenic (Standard Herbal Flavor)",
    allergenWarning: "Rare contact dermatitis in sensitized individuals",
    sideEffects: "May relax lower esophageal sphincter in gastroesophageal reflux disease (GERD).",
    sources: [
      { name: "FDA GRAS Flavoring", status: "GRAS", url: "https://www.fda.gov" },
      { name: "EMA Herbal Monograph", status: "Approved Digestive Aid", url: "https://www.ema.europa.eu" }
    ]
  },
  {
    commonName: "Rosemary",
    botanicalName: "Rosmarinus officinalis",
    family: "Lamiaceae",
    aliases: ["rosemary", "rosemary extract", "rosemary oil", "E392", "INS 392"],
    use: "Natural Antioxidant (Carnosic Acid) & Food Preservative (E392)",
    legalReferenceCode: "EFSA INS 392 / FDA 21 CFR 182.20",
    adiLimit: "0–0.3 mg/kg bw expressed as carnosic acid + carnosol (EFSA)",
    carcinogenicity: "Negative / Non-carcinogenic (Antioxidant Phenolics)",
    allergenWarning: "No common allergen alert flagged",
    sideEffects: "Safe natural antioxidant approved as alternative to synthetic BHA/BHT.",
    sources: [
      { name: "EFSA Food Additives", status: "Approved Antioxidant E392", url: "https://www.efsa.europa.eu" },
      { name: "FDA GRAS", status: "GRAS Flavor / Antioxidant", url: "https://www.fda.gov" }
    ]
  },
  {
    commonName: "Chamomile",
    botanicalName: "Matricaria chamomilla",
    family: "Asteraceae",
    aliases: ["chamomile", "matricaria", "chamomile extract", "camomile"],
    use: "Calming Herbal Infusion & Anti-Inflammatory Botanical",
    legalReferenceCode: "FDA 21 CFR 182.20 / CosIng",
    adiLimit: "Quantum Satis (Traditional Relaxant Botanical)",
    carcinogenicity: "Negative / Non-carcinogenic (Phytochemical Rich)",
    allergenWarning: "Caution for individuals with severe ragweed/Asteraceae pollen allergy",
    sideEffects: "Traditional soothing herb; rare allergic cross-reactivity in Asteraceae-sensitive persons.",
    sources: [
      { name: "FDA GRAS", status: "GRAS", url: "https://www.fda.gov" },
      { name: "EMA Herbal Compendium", status: "Traditional Medicine", url: "https://www.ema.europa.eu" }
    ]
  },
  {
    commonName: "Neem",
    botanicalName: "Azadirachta indica",
    family: "Meliaceae",
    aliases: ["neem", "neem extract", "neem oil", "azadirachta indica"],
    use: "Traditional Ayurvedic Antimicrobial & Skin Conditioning",
    legalReferenceCode: "AYUSH Pharmacopoeia / FSSAI Schedule IV",
    adiLimit: "Topical cosmetic safe; internal medicinal usage governed by AYUSH guidelines",
    carcinogenicity: "Negative / Non-carcinogenic (Antimicrobial Terpenoids)",
    allergenWarning: "No common allergen alert flagged",
    sideEffects: "Safe in external topical personal care; avoid high oral doses during pregnancy/infancy.",
    sources: [
      { name: "AYUSH Pharmacopoeia of India", status: "Approved Herb", url: "https://ayush.gov.in" },
      { name: "EU CosIng", status: "Approved Cosmetic Botanical", url: "https://ec.europa.eu" }
    ]
  },
  {
    commonName: "Tulsi / Holy Basil",
    botanicalName: "Ocimum sanctum",
    family: "Lamiaceae",
    aliases: ["tulsi", "holy basil", "ocimum sanctum extract"],
    use: "Traditional Adaptogen, Herbal Infusion & Skin Clarifier",
    legalReferenceCode: "AYUSH Pharmacopoeia / FSSAI Schedule IV",
    adiLimit: "Quantum Satis (Approved Traditional Dietary Botanical)",
    carcinogenicity: "Negative / Non-carcinogenic (Antioxidant Eugenol & Ursolic Acid)",
    allergenWarning: "No common allergen alert flagged",
    sideEffects: "Well tolerated traditional Ayurvedic botanical with notable antioxidant profile.",
    sources: [
      { name: "FSSAI Botanical Schedule IV", status: "Permitted Botanical", url: "https://fssai.gov.in" },
      { name: "AYUSH", status: "Classical Herb", url: "https://ayush.gov.in" }
    ]
  },
  {
    commonName: "Ashwagandha",
    botanicalName: "Withania somnifera",
    family: "Solanaceae",
    aliases: ["ashwagandha", "indian ginseng", "withania somnifera"],
    use: "Ayurvedic Adaptogen & Vitality Botanical",
    legalReferenceCode: "AYUSH Pharmacopoeia / FSSAI Schedule IV",
    adiLimit: "Recommended dietary dose 300–600 mg extract/day (AYUSH / FSSAI)",
    carcinogenicity: "Negative / Non-carcinogenic (Cytoprotective Withanolides)",
    allergenWarning: "Belongs to nightshade family; rare sensitivity",
    sideEffects: "Generally safe; may enhance sedative effects or interact with thyroid therapies.",
    sources: [
      { name: "FSSAI Nutraceutical Regulations", status: "Approved Botanical Schedule IV", url: "https://fssai.gov.in" },
      { name: "AYUSH Pharmacopoeia", status: "Standardized Herb", url: "https://ayush.gov.in" }
    ]
  }
];

/**
 * Searches the botanical monograph registry.
 * Returns valid Botanical data ONLY if a plant, herb, seed, fruit, or natural botanical match is confirmed.
 * If not a natural botanical, returns null.
 */
export function findBotanicalMatch(rawName: string): Partial<Ingredient> | null {
  if (!rawName) return null;
  const clean = rawName.toLowerCase().trim();

  // Exclude explicit synthetic, chemical, or mineral additives
  const nonBotanicalDenyList = [
    "e-", "ins ", "benzoate", "sorbate", "glutamate", "dioxide", "carbonate", 
    "sulfate", "sulphate", "phosphate", "chloride", "paraben", "edta", "bht", 
    "bha", "silica", "petrolatum", "mineral oil", "dimethicone"
  ];
  if (nonBotanicalDenyList.some(term => clean.includes(term))) {
    return null;
  }

  for (const entry of BOTANICAL_REGISTRY) {
    const isMatched = entry.aliases.some(alias => {
      const aliasLower = alias.toLowerCase();
      return clean === aliasLower || clean.includes(aliasLower) || aliasLower.includes(clean);
    });

    if (isMatched) {
      return {
        name: rawName,
        use: entry.use,
        color: "Green",
        sideEffects: entry.sideEffects,
        sources: entry.sources,
        adiLimit: entry.adiLimit,
        regulatoryStatus: `Approved natural botanical under ${entry.legalReferenceCode}.`,
        carcinogenicity: entry.carcinogenicity,
        allergenWarning: entry.allergenWarning,
        isNatural: true,
        botanicalName: entry.botanicalName,
        legalReferenceCode: entry.legalReferenceCode,
        isLiveUpdate: false
      };
    }
  }

  return null;
}
