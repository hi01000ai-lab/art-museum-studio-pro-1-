
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Palette, Info, HelpCircle, ExternalLink } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="relative w-full max-w-md bg-neutral-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500"></div>
            
            <div className="p-8 space-y-6">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-yellow-500/10 rounded-xl">
                    <Palette className="w-6 h-6 text-yellow-500" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-caveat font-bold text-white tracking-wide">Studio Settings</h2>
                    <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-black">Preferences</p>
                  </div>
                </div>
                <button 
                  onClick={onClose}
                  className="p-2 hover:bg-white/10 rounded-full text-neutral-400 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="flex items-center gap-2 text-yellow-500">
                    <Info size={18} />
                    <span className="font-bold text-sm uppercase tracking-wider">About the Studio</span>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Art Museum Studio uses advanced Gemini 3 Pro models to transform your photography into timeless masterpieces. 
                    Every transformation is unique and processed with professional-grade artistic intelligence.
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-neutral-500 uppercase tracking-widest ml-1">Resources</label>
                  <div className="grid grid-cols-1 gap-2">
                    <a 
                      href="https://ai.google.dev/gemini-api/docs" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-lg bg-black/40 border border-white/5 hover:border-yellow-500/30 transition-all group"
                    >
                      <div className="flex items-center gap-3 text-xs text-neutral-300">
                        <HelpCircle size={16} className="text-neutral-500" />
                        <span>Documentation</span>
                      </div>
                      <ExternalLink size={12} className="text-neutral-600 group-hover:text-white" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-black/50 p-5 text-center border-t border-white/5">
              <p className="text-[9px] uppercase tracking-[0.3em] text-neutral-700 font-black">
                Art Museum Studio • v2.5 Stable
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SettingsModal;
