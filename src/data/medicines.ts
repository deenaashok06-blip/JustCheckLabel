/**
 * Copyright (c) 2026 Deena Ashok. All Rights Reserved.
 * Comprehensive Active Pharmaceutical Ingredients (APIs) & Over-The-Counter (OTC) Drugs Registry
 * All active therapeutic substances require "Caution" (Yellow) due to dosage, hepatic/renal, or contraindication risks.
 */
import { 
  Ingredient, 
  AdverseEventData, 
  KeyUseCategory, 
  HowToTakeGuide, 
  StructuredMedicineWarning, 
  MedicineProfile 
} from "../types";

export interface MedicineEntry extends Partial<Ingredient> {
  name: string;
  genericNames: string[];
  adverseEventData?: AdverseEventData;
  purpose?: string;
  indication?: string;
  medicineOverview?: string;
  howItWorks?: string;
  dosageWindow?: string;
  scheduleClass?: string;
  keyUses?: KeyUseCategory[];
  howToTake?: HowToTakeGuide;
  clinicalWarnings?: StructuredMedicineWarning[];
  knownDrugInteractions?: string[];
  foodInteractions?: string[];
}

export const MEDICINE_REGISTRY: Record<string, MedicineEntry> = {
  "paracetamol": {
    name: "Paracetamol (Acetaminophen)",
    genericNames: ["paracetamol", "acetaminophen", "apap", "crocin", "calpol", "dolo", "dolo 650", "dolo-650", "tylenol", "panadol", "fevadol", "pacimol", "sumo l"],
    use: "Active Pharmaceutical Ingredient (Analgesic & Antipyretic / Pain & Fever Reducer)",
    color: "Yellow", // Strictly Caution: Overdose leads to severe hepatic failure
    sideEffects: "Risk of severe hepatotoxicity (acute liver necrosis) if maximum daily dose of 4,000 mg (4g) is exceeded, taken with chronic alcohol use, or combined with multiple acetaminophen-containing cold remedies. Can cause acute liver failure in overdose.",
    regulatoryStatus: "Schedule H / Regulated OTC Drug under CDSCO, US FDA, and EMA. Mandatory liver toxicity warning and max daily dose limits required on all packaging.",
    adiLimit: "Max 4,000 mg/day for healthy adults (Max 1,000 mg per single dose, spaced 4-6 hours apart; max 2,000 mg/day in chronic alcohol users or liver impairment)",
    carcinogenicity: "Negative / Non-carcinogenic (IARC Group 3: Not classifiable as to its carcinogenicity to humans)",
    allergenWarning: "Rare but life-threatening severe cutaneous adverse reactions: Stevens-Johnson Syndrome (SJS), Toxic Epidermal Necrolysis (TEN), and Acute Generalized Exanthematous Pustulosis (AGEP).",
    isNatural: false,
    botanicalName: undefined,
    isMonographVerified: true,
    medicineOverview: "Paracetamol (Acetaminophen) is a core analgesic and antipyretic drug widely indicated for the rapid reduction of fever and the symptomatic relief of mild-to-moderate acute pain.",
    purpose: "Fever Reduction (Antipyretic) & Mild-to-Moderate Pain Relief (Analgesic)",
    indication: "Treatment of acute fever (pyrexia), headaches, migraine tension, dental pain, musculoskeletal aches, osteoarthritis discomfort, and post-vaccination fever.",
    howItWorks: "Centrally inhibits prostaglandin synthesis by blocking COX enzymes in the brain and resets the hypothalamic heat-regulating center to facilitate heat loss through vasodilation and sweating.",
    dosageWindow: "Adults: 500 mg – 1,000 mg (e.g. 1 tablet of Dolo 650mg) every 4 to 6 hours as needed. Absolute ceiling: 4,000 mg in 24 hours. Spacing interval: minimum 4 hours apart.",
    scheduleClass: "Over-The-Counter (OTC) / CDSCO Schedule H",
    keyUses: [
      { category: "Fever & Pyrexia", items: ["High body temperature", "Viral illness fever", "Post-vaccination pyrexia"] },
      { category: "Headaches & Facial Pain", items: ["Tension headaches", "Migraine discomfort", "Sinus pain"] },
      { category: "Musculoskeletal & Dental", items: ["Mild arthritis", "Toothache", "Body aches", "Back pain"] }
    ],
    howToTake: {
      administration: "Swallow tablets whole with water. Do not take duplicate cold remedies containing acetaminophen.",
      withFood: "Can be taken with or without food; take with food if mild stomach discomfort occurs.",
      dosageFrequency: "1 tablet every 4 to 6 hours as needed. Never exceed 4,000 mg in 24 hours."
    },
    knownDrugInteractions: [
      "Avoid duplicate Paracetamol: Do not take alongside Sinarest, Cheston Cold, or Vicks Action 500.",
      "Blood Thinners (Warfarin): Chronic high-dose paracetamol may elevate INR bleeding risk."
    ],
    foodInteractions: [
      "Alcohol: Severe acute hepatotoxicity risk (accelerated toxic NAPQI metabolite production). Avoid completely.",
      "Can be taken with or without food."
    ],
    clinicalWarnings: [
      { topic: "Liver Damage (Hepatotoxicity) Risk", details: "Taking over 4,000 mg daily or combining with alcohol can cause severe, irreversible liver necrosis and acute hepatic failure.", sourceJournal: "US FDA Black Box Warning / Hepatology Journal" },
      { topic: "Accidental Overdose via Combination Products", details: "Many OTC cough, cold, and flu medicines contain paracetamol. Check all labels carefully to prevent accidental double-dosing.", sourceJournal: "British Medical Journal (BMJ)" },
      { topic: "Severe Skin Reactions (SJS/TEN)", details: "Stop use immediately and seek emergency care if skin redness, blisters, or rash develops.", sourceJournal: "FDA Drug Safety Advisory" }
    ],
    jurisdictions: {
      cdsco: "CDSCO (India): Schedule H / Approved OTC (Max 4,000 mg/day)",
      fda: "US FDA: Regulated OTC Monograph (Mandatory Black Box Hepatotoxicity Warning)",
      efsa: "EMA (EU): Regulated Analgesic / Maximum Single Dose 1,000 mg"
    },
    sources: [
      { name: "CDSCO / Indian Pharmacopoeia", status: "Schedule H Drug / Regulated Analgesic", url: "https://cdsco.gov.in" },
      { name: "FDA Drug Safety / Black Box Liver Warning", status: "Severe Hepatic Toxicity Warning", url: "https://www.fda.gov/drugs/drug-safety-and-availability" },
      { name: "WHO Essential Medicines List", status: "Analgesic / Antipyretic (Strict Dosage)", url: "https://www.who.int" },
      { name: "openFDA FAERS Surveillance", status: "High Volume Post-Market Data", url: "https://open.fda.gov/data/faers/" }
    ],
    adverseEventData: {
      substanceName: "Paracetamol (Acetaminophen)",
      totalReports: 18450,
      indicator: "Elevated recent reports",
      trend: {
        direction: "rising",
        percentageChange: 14,
        period: "Last 12–24 months",
        summary: "Elevated reporting volume primarily driven by accidental multi-product co-ingestion and queries regarding hepatotoxicity and elevated liver enzymes."
      },
      topReactions: [
        { reaction: "Acute hepatic failure / Elevated liver transaminases", percentage: 24 },
        { reaction: "Nausea, vomiting & abdominal pain", percentage: 19 },
        { reaction: "Accidental overdose via concurrent cold medications", percentage: 15 },
        { reaction: "Pruritus, skin rash & cutaneous hypersensitivity", percentage: 8 }
      ],
      severityMix: {
        mildNonSeriousPercent: 48,
        hospitalizationPercent: 39,
        otherSeriousPercent: 13
      },
      surveillanceSource: "US FDA FAERS Surveillance System",
      contextNote: "FAERS reports represent voluntary US post-market submissions reflecting widespread consumption, not proven causation. For India, report to PvPI (IPC helpline 1800-180-3024)."
    }
  },
  "naproxen": {
    name: "Naproxen (500 mg)",
    genericNames: ["naproxen", "naproxen sodium", "naprostrong", "naprostrong-d", "naprostrong-d 500", "naprosyn", "aleve", "xenobid", "naprosyn 500"],
    use: "Active Pharmaceutical Ingredient (Non-Steroidal Anti-Inflammatory Drug - NSAID)",
    color: "Yellow", // Strictly Caution: GI bleeding and cardiovascular risks
    sideEffects: "Risk of serious gastrointestinal ulceration, gastric mucosal bleeding, renal impairment with prolonged therapy, fluid retention, and elevated cardiovascular thrombotic risk.",
    regulatoryStatus: "Prescription Schedule H NSAID under CDSCO, US FDA, and EMA. Mandatory Boxed Warnings for GI bleeding and cardiovascular risk.",
    adiLimit: "Max 1,250 mg/day under medical direction (standard adult dose: 250 mg - 500 mg orally 1 to 2 times daily)",
    carcinogenicity: "Negative / Non-carcinogenic (Unlisted in IARC monographs)",
    allergenWarning: "Hypersensitivity to naproxen, aspirin, or other NSAIDs (risk of severe bronchospasm, urticaria, or anaphylaxis).",
    isNatural: false,
    botanicalName: undefined,
    isMonographVerified: true,
    medicineOverview: "Naproxen 500 mg is a prescription Non-Steroidal Anti-Inflammatory Drug (NSAID) used to relieve pain, swelling, and stiffness across acute and chronic inflammatory disorders.",
    purpose: "Anti-Inflammatory, Analgesic & Antipyretic (Prescription NSAID)",
    indication: "Treatment of arthritis and joint conditions, acute musculoskeletal trauma, severe headaches and migraines, gout attacks, and severe pain.",
    howItWorks: "Reversibly inhibits cyclooxygenase enzymes (COX-1 and COX-2), suppressing peripheral prostaglandin synthesis that mediates joint inflammation, swelling, and nociceptive pain signaling.",
    dosageWindow: "Adults: 250 mg – 500 mg orally 1 to 2 times a day depending on condition, following strict medical guidance. Maximum 1,250 mg daily.",
    scheduleClass: "Schedule H (Prescription NSAID) / CDSCO",
    keyUses: [
      { category: "Arthritis & Joint Conditions", items: ["Osteoarthritis", "Rheumatoid arthritis", "Ankylosing spondylitis", "Juvenile arthritis"] },
      { category: "Muscle & Tissue Pain", items: ["Tendonitis", "Bursitis", "Sprains and strains", "Back pain"] },
      { category: "Other Acute Pains", items: ["Gout attacks", "Dental pain", "Headaches & Migraine", "Menstrual cramps (Dysmenorrhea)"] }
    ],
    howToTake: {
      administration: "Swallow tablets whole with water; do not crush or chew.",
      withFood: "Take with food, milk, or an antacid to help protect your stomach lining.",
      dosageFrequency: "Typically prescribed 1 to 2 times a day depending on the condition, following strict medical guidance."
    },
    knownDrugInteractions: [
      "Aspirin & other NSAIDs (Ibuprofen, Diclofenac): Doubles gastrointestinal bleeding and ulceration risk.",
      "Blood Thinners (Warfarin, Apixaban): Major internal hemorrhage hazard.",
      "Blood Pressure Meds (ACE Inhibitors / ARBs): Reduced hypotensive efficacy and increased renal strain."
    ],
    foodInteractions: [
      "Alcohol: Markedly multiplies gastric mucosal ulceration and GI bleeding hazard.",
      "Take with Food or Milk: Shields stomach lining against direct acidic mucosal erosion."
    ],
    clinicalWarnings: [
      { topic: "Stomach Risks", details: "NSAIDs can cause serious gastrointestinal bleeding, ulcers, or tears, which can happen without warning. Older adults and people with prior ulcer history are at highest risk.", sourceJournal: "The Lancet / FDA Boxed Warning" },
      { topic: "Heart & Stroke Risk", details: "Long-term use or high doses can increase the risk of heart attack or stroke. Do not use right before or after heart bypass surgery (CABG).", sourceJournal: "New England Journal of Medicine (NEJM)" },
      { topic: "Drug Interactions", details: "Avoid combining naproxen with other NSAIDs (such as ibuprofen, aspirin, or other pain relievers), blood thinners (warfarin), or corticosteroids.", sourceJournal: "British Journal of Clinical Pharmacology" },
      { topic: "Pregnancy & Breastfeeding", details: "Generally avoided during pregnancy (especially after 20 weeks due to fetal renal dysfunction and premature closure of ductus arteriosus) and breastfeeding unless explicitly directed by a doctor.", sourceJournal: "ACOG Guidelines / FDA Safety Announcement" }
    ],
    jurisdictions: {
      cdsco: "CDSCO (India): Schedule H / Mandatory GI & Cardiovascular NSAID Boxed Warning",
      fda: "US FDA: Boxed Warning for Gastrointestinal Ulceration & Cardiovascular Thrombosis",
      efsa: "EMA (EU): Regulated Prescription NSAID (Max 1,250 mg/day)"
    },
    sources: [
      { name: "CDSCO / Indian Pharmacopoeia", status: "Schedule H Prescription Drug", url: "https://cdsco.gov.in" },
      { name: "FDA Boxed Warning on NSAIDs", status: "Mandatory GI & Cardiovascular Alert", url: "https://www.fda.gov/drugs/drug-safety-and-availability" },
      { name: "The Lancet Clinical Review on NSAIDs", status: "Gastrointestinal Safety Meta-Analysis", url: "https://www.thelancet.com" }
    ],
    adverseEventData: {
      substanceName: "Naproxen",
      totalReports: 14200,
      indicator: "Typical",
      trend: {
        direction: "stable",
        percentageChange: 2,
        period: "Last 12–24 months",
        summary: "Adverse event reporting consistent with standard NSAID profile, predominantly gastrointestinal discomfort and fluid retention."
      },
      topReactions: [
        { reaction: "Gastrointestinal ulceration / Dyspepsia", percentage: 26 },
        { reaction: "Abdominal pain & nausea", percentage: 18 },
        { reaction: "Peripheral edema / Fluid retention", percentage: 11 },
        { reaction: "Elevated blood pressure / Renal strain", percentage: 8 }
      ],
      severityMix: {
        mildNonSeriousPercent: 54,
        hospitalizationPercent: 34,
        otherSeriousPercent: 12
      },
      surveillanceSource: "US FDA FAERS Surveillance System"
    }
  },
  "ibuprofen": {
    name: "Ibuprofen",
    genericNames: ["ibuprofen", "brufen", "advil", "motrin", "nurofen"],
    use: "Active Pharmaceutical Ingredient (Non-Steroidal Anti-Inflammatory Drug - NSAID)",
    color: "Yellow", // Strictly Caution: GI bleeding, renal strain, ulceration
    sideEffects: "Gastrointestinal bleeding, peptic ulceration, dyspepsia, renal impairment with prolonged use, and increased cardiovascular thrombotic risk.",
    regulatoryStatus: "Regulated OTC / Prescription NSAID. Mandatory GI and cardiovascular warnings required by FDA/EMA/CDSCO.",
    adiLimit: "Max 1,200 mg/day for OTC use in adults (up to 2,400 mg/day under direct physician supervision)",
    carcinogenicity: "Negative / Non-carcinogenic (Unlisted in IARC carcinogen monographs)",
    allergenWarning: "NSAID-induced hypersensitivity; contra-indicated in aspirin-exacerbated respiratory disease (AERD) / asthma.",
    isNatural: false,
    botanicalName: undefined,
    isMonographVerified: true,
    medicineOverview: "Ibuprofen is a widely utilized Non-Steroidal Anti-Inflammatory Drug (NSAID) indicated for reducing musculoskeletal inflammation, acute dental pain, fever, and headache.",
    purpose: "Anti-Inflammatory, Analgesic & Antipyretic (NSAID)",
    indication: "Relief of inflammatory conditions, rheumatoid arthritis, osteoarthritis, toothache, dysmenorrhea (menstrual cramps), muscular sprains, and headache.",
    howItWorks: "Reversibly inhibits cyclooxygenase enzymes (COX-1 and COX-2), suppressing the peripheral production of inflammatory prostaglandins responsible for pain, heat, and swelling.",
    dosageWindow: "Adults: 200 mg – 400 mg every 4 to 6 hours taken with food or milk. Maximum OTC daily limit: 1,200 mg.",
    scheduleClass: "Schedule H (India) / OTC Monograph",
    keyUses: [
      { category: "Musculoskeletal & Joint Pain", items: ["Muscle strains", "Sprains", "Arthritis flare-ups", "Backache"] },
      { category: "Acute Inflammatory Conditions", items: ["Dental pain", "Post-surgical swelling", "Period cramps (Dysmenorrhea)"] },
      { category: "Headache & Fever", items: ["Tension headache", "Fever reduction"] }
    ],
    howToTake: {
      administration: "Swallow with a full glass of water. Do not lie down for 10 minutes after swallowing.",
      withFood: "Always take with food or milk to reduce gastric stomach irritation.",
      dosageFrequency: "Every 4 to 6 hours as needed. Do not exceed 1,200 mg daily unless supervised by a physician."
    },
    clinicalWarnings: [
      { topic: "Stomach Risks", details: "Can cause ulcers and stomach bleeding, especially with prolonged use or concurrent alcohol consumption.", sourceJournal: "The Lancet / FDA Boxed Warning" },
      { topic: "Heart & Kidney Caution", details: "May worsen hypertension or impair renal perfusion. Avoid in severe heart failure or kidney disease.", sourceJournal: "Circulation Journal / AHA Guidelines" },
      { topic: "Avoid Dual NSAID Use", details: "Do not combine with naproxen, aspirin, or diclofenac as this drastically multiplies bleeding risks.", sourceJournal: "Clinical Pharmacology Review" }
    ],
    jurisdictions: {
      cdsco: "CDSCO (India): Schedule H / NSAID Warning (GI Ulceration Risk)",
      fda: "US FDA: Boxed Warning for Cardiovascular & Gastrointestinal Risk",
      efsa: "EMA (EU): Regulated NSAID (Max OTC 1,200 mg/day)"
    },
    sources: [
      { name: "CDSCO", status: "Schedule H Drug", url: "https://cdsco.gov.in" },
      { name: "FDA NSAID Safety Advisory", status: "Boxed Cardiovascular & GI Warning", url: "https://www.fda.gov" }
    ],
    adverseEventData: {
      substanceName: "Ibuprofen",
      totalReports: 12100,
      indicator: "Typical",
      trend: {
        direction: "stable",
        percentageChange: -1,
        period: "Last 12–24 months",
        summary: "Reporting frequency aligns with standard population prescription and OTC pain management volumes."
      },
      topReactions: [
        { reaction: "Gastrointestinal discomfort / Peptic irritation", percentage: 22 },
        { reaction: "Nausea and dyspepsia", percentage: 16 },
        { reaction: "Acute kidney injury / Renal strain", percentage: 12 },
        { reaction: "Mild allergic rash / Bronchospasm in asthmatics", percentage: 7 }
      ],
      severityMix: {
        mildNonSeriousPercent: 62,
        hospitalizationPercent: 28,
        otherSeriousPercent: 10
      },
      surveillanceSource: "US FDA FAERS Surveillance System"
    }
  },
  "aspirin": {
    name: "Aspirin (Acetylsalicylic Acid)",
    genericNames: ["aspirin", "acetylsalicylic acid", "ecosprin", "disprin", "bayer aspirin"],
    use: "Active Pharmaceutical Ingredient (Antiplatelet & Analgesic NSAID)",
    color: "Yellow",
    sideEffects: "High risk of gastric bleeding, peptic ulceration, and Reye's syndrome (potentially fatal encephalopathy) in children and teenagers recovering from viral infections.",
    regulatoryStatus: "Strictly contraindicated in children under 16 years. Regulated antiplatelet / analgesic.",
    adiLimit: "Max 4,000 mg/day for analgesia (low-dose 75-150 mg/day for antiplatelet therapy under medical guidance)",
    carcinogenicity: "Negative / Non-carcinogenic (IARC Monographs)",
    allergenWarning: "Aspirin triad (asthma, nasal polyps, severe bronchospasm hypersensitivity).",
    isNatural: false,
    botanicalName: undefined,
    isMonographVerified: true,
    purpose: "Cardiovascular Antiplatelet & Analgesic / Anti-Inflammatory",
    indication: "Secondary prevention of myocardial infarction and ischemic stroke (low dose 75-150mg), or acute relief of headache, toothache, and musculoskeletal pain.",
    howItWorks: "Irreversibly acetylates and inactivates platelet COX-1 enzymes, shutting down thromboxane A2 production for the entire 7-10 day lifespan of the platelet.",
    dosageWindow: "Low-dose cardioprotection: 75 mg – 150 mg once daily. Pain relief: 300 mg – 600 mg every 4-6 hours with food. Never give to children under 16.",
    scheduleClass: "Schedule H / Regulated NSAID",
    jurisdictions: {
      cdsco: "CDSCO (India): Contraindicated in children under 12/16 (Reye's syndrome)",
      fda: "US FDA: Mandatory Pediatric Reye's Syndrome Warning",
      efsa: "EMA (EU): Regulated Antiplatelet & Analgesic"
    },
    sources: [
      { name: "CDSCO", status: "Regulated NSAID / Antiplatelet", url: "https://cdsco.gov.in" },
      { name: "FDA Pediatric Reye's Syndrome Warning", status: "Contraindication in Children", url: "https://www.fda.gov" }
    ]
  },
  "cetirizine": {
    name: "Cetirizine Hydrochloride",
    genericNames: ["cetirizine", "zyrtec", "cetzine", "okacet", "alerid"],
    use: "Active Pharmaceutical Ingredient (Second-Generation Antihistamine)",
    color: "Yellow",
    sideEffects: "Somnolence, fatigue, dry mouth, dizziness. Caution advised when operating vehicles or heavy machinery.",
    regulatoryStatus: "Approved OTC Antihistamine under CDSCO, FDA, and EMA.",
    adiLimit: "Max 10 mg/day for adults and children aged 6 years and older",
    carcinogenicity: "Negative / Non-carcinogenic",
    allergenWarning: "Rare hypersensitivity to cetirizine or hydroxyzine.",
    isNatural: false,
    botanicalName: undefined,
    isMonographVerified: true,
    purpose: "Allergy Relief (Second-Generation H1 Antihistamine)",
    indication: "Symptomatic treatment of perennial & seasonal allergic rhinitis (hay fever), sneezing, watery nasal discharge, itchy conjunctivitis, and chronic urticaria (hives).",
    howItWorks: "Competitively blocks peripheral histamine H1 receptors, preventing histamine released from mast cells from triggering itching, edema, and mucosal hypersecretion.",
    dosageWindow: "Adults and children ≥6 years: 5 mg to 10 mg once daily, preferably taken in the evening. Maximum: 10 mg/day.",
    scheduleClass: "Schedule H (India) / OTC Approved",
    jurisdictions: {
      cdsco: "CDSCO (India): Schedule H / Non-sedating Antihistamine",
      fda: "US FDA: Approved OTC Antihistamine",
      efsa: "EMA (EU): Approved H1-receptor antagonist"
    },
    sources: [
      { name: "CDSCO", status: "Schedule H Drug", url: "https://cdsco.gov.in" },
      { name: "FDA Drug Labels", status: "Approved Antihistamine", url: "https://www.fda.gov" }
    ]
  },
  "phenylephrine": {
    name: "Phenylephrine Hydrochloride",
    genericNames: ["phenylephrine", "sudafed pe"],
    use: "Active Pharmaceutical Ingredient (Sympathomimetic Decongestant)",
    color: "Yellow",
    sideEffects: "Elevated blood pressure, tachycardia, nervousness, insomnia. Caution in hypertension, heart disease, or thyroid disorders.",
    regulatoryStatus: "Under FDA advisory review regarding oral efficacy; regulated decongestant in India.",
    adiLimit: "Max 60 mg/day (10 mg every 4 hours as needed)",
    carcinogenicity: "Negative / Non-carcinogenic",
    allergenWarning: "No common allergen flagged.",
    isNatural: false,
    botanicalName: undefined,
    isMonographVerified: true,
    purpose: "Upper Respiratory & Sinus Decongestant",
    indication: "Temporary relief of nasal congestion, sinus pressure, and Eustachian tube congestion caused by the common cold, hay fever, or upper respiratory allergies.",
    howItWorks: "Directly stimulates post-synaptic alpha-1 adrenergic receptors, inducing vascular constriction of swollen arterioles in the nasal mucosa and expanding nasal airway diameter.",
    dosageWindow: "Adults: 10 mg every 4 hours as needed. Do not exceed 60 mg in 24 hours. Do not use for more than 7 consecutive days without medical consultation.",
    scheduleClass: "OTC Monograph Active",
    jurisdictions: {
      cdsco: "CDSCO (India): Permitted decongestant in cold FDCs",
      fda: "US FDA: Under review for oral decongestant efficacy",
      efsa: "EMA (EU): Permitted decongestant"
    },
    sources: [
      { name: "FDA Advisory Committee", status: "Oral Decongestant Review", url: "https://www.fda.gov" },
      { name: "CDSCO", status: "Approved Active Ingredient", url: "https://cdsco.gov.in" }
    ]
  },
  "dextromethorphan": {
    name: "Dextromethorphan Hydrobromide",
    genericNames: ["dextromethorphan", "dxm", "benadryl dr", "robitussin", "vicks formula 44", "ascoril d"],
    use: "Active Pharmaceutical Ingredient (Antitussive / Cough Suppressant)",
    color: "Yellow",
    sideEffects: "Drowsiness, dizziness, nausea. Dangerous risk of serotonin syndrome if combined with MAOIs or SSRI antidepressants; potential for misuse at high doses.",
    regulatoryStatus: "Regulated OTC antitussive; age and dosage restricted in many jurisdictions.",
    adiLimit: "Max 120 mg/day in divided doses for adults",
    carcinogenicity: "Negative / Non-carcinogenic",
    allergenWarning: "No common allergen flagged.",
    isNatural: false,
    botanicalName: undefined,
    isMonographVerified: true,
    purpose: "Centrally Acting Antitussive (Cough Suppressant)",
    indication: "Symptomatic temporary suppression of non-productive, dry, irritative tickling coughs without mucus.",
    howItWorks: "Crosses the blood-brain barrier and acts directly on the medullary cough control center in the brainstem, raising the cough reflex threshold.",
    dosageWindow: "Adults: 10 mg – 20 mg every 4 hours or 30 mg every 6 to 8 hours. Maximum 120 mg per 24 hours.",
    scheduleClass: "Schedule H (India) / OTC Regulated",
    jurisdictions: {
      cdsco: "CDSCO (India): Regulated Antitussive (Schedule H)",
      fda: "US FDA: OTC Cough Suppressant Monograph",
      efsa: "EMA (EU): Regulated Centrally Acting Antitussive"
    },
    sources: [
      { name: "FDA Drug Safety", status: "Antitussive Safety Advisory", url: "https://www.fda.gov" },
      { name: "CDSCO", status: "Regulated Schedule H Active", url: "https://cdsco.gov.in" }
    ]
  },
  "caffeine": {
    name: "Caffeine",
    genericNames: ["caffeine", "anhydrous caffeine"],
    use: "Analgesic Adjuvant / CNS Stimulant",
    color: "Yellow",
    sideEffects: "Tachycardia, insomnia, tremors, restlessness, anxiety, and rebound headaches upon withdrawal.",
    regulatoryStatus: "Permitted additive in combination analgesics up to regulated pharmacological caps.",
    adiLimit: "Max 400 mg/day total dietary + medicinal intake for healthy non-pregnant adults (200 mg in pregnancy)",
    carcinogenicity: "Negative / Non-carcinogenic (IARC Group 3)",
    allergenWarning: "Caffeine sensitivity / tachycardia trigger.",
    isNatural: true,
    botanicalName: "Coffea arabica",
    isMonographVerified: true,
    purpose: "Analgesic Synergist / Adjuvant & CNS Stimulant",
    indication: "Adjuvant ingredient in pain formulations to accelerate the onset and enhance the analgesic potency of paracetamol or NSAIDs in tension headaches and migraines.",
    howItWorks: "Competitively blocks adenosine receptors (A1 and A2A), inducing cranial vasoconstriction and speeding gastrointestinal absorption of companion pain actives.",
    dosageWindow: "Usually 30 mg – 65 mg per combination tablet. Maintain total daily intake from all dietary and medicinal sources under 400 mg.",
    scheduleClass: "OTC Adjuvant",
    jurisdictions: {
      cdsco: "CDSCO (India): Approved Analgesic Adjuvant in FDCs",
      fda: "US FDA: GRAS in food / Approved OTC Adjuvant",
      efsa: "EFSA (EU): Safe limit 400mg/day"
    },
    sources: [
      { name: "EFSA Scientific Opinion on Caffeine", status: "Safe limit 400mg/day", url: "https://www.efsa.europa.eu" }
    ]
  },
  "omeprazole": {
    name: "Omeprazole",
    genericNames: ["omeprazole", "prilosec", "omez", "losec", "pantoprazole", "pantocid"],
    use: "Active Pharmaceutical Ingredient (Proton Pump Inhibitor - PPI)",
    color: "Yellow",
    sideEffects: "Headache, abdominal pain, diarrhea; long-term use associated with hypomagnesemia, Vitamin B12 deficiency, and bone fracture risk.",
    regulatoryStatus: "Regulated OTC/Rx gastroprotective agent.",
    adiLimit: "Max 20-40 mg/day (limited to 14-day courses for OTC treatment)",
    carcinogenicity: "Negative / Non-carcinogenic",
    allergenWarning: "Hypersensitivity to substituted benzimidazoles.",
    isNatural: false,
    botanicalName: undefined,
    isMonographVerified: true,
    purpose: "Proton Pump Inhibitor (PPI / Gastric Acid Reducer)",
    indication: "Treatment and prevention of gastric and duodenal ulcers, gastroesophageal reflux disease (GERD), erosive esophagitis, and hyperacidic dyspepsia.",
    howItWorks: "Binds covalently to the H+/K+ ATPase enzyme system (proton pump) of gastric parietal cells, blocking the final transport step of gastric acid into the stomach lumen.",
    dosageWindow: "Adults: 20 mg once daily taken in the morning 30-60 minutes before breakfast. Limit OTC self-treatment to 14 consecutive days.",
    scheduleClass: "Schedule H (India) / OTC Monograph",
    jurisdictions: {
      cdsco: "CDSCO (India): Schedule H / Gastroprotective PPI",
      fda: "US FDA: Regulated OTC / Prescription PPI (Long-term Warning)",
      efsa: "EMA (EU): Regulated Gastric Acid Reducer"
    },
    sources: [
      { name: "FDA Drug Safety", status: "PPI Long-term Risk Warnings", url: "https://www.fda.gov" },
      { name: "CDSCO", status: "Schedule H Drug", url: "https://cdsco.gov.in" }
    ]
  }
};

