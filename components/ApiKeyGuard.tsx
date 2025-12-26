
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Key, ShieldCheck, ExternalLink, AlertTriangle, Loader2, Palette, ChevronRight, CheckCircle2 } from 'lucide-react';
import { testApiKeyConnection } from '../services/geminiService';
import { clsx } from 'clsx';

interface ApiKeyGuardProps {
  children: React.ReactNode;
}

const ApiKeyGuard: React.FC<ApiKeyGuardProps> = ({ children }) => {
  const [hasKey, setHasKey] = useState<boolean | null>(null);
  const [isTesting, setIsTesting] = useState(false);
  const [testError, setTestError] = useState<string | null>(null);
  const [testSuccess, setTestSuccess] = useState(false);

  useEffect(() => {
    checkKey();
  }, []);

  const checkKey = async () => {
    if (window.aistudio) {
      const selected = await window.aistudio.hasSelectedApiKey();
      setHasKey(selected);
    } else {
      setHasKey(false);
    }
  };

  const handleOpenInput = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      setTestError(null);
      setTestSuccess(false);
      
      // CRITICAL: Assume the key selection was successful after triggering openSelectKey() and proceed to the app.
      // This mitigates the race condition where hasSelectedApiKey() might not update immediately.
      setHasKey(true);
    }
  };

  const handleVerify = async () => {
    setIsTesting(true);
    setTestError(null);
    
    // Test the actual connection using the newly selected key
    const result = await testApiKeyConnection();
    
    if (result.success) {
      setTestSuccess(true);
      setTimeout(() => {
        setHasKey(true);
      }, 1000);
    } else {
      setTestError(result.message);
    }
    setIsTesting(false);
  };

  if (hasKey === null) {
    return (
      <div className="flex items-center justify-center h-screen bg-neutral-950">
        <Loader2 className="w-12 h-12 text-yellow-500 animate-spin" />
      </div>
    );
  }

  if (hasKey && !isTesting && !testError) {
    return <>{children}</>;
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black p-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-900 via-neutral-950 to-black"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative max-w-md w-full bg-neutral-900 border border-white/10 p-8 rounded-2xl shadow-2xl overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500"></div>
        
        <div className="flex flex-col items-center text-center space-y-6">
          <div className="w-16 h-16 bg-yellow-500/10 rounded-2xl flex items-center justify-center border border-yellow-500/20 rotate-3">
            <Palette className="w-8 h-8 text-yellow-500" />
          </div>
          
          <div className="space-y-1">
            <h2 className="text-3xl font-caveat font-bold text-white">Art Studio Access</h2>
            <p className="text-neutral-500 text-xs uppercase tracking-widest font-bold">Professional API Authorization</p>
          </div>

          <div className="w-full space-y-4">
            {/* Step 1: Input API Key via Dialog */}
            <div className="space-y-2 text-left">
              <label className="text-[10px] font-black text-neutral-500 uppercase tracking-tighter ml-1">Step 1: Select API Key</label>
              <button 
                onClick={handleOpenInput}
                className="w-full flex items-center justify-between bg-black/50 border border-white/10 hover:border-yellow-500/50 p-4 rounded-xl transition-all group"
              >
                <div className="flex items-center gap-3">
                  <Key size={18} className="text-neutral-600 group-hover:text-yellow-500 transition-colors" />
                  <span className="text-neutral-500 font-mono text-sm">••••••••••••••••••••</span>
                </div>
                <div className="text-[10px] font-bold text-yellow-500/40 group-hover:text-yellow-500 flex items-center gap-1">
                  <span>Enter Key</span>
                  <ChevronRight size={12} />
                </div>
              </button>
            </div>

            {/* Step 2: Verification (Optional but helpful UI) */}
            <div className="space-y-2 text-left">
              <label className="text-[10px] font-black text-neutral-500 uppercase tracking-tighter ml-1">Step 2: Authenticate (Optional)</label>
              <button
                onClick={handleVerify}
                disabled={isTesting}
                className={clsx(
                  "w-full flex items-center justify-center gap-3 font-permanent-marker text-lg py-4 rounded-xl transition-all transform active:scale-95 shadow-xl",
                  testSuccess ? "bg-green-500 text-white" : "bg-white text-black hover:bg-yellow-400"
                )}
              >
                {isTesting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Verifying...</span>
                  </>
                ) : testSuccess ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Access Granted</span>
                  </>
                ) : (
                  <span>Verify My Key</span>
                )}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {testError && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-3 p-4 bg-red-500/5 border border-red-500/20 rounded-xl text-red-400 text-xs text-left w-full"
              >
                <AlertTriangle className="shrink-0 w-4 h-4 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-bold">Invalid Key Detected</p>
                  <p className="opacity-80 leading-relaxed">{testError}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="pt-4 flex flex-col items-center gap-3">
            <a 
              href="https://ai.google.dev/gemini-api/docs/billing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[10px] text-neutral-600 hover:text-white transition-colors uppercase font-bold tracking-widest"
            >
              <ShieldCheck size={12} />
              <span>Billing & Project Guide</span>
              <ExternalLink size={10} />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ApiKeyGuard;
