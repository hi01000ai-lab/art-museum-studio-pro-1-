
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Key, ShieldCheck, ExternalLink, Palette, CreditCard, CheckCircle2, AlertCircle, Loader2, RefreshCw, ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';
import { testApiKeyConnection } from '../services/geminiService';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ConnectionStatus = 'idle' | 'testing' | 'success' | 'error';

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [status, setStatus] = useState<ConnectionStatus>('idle');
  const [message, setMessage] = useState<string>('');
  const [errorCode, setErrorCode] = useState<string | undefined>();

  useEffect(() => {
    if (isOpen) {
      handleTestConnection();
    }
  }, [isOpen]);

  const handleOpenInput = async () => {
    if (window.aistudio) {
      // 시스템 보안 창을 열어 사용자가 키를 직접 타이핑하거나 붙여넣게 합니다.
      await window.aistudio.openSelectKey();
      setStatus('idle');
      setMessage('키가 입력되었습니다. 아래 버튼을 눌러 검증하세요.');
    }
  };

  const handleTestConnection = async () => {
    setStatus('testing');
    const result = await testApiKeyConnection();
    if (result.success) {
      setStatus('success');
      setMessage(result.message);
      setErrorCode(undefined);
    } else {
      setStatus('error');
      setMessage(result.message);
      setErrorCode(result.code);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="relative w-full max-w-md bg-neutral-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* 고유 장식 요소 */}
            <div className="h-1.5 w-full bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500"></div>
            
            <div className="p-8 space-y-8">
              {/* 헤더 */}
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-yellow-500/10 rounded-xl">
                    <Palette className="w-6 h-6 text-yellow-500" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-caveat font-bold text-white tracking-wide">Studio Settings</h2>
                    <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Secure Access Terminal</p>
                  </div>
                </div>
                <button 
                  onClick={onClose}
                  className="p-2 hover:bg-white/10 rounded-full text-neutral-400 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6">
                <div className="space-y-4">
                   <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest ml-1">
                     Step 1: Enter your API Key
                   </label>
                   
                   {/* 입력 필드처럼 작동하는 버튼 */}
                   <button 
                    onClick={handleOpenInput}
                    className="w-full group relative flex items-center justify-between bg-black/40 border border-white/10 hover:border-yellow-500/50 p-4 rounded-xl transition-all text-left"
                   >
                     <div className="flex items-center gap-3">
                       <Key className={clsx("w-5 h-5 transition-colors", status === 'success' ? "text-green-500" : "text-neutral-500 group-hover:text-yellow-500")} />
                       <span className={clsx("font-mono text-sm tracking-tighter", status === 'success' ? "text-green-400" : "text-neutral-500")}>
                         {status === 'success' ? '••••••••••••••••••••••••' : 'Click to enter/paste your key...'}
                       </span>
                     </div>
                     <div className="flex items-center gap-1 text-[10px] font-black text-yellow-500/50 uppercase">
                       <span>Secure</span>
                       <ChevronRight size={12} />
                     </div>
                   </button>
                </div>

                <div className="space-y-4 pt-2">
                   <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest ml-1">
                     Step 2: Verify Connection
                   </label>
                   
                   <button
                      onClick={handleTestConnection}
                      disabled={status === 'testing'}
                      className="w-full flex items-center justify-center gap-3 bg-white text-black font-permanent-marker text-lg py-4 rounded-xl transition-all active:scale-[0.98] shadow-lg disabled:opacity-50 hover:bg-yellow-400"
                    >
                      {status === 'testing' ? (
                        <>
                          <Loader2 size={20} className="animate-spin" />
                          <span>Checking Key...</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 size={20} />
                          <span>Verify My Key</span>
                        </>
                      )}
                    </button>
                </div>

                {/* 상태 피드백 영역 */}
                <AnimatePresence mode="wait">
                  {message && (
                    <motion.div 
                      key={message}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={clsx(
                        "p-4 rounded-xl border text-xs leading-normal flex items-start gap-3",
                        status === 'success' ? "bg-green-500/5 border-green-500/20 text-green-400" : 
                        status === 'error' ? "bg-red-500/5 border-red-500/20 text-red-400" :
                        "bg-blue-500/5 border-blue-500/20 text-blue-400"
                      )}
                    >
                      {status === 'success' ? <CheckCircle2 size={16} className="shrink-0 mt-0.5" /> : 
                       status === 'error' ? <AlertCircle size={16} className="shrink-0 mt-0.5" /> :
                       <RefreshCw size={16} className="shrink-0 mt-0.5 animate-spin" />}
                      <div className="space-y-1">
                        <p className="font-bold">
                          {status === 'success' ? 'Verified!' : 
                           status === 'error' ? 'Invalid Key' : 'Status Update'}
                        </p>
                        <p className="opacity-80">{message}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="pt-2 border-t border-white/5 space-y-4">
                  <a 
                    href="https://ai.google.dev/gemini-api/docs/billing" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] transition-all group border border-transparent hover:border-white/10"
                  >
                    <div className="flex items-center gap-3 text-sm text-neutral-300">
                      <CreditCard size={18} className="text-neutral-500" />
                      <span className="font-medium">Need help setting up billing?</span>
                    </div>
                    <ExternalLink size={14} className="text-neutral-600 group-hover:text-white" />
                  </a>

                  <div className="flex items-start gap-3 px-1">
                    <ShieldCheck size={14} className="text-neutral-600 shrink-0 mt-0.5" />
                    <p className="text-[10px] text-neutral-500 leading-relaxed font-medium uppercase tracking-tight">
                      Security Note: Keys entered via the secure terminal are never transmitted to our servers.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-black/50 p-5 text-center border-t border-white/5">
              <p className="text-[9px] uppercase tracking-[0.3em] text-neutral-700 font-black">
                Art Museum Studio • Professional Security Module v2.0
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SettingsModal;