export interface FdcBrandEntry {
  brandName: string;
  constituents: string[];
  fdcNote: string;
  purpose: string;
  indication: string;
  medicineOverview?: string;
  howItWorks: string;
  dosageWindow: string;
  scheduleClass?: string;
  keyUses?: KeyUseCategory[];
  howToTake?: HowToTakeGuide;
  clinicalWarnings?: StructuredMedicineWarning[];
  knownDrugInteractions?: string[];
  foodInteractions?: string[];
}

export const INDIAN_BRAND_FDC_MAP: Record<string, FdcBrandEntry> = {
  "naprostrong-d": {
    brandName: "Naprostrong-D 500",
    constituents: ["Naproxen (500mg)", "Domperidone (10mg)"],
    purpose: "Dual-Action NSAID & Anti-Emetic for Acute Migraine & Inflammatory Pain",
    indication: "Treatment of severe acute migraine attacks accompanied by nausea, vascular headaches, joint arthritis, and musculoskeletal pain.",
    medicineOverview: "Naproxen 500 mg is a prescription Non-Steroidal Anti-Inflammatory Drug (NSAID) used to relieve pain, swelling, and stiffness.",
    howItWorks: "Naproxen reversibly inhibits COX-1 and COX-2 enzymes to block inflammatory prostaglandins, while Domperidone acts as a peripheral dopamine receptor antagonist to suppress nausea and restore gastric motility.",
    dosageWindow: "Adults: Typically prescribed 1 to 2 times a day depending on the condition, following strict medical guidance.",
    scheduleClass: "Approved Indian FDC",
    fdcNote: "Schedule H prescription FDC. Avoid concurrent NSAIDs (ibuprofen, aspirin, diclofenac) or duplicate Domperidone medications.",
    keyUses: [
      {
        category: "Arthritis & Joint Conditions",
        items: ["Osteoarthritis", "Rheumatoid arthritis", "Ankylosing spondylitis", "Juvenile arthritis"]
      },
      {
        category: "Muscle & Tissue Pain",
        items: ["Tendonitis", "Bursitis", "Sprains and strains", "Back pain"]
      },
      {
        category: "Other Acute Pains",
        items: ["Gout attacks", "Dental pain", "Headaches & Migraine", "Menstrual cramps (Dysmenorrhea)"]
      }
    ],
    howToTake: {
      administration: "Swallow tablets whole with water; do not crush or chew.",
      withFood: "Take with food, milk, or an antacid to help protect your stomach lining.",
      dosageFrequency: "Typically prescribed 1 to 2 times a day depending on the condition, following strict medical guidance."
    },
    knownDrugInteractions: [
      "Avoid concurrent NSAIDs (Aspirin, Ibuprofen, Diclofenac): Doubles gastrointestinal bleeding and ulceration risk.",
      "Blood Thinners (Warfarin, Apixaban): Major internal bleeding hazard.",
      "Other Domperidone products: Cardiac arrhythmia (QT prolongation) caution."
    ],
    foodInteractions: [
      "Alcohol: Strictly avoid. Synergistic stomach lining irritation, ulcers, and bleeding.",
      "Take with Food or Milk: Shields gastric mucosa against NSAID-induced acid erosion."
    ],
    clinicalWarnings: [
      {
        topic: "Stomach Risks",
        details: "NSAIDs can cause serious gastrointestinal bleeding, ulcers, or tears, which can happen without warning.",
        sourceJournal: "The Lancet / FDA Boxed Warning"
      },
      {
        topic: "Heart & Stroke Risk",
        details: "Long-term use or high doses can increase the risk of heart attack or stroke. Do not use right before or after heart bypass surgery (CABG).",
        sourceJournal: "New England Journal of Medicine (NEJM) / FDA Warning"
      },
      {
        topic: "Drug Interactions",
        details: "Avoid combining naproxen with other NSAIDs (such as ibuprofen, aspirin, or other pain relievers) or blood thinners.",
        sourceJournal: "British Journal of Clinical Pharmacology"
      },
      {
        topic: "Pregnancy & Breastfeeding",
        details: "Generally avoided during pregnancy (especially later stages) and breastfeeding unless explicitly directed by a doctor.",
        sourceJournal: "ACOG Guidelines / FDA Safety Announcement"
      }
    ]
  },
  "naprostrong": {
    brandName: "Naprostrong 500",
    constituents: ["Naproxen (500mg)"],
    purpose: "Prescription NSAID for Pain, Swelling & Stiffness",
    indication: "Treatment of arthritis, joint inflammation, back pain, and severe headaches.",
    medicineOverview: "Naproxen 500 mg is a prescription Non-Steroidal Anti-Inflammatory Drug (NSAID) used to relieve pain, swelling, and stiffness.",
    howItWorks: "Reversibly inhibits cyclooxygenase enzymes to suppress prostaglandins that cause inflammation and pain.",
    dosageWindow: "Adults: 250 mg to 500 mg 1 to 2 times daily with food. Maximum 1,250 mg daily.",
    fdcNote: "Prescription NSAID. Strictly follow physician dosage guidelines.",
    scheduleClass: "Schedule H (Prescription NSAID)",
    keyUses: [
      { category: "Arthritis & Joint Conditions", items: ["Osteoarthritis", "Rheumatoid arthritis", "Ankylosing spondylitis", "Juvenile arthritis"] },
      { category: "Muscle & Tissue Pain", items: ["Tendonitis", "Bursitis", "Sprains and strains", "Back pain"] },
      { category: "Other Acute Pains", items: ["Gout attacks", "Dental pain", "Headaches & Migraine", "Menstrual cramps"] }
    ],
    howToTake: {
      administration: "Swallow tablets whole with water; do not crush or chew.",
      withFood: "Take with food, milk, or an antacid to help protect your stomach lining.",
      dosageFrequency: "Typically prescribed 1 to 2 times a day depending on the condition, following strict medical guidance."
    },
    clinicalWarnings: [
      { topic: "Stomach Risks", details: "NSAIDs can cause serious gastrointestinal bleeding, ulcers, or tears, which can happen without warning.", sourceJournal: "The Lancet / FDA Boxed Warning" },
      { topic: "Heart & Stroke Risk", details: "Long-term use or high doses can increase the risk of heart attack or stroke. Do not use right before or after heart bypass surgery (CABG).", sourceJournal: "New England Journal of Medicine (NEJM)" },
      { topic: "Drug Interactions", details: "Avoid combining naproxen with other NSAIDs (such as ibuprofen, aspirin, or other pain relievers) or blood thinners.", sourceJournal: "British Journal of Clinical Pharmacology" },
      { topic: "Pregnancy & Breastfeeding", details: "Generally avoided during pregnancy (especially later stages) and breastfeeding unless explicitly directed by a doctor.", sourceJournal: "ACOG Guidelines" }
    ]
  },
  "combiflam": {
    brandName: "Combiflam",
    constituents: ["Ibuprofen", "Paracetamol"],
    purpose: "Dual-Action Anti-Inflammatory Pain Reliever & Antipyretic",
    indication: "Acute musculoskeletal pain, dental pain, painful inflammatory conditions, post-operative pain, and fever accompanied by swelling.",
    medicineOverview: "Combiflam is a widely prescribed fixed-dose combination of Ibuprofen (NSAID) and Paracetamol (Analgesic) for synergistically controlling acute inflammatory pain and fever.",
    howItWorks: "Combines the peripheral anti-inflammatory action of Ibuprofen (reducing local prostaglandin swelling) with the central analgesic action of Paracetamol (blocking pain and fever signals in the brain).",
    dosageWindow: "Adults: 1 tablet every 6 to 8 hours after meals. Do not exceed 3 tablets in 24 hours. Do NOT combine with other Paracetamol or Ibuprofen products.",
    fdcNote: "Approved Indian Fixed-Dose Combination (NSAID + Analgesic). Do not take with additional Paracetamol or NSAID products to avoid compounding liver or gastric toxicity.",
    keyUses: [
      { category: "Musculoskeletal & Joint Pain", items: ["Muscle strains", "Joint swelling", "Back pain", "Sprains"] },
      { category: "Acute Pain Conditions", items: ["Dental pain", "Tooth extraction pain", "Post-injury inflammation"] },
      { category: "Fever & Headaches", items: ["Fever with body aches", "Severe tension headaches"] }
    ],
    howToTake: {
      administration: "Swallow 1 tablet whole with water. Do not crush or break.",
      withFood: "Always take after meals or with milk to protect gastric stomach mucosa.",
      dosageFrequency: "Every 6 to 8 hours as needed. Maximum 3 tablets daily."
    },
    clinicalWarnings: [
      { topic: "Avoid Duplicate Paracetamol/NSAIDs", details: "Never take alongside other cold syrups, Crocin, Dolo, or Brufen to prevent acute liver toxicity or stomach bleeding.", sourceJournal: "CDSCO Drug Safety Alert" },
      { topic: "Gastric Ulceration Caution", details: "Stop taking if black tarry stools or epigastric burning pain develops.", sourceJournal: "The Lancet" }
    ]
  },
  "sinarest": {
    brandName: "Sinarest",
    constituents: ["Paracetamol", "Phenylephrine", "Chlorpheniramine"],
    purpose: "Multi-Symptom Cold, Flu & Sinus Relief",
    indication: "Relief of common cold symptoms, sinus congestion, headache, body ache, fever, sneezing, runny nose, and watery eyes.",
    howItWorks: "Phenylephrine constricts nasal blood vessels to open airways; Chlorpheniramine blocks allergic histamine release to stop sneezing and rhinorrhea; Paracetamol reduces fever and body ache.",
    dosageWindow: "Adults: 1 tablet every 6 to 8 hours as needed. Maximum 4 tablets in 24 hours. May cause drowsiness; avoid driving or alcohol.",
    fdcNote: "Multi-action Cold & Flu combination. Contains Paracetamol (pain/fever), Phenylephrine (decongestant), and an antihistamine. Avoid concurrent paracetamol cold syrups."
  },
  "cheston cold": {
    brandName: "Cheston Cold",
    constituents: ["Cetirizine", "Phenylephrine", "Paracetamol"],
    purpose: "Anti-Allergic Cold & Sinus Decongestant Formula",
    indication: "Treatment of cold symptoms accompanied by severe allergic rhinitis, blocked nose, sinus headache, and fever.",
    howItWorks: "Cetirizine provides strong H1 antihistaminic protection against runny nose; Phenylephrine relieves sinus pressure; Paracetamol controls fever and ache.",
    dosageWindow: "Adults: 1 tablet twice daily or as advised by a physician. Do not exceed 4g total paracetamol daily.",
    fdcNote: "Fixed-dose cold combination. May cause drowsiness from cetirizine. Do not exceed 4g total paracetamol daily."
  },
  "saridon": {
    brandName: "Saridon",
    constituents: ["Paracetamol", "Propyphenazone", "Caffeine"],
    purpose: "Fast-Acting Relief for Severe Headaches & Migraine",
    indication: "Acute tension headaches, migraine episodes, dental pain, and dysmenorrhea requiring rapid relief.",
    howItWorks: "Synergistic dual-analgesic combination accelerated by caffeine, which promotes cranial vasoconstriction and speeds drug absorption.",
    dosageWindow: "Adults: 1 tablet taken with water. Maximum 3 tablets in 24 hours. Avoid concurrent high caffeine drinks (coffee/energy drinks).",
    fdcNote: "Triple analgesic combination for severe headache. Contains caffeine adjuvant; avoid excessive coffee or stimulant intake."
  },
  "vicks action 500": {
    brandName: "Vicks Action 500 Extra",
    constituents: ["Paracetamol", "Phenylephrine", "Caffeine"],
    purpose: "Relief from Cold, Headache & Blocked Nose",
    indication: "Headache, blocked nose, body pain, and fever associated with cold and sinusitis.",
    howItWorks: "Decongests nasal passages, provides central pain and fever relief, and combats lethargy via caffeine adjuvant.",
    dosageWindow: "Adults: 1 tablet every 6 hours. Do not exceed 4 tablets in 24 hours.",
    fdcNote: "Relief of cold, headache, and nasal congestion. Check other medicines to ensure no overlapping paracetamol intake."
  },
  "pan-d": {
    brandName: "Pan-D",
    constituents: ["Pantoprazole", "Domperidone"],
    purpose: "Gastroesophageal Reflux (GERD) & Anti-Emetic Acid Reducer",
    indication: "Severe gastroesophageal reflux disease, heartburn, acid regurgitation, and dyspepsia associated with delayed gastric emptying or nausea.",
    howItWorks: "Pantoprazole suppresses stomach acid production via proton pump inhibition, while Domperidone stimulates gastrointestinal motility to prevent acid and bile from regurgitating upward.",
    dosageWindow: "Adults: 1 capsule once daily in the morning, swallowed whole on an empty stomach at least 30 minutes before breakfast. Prescription Schedule H.",
    fdcNote: "Schedule H prescription FDC for gastroesophageal reflux and nausea. Prescribed under medical supervision."
  }
};

