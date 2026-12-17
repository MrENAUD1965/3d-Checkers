import React, { useEffect } from 'react';
import { Crown, ShieldCheck, X } from 'lucide-react';

interface AboutModalProps {
  open: boolean;
  onClose: () => void;
  onOpenPolicy?: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ open, onClose, onOpenPolicy }) => {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-lg rounded-2xl bg-[#191714] border border-[#302b25] text-[#f4efe6] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#2b2620]">
          <div className="flex items-center gap-3">
            <Crown className="w-5 h-5 text-amber-400 shrink-0" />
            <h2
              id="about-modal-title"
              className="font-display text-lg font-semibold tracking-tight"
            >
              About Crownfall
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#a89f91] hover:text-white hover:bg-[#26221d] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            aria-label="Close about dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto text-sm leading-relaxed">
          {/* Programmer Credit */}
          <div className="rounded-xl bg-[#12100e] border border-[#2b2620] p-5">
            <p className="text-xs font-medium text-amber-300">Programmer</p>
            <p className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#f4efe6]">
              Michel Renaud + A.I
            </p>
            <p className="mt-2 text-xs text-[#a89f91]">
              Crafted for tactile 3D tabletop play across desktop and mobile.
            </p>
          </div>

          {/* Overview */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-[#f4efe6]">
              Tabletop 3D Checkers
            </h3>
            <p className="text-xs sm:text-sm text-[#c9c0b2]">
              Crownfall brings classic 8×8 American Checkers to a physically-based 3D board with spring-damped piece movement, king crown drops, and synthesized tabletop acoustics.
            </p>
          </div>

          <div className="border-t border-[#2b2620] pt-4 space-y-3">
            <h3 className="text-sm font-semibold text-[#f4efe6]">
              Play Modes &amp; Controls
            </h3>
            <dl className="space-y-2.5 text-xs text-[#b8afa2]">
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="font-medium text-[#f4efe6]">Modes</dt>
                <dd>Solo AI (3 levels), Pass &amp; Play, Online Rooms</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="font-medium text-[#f4efe6]">Moving Pieces</dt>
                <dd>Click or drag pieces to highlighted squares</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="font-medium text-[#f4efe6]">Camera &amp; Finishes</dt>
                <dd>Orbit with mouse/touch, or switch presets below</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="font-medium text-[#f4efe6]">Hide Controls</dt>
                <dd>Press H on keyboard or toggle bottom drawer</dd>
              </div>
            </dl>
          </div>

          <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
            {onOpenPolicy && (
              <button
                type="button"
                onClick={onOpenPolicy}
                className="min-h-[44px] sm:flex-1 px-4 rounded-xl bg-[#26221d] hover:bg-[#322d26] border border-[#3a332b] text-[#e3dacb] font-semibold text-sm flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                App Policy &amp; Privacy
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] sm:flex-1 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#121110] font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              Back to 3D Board
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
