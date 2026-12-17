import React, { useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';

interface PolicyModalProps {
  open: boolean;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ open, onClose }) => {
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
      aria-labelledby="policy-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-2xl rounded-2xl bg-[#191714] border border-[#302b25] text-[#f4efe6] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#2b2620]">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
            <h2
              id="policy-modal-title"
              className="font-display text-lg font-semibold tracking-tight"
            >
              App Privacy Policy &amp; Terms
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#a89f91] hover:text-white hover:bg-[#26221d] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            aria-label="Close app policy dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto text-sm leading-relaxed text-[#c9c0b2]">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#a89f91]">
            <span className="font-medium text-amber-300">Crownfall 3D Checkers</span>
            <span aria-hidden="true">·</span>
            <span>Effective December 15, 2026</span>
            <span aria-hidden="true">·</span>
            <span>Programmer: Michel Renaud + A.I</span>
          </div>

          <section className="space-y-1.5">
            <h3 className="text-sm font-semibold text-[#f4efe6]">
              1. Overview &amp; Zero-Tracking Commitment
            </h3>
            <p className="text-xs sm:text-sm">
              Crownfall 3D Checkers is built for tabletop play without user accounts, behavioral tracking, advertising SDKs, or third-party analytics. Solo AI and Pass &amp; Play modes run entirely on your device.
            </p>
          </section>

          <section className="border-t border-[#2b2620] pt-4 space-y-2">
            <h3 className="text-sm font-semibold text-[#f4efe6]">
              2. Data Stored on Your Device
            </h3>
            <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm">
              <li>
                <strong className="text-[#f4efe6]">Game Preferences:</strong> Board finish, AI difficulty, sound mute state, and auto-flip preference are saved locally in your browser&apos;s <span className="font-mono text-[#e3dacb]">localStorage</span>.
              </li>
              <li>
                <strong className="text-[#f4efe6]">Display Name:</strong> If you play online, your chosen display name is saved locally so you do not have to re-type it.
              </li>
              <li>
                <strong className="text-[#f4efe6]">Session Reconnect Token:</strong> A random, temporary token is stored in <span className="font-mono text-[#e3dacb]">sessionStorage</span> so you can reconnect to an active multiplayer seat if your connection drops. It clears when you close the tab or app session.
              </li>
              <li>
                <strong className="text-[#f4efe6]">Offline App Cache:</strong> When installed as a Progressive Web App (PWA), static game files and fonts are cached locally via the browser Service Worker for offline play.
              </li>
            </ul>
          </section>

          <section className="border-t border-[#2b2620] pt-4 space-y-1.5">
            <h3 className="text-sm font-semibold text-[#f4efe6]">
              3. Online Multiplayer Data
            </h3>
            <p className="text-xs sm:text-sm">
              When you host or join an online table, your display name, room code, board moves, and live square hover coordinates are transmitted over WebSockets and held temporarily in server memory solely to synchronize the match. If you choose a <strong>Public</strong> table, your display name and room code appear in the open tables lobby until the match fills or expires. Abandoned rooms are automatically cleared from memory and no permanent match history is stored.
            </p>
          </section>

          <section className="border-t border-[#2b2620] pt-4 space-y-1.5">
            <h3 className="text-sm font-semibold text-[#f4efe6]">
              4. Device Permissions &amp; Third-Party Services
            </h3>
            <p className="text-xs sm:text-sm">
              Crownfall does not request access to your camera, microphone, contacts, or precise GPS location. Typography stylesheets are requested from Google Fonts and cached locally.
            </p>
          </section>

          <section className="border-t border-[#2b2620] pt-4 space-y-1.5">
            <h3 className="text-sm font-semibold text-[#f4efe6]">
              5. Terms of Use &amp; Fair Play
            </h3>
            <p className="text-xs sm:text-sm">
              The game is provided &ldquo;as is&rdquo; for personal, non-commercial entertainment. When hosting public online rooms, please use an appropriate display name. We may clear inactive multiplayer rooms or restart the server at any time without notice.
            </p>
          </section>

          <section className="border-t border-[#2b2620] pt-4 space-y-1.5">
            <h3 className="text-sm font-semibold text-[#f4efe6]">
              6. Your Choices &amp; Contact
            </h3>
            <p className="text-xs sm:text-sm">
              You can remove all locally stored preferences and cached offline files at any time by clearing site data in your browser or uninstalling the app. For privacy or policy questions, contact{' '}
              <a
                href="mailto:renaudm2003@gmail.com"
                className="text-amber-300 hover:text-amber-200 underline underline-offset-2"
              >
                renaudm2003@gmail.com
              </a>
              .
            </p>
          </section>

          <div className="pt-2">
            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[44px] rounded-xl bg-amber-500 hover:bg-amber-400 text-[#121110] font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              Back to 3D Board
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