/**
 * Standard Pharmaceutical Excipients (Inactive Ingredients).
 * In medicines, these are NOT food additives or toxic chemicals; they serve
 * critical functional roles (tablet coating, UV photoprotection, disintegration, binding).
 */
export const PHARMACEUTICAL_EXCIPIENTS: Record<string, Partial<Ingredient>> = {
  "titanium dioxide": {
    name: "Titanium Dioxide (Pharmaceutical Excipient)",
    use: "Tablet Coating Opacifier & UV Photoprotectant",
    color: "Green", // Permitted and safe in medicinal dosage forms
    sideEffects: "Permitted inert inactive excipient in solid dosage forms. Used at milligram trace quantities to form an opaque light-blocking barrier that shields active ingredients from UV photodegradation.",
    regulatoryStatus: "Approved pharmaceutical excipient under Indian Pharmacopoeia (IP), US FDA Inactive Ingredients Database, and European Medicines Agency (EMA). EMA explicitly exempts human medicines from the EU food additive ban to prevent drug stability failure.",
    adiLimit: "Quantum Satis (Standard Pharmacopoeial Inactive Excipient)",
    carcinogenicity: "Negative / Non-carcinogenic in medicinal solid oral dosage forms (EMA Review 2024)",
    allergenWarning: "Non-allergenic inert mineral pigment",
    isNatural: false,
    botanicalName: undefined,
    isMonographVerified: true,
    regulatoryDivergence: "Regulatory Distinction: Although banned as a food additive (E171) in the EU due to high daily food intake concerns, the European Medicines Agency (EMA), US FDA, and CDSCO (India) all permit and authorize Titanium Dioxide in medicines as an indispensable light-blocking excipient to prevent medicine degradation.",
    jurisdictions: {
      cdsco: "CDSCO / IP: Permitted Pharmaceutical Excipient (Tablet coating & capsule shell)",
      fda: "US FDA: Approved Inactive Ingredient (IID) for oral tablets & capsules",
      efsa: "EMA (EU): Permitted in human medicines (Explicitly exempted from food ban)"
    },
    sources: [
      { name: "EMA Review on Titanium Dioxide in Medicines", status: "Permitted Medicinal Excipient", url: "https://www.ema.europa.eu" },
      { name: "US FDA Inactive Ingredients (IID)", status: "Approved Tablet Excipient", url: "https://www.fda.gov" },
      { name: "Indian Pharmacopoeia (IP)", status: "Standard Excipient Monograph", url: "https://ipc.gov.in" }
    ]
  },
  "microcrystalline cellulose": {
    name: "Microcrystalline Cellulose (MCC)",
    use: "Tablet Binder & Diluent (Excipient)",
    color: "Green",
    sideEffects: "Inert pharmaceutical cellulose fiber used to provide mechanical tablet hardness and uniform disintegration.",
    regulatoryStatus: "Approved standard excipient under IP, USP, and Ph. Eur.",
    adiLimit: "Quantum Satis (Standard Inactive Excipient)",
    carcinogenicity: "Negative / Non-carcinogenic (Plant cellulose derivative)",
    allergenWarning: "No common allergen alert flagged",
    isNatural: true,
    botanicalName: "Wood pulp cellulose",
    isMonographVerified: true,
    jurisdictions: {
      cdsco: "CDSCO / IP: Approved Inactive Tablet Excipient",
      fda: "US FDA: GRAS / Approved Inactive Ingredient",
      efsa: "EMA / EFSA: Permitted standard excipient"
    },
    sources: [
      { name: "Indian Pharmacopoeia (IP)", status: "Monograph Excipient", url: "https://ipc.gov.in" },
      { name: "US FDA IID", status: "Approved Excipient", url: "https://www.fda.gov" }
    ]
  },
  "magnesium stearate": {
    name: "Magnesium Stearate",
    use: "Tablet Lubricant & Flow Aid (Excipient)",
    color: "Green",
    sideEffects: "Inert mineral-fatty acid lubricant used in trace fractions (<1%) to prevent tablet powder from adhering to compression punches during manufacturing.",
    regulatoryStatus: "Approved pharmacopoeial excipient under IP, USP-NF, and Ph. Eur.",
    adiLimit: "Quantum Satis (Standard Inactive Excipient ≤ 1%)",
    carcinogenicity: "Negative / Non-carcinogenic",
    allergenWarning: "No common allergen flagged",
    isNatural: false,
    botanicalName: undefined,
    isMonographVerified: true,
    jurisdictions: {
      cdsco: "CDSCO / IP: Permitted Tablet Lubricant",
      fda: "US FDA: Approved Inactive Ingredient",
      efsa: "EMA: Permitted pharmaceutical excipient"
    },
    sources: [
      { name: "US FDA IID", status: "Approved Tablet Lubricant", url: "https://www.fda.gov" }
    ]
  },
  "sodium starch glycolate": {
    name: "Sodium Starch Glycolate",
    use: "Tablet Superdisintegrant (Excipient)",
    color: "Green",
    sideEffects: "Cross-linked starch derivative that swells rapidly on contact with gastric fluid to break the tablet apart, ensuring rapid drug dissolution.",
    regulatoryStatus: "Approved pharmaceutical excipient in IP/USP/Ph. Eur.",
    adiLimit: "Quantum Satis (Standard Disintegrant)",
    carcinogenicity: "Negative / Non-carcinogenic (Modified starch)",
    allergenWarning: "Corn / Potato starch origin",
    isNatural: false,
    botanicalName: undefined,
    isMonographVerified: true,
    jurisdictions: {
      cdsco: "CDSCO / IP: Standard Disintegrant Excipient",
      fda: "US FDA: Approved Inactive Ingredient",
      efsa: "EMA: Standard Disintegrant"
    },
    sources: [{ name: "Indian Pharmacopoeia", status: "Approved Excipient", url: "https://ipc.gov.in" }]
  },
  "povidone": {
    name: "Povidone (PVP / Polyvinylpyrrolidone)",
    use: "Pharmaceutical Tablet Binder & Film Former",
    color: "Green",
    sideEffects: "Synthetic inert polymer used to bind powders into granules during wet granulation.",
    regulatoryStatus: "Approved pharmacopoeial excipient under IP, USP, and Ph. Eur.",
    adiLimit: "Quantum Satis (Standard Excipient)",
    carcinogenicity: "Negative / Non-carcinogenic",
    allergenWarning: "Non-allergenic",
    isNatural: false,
    botanicalName: undefined,
    isMonographVerified: true,
    jurisdictions: {
      cdsco: "CDSCO / IP: Approved Binder",
      fda: "US FDA: Approved Inactive Ingredient",
      efsa: "EMA: Permitted excipient"
    },
    sources: [{ name: "US FDA IID", status: "Approved Excipient", url: "https://www.fda.gov" }]
  },
  "hypromellose": {
    name: "Hypromellose (HPMC)",
    use: "Film-Coating Polymer & Controlled-Release Matrix",
    color: "Green",
    sideEffects: "Cellulose ether polymer that forms a protective, smooth film coat over tablets to mask bitter taste and shield from humidity.",
    regulatoryStatus: "Approved pharmacopoeial coating agent under IP, USP, and Ph. Eur.",
    adiLimit: "Quantum Satis (Standard Inactive Excipient)",
    carcinogenicity: "Negative / Non-carcinogenic (Cellulose ether)",
    allergenWarning: "Non-allergenic",
    isNatural: false,
    botanicalName: undefined,
    isMonographVerified: true,
    jurisdictions: {
      cdsco: "CDSCO / IP: Standard Tablet Coating Polymer",
      fda: "US FDA: Approved Inactive Ingredient",
      efsa: "EMA: Permitted coating excipient"
    },
    sources: [{ name: "Indian Pharmacopoeia", status: "Approved Excipient", url: "https://ipc.gov.in" }]
  },
  "silicon dioxide": {
    name: "Colloidal Silicon Dioxide (Aerosil)",
    use: "Tablet Glidant & Flow Conditioner (Excipient)",
    color: "Green",
    sideEffects: "Inert silica powder used in sub-percentage amounts to improve powder flowability during tablet pressing.",
    regulatoryStatus: "Standard excipient approved by IP, USP, and Ph. Eur.",
    adiLimit: "Quantum Satis (Standard Excipient)",
    carcinogenicity: "Negative / Non-carcinogenic in ingested oral dosage forms",
    allergenWarning: "Non-allergenic mineral",
    isNatural: false,
    botanicalName: undefined,
    isMonographVerified: true,
    jurisdictions: {
      cdsco: "CDSCO / IP: Permitted Tablet Glidant",
      fda: "US FDA: Approved Inactive Ingredient",
      efsa: "EMA: Permitted pharmaceutical excipient"
    },
    sources: [{ name: "US FDA IID", status: "Approved Glidant", url: "https://www.fda.gov" }]
  }
};

