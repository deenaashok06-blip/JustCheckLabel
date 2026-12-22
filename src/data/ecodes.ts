/**
 * Copyright (c) 2026 Deena Ashok. All Rights Reserved.
 *
 * Comprehensive European (E-numbers) & INS (International Numbering System)
 * Synthetic Food Additives Database.
 * Enables instant zero-latency safety lookups for synthetic food ingredients.
 */

import { Ingredient } from "../types";

export interface ECodeInfo extends Partial<Ingredient> {
  eCode: string; // e.g., "E621"
  insCode: string; // e.g., "INS 621"
  aliases: string[]; // e.g., ["MSG", "Monosodium Glutamate", "621"]
  categoryType: string; // e.g., "Flavor Enhancer"
}

export const E_CODES_DATABASE: ECodeInfo[] = [
  // --- FLAVOR ENHANCERS ---
  {
    eCode: "E621",
    insCode: "INS 621",
    aliases: ["MSG", "Monosodium Glutamate", "Glutamate", "621"],
    categoryType: "Flavor Enhancer",
    name: "Monosodium Glutamate (E621 / INS 621)",
    use: "Synthetic Flavor Enhancer (Umami)",
    color: "Yellow",
    sideEffects: "May trigger headaches, facial pressure, sweating, or palpitations ('Chinese Restaurant Syndrome') in sensitive individuals.",
    regulatoryStatus: "Permitted by FSSAI & US FDA as GRAS (Generally Recognized As Safe); restricted in baby/infant foods.",
    adiLimit: "Not Specified (Quantum Satis) for general foods; Banned in infant foods.",
    sources: [
      { name: "FSSAI Food Additives", status: "Permitted (Restricted in Infant Food)", url: "https://fssai.gov.in" },
      { name: "FDA GRAS Inventory", status: "GRAS", url: "https://www.fda.gov/food/food-additives-petitions/gras-substances-database" }
    ]
  },
  {
    eCode: "E627",
    insCode: "INS 627",
    aliases: ["Disodium Guanylate", "Guanylate", "627"],
    categoryType: "Flavor Enhancer",
    name: "Disodium Guanylate (E627 / INS 627)",
    use: "Synthetic Flavor Enhancer",
    color: "Yellow",
    sideEffects: "Metabolized to purines; people with gout or kidney stones should limit intake.",
    regulatoryStatus: "Permitted in foods; not allowed in foods for infants.",
    adiLimit: "Not Specified",
    sources: [{ name: "EFSA", status: "Evaluated Safe", url: "https://www.efsa.europa.eu" }]
  },
  {
    eCode: "E631",
    insCode: "INS 631",
    aliases: ["Disodium Inosinate", "Inosinate", "631"],
    categoryType: "Flavor Enhancer",
    name: "Disodium Inosinate (E631 / INS 631)",
    use: "Synthetic Flavor Enhancer",
    color: "Yellow",
    sideEffects: "May break down into uric acid; caution advised for gout sufferers.",
    regulatoryStatus: "Permitted additive; often paired with E621 (MSG).",
    sources: [{ name: "FSSAI", status: "Permitted", url: "https://fssai.gov.in" }]
  },
  {
    eCode: "E635",
    insCode: "INS 635",
    aliases: ["Disodium 5'-Ribonucleotides", "Disodium 5-Ribonucleotide", "635"],
    categoryType: "Flavor Enhancer",
    name: "Disodium 5'-Ribonucleotides (E635 / INS 635)",
    use: "Synthetic Flavor Enhancer Blend",
    color: "Yellow",
    sideEffects: "Can cause itchy skin rashes (ribotide reactions) in sensitive individuals up to 30 hours post ingestion.",
    regulatoryStatus: "Permitted; mandatory labeling.",
    sources: [{ name: "EFSA", status: "Permitted", url: "https://www.efsa.europa.eu" }]
  },

  // --- SYNTHETIC PRESERVATIVES ---
  {
    eCode: "E211",
    insCode: "INS 211",
    aliases: ["Sodium Benzoate", "Benzoate", "211"],
    categoryType: "Preservative",
    name: "Sodium Benzoate (E211 / INS 211)",
    use: "Synthetic Antimicrobial Preservative",
    color: "Yellow",
    sideEffects: "When combined with Vitamin C (Ascorbic Acid), can form trace Benzene (a known carcinogen). May trigger hyperactivity in children.",
    regulatoryStatus: "Permitted up to max 600-1000 ppm in acidic foods/beverages.",
    adiLimit: "5 mg/kg body weight",
    carcinogenicity: "Risk of Benzene formation when mixed with Ascorbic Acid",
    allergenWarning: "May worsen asthma and hives",
    sources: [
      { name: "FDA Substances Added to Food", status: "Permitted with Limits", url: "https://www.fda.gov" },
      { name: "EFSA Safety Review", status: "ADI 5mg/kg", url: "https://www.efsa.europa.eu" }
    ]
  },
  {
    eCode: "E202",
    insCode: "INS 202",
    aliases: ["Potassium Sorbate", "Sorbate", "202"],
    categoryType: "Preservative",
    name: "Potassium Sorbate (E202 / INS 202)",
    use: "Synthetic Anti-Fungal Preservative",
    color: "Green",
    sideEffects: "Generally well tolerated. Rare mild contact dermatitis or eye irritation.",
    regulatoryStatus: "Widely approved by FSSAI, FDA, EFSA as safe within limits.",
    adiLimit: "11 mg/kg body weight",
    sources: [{ name: "EFSA", status: "Safe at ADI", url: "https://www.efsa.europa.eu" }]
  },
  {
    eCode: "E220",
    insCode: "INS 220",
    aliases: ["Sulfur Dioxide", "Sulphur Dioxide", "220"],
    categoryType: "Preservative / Antioxidant",
    name: "Sulfur Dioxide (E220 / INS 220)",
    use: "Synthetic Bleaching & Preserving Agent",
    color: "Red",
    sideEffects: "Known potent allergen. Can trigger severe broncho-constriction and asthma attacks in asthmatic individuals.",
    regulatoryStatus: "Mandatory allergen disclosure in EU and FSSAI if >10 mg/kg.",
    allergenWarning: "High Risk for Asthmatics",
    adiLimit: "0.7 mg/kg body weight",
    sources: [{ name: "EFSA", status: "Strict Limits & Mandatory Warning", url: "https://www.efsa.europa.eu" }]
  },
  {
    eCode: "E250",
    insCode: "INS 250",
    aliases: ["Sodium Nitrite", "Nitrite", "250"],
    categoryType: "Preservative / Color Fixative",
    name: "Sodium Nitrite (E250 / INS 250)",
    use: "Synthetic Curing Agent in Meats",
    color: "Red",
    sideEffects: "Forms N-nitroso compounds (nitrosamines) during high-heat cooking, which are classified as carcinogenic.",
    regulatoryStatus: "Strictly limited in processed meats due to nitrosamine risks.",
    carcinogenicity: "IARC Group 2A (Probably Carcinogenic in processed meats)",
    adiLimit: "0.07 mg/kg body weight",
    sources: [{ name: "WHO / IARC", status: "Strict Regulation", url: "https://www.who.int" }]
  },

  // --- SYNTHETIC COLORS (Southampton Six & Artificial Dyes) ---
  {
    eCode: "E102",
    insCode: "INS 102",
    aliases: ["Tartrazine", "FD&C Yellow No. 5", "Yellow 5", "102"],
    categoryType: "Synthetic Colorant",
    name: "Tartrazine (E102 / INS 102)",
    use: "Synthetic Azo Dye (Lemon Yellow)",
    color: "Red",
    sideEffects: "Linked to hyperactivity, ADHD symptoms, and attention deficits in children. Can trigger hives and asthma.",
    regulatoryStatus: "Banned or restricted in Austria/Norway; EU requires warning label: 'May have an adverse effect on activity and attention in children'.",
    allergenWarning: "Southampton Six Dye - Hyperactivity Warning",
    adiLimit: "7.5 mg/kg body weight",
    sources: [
      { name: "EU Regulation 1333/2008", status: "Mandatory Warning Label", url: "https://ec.europa.eu" },
      { name: "FSSAI", status: "Permitted with Max Limit 100ppm", url: "https://fssai.gov.in" }
    ]
  },
  {
    eCode: "E110",
    insCode: "INS 110",
    aliases: ["Sunset Yellow", "Sunset Yellow FCF", "FD&C Yellow No. 6", "110"],
    categoryType: "Synthetic Colorant",
    name: "Sunset Yellow FCF (E110 / INS 110)",
    use: "Synthetic Azo Dye (Orange/Yellow)",
    color: "Red",
    sideEffects: "Associated with childhood hyperactivity, eczema, stomach upset, and hives.",
    regulatoryStatus: "Requires EU warning label for child hyperactivity. Permitted with limits by FSSAI.",
    allergenWarning: "Southampton Six Dye - Hyperactivity Warning",
    adiLimit: "4 mg/kg body weight",
    sources: [{ name: "EFSA", status: "Mandatory Warning in EU", url: "https://www.efsa.europa.eu" }]
  },
  {
    eCode: "E122",
    insCode: "INS 122",
    aliases: ["Azorubine", "Carmoisine", "122"],
    categoryType: "Synthetic Colorant",
    name: "Carmoisine / Azorubine (E122 / INS 122)",
    use: "Synthetic Red Azo Dye",
    color: "Red",
    sideEffects: "Linked to hyperactivity in children and allergic skin reactions.",
    regulatoryStatus: "Banned in USA (FDA); Requires child hyperactivity warning in EU.",
    sources: [{ name: "FDA", status: "Not Approved in US", url: "https://www.fda.gov" }]
  },
  {
    eCode: "E124",
    insCode: "INS 124",
    aliases: ["Ponceau 4R", "Cochineal Red A", "124"],
    categoryType: "Synthetic Colorant",
    name: "Ponceau 4R (E124 / INS 124)",
    use: "Synthetic Azo Red Dye",
    color: "Red",
    sideEffects: "Hyperactivity in children, potential asthma trigger.",
    regulatoryStatus: "Banned in USA & Norway; EU warning label required.",
    sources: [{ name: "EFSA", status: "Restricted", url: "https://www.efsa.europa.eu" }]
  },
  {
    eCode: "E129",
    insCode: "INS 129",
    aliases: ["Allura Red", "Allura Red AC", "FD&C Red No. 40", "Red 40", "129"],
    categoryType: "Synthetic Colorant",
    name: "Allura Red AC (E129 / INS 129)",
    use: "Synthetic Red Dye",
    color: "Red",
    sideEffects: "Childhood hyperactivity, potential intestinal inflammation upon high chronic consumption.",
    regulatoryStatus: "Permitted in US/India; EU mandatory hyperactivity warning.",
    sources: [{ name: "FDA", status: "Approved", url: "https://www.fda.gov" }]
  },
  {
    eCode: "E133",
    insCode: "INS 133",
    aliases: ["Brilliant Blue", "Brilliant Blue FCF", "FD&C Blue No. 1", "Blue 1", "133"],
    categoryType: "Synthetic Colorant",
    name: "Brilliant Blue FCF (E133 / INS 133)",
    use: "Synthetic Blue Triarylmethane Dye",
    color: "Yellow",
    sideEffects: "Mild hypersensitivity, low absorption in gut; rare allergic reactions.",
    regulatoryStatus: "Banned in several European countries previously; permitted by FSSAI & FDA.",
    adiLimit: "6 mg/kg body weight",
    sources: [{ name: "FDA", status: "Approved", url: "https://www.fda.gov" }]
  },
  {
    eCode: "E150d",
    insCode: "INS 150d",
    aliases: ["Caramel IV", "Ammonia Sulfite Caramel", "Caramel Color IV", "150d"],
    categoryType: "Synthetic Colorant",
    name: "Caramel IV - Sulfite Ammonia (E150d / INS 150d)",
    use: "Synthetic Dark Caramel Colorant",
    color: "Yellow",
    sideEffects: "Contains trace 4-MEI (4-Methylimidazole), a chemical byproduct listed under Prop 65 as potential carcinogen.",
    regulatoryStatus: "Permitted with strict max limits on 4-MEI content.",
    carcinogenicity: "Contains trace 4-MEI byproduct",
    sources: [{ name: "EFSA", status: "Re-evaluated with 4-MEI limits", url: "https://www.efsa.europa.eu" }]
  },
  {
    eCode: "E171",
    insCode: "INS 171",
    aliases: ["Titanium Dioxide", "Titanium White", "171"],
    categoryType: "Synthetic Colorant / Opacifier",
    name: "Titanium Dioxide (E171 / INS 171)",
    use: "Synthetic White Pigment & Opacifier",
    color: "Red",
    sideEffects: "Nanoparticle accumulation in tissues; EFSA concluded it can no longer be considered safe as a food additive due to genotoxicity concerns.",
    regulatoryStatus: "BANNED in EU (2022) as a food additive due to genotoxicity risk. Still allowed in US FDA and FSSAI (under review).",
    carcinogenicity: "EFSA 2021: Genotoxicity concerns cannot be ruled out",
    isMonographVerified: true,
    regulatoryDivergence: "Regulatory Disagreement: Banned across the European Union (EFSA 2022/63) due to DNA accumulation concerns, but currently permitted with percentage caps in India (FSSAI max 1%) and the US (FDA 21 CFR 73.575).",
    jurisdictions: {
      fssai: "FSSAI (India): Permitted (Standard food colorant ≤ 1%)",
      fda: "US FDA: Permitted (21 CFR 73.575 ≤ 1%)",
      efsa: "EFSA (EU): BANNED as Food Additive (Regulation 2022/63)"
    },
    sources: [
      { name: "EFSA Opinion 2021", status: "Banned in EU Food", url: "https://www.efsa.europa.eu/en/efsajournal/pub/6585" },
      { name: "US FDA", status: "Allowed under 1%", url: "https://www.fda.gov" },
      { name: "FSSAI", status: "Permitted with limits", url: "https://fssai.gov.in" }
    ]
  },
  {
    eCode: "E924",
    insCode: "INS 924",
    aliases: ["Potassium Bromate", "924", "Bromate"],
    categoryType: "Flour Treatment Agent",
    name: "Potassium Bromate (E924 / INS 924)",
    use: "Flour Maturing & Bleaching Agent in Baking",
    color: "Red",
    sideEffects: "Recognized renal and thyroid carcinogen. Potential mutagenic oxidative DNA damage.",
    regulatoryStatus: "BANNED in India by FSSAI (2016) and EU/UK. Still permitted in the US within strict ppm limits.",
    carcinogenicity: "IARC Group 2B Carcinogen / Banned in Indian bakeries",
    isMonographVerified: true,
    regulatoryDivergence: "Regulatory Disagreement: Banned by India (FSSAI 2016 Notification) and the EU due to carcinogenicity; permitted in the US within 50 ppm limits.",
    jurisdictions: {
      fssai: "FSSAI (India): STRICTLY BANNED in Bread & Bakery (2016)",
      fda: "US FDA: Permitted in bread flour up to 50 ppm",
      efsa: "EFSA (EU): STRICTLY BANNED (Carcinogen)"
    },
    sources: [
      { name: "FSSAI Notification 2016", status: "Banned in Bakery Products", url: "https://fssai.gov.in" },
      { name: "IARC Monographs", status: "Group 2B Carcinogen", url: "https://monographs.iarc.who.int" }
    ]
  },

  // --- SYNTHETIC SWEETENERS ---
  {
    eCode: "E950",
    insCode: "INS 950",
    aliases: ["Acesulfame K", "Acesulfame Potassium", "Ace-K", "950"],
    categoryType: "Artificial Sweetener",
    name: "Acesulfame Potassium (E950 / INS 950)",
    use: "High-Intensity Synthetic Sweetener",
    color: "Yellow",
    sideEffects: "Contains methylene chloride in manufacturing process; potential gut microbiota disruption.",
    regulatoryStatus: "Permitted; mandatory statement 'Not recommended for children'.",
    adiLimit: "15 mg/kg body weight",
    sources: [{ name: "FDA", status: "Approved", url: "https://www.fda.gov" }]
  },
  {
    eCode: "E951",
    insCode: "INS 951",
    aliases: ["Aspartame", "951"],
    categoryType: "Artificial Sweetener",
    name: "Aspartame (E951 / INS 951)",
    use: "Synthetic Sweetener",
    color: "Yellow",
    sideEffects: "Headaches, dizziness. Classified by WHO/IARC as Group 2B (Possibly Carcinogenic). Dangerous for Phenylketonurics.",
    regulatoryStatus: "Approved with Phenylketonuria warning; Group 2B WHO classification.",
    carcinogenicity: "WHO/IARC Group 2B (Possibly Carcinogenic)",
    adiLimit: "40 mg/kg body weight",
    sources: [{ name: "WHO / IARC 2023", status: "Group 2B Listed", url: "https://www.who.int" }]
  },
  {
    eCode: "E955",
    insCode: "INS 955",
    aliases: ["Sucralose", "955"],
    categoryType: "Artificial Sweetener",
    name: "Sucralose (E955 / INS 955)",
    use: "Synthetic Chlorinated Sweetener",
    color: "Yellow",
    sideEffects: "May reduce beneficial gut bacteria; heating above high temperatures can generate chloropropanols.",
    regulatoryStatus: "Permitted worldwide.",
    adiLimit: "15 mg/kg body weight",
    sources: [{ name: "FDA", status: "Approved", url: "https://www.fda.gov" }]
  },

  // --- ANTIOXIDANTS & SYNTHETIC STABILIZERS ---
  {
    eCode: "E319",
    insCode: "INS 319",
    aliases: ["TBHQ", "Tertiary Butylhydroquinone", "319"],
    categoryType: "Synthetic Antioxidant",
    name: "TBHQ / Tertiary Butylhydroquinone (E319 / INS 319)",
    use: "Synthetic Fat Preservative",
    color: "Red",
    sideEffects: "High doses associated with immune system impairment, liver enlargement, and cellular damage.",
    regulatoryStatus: "Strictly limited to 0.02% of fat content; restricted in some European countries.",
    sources: [{ name: "EFSA", status: "Permitted with strict max limits", url: "https://www.efsa.europa.eu" }]
  },
  {
    eCode: "E320",
    insCode: "INS 320",
    aliases: ["BHA", "Butylated Hydroxyanisole", "320"],
    categoryType: "Synthetic Antioxidant",
    name: "BHA / Butylated Hydroxyanisole (E320 / INS 320)",
    use: "Synthetic Antioxidant",
    color: "Red",
    sideEffects: "Endocrine disruptor; classified as reasonably anticipated to be a human carcinogen by US NTP.",
    regulatoryStatus: "Restricted in EU; under review by international bodies.",
    carcinogenicity: "US NTP: Reasonably Anticipated Human Carcinogen",
    sources: [{ name: "US NTP Report on Carcinogens", status: "Anticipated Carcinogen", url: "https://ntp.niehs.nih.gov" }]
  },
  {
    eCode: "E321",
    insCode: "INS 321",
    aliases: ["BHT", "Butylated Hydroxytoluene", "321"],
    categoryType: "Synthetic Antioxidant",
    name: "BHT / Butylated Hydroxytoluene (E321 / INS 321)",
    use: "Synthetic Antioxidant",
    color: "Yellow",
    sideEffects: "Potential thyroid & liver toxicity in animal studies; lung toxicity at high concentrations.",
    regulatoryStatus: "Permitted within tight limits.",
    sources: [{ name: "FDA", status: "Approved with limits", url: "https://www.fda.gov" }]
  },

  // --- ACIDITY REGULATORS & EMULSIFIERS ---
  {
    eCode: "E330",
    insCode: "INS 330",
    aliases: ["Citric Acid", "330"],
    categoryType: "Acidity Regulator",
    name: "Citric Acid (E330 / INS 330)",
    use: "Acidity Regulator & Antioxidant Booster",
    color: "Green",
    sideEffects: "Safe ingredient. Excessive consumption in acidic drinks may contribute to tooth enamel erosion.",
    regulatoryStatus: "GRAS by FDA, FSSAI, EFSA.",
    sources: [{ name: "FDA", status: "GRAS", url: "https://www.fda.gov" }]
  },
  {
    eCode: "E471",
    insCode: "INS 471",
    aliases: ["Mono- and Diglycerides of Fatty Acids", "Mono and Diglycerides", "471"],
    categoryType: "Emulsifier",
    name: "Mono- and Diglycerides (E471 / INS 471)",
    use: "Synthetic / Processed Emulsifier",
    color: "Green",
    sideEffects: "Generally safe. May contain trace trans fats depending on hydrogenation process.",
    regulatoryStatus: "Permitted in baked goods and dairy fats.",
    sources: [{ name: "EFSA", status: "Re-evaluated Safe", url: "https://www.efsa.europa.eu" }]
  },
  {
    eCode: "E450",
    insCode: "INS 450",
    aliases: ["Diphosphates", "Disodium Diphosphate", "450"],
    categoryType: "Emulsifier / Raising Agent",
    name: "Diphosphates (E450 / INS 450)",
    use: "Synthetic Raising Agent & Stabilizer",
    color: "Yellow",
    sideEffects: "High dietary phosphate intake can disrupt calcium balance and adversely affect bone density and kidney function.",
    regulatoryStatus: "Permitted with group ADI limit for phosphates.",
    adiLimit: "40 mg/kg body weight (expressed as phosphorus)",
    sources: [{ name: "EFSA 2019", status: "Group Phosphate ADI Established", url: "https://www.efsa.europa.eu" }]
  }
];

/**
 * Searches and extracts E-code or synthetic additive info instantly.
 */
export function findECodeOrSyntheticAdditive(ingredientName: string): Ingredient | null {
  if (!ingredientName) return null;
  const clean = ingredientName.trim().toLowerCase();

  // 1. Regex search for E-numbers (e.g. E621, E-621, E 621) or INS numbers (e.g. INS 621, INS-621, INS(621))
  const eMatch = clean.match(/(?:e|ins)[-\s(]?(\d{3,4}[a-z]?)/i);
  const codeNum = eMatch ? eMatch[1] : null;

  for (const entry of E_CODES_DATABASE) {
    // Check direct E-code or INS code match
    if (codeNum) {
      const entryCodeNum = entry.eCode.replace(/\D/g, "");
      if (entryCodeNum === codeNum) {
        return {
          ...entry,
          name: ingredientName, // Keep label name for display context
          isLiveUpdate: false
        } as Ingredient;
      }
    }

    // Check aliases or full name match
    for (const alias of entry.aliases) {
      if (clean.includes(alias.toLowerCase()) || alias.toLowerCase().includes(clean)) {
        return {
          ...entry,
          name: ingredientName,
          isLiveUpdate: false
        } as Ingredient;
      }
    }
  }

  return null;
}
