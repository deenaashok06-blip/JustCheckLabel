# JustCheck

**Know what's inside.** JustCheck is a mobile-first web and Android application that scans **Food**, **Cosmetic**, and **Medicine** product labels to evaluate ingredient safety, allergens, regulatory status, and cross-product interactions. 

<img width="300" height="550" alt="image" src="https://github.com/user-attachments/assets/deceaf69-9293-4dad-badb-e4a35e72304d" />
<img width="300" height="550" alt="image" src="https://github.com/user-attachments/assets/8d7d89e8-0713-4afd-b9ad-0f6524a06c24" />


> **Disclaimer:** JustCheck is for **informational and educational screening only**. It is not medical advice, a clinical diagnosis, or a substitute for consulting a licensed physician, pharmacist, or dermatologist.
<img width="300" height="550" alt="image" src="https://github.com/user-attachments/assets/280a2946-e572-4a03-8263-3ca13bc0a291" />

---

## Features

### Smart Label Scanning & Review
- **Camera Scan, Photo Upload & Manual Entry:** Capture a label with your device camera, upload an image from your gallery, or type/paste an ingredient list directly.
- **Auto-Categorization:** Automatically classifies scanned items into **Food**, **Cosmetic**, or **Medicine** (with manual category override on the Home screen) with detailed Ingredient Analysis present in the product in each category. 
- **Human-in-the-Loop Ingredient Review:** Edit, add, or remove extracted ingredients before safety evaluation to prevent OCR/vision misreads from affecting verdicts.
- 
  <img width="300" height="550" alt="image" src="https://github.com/user-attachments/assets/41336d8e-b9fd-4217-b272-e891cd972bb3" />


### Category-Aware Safety Evaluation
- **Food:** Flags allergens, E-codes/INS additives, high-profile toxins, added sugar and sodium/salt levels, and evaluates against FSSAI (India), US FDA, and EFSA schedules.

<img width="300" height="550" alt="image" src="https://github.com/user-attachments/assets/e40232bb-f731-4fb0-abdb-7239a379620d" /> <img width="200" height="200" alt="image" src="https://github.com/user-attachments/assets/2c105f14-4011-4869-9e34-1da274ca9b3d" />
<img width="300" height="550" alt="image" src="https://github.com/user-attachments/assets/c4235398-9aad-44c3-8a13-06ccc71a504b" /> <img width="300" height="550" alt="image" src="https://github.com/user-attachments/assets/7d627dd4-03b3-40c6-86ea-bc26d59866ca" /> <img width="300" height="550" alt="image" src="https://github.com/user-attachments/assets/738aea2a-34ca-4e3b-9a3b-f0ac80375c30" />



- **Cosmetics & Skincare:** Omits irrelevant food metrics (sugar/salt) and instead screens for parabens, sulfates (SLS/SLES), EU/BIS declared fragrance allergens, and contextual ingredients (e.g., Titanium Dioxide as a topical UV filter under BIS IS 4707 / EU CosIng).
<img width="300" height="550" alt="image" src="https://github.com/user-attachments/assets/f641e5bd-c23d-4f89-902d-69b53b62cb53" /> <img width="200" height="200" alt="image" src="https://github.com/user-attachments/assets/436fabed-2561-4914-bd6c-51915498bb22" /> <img width="300" height="550" alt="image" src="https://github.com/user-attachments/assets/170bce06-c057-417c-832d-283251469409" />


- **Medicines & Indian FDCs:**
  - Recognizes single active pharmaceutical ingredients (APIs) as well as Indian brand names and Fixed-Dose Combinations (FDCs) such as *Dolo/Crocin*, *Combiflam*, *Naprostrong-D*, *Sinarest*, *Cheston Cold*, *Saridon*, *Vicks Action 500*, and *Pan-D* etc.
  - Displays a structured **Clinical Monograph & Prescription Guide** covering Clinical Overview, Key Uses, How to Take, Mechanism of Action, Active Substances, and journal/regulatory-referenced Important Safety Warnings.
  - Evaluates pharmaceutical excipients in their medicinal context (e.g., Titanium Dioxide as an approved tablet-coating opacifier exempted by EMA/FDA/CDSCO from EU food additive bans).
  - Includes an **Adverse Event Surveillance** card grounded in US FDA FAERS post-market reporting context (with explicit spontaneous-reporting caveats).
  
<img width="300" height="550" alt="image" src="https://github.com/user-attachments/assets/df18886a-8a91-4657-8741-d5a6201218f5" /> <img width="300" height="550" alt="image" src="https://github.com/user-attachments/assets/e3b67e71-ddd6-43a7-a8b5-08f03c6842f8" /> <img width="300" height="550" alt="image" src="https://github.com/user-attachments/assets/163ae557-b8be-49e7-b7e1-d9832e556d54" /> <img width="300" height="550" alt="image" src="https://github.com/user-attachments/assets/3ffb4b1a-594f-4fd7-8f02-19d1b4785480" />





### Multi-Product & Drug-Food Interaction Checker
Available both **standalone from the Home screen** and **pre-filled from Medicine/Cosmetic scan results**:
- **Drug-Drug Interactions:** Flags compounding toxicity and contraindications (e.g., dual NSAIDs, NSAID + Aspirin, duplicate Paracetamol across cold remedies, antacids/PPIs + iron supplements).
- **Drug-Food & Beverage Interactions:** Screens for alcohol, milk/dairy calcium chelation with antibiotics, grapefruit juice CYP3A4 inhibition with statins, and meal timing guidance.
- **Cosmetic Active Clashes & Routine Layering:** Flags conflicts such as Retinoids + AHA/BHA, Vitamin C + Benzoyl Peroxide, Retinol + Benzoyl Peroxide, Niacinamide + low-pH Ascorbic Acid, and Copper Peptides + direct acids.
- **Cross-Category Checks:** Covers oral retinoids (Isotretinoin) + topical chemical exfoliants/peels.
- **Dual-Tier Evaluation:** Instant local lookup against a curated interaction matrix, backed by server-side AI evaluation (`gemini-2.5-flash`) for unlisted combinations, with mechanism, clinical effect, and actionable timing advice.