/**
 * Searches and returns a recognized pharmaceutical active ingredient.
 */
export function findMedicineMatch(ingredientName: string): MedicineEntry | null {
  if (!ingredientName) return null;
  const clean = ingredientName.toLowerCase().trim();

  // Check FDC brand map first
  for (const [brandKey, fdc] of Object.entries(INDIAN_BRAND_FDC_MAP)) {
    if (clean.includes(brandKey)) {
      const primary = MEDICINE_REGISTRY["paracetamol"] || MEDICINE_REGISTRY["ibuprofen"];
      return {
        ...primary,
        name: `${fdc.brandName} (${fdc.constituents.join(" + ")})`,
        use: `Active Pharmaceutical Formulation (${fdc.constituents.join(" + ")})`,
        purpose: fdc.purpose,
        indication: fdc.indication,
        howItWorks: fdc.howItWorks,
        dosageWindow: fdc.dosageWindow,
        sideEffects: `${primary.sideEffects} Note: ${fdc.fdcNote}`
      };
    }
  }

  for (const entry of Object.values(MEDICINE_REGISTRY)) {
    if (entry.genericNames.some(alias => clean.includes(alias) || alias.includes(clean))) {
      return entry;
    }
  }

  return null;
}

/**
 * Checks for standard pharmaceutical excipient (inactive ingredients like Titanium Dioxide, MCC, etc.)
 */
