import { Menu, Volume2, VolumeX } from 'lucide-react';
import { ClickTone } from '../utils/sound';

interface HeaderProps {
  scrolled: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenInquiry: () => void;
  onOpenMobileMenu: () => void;
  onPlayClick: (tone?: ClickTone) => void;
}

const NAV_LINKS = [
  { href: '#collection', label: 'Collection' },
  { href: '#delivery', label: 'Delivery' },
  { href: '#heritage', label: 'Heritage' },
  { href: '#boutiques', label: 'Boutiques' },
];

export function Header({
  scrolled,
  soundEnabled,
  onToggleSound,
  onOpenInquiry,
  onOpenMobileMenu,
  onPlayClick,
}: HeaderProps) {
  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ease-out ${
        scrolled
          ? 'bg-[#FAF7F2]/88 backdrop-blur-md border-b border-[#E2D9C9] py-3 text-[#211813]'
          : 'bg-gradient-to-b from-[#18110D]/72 to-transparent py-5 text-[#FAF7F2]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line display wordmark */}
        <a
          href="#top"
          onClick={() => onPlayClick('soft')}
          className="font-serif text-xl sm:text-2xl font-medium tracking-tight whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity"
        >
          Profiterole Patisserie
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => onPlayClick('soft')}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 hover:after:w-full after:transition-all after:duration-200 ${
                scrolled
                  ? 'text-[#5B4B40] hover:text-[#211813] after:bg-[#A68246]'
                  : 'text-[#FAF7F2]/88 hover:text-[#FAF7F2] after:bg-[#D9B982]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Sound toggle + primary action + mobile menu */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute interface sounds' : 'Enable interface sounds'}
            aria-pressed={soundEnabled}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs font-medium rounded-sm whitespace-nowrap shrink-0 min-h-[40px] transition-colors cursor-pointer ${
              scrolled
                ? 'text-[#5B4B40] hover:text-[#211813] hover:bg-[#F2ECE1]'
                : 'text-[#FAF7F2]/85 hover:text-[#FAF7F2] hover:bg-white/10'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {soundEnabled ? 'Sound On' : 'Sound Off'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              onPlayClick('primary');
              onOpenInquiry();
            }}
            className={`hidden sm:inline-flex items-center px-5 py-2.5 text-xs font-medium tracking-[0.06em] rounded-sm whitespace-nowrap shrink-0 min-h-[40px] transition-colors cursor-pointer ${
              scrolled
                ? 'bg-[#211813] text-[#FAF7F2] hover:bg-[#A68246]'
                : 'bg-[#D9B982] text-[#18110D] hover:bg-[#FAF7F2]'
            }`}
          >
            Order Inquiry
          </button>

          <button
            type="button"
            onClick={() => {
              onPlayClick('soft');
              onOpenMobileMenu();
            }}
            aria-label="Open navigation menu"
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm shrink-0 transition-colors cursor-pointer ${
              scrolled
                ? 'text-[#211813] hover:bg-[#F2ECE1]'
                : 'text-[#FAF7F2] hover:bg-white/10'
            }`}
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