### Deep Grounded Regulatory Search & Resilience
- **Two-Stage Pipeline:** Delivers immediate results from local curated registries (`src/data/`), then runs a background grounded deep search (`/api/deep-search`) for updated 2024–2026 regulatory references.
- **In-Memory Caching & Rate-Limit Fallback:** Caches repeated queries and gracefully falls back to verified local monographs if the Gemini API returns a temporary rate limit (HTTP 429).
- **Privacy-First (DPDP Act 2023):** Scan results stay client-side; only disclaimer acknowledgement is stored in `localStorage`. No user accounts or server-side personal health profiles are required.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS 4, Framer Motion (`motion`), Lucide React, shadcn/ui (`@base-ui/react`)
- **Backend:** Express 4, Node.js, TypeScript (`tsx` in dev, `esbuild` bundle in production)
- **AI:** Google Gen AI SDK (`@google/genai`) using `gemini-2.5-flash` via server-side API proxy routes
- **Mobile:** Capacitor 8 (Android configuration included in `android/` and `capacitor.config.ts`)

---

## Project Structure

```text
├── server.ts                      # Express server, API routes, Vite middleware, caching & fallbacks
├── capacitor.config.ts            # Capacitor Android app config (app.justcheck.scanner)
├── android/                       # Native Android project (Capacitor)
├── index.html                     # HTML entry point
├── metadata.json                  # App name, description & camera permission metadata
├── .env.example                   # Environment variable template
└── src/
    ├── App.tsx                    # Screen flow (splash -> home -> scanner -> review -> results)
    ├── types.ts                   # Shared TypeScript interfaces
    ├── services/
    │   └── geminiService.ts       # Client API wrappers & local safety lookup helpers
    ├── data/
    │   ├── medicines.ts           # APIs, Indian FDC brand map, excipients & clinical monographs
    │   ├── interactions.ts        # Drug-drug, drug-food, cosmetic & cross-category rules matrix
    │   ├── ecodes.ts              # E-codes, INS numbers & synthetic food additives
    │   ├── botanicals.ts          # Natural/plant ingredients & botanical names
    │   └── toxins.ts              # High-profile restricted/banned substances
    └── components/
        ├── Home.tsx               # Main hub with scan trigger, upload, manual entry & checker
        ├── Scanner.tsx            # Camera/gallery capture & OCR extraction
        ├── IngredientReview.tsx   # Editable ingredient review step prior to analysis
        ├── Results.tsx            # Category-aware safety report & clinical monograph UI
        ├── InteractionChecker.tsx # Standalone & contextual interaction checker UI
        ├── AdverseEventCard.tsx   # US FDA FAERS post-market reporting context card
        ├── Disclaimer.tsx         # DPDP Act & informational-only advisory modal
        ├── SplashScreen.tsx       # Launch screen
        ├── Logo.tsx               # Brand logo component
        └── ui/                    # Reusable UI primitives
```

---

## API Endpoints

All AI calls are proxied server-side in `server.ts` so API keys are never exposed to the browser:

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check endpoint |
| `POST` | `/api/extract` | Extracts product name, category, and ingredient list from a label image (Base64) |
| `POST` | `/api/evaluate-list` | Evaluates a confirmed/edited ingredient list using local registries and category rules |
| `POST` | `/api/analyze` | Single-step image analysis returning a full safety report |
| `POST` | `/api/check-interactions` | Checks Drug-Drug, Drug-Food, Cosmetic-Skincare, and Cosmetic-Drug interactions |
| `POST` | `/api/deep-search` | Runs background Google Search-grounded regulatory lookup with local monograph fallback |

---

## Getting Started

### Prerequisites
- **Node.js** 20+
- **npm**
- A **Gemini API key** from [Google AI Studio](https://aistudio.google.com/)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Copy `.env.example` to `.env` and add your Gemini API key:
   ```bash
   cp .env.example .env
   ```
   ```env
   GEMINI_API_KEY="your_gemini_api_key_here"
   APP_URL="http://localhost:3000"
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   The app runs on `http://localhost:3000`.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts Express + Vite dev server (`tsx server.ts`) on port 3000 |
| `npm run build` | Builds frontend (`dist/`) and bundles server (`dist/server.cjs`) |
| `npm start` | Runs the production server (`node dist/server.cjs`) |
| `npm run preview` | Previews the Vite frontend build |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`) |
| `npm run cap:sync` | Builds the web app and syncs assets to Capacitor |
| `npm run cap:add:android` | Adds the Android platform (already present in `android/`) |
| `npm run cap:open:android` | Opens the Android project in Android Studio |
| `npm run clean` | Removes the `dist/` folder |

---

## Security & Privacy Notes

- **Never commit `.env` or API keys** to GitHub. Keep `GEMINI_API_KEY` server-side only.
- Before public launch in India, verify regulatory framing for medicine-related features under applicable **CDSCO / medical-device software (SaMD)** guidance and **DPDP Act 2023** obligations if you later introduce server-side storage of health data or scan history.

---

## License

Copyright © 2026 Deena Ashok. All Rights Reserved.