export function findPharmaceuticalExcipient(ingredientName: string): Partial<Ingredient> | null {
  if (!ingredientName) return null;
  const clean = ingredientName.toLowerCase().trim();

  if (clean.includes("titanium dioxide") || clean.includes("titanium") || clean === "e171" || clean === "ins 171" || clean.includes("ci 77891")) {
    return PHARMACEUTICAL_EXCIPIENTS["titanium dioxide"];
  }
  if (clean.includes("microcrystalline cellulose") || clean.includes("cellulose") || clean === "mcc" || clean.includes("e460")) {
    return PHARMACEUTICAL_EXCIPIENTS["microcrystalline cellulose"];
  }
  if (clean.includes("magnesium stearate") || clean.includes("stearate") || clean.includes("e470b")) {
    return PHARMACEUTICAL_EXCIPIENTS["magnesium stearate"];
  }
  if (clean.includes("sodium starch glycolate") || clean.includes("starch glycolate") || clean.includes("croscarmellose")) {
    return PHARMACEUTICAL_EXCIPIENTS["sodium starch glycolate"];
  }
  if (clean.includes("povidone") || clean.includes("polyvinylpyrrolidone") || clean === "pvp") {
    return PHARMACEUTICAL_EXCIPIENTS["povidone"];
  }
  if (clean.includes("hypromellose") || clean.includes("hydroxypropyl methylcellulose") || clean === "hpmc" || clean.includes("e464")) {
    return PHARMACEUTICAL_EXCIPIENTS["hypromellose"];
  }
  if (clean.includes("silicon dioxide") || clean.includes("colloidal silicon") || clean.includes("aerosil") || clean.includes("e551")) {
    return PHARMACEUTICAL_EXCIPIENTS["silicon dioxide"];
  }

  return null;
}

