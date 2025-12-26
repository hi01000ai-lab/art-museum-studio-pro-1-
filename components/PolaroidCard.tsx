import React from 'react';
import { Loader2, RefreshCw, Download, AlertCircle } from 'lucide-react';
import { clsx } from 'clsx';

interface PolaroidCardProps {
  imageUrl?: string;
  caption: string;
  status: 'pending' | 'done' | 'error';
  error?: string;
  onShake?: (style: string) => void;
  onDownload?: (style: string) => void;
  isMobile?: boolean;
  dragConstraintsRef?: React.RefObject<HTMLDivElement | null>;
}

const PolaroidCard: React.FC<PolaroidCardProps> = ({
  imageUrl,
  caption,
  status,
  error,
  onShake,
  onDownload,
  isMobile
}) => {
  return (
    <div className="bg-white p-3 pb-8 shadow-xl transform transition-transform duration-200 hover:scale-[1.02] w-64 sm:w-72 flex-shrink-0 relative group">
      {/* Image Area */}
      <div className="bg-neutral-900 w-full aspect-square mb-4 overflow-hidden relative flex items-center justify-center">
        {status === 'pending' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-neutral-100 text-neutral-400">
            <Loader2 className="w-8 h-8 animate-spin mb-2" />
            <span className="font-permanent-marker text-sm">Developing...</span>
          </div>
        )}
        
        {status === 'error' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-neutral-100 text-red-500 p-4 text-center">
            <AlertCircle className="w-8 h-8 mb-2" />
            <span className="font-permanent-marker text-xs">{error || 'Failed to load'}</span>
             {onShake && (
              <button 
                onClick={() => onShake(caption)}
                className="mt-2 text-neutral-600 hover:text-black underline font-permanent-marker text-xs"
              >
                Try Again
              </button>
            )}
          </div>
        )}

        {imageUrl && status === 'done' && (
          <img 
            src={imageUrl} 
            alt={caption} 
            className="w-full h-full object-cover" 
            draggable={false}
          />
        )}
      </div>

      {/* Caption & Controls */}
      <div className="flex justify-between items-end px-1">
        <p className={`font-permanent-marker text-neutral-800 text-lg leading-none ${status === 'pending' ? 'opacity-50' : ''}`}>
          {caption}
        </p>
        
        {status === 'done' && (
          <div className={clsx("flex gap-2", isMobile ? "opacity-100" : "opacity-0 group-hover:opacity-100 transition-opacity")}>
            {onShake && (
              <button 
                onClick={(e) => { e.stopPropagation(); onShake(caption); }}
                className="p-1.5 hover:bg-neutral-100 rounded-full text-neutral-600 hover:text-blue-600 transition-colors"
                title="Regenerate"
              >
                <RefreshCw size={16} />
              </button>
            )}
            {onDownload && (
              <button 
                onClick={(e) => { e.stopPropagation(); onDownload(caption); }}
                className="p-1.5 hover:bg-neutral-100 rounded-full text-neutral-600 hover:text-green-600 transition-colors"
                title="Download"
              >
                <Download size={16} />
              </button>
            )}
          </div>
        )}
      </div>
      
      {/* Texture overlay for paper feel */}
      <div className="absolute inset-0 pointer-events-none mix-blend-multiply opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/paper.png')]"></div>
    </div>
  );
};

export default PolaroidCard;