/**
 * Copyright (c) 2026 Deena Ashok. All Rights Reserved.
 */
import { Ingredient } from "../types";

/**
 * Top 100 most common chemicals/toxins in Indian FMCG (Sample subset)
 * In a real app, this would be a full list of 100+ items.
 */
export const HIGH_PROFILE_TOXINS: Record<string, Partial<Ingredient>> = {
  "Aspartame": {
    name: "Aspartame",
    use: "Artificial Sweetener",
    color: "Yellow",
    sideEffects: "Headaches, dizziness, and potential long-term neurological effects in sensitive individuals.",
    regulatoryStatus: "Approved by FSSAI/FDA but under constant review by WHO/IARC (Group 2B).",
    adiLimit: "40 mg/kg body weight",
    carcinogenicity: "Possibly carcinogenic to humans (Group 2B)",
    sources: [{ name: "WHO/IARC", status: "Under Review", url: "https://www.who.int/news/item/14-07-2023-aspartame-hazard-and-risk-assessment-results-released" }]
  },
  "MSG": {
    name: "Monosodium Glutamate",
    use: "Flavor Enhancer",
    color: "Yellow",
    sideEffects: "Chinese Restaurant Syndrome (headaches, sweating) in sensitive individuals.",
    regulatoryStatus: "Generally Recognized as Safe (GRAS) by FDA; Permitted by FSSAI.",
    adiLimit: "Not specified (Quantum Satis)",
    sources: [{ name: "FSSAI", status: "Permitted", url: "https://fssai.gov.in" }]
  },
  "Sodium Benzoate": {
    name: "Sodium Benzoate",
    use: "Preservative",
    color: "Yellow",
    sideEffects: "May cause hyperactivity in children when combined with artificial colors.",
    regulatoryStatus: "Permitted within limits (max 600 ppm in most foods).",
    adiLimit: "5 mg/kg body weight",
    sources: [{ name: "FDA", status: "Safe", url: "https://www.fda.gov" }]
  },
  "High Fructose Corn Syrup": {
    name: "HFCS",
    use: "Sweetener",
    color: "Red",
    sideEffects: "Linked to obesity, insulin resistance, and fatty liver disease.",
    regulatoryStatus: "Permitted but highly discouraged by health organizations.",
    sources: [{ name: "WHO", status: "Caution", url: "https://www.who.int" }]
  },
  "Palm Oil": {
    name: "Palm Oil",
    use: "Vegetable Fat",
    color: "Yellow",
    sideEffects: "High saturated fat content; environmental concerns.",
    regulatoryStatus: "Permitted; mandatory labeling in many regions.",
    sources: [{ name: "FSSAI", status: "Permitted" }],
    isNatural: true,
    botanicalName: "Elaeis guineensis",
    legalReferenceCode: "FSSAI Schedule IV"
  },
  "Tartrazine": {
    name: "Tartrazine (E102)",
    use: "Artificial Color",
    color: "Red",
    sideEffects: "Hyperactivity in children, allergic reactions, asthma triggers.",
    regulatoryStatus: "Banned in some EU countries; Permitted in India with mandatory warning.",
    sources: [{ name: "EFSA", status: "Warning Required", url: "https://www.efsa.europa.eu" }]
  },
  "Aloe Vera": {
    name: "Aloe Vera",
    use: "Moisturizing Agent / Food Additive",
    color: "Green",
    sideEffects: "Generally safe; potential laxative effect if ingested in high amounts.",
    regulatoryStatus: "Safe for use in cosmetics and food within limits.",
    sources: [{ name: "FDA", status: "GRAS" }],
    isNatural: true,
    botanicalName: "Aloe barbadensis miller",
    legalReferenceCode: "21 CFR 182.20"
  },
  "Turmeric": {
    name: "Turmeric (Curcumin)",
    use: "Natural Color / Spice",
    color: "Green",
    sideEffects: "Safe; potential staining.",
    regulatoryStatus: "Safe; permitted as a natural color.",
    sources: [{ name: "FSSAI", status: "Safe" }],
    isNatural: true,
    botanicalName: "Curcuma longa",
    legalReferenceCode: "AYUSH Traditional Knowledge"
  }
};