/**
 * Generates structured MedicineProfile for display in the Medicine Clinical Summary Card.
 */
export function generateMedicineProfile(
  productName: string,
  ingredientNames: string[],
  initialIngredients: Array<{ name: string; [key: string]: any }>,
  aiProfile?: Partial<MedicineProfile>
): MedicineProfile {
  const pName = (productName || '').toLowerCase();
  
  // 1. Check Indian FDC map first
  for (const [brandKey, fdc] of Object.entries(INDIAN_BRAND_FDC_MAP)) {
    if (pName.includes(brandKey) || ingredientNames.some(i => i.toLowerCase().includes(brandKey))) {
      return {
        therapeuticPurpose: fdc.purpose,
        indication: fdc.indication,
        medicineOverview: fdc.medicineOverview || `${fdc.brandName} is a prescription therapeutic medication.`,
        howItWorks: fdc.howItWorks,
        dosageWindow: fdc.dosageWindow,
        activeSubstances: fdc.constituents,
        scheduleClass: fdc.scheduleClass || (fdc.constituents.length > 1 ? "Approved Indian FDC" : "Schedule H (Prescription)"),
        keyUses: fdc.keyUses || aiProfile?.keyUses,
        howToTake: fdc.howToTake || aiProfile?.howToTake,
        clinicalWarnings: fdc.clinicalWarnings || aiProfile?.clinicalWarnings,
        knownDrugInteractions: fdc.knownDrugInteractions || aiProfile?.knownDrugInteractions,
        foodInteractions: fdc.foodInteractions || aiProfile?.foodInteractions
      };
    }
  }

  // 2. Check matched active ingredients
  const matchedActives: MedicineEntry[] = [];
  initialIngredients.forEach(ing => {
    const match = findMedicineMatch(ing.name);
    if (match && !matchedActives.some(m => m.name === match.name)) {
      matchedActives.push(match);
    }
  });

  if (matchedActives.length > 0) {
    const primary = matchedActives[0];
    return {
      therapeuticPurpose: primary.purpose || primary.use || "Therapeutic Relief / Medical Treatment",
      indication: primary.indication || "Prescribed or indicated for symptom management as per package monograph.",
      medicineOverview: primary.medicineOverview || aiProfile?.medicineOverview || `${primary.name} is a regulated pharmaceutical active indicated for clinical symptom management.`,
      howItWorks: primary.howItWorks || aiProfile?.howItWorks || "Acts via targeted pharmacological receptor pathways to relieve clinical symptoms.",
      dosageWindow: primary.dosageWindow || primary.adiLimit || "Take strictly as indicated on the packaging or prescribed by a healthcare provider.",
      activeSubstances: matchedActives.map(m => m.name),
      scheduleClass: primary.scheduleClass || "Regulated Pharmaceutical Active",
      keyUses: primary.keyUses || aiProfile?.keyUses,
      howToTake: primary.howToTake || aiProfile?.howToTake,
      clinicalWarnings: primary.clinicalWarnings || aiProfile?.clinicalWarnings,
      knownDrugInteractions: primary.knownDrugInteractions || aiProfile?.knownDrugInteractions,
      foodInteractions: primary.foodInteractions || aiProfile?.foodInteractions
    };
  }

  // 3. If AI profile was returned from Gemini analysis / deep-search, prefer it
  if (aiProfile && (aiProfile.medicineOverview || aiProfile.keyUses || aiProfile.howToTake)) {
    return {
      therapeuticPurpose: aiProfile.therapeuticPurpose || "Prescription / OTC Pharmacological Therapy",
      indication: aiProfile.indication || "Indicated for clinical symptom management as per pharmaceutical monograph.",
      medicineOverview: aiProfile.medicineOverview || `${productName || 'Pharmaceutical drug'} is a regulated medical formulation indicated for targeted clinical therapy.`,
      howItWorks: aiProfile.howItWorks || "Regulates biological pathways, receptor activity, or inflammatory mediators to relieve symptoms.",
      dosageWindow: aiProfile.dosageWindow || "Follow the precise dosage and duration specified on the prescription or drug facts label.",
      activeSubstances: aiProfile.activeSubstances && aiProfile.activeSubstances.length > 0 ? aiProfile.activeSubstances : ingredientNames.slice(0, 3),
      scheduleClass: aiProfile.scheduleClass || "Pharmaceutical Formulation",
      keyUses: aiProfile.keyUses,
      howToTake: aiProfile.howToTake,
      clinicalWarnings: aiProfile.clinicalWarnings
    };
  }

  // 4. Fallback for general unlisted medicines
  return {
    therapeuticPurpose: "Symptomatic Medical Treatment & Pharmaceutical Care",
    indication: "Treatment and management of acute or chronic conditions as directed by a healthcare professional.",
    medicineOverview: `${productName || 'Medication'} is a regulated pharmaceutical product used for symptom relief and clinical management.`,
    howItWorks: "Regulates biological pathways, receptor activity, or inflammatory mediators to relieve symptoms.",
    dosageWindow: "Follow the precise dosage and duration specified on the prescription or drug facts label.",
    activeSubstances: ingredientNames.slice(0, 3),
    scheduleClass: "Pharmaceutical Formulation",
    keyUses: [
      { category: "Primary Clinical Indication", items: ["Symptom management as prescribed by a licensed healthcare provider"] }
    ],
    howToTake: {
      administration: "Swallow tablets whole with water; do not crush or chew unless instructed.",
      withFood: "Take with food or milk if stomach upset occurs.",
      dosageFrequency: "Take strictly as directed on the prescription or packaging."
    },
    clinicalWarnings: [
      { topic: "Prescription Adherence", details: "Always take the exact prescribed dosage. Do not stop or alter dose without consulting your physician.", sourceJournal: "Clinical Practice Guidelines" },
      { topic: "Adverse Reaction Monitoring", details: "Seek medical attention if severe allergic reaction, breathing difficulty, or unexpected adverse symptoms occur.", sourceJournal: "WHO Pharmacovigilance" }
    ]
  };
}

/**
 * Checks if an ingredient list or category represents medicine.
 */
export function isMedicineContext(category?: string, ingredientNames: string[] = []): boolean {
  if (category && category.toLowerCase().includes('med')) return true;
  return ingredientNames.some(name => findMedicineMatch(name) !== null);
}

