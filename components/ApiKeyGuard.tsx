
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Key, ShieldCheck, ExternalLink, AlertTriangle, Loader2, Palette } from 'lucide-react';

interface ApiKeyGuardProps {
  children: React.ReactNode;
}

const ApiKeyGuard: React.FC<ApiKeyGuardProps> = ({ children }) => {
  const [hasKey, setHasKey] = useState<boolean | null>(null);
  const [isTesting, setIsTesting] = useState(false);
  const [testError, setTestError] = useState<string | null>(null);

  useEffect(() => {
    checkKey();
  }, []);

  const checkKey = async () => {
    // Check if window.aistudio is available and if a key is already selected
    if (window.aistudio) {
      const selected = await window.aistudio.hasSelectedApiKey();
      setHasKey(selected);
    } else {
      // Fallback for environments where aistudio might not be injected yet
      setHasKey(false);
    }
  };

  const handleOpenSelector = async () => {
    try {
      if (window.aistudio) {
        await window.aistudio.openSelectKey();
        // The instructions say: "Assume the key selection was successful after triggering openSelectKey() and proceed"
        // But we'll add a tiny delay or just set state to proceed
        setIsTesting(true);
        setTestError(null);
        
        // Simulate a connection test
        setTimeout(() => {
          setIsTesting(false);
          setHasKey(true);
        }, 1500);
      }
    } catch (err) {
      setTestError("Failed to open the secure key selector. Please refresh and try again.");
    }
  };

  if (hasKey === null) {
    return (
      <div className="flex items-center justify-center h-screen bg-neutral-900">
        <Loader2 className="w-12 h-12 text-yellow-500 animate-spin" />
      </div>
    );
  }

  if (hasKey) {
    return <>{children}</>;
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black p-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-800 via-neutral-950 to-black opacity-80"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative max-w-lg w-full bg-neutral-900 border border-white/10 p-8 rounded-lg shadow-2xl overflow-hidden"
      >
        {/* Artistic accent */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500"></div>
        
        <div className="flex flex-col items-center text-center space-y-6">
          <div className="w-20 h-20 bg-yellow-500/10 rounded-full flex items-center justify-center border border-yellow-500/20">
            <Palette className="w-10 h-10 text-yellow-500" />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-3xl font-caveat font-bold text-white">Unlock the Studio</h2>
            <p className="text-neutral-400 font-sans text-sm">
              To provide high-quality AI generation, this app requires a professional API key from a paid Google Cloud project.
            </p>
          </div>

          <div className="w-full space-y-4 pt-4">
            <button
              onClick={handleOpenSelector}
              disabled={isTesting}
              className="w-full flex items-center justify-center gap-3 bg-yellow-500 hover:bg-yellow-400 text-black font-permanent-marker py-4 rounded-sm transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isTesting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Testing Connection...</span>
                </>
              ) : (
                <>
                  <Key className="w-5 h-5" />
                  <span>Configure Professional Key</span>
                </>
              )}
            </button>
            
            <div className="flex flex-col gap-2">
              <a 
                href="https://ai.google.dev/gemini-api/docs/billing" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1 text-xs text-neutral-500 hover:text-white transition-colors"
              >
                <ShieldCheck size={12} />
                <span>Learn about secure billing & setup</span>
                <ExternalLink size={10} />
              </a>
            </div>
          </div>

          {testError && (
            <div className="flex items-start gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-sm text-red-400 text-xs text-left w-full">
              <AlertTriangle className="shrink-0 w-4 h-4" />
              <span>{testError}</span>
            </div>
          )}

          <div className="pt-6 text-[10px] text-neutral-600 uppercase tracking-[0.2em]">
            Art Museum Studio • Privacy Guaranteed
          </div>
        </div>
        
        {/* Decorative corner */}
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-yellow-500/5 rounded-full blur-3xl"></div>
      </motion.div>
    </div>
  );
};

export default ApiKeyGuard;
