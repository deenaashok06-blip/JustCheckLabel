/**
 * Copyright (c) 2026 Deena Ashok. All Rights Reserved.
 */
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SplashScreen from './components/SplashScreen';
import Disclaimer from './components/Disclaimer';
import Home from './components/Home';
import Scanner from './components/Scanner';
import IngredientReview from './components/IngredientReview';
import Results from './components/Results';
import InteractionChecker from './components/InteractionChecker';
import { ScanResult } from './types';
import { getDeepSafetyData, evaluateIngredients } from './services/geminiService';

type Screen = 'splash' | 'home' | 'scanner' | 'review' | 'results';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [showStandaloneInteractions, setShowStandaloneInteractions] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Auto');
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [reviewData, setReviewData] = useState<{ productName: string; category: string; ingredientNames: string[] } | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);

  useEffect(() => {
    // Splash screen timer
    const timer = setTimeout(() => {
      try {
        const disclaimerAccepted = localStorage.getItem('disclaimerAccepted');
        if (!disclaimerAccepted) {
          setShowDisclaimer(true);
        }
      } catch (e) {
        console.warn("LocalStorage access failed:", e);
        setShowDisclaimer(true);
      }
      setCurrentScreen('home');
    }, 3000);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  const handleAcceptDisclaimer = () => {
    try {
      localStorage.setItem('disclaimerAccepted', 'true');
    } catch (e) {
      console.warn("LocalStorage set failed:", e);
    }
    setShowDisclaimer(false);
  };

  const startScan = (category: string) => {
    setSelectedCategory(category);
    setCurrentScreen('scanner');
  };

  // Called when OCR extracts the ingredients list
  const handleExtracted = (data: { productName: string; category: string; ingredientNames: string[] }) => {
    setSelectedCategory(data.category);
    setReviewData(data);
    setCurrentScreen('review');
  };

  // Called when user confirms or edits their ingredient list
  const handleReviewConfirm = async (productName: string, category: string, ingredients: string[]) => {
    setIsEvaluating(true);
    try {
      const evaluation = await evaluateIngredients(productName, category, ingredients);
      handleScanComplete(evaluation);
    } catch (error) {
      console.error("Evaluation failed:", error);
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleScanComplete = async (result: ScanResult) => {
    // Non-food products must never carry sugar or salt indicators
    if (result.category !== 'Food') {
      delete result.sugarLevel;
      delete result.saltLevel;
      delete result.sugarDetails;
      delete result.saltDetails;
    }

    setScanResult(result);
    setCurrentScreen('results');

    // Step 2: Background Deep Search
    try {
      const liveIngredients = await getDeepSafetyData(result.ingredients, result.category);
      
      setScanResult(prev => {
        if (!prev) return prev;
        
        // Merge live data with initial data
        const updatedIngredients = prev.ingredients.map(initial => {
          const live = liveIngredients.find(l => l.name.toLowerCase().includes(initial.name.toLowerCase()) || initial.name.toLowerCase().includes(l.name.toLowerCase()));
          return live ? { ...live, isLiveUpdate: true } : initial;
        });

        // Maintain strict safety score consistency
        const hasRed = updatedIngredients.some(i => i.color === 'Red');
        const hasYellow = updatedIngredients.some(i => i.color === 'Yellow');
        const isMedicine = prev.category === 'Medicine';

        let overallScore = prev.overallScore;
        if (hasRed) {
          overallScore = 'Unsafe';
        } else if (hasYellow || isMedicine) {
          overallScore = 'Caution';
        }

        return {
          ...prev,
          overallScore,
          ingredients: updatedIngredients
        };
      });
    } catch (error) {
      console.error("Background deep search failed:", error);
    }
  };

  const handleManualEntry = (category: string) => {
    setSelectedCategory(category);
    setReviewData({
      productName: '',
      category: category,
      ingredientNames: []
    });
    setCurrentScreen('review');
  };

  const handleGalleryUpload = (category: string, base64Image: string) => {
    setSelectedCategory(category);
    setUploadedImage(base64Image);
    setCurrentScreen('scanner');
  };

  const reset = () => {
    setScanResult(null);
    setUploadedImage(null);
    setReviewData(null);
    setCurrentScreen('home');
  };

  return (
    <div className="h-screen bg-white max-w-[430px] mx-auto relative overflow-hidden shadow-2xl flex flex-col border-x border-slate-200/50">
      <AnimatePresence mode="wait">
        {currentScreen === 'splash' && (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="flex-1 overflow-hidden h-full"
          >
            <SplashScreen />
          </motion.div>
        )}

        {currentScreen === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 overflow-hidden"
          >
            <Home 
              onStartScan={startScan} 
              onShowDisclaimer={() => setShowDisclaimer(true)} 
              onUpload={handleGalleryUpload}
              onManualEntry={handleManualEntry}
              onOpenInteractionChecker={() => setShowStandaloneInteractions(true)}
            />
          </motion.div>
        )}

        {currentScreen === 'scanner' && (
          <motion.div
            key="scanner"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 overflow-hidden"
          >
            <Scanner 
              category={selectedCategory} 
              onExtracted={handleExtracted}
              onComplete={handleScanComplete} 
              onCancel={() => {
                setUploadedImage(null);
                setCurrentScreen('home');
              }}
              initialImage={uploadedImage}
            />
          </motion.div>
        )}

        {currentScreen === 'review' && reviewData && (
          <motion.div
            key="review"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="flex-1 overflow-hidden"
          >
            <IngredientReview
              initialProductName={reviewData.productName}
              initialCategory={reviewData.category}
              initialIngredients={reviewData.ingredientNames}
              onConfirm={handleReviewConfirm}
              onCancel={() => {
                setReviewData(null);
                setCurrentScreen('home');
              }}
              isLoading={isEvaluating}
            />
          </motion.div>
        )}

        {currentScreen === 'results' && scanResult && (
          <motion.div
            key="results"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="flex-1 overflow-hidden"
          >
            <Results result={scanResult} onReset={reset} />
          </motion.div>
        )}
      </AnimatePresence>

      {showStandaloneInteractions && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-md my-auto">
            <InteractionChecker
              isStandalone={true}
              initialCategoryA="Medicine"
              onClose={() => setShowStandaloneInteractions(false)}
            />
          </div>
        </div>
      )}

      <Disclaimer 
        isOpen={showDisclaimer} 
        onAccept={handleAcceptDisclaimer} 
      />
    </div>
  );
}

