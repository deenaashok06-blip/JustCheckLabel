/**
 * Copyright (c) 2026 Deena Ashok. All Rights Reserved.
 */
import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { X, CheckCircle2, Loader2, Camera, Upload, AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { analyzeLabel, extractIngredients } from '@/services/geminiService';
import { ScanResult } from '@/types';

interface ScannerProps {
  category: string;
  onExtracted?: (data: { productName: string; category: string; ingredientNames: string[] }) => void;
  onComplete: (result: ScanResult) => void;
  onCancel: () => void;
  initialImage?: string | null;
}

const steps = [
  "Reading packaging text",
  "Extracting ingredient list",
  "Formatting chemical names",
  "Preparing verification review"
];

export default function Scanner({ category, onExtracted, onComplete, onCancel, initialImage }: ScannerProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [scanError, setScanError] = useState<string | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processImage = async (base64Image: string) => {
    setIsScanning(true);
    setScanError(null);
    setCurrentStep(0);
    
    // Simulate steps while processing
    const stepInterval = setInterval(() => {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    }, 1200);

    try {
      if (onExtracted) {
        const extracted = await extractIngredients(base64Image, category);
        clearInterval(stepInterval);
        setCurrentStep(steps.length);
        setTimeout(() => onExtracted(extracted), 400);
      } else {
        const result = await analyzeLabel(base64Image, category);
        clearInterval(stepInterval);
        setCurrentStep(steps.length); // All done
        setTimeout(() => onComplete(result), 500);
      }
    } catch (err: any) {
      console.error("Scan failed:", err);
      clearInterval(stepInterval);
      setIsScanning(false);
      setCurrentStep(0);
      
      const errorMessage = err?.message || "Failed to parse ingredients. Please make sure the photo is clear and well-lit.";
      setScanError(errorMessage);
    }
  };

  const handleCapture = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    // Draw current frame to canvas
    const context = canvasRef.current.getContext('2d');
    if (context) {
      canvasRef.current.width = videoRef.current.videoWidth || 1280;
      canvasRef.current.height = videoRef.current.videoHeight || 720;
      context.drawImage(videoRef.current, 0, 0);
      
      const base64Image = canvasRef.current.toDataURL('image/jpeg', 0.85).split(',')[1];
      processImage(base64Image);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        processImage(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const setupCamera = async () => {
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err: any) {
      console.warn("Notice: Camera permission not granted or device not available:", err?.name || err?.message || err);
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setCameraError("Camera permission was not granted or is blocked by the browser frame. You can easily upload a photo from your gallery instead, or enable camera access in browser settings.");
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        setCameraError("No camera device was found on this device. Please upload an image directly.");
      } else {
        setCameraError("Camera stream is currently unavailable. Please upload a photo of the product label directly.");
      }
    }
  };

  useEffect(() => {
    if (initialImage) {
      processImage(initialImage);
      return;
    }

    setupCamera();

    return () => {
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [initialImage]);

  return (
    <div className="h-full bg-black relative flex flex-col overflow-hidden">
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileUpload} 
        accept="image/*" 
        className="hidden" 
      />
      <canvas ref={canvasRef} className="hidden" />

      {/* Camera Permission Error Overlay */}
      {cameraError ? (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center p-6 text-center bg-slate-900 text-white">
          <div className="w-16 h-16 bg-red-500/20 rounded-2xl flex items-center justify-center mb-6 border border-red-500/30">
            <Camera className="w-8 h-8 text-red-400" />
          </div>
          <h3 className="text-white font-black text-2xl mb-3">Camera Access Required</h3>
          <p className="text-slate-300 text-sm mb-8 leading-relaxed max-w-sm">
            {cameraError}
          </p>
          
          <div className="flex flex-col gap-3 w-full max-w-xs">
            <Button 
              onClick={setupCamera}
              className="bg-brand hover:bg-brand-dark text-white font-bold py-6 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-brand/20 cursor-pointer"
            >
              <RefreshCw className="w-5 h-5" />
              Try Again
            </Button>

            <Button 
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              className="border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 font-bold py-6 rounded-2xl flex items-center justify-center gap-2 cursor-pointer"
            >
              <Upload className="w-5 h-5 text-emerald-400" />
              Upload Image Instead
            </Button>

            <Button 
              variant="ghost"
              onClick={onCancel}
              className="text-slate-400 hover:text-white font-medium py-3 cursor-pointer"
            >
              Go Back
            </Button>
          </div>

          <p className="mt-8 text-xs text-slate-500 max-w-xs">
            Tip: In preview frames, your browser may block camera dialogs. Try launching in a <a href={window.location.href} target="_blank" rel="noreferrer" className="text-emerald-400 underline font-semibold">new window</a>.
          </p>
        </div>
      ) : scanError ? (
        /* API / Analysis Fallback Screen */
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center p-6 text-center bg-slate-900 text-white">
          <div className="w-16 h-16 bg-amber-500/20 rounded-2xl flex items-center justify-center mb-6 border border-amber-500/30">
            <AlertTriangle className="w-8 h-8 text-amber-400" />
          </div>
          <h3 className="text-white font-black text-2xl mb-3">Analysis Couldn't Complete</h3>
          <p className="text-slate-300 text-sm mb-8 leading-relaxed max-w-sm">
            {scanError}
          </p>

          <div className="flex flex-col gap-3 w-full max-w-xs">
            <Button 
              onClick={() => {
                setScanError(null);
                if (!videoRef.current?.srcObject) {
                  setupCamera();
                }
              }}
              className="bg-brand hover:bg-brand-dark text-white font-bold py-6 rounded-2xl flex items-center justify-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-5 h-5" />
              Try Scanning Again
            </Button>

            <Button 
              variant="outline"
              onClick={() => {
                setScanError(null);
                fileInputRef.current?.click();
              }}
              className="border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 font-bold py-6 rounded-2xl flex items-center justify-center gap-2 cursor-pointer"
            >
              <Upload className="w-5 h-5 text-emerald-400" />
              Upload Clear Photo
            </Button>

            <Button 
              variant="ghost"
              onClick={onCancel}
              className="text-slate-400 hover:text-white font-medium py-3 cursor-pointer"
            >
              Go Back
            </Button>
          </div>
        </div>
      ) : (
        /* Normal Camera View & Overlay */
        <>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          />

          <div className="relative z-10 flex-1 flex flex-col">
            <header className="p-6 flex justify-between items-center">
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onCancel}
                className="rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              >
                <X className="w-6 h-6" />
              </Button>
              <div className="bg-brand px-4 py-1 rounded-full text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                {category === 'Auto' ? '✨ Smart Auto-Detect' : `${category} Mode`}
              </div>
            </header>

            <div className="flex-1 flex items-center justify-center p-12">
              <div className="w-full aspect-square border-2 border-brand/50 rounded-[40px] relative overflow-hidden">
                <motion.div
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 right-0 scanning-line z-20"
                />
                <div className="absolute inset-0 bg-brand/5" />
              </div>
            </div>

            <div className="bg-white rounded-t-[40px] p-8 pb-12">
              {!isScanning ? (
                <div className="flex flex-col items-center gap-6">
                  <p className="text-slate-900 font-bold text-xl">Align label within frame</p>
                  <Button
                    onClick={handleCapture}
                    className="w-20 h-20 rounded-full bg-brand hover:bg-brand-dark p-0 shadow-xl shadow-brand/40 border-4 border-white cursor-pointer"
                  >
                    <div className="w-16 h-16 rounded-full border-2 border-white/50" />
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <Loader2 className="w-6 h-6 text-brand animate-spin" />
                    <p className="text-slate-900 font-bold text-xl">Reading your label...</p>
                  </div>
                  
                  <div className="space-y-3">
                    {steps.map((step, index) => (
                      <div key={step} className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${index <= currentStep ? 'bg-brand' : 'bg-slate-100'}`}>
                          {index < currentStep ? (
                            <CheckCircle2 className="w-3 h-3 text-white" />
                          ) : (
                            <div className={`w-1.5 h-1.5 rounded-full ${index === currentStep ? 'bg-white animate-pulse' : 'bg-slate-300'}`} />
                          )}
                        </div>
                        <span className={`text-sm font-medium ${index <= currentStep ? 'text-slate-900' : 'text-slate-300'}`}>
                          {step} {index < currentStep && '✓'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
