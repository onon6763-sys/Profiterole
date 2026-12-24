import { useEffect } from 'react';
import { Phone, Volume2, VolumeX, X } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_HREF } from '../data/patisserie';
import { ClickTone } from '../utils/sound';
import { BrandMark } from './BrandMark';

interface MobileDrawerProps {
  open: boolean;
  soundEnabled: boolean;
  onClose: () => void;
  onToggleSound: () => void;
  onOpenInquiry: () => void;
  onPlayClick: (tone?: ClickTone) => void;
}

const LINKS = [
  { href: '#collection', label: 'Bestselling Collection' },
  { href: '#delivery', label: 'Postcode & Delivery' },
  { href: '#heritage', label: 'Craft & Heritage' },
  { href: '#boutiques', label: 'Six Sydney Boutiques' },
];

export function MobileDrawer({
  open,
  soundEnabled,
  onClose,
  onToggleSound,
  onOpenInquiry,
  onPlayClick,
}: MobileDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close navigation menu"
        onClick={() => {
          onPlayClick('soft');
          onClose();
        }}
        className="absolute inset-0 bg-[#18110D]/55 backdrop-blur-xs cursor-pointer"
      />

      {/* Slide-in panel */}
      <div className="modal-panel absolute top-0 right-0 bottom-0 w-full max-w-xs bg-[#FAF7F2] text-[#211813] border-l border-[#E2D9C9] flex flex-col justify-between p-6 shadow-2xl">
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-[#E2D9C9]">
            <div className="flex items-center gap-2.5">
              <BrandMark className="w-8 h-8 text-[#A68246]" />
              <span className="font-serif text-lg font-medium tracking-tight">
                Profiterole
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                onPlayClick('soft');
                onClose();
              }}
              aria-label="Close menu"
              className="inline-flex items-center justify-center w-11 h-11 rounded-sm text-[#5B4B40] hover:text-[#211813] hover:bg-[#F2ECE1] cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="mt-6 flex flex-col">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  onPlayClick('soft');
                  onClose();
                }}
                className="font-serif text-2xl py-3.5 border-b border-[#E2D9C9]/70 text-[#211813] hover:text-[#A68246] transition-colors min-h-[44px] flex items-center"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            className="mt-6 w-full flex items-center justify-between py-3 px-4 bg-[#F2ECE1] rounded-sm text-sm font-medium text-[#211813] min-h-[44px] cursor-pointer"
          >
            <span>Interface Click Sound</span>
            <span className="inline-flex items-center gap-1.5 text-[#876632]">
              {soundEnabled ? (
                <>
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  <span>On</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4" aria-hidden="true" />
                  <span>Off</span>
                </>
              )}
            </span>
          </button>
        </div>

        <div className="pt-6 border-t border-[#E2D9C9] space-y-3">
          <a
            href={PHONE_HREF}
            onClick={() => onPlayClick('soft')}
            className="flex items-center justify-center gap-2 py-3 text-sm font-medium text-[#5B4B40] hover:text-[#211813] min-h-[44px] tabular-nums"
          >
            <Phone className="w-4 h-4 text-[#A68246]" aria-hidden="true" />
            <span>{PHONE_DISPLAY}</span>
          </a>

          <button
            type="button"
            onClick={() => {
              onPlayClick('primary');
              onClose();
              onOpenInquiry();
            }}
            className="w-full py-3.5 bg-[#211813] text-[#FAF7F2] text-sm font-medium tracking-[0.04em] rounded-sm hover:bg-[#A68246] transition-colors min-h-[48px] cursor-pointer"
          >
            Order Inquiry
          </button>

          <p className="text-xs text-center text-[#5B4B40]">
            Same-day pickup by 1pm · Free delivery over $90
          </p>
        </div>
      </div>
    </div>
  );
}
