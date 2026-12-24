import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUpRight, Phone } from 'lucide-react';
import { BrandMark } from './components/BrandMark';
import { CakeCard } from './components/CakeCard';
import { CakeInquiryModal } from './components/CakeInquiryModal';
import { Header } from './components/Header';
import { MobileDrawer } from './components/MobileDrawer';
import { PostcodeChecker } from './components/PostcodeChecker';
import { WelcomeSplash } from './components/WelcomeSplash';
import {
  CAKES,
  CakeCategory,
  CakeItem,
  CATEGORY_TABS,
  HERO_IMAGE,
  PHONE_DISPLAY,
  PHONE_HREF,
  STORES,
} from './data/patisserie';
import {
  ClickTone,
  getInitialSoundPreference,
  playSoftClick,
  saveSoundPreference,
} from './utils/sound';

interface ModalState {
  open: boolean;
  cake: CakeItem | null;
  initialTab: 'details' | 'inquire';
  initialFulfillment: 'pickup' | 'delivery';
  initialStoreId: string;
  initialPostcode: string;
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() =>
    getInitialSoundPreference()
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CakeCategory>('all');
  const [heroImageError, setHeroImageError] = useState(false);

  const [modalState, setModalState] = useState<ModalState>({
    open: false,
    cake: CAKES[0],
    initialTab: 'details',
    initialFulfillment: 'pickup',
    initialStoreId: 'strathfield',
    initialPostcode: '',
  });

  const handlePlayClick = useCallback(
    (tone: ClickTone = 'soft') => {
      playSoftClick(soundEnabled, tone);
    },
    [soundEnabled]
  );

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      saveSoundPreference(next);
      if (next) {
        // Give immediate tactile confirmation when switching sound on
        playSoftClick(true, 'toggle');
      }
      return next;
    });
  }, []);

  // Scroll listener for compact glassmorphism header
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredCakes = useMemo(() => {
    if (activeCategory === 'all') return CAKES;
    return CAKES.filter((cake) => cake.categories.includes(activeCategory));
  }, [activeCategory]);

  // IntersectionObserver scroll reveal (re-runs smoothly on filter switch)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const elements = Array.from(document.querySelectorAll('.reveal'));

    if (prefersReduced || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [filteredCakes]);

  const openQuickView = useCallback(
    (cake: CakeItem, startTab: 'details' | 'inquire') => {
      setModalState((prev) => ({
        ...prev,
        open: true,
        cake,
        initialTab: startTab,
      }));
    },
    []
  );

  const openGeneralInquiry = useCallback(() => {
    setModalState((prev) => ({
      ...prev,
      open: true,
      cake: CAKES[0],
      initialTab: 'inquire',
    }));
  }, []);

  const openInquiryWithLocation = useCallback(
    (mode: 'pickup' | 'delivery', storeId: string, postcode: string) => {
      setModalState({
        open: true,
        cake: CAKES[0],
        initialTab: 'inquire',
        initialFulfillment: mode,
        initialStoreId: storeId,
        initialPostcode: postcode,
      });
    },
    []
  );

  const closeModal = useCallback(() => {
    setModalState((prev) => ({ ...prev, open: false }));
  }, []);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#FAF7F2] text-[#211813]">
      {/* Full-screen Welcome Intro Splash (~1.8s or tap to skip) */}
      <WelcomeSplash
        visible={showSplash}
        onComplete={handleSplashComplete}
        onInteractSound={() => playSoftClick(soundEnabled, 'primary')}
      />

      {/* Sticky Glassmorphism Header */}
      <Header
        scrolled={scrolled}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenInquiry={openGeneralInquiry}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        onPlayClick={handlePlayClick}
      />

      {/* Mobile Drawer */}
      <MobileDrawer
        open={mobileMenuOpen}
        soundEnabled={soundEnabled}
        onClose={() => setMobileMenuOpen(false)}
        onToggleSound={handleToggleSound}
        onOpenInquiry={openGeneralInquiry}
        onPlayClick={handlePlayClick}
      />

      <main>
        {/* 1. Editorial Hero */}
        <section className="relative min-h-[84svh] sm:min-h-[88svh] flex items-end bg-[#18110D] overflow-hidden">
          {!heroImageError ? (
            <img
              src={HERO_IMAGE}
              alt="Signature golden Profiterole Tower croquembouche on a brass pedestal with warm candlelight"
              referrerPolicy="no-referrer"
              onError={() => setHeroImageError(true)}
              className="hero-zoom absolute inset-0 w-full h-full object-cover object-center"
            />
          ) : (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-[#2B1F17] via-[#1C140F] to-[#120C09]"
            />
          )}

          {/* Measured editorial scrim for high-contrast typography */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#18110D]/90 via-[#18110D]/42 to-[#18110D]/28"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#18110D]/68 via-transparent to-transparent"
          />

          <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-36 pb-14 sm:pb-20">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.18em] uppercase text-[#D9B982] mb-4">
                Sydney · Halal-Certified Patisserie
              </p>

              <h1 className="font-serif text-[clamp(2.65rem,6vw,5rem)] font-normal text-[#FAF7F2] leading-[1.03] tracking-tight">
                Crafted for Sydney’s{' '}
                <span className="italic text-[#D9B982]">finest</span> tables.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#FAF7F2]/85 leading-relaxed max-w-xl">
                Hand-stacked Profiterole Towers, Dubai Chocolate Cake, and seasonal
                patisserie baked fresh daily across six Sydney boutiques.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="#collection"
                  onClick={() => handlePlayClick('primary')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#D9B982] text-[#18110D] text-xs font-semibold tracking-[0.08em] uppercase rounded-sm hover:bg-[#FAF7F2] transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
                >
                  <span>Explore Bestsellers</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#delivery"
                  onClick={() => handlePlayClick('soft')}
                  className="text-sm font-medium text-[#FAF7F2] underline underline-offset-4 decoration-[#D9B982]/70 hover:text-[#D9B982] transition-colors whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center"
                >
                  Check Delivery Postcode
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Full-width quiet service bar directly beneath Hero */}
        <section
          aria-label="Service highlights"
          className="bg-[#FAF7F2] border-b border-[#E2D9C9]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-5">
            <div>
              <p className="text-xs tracking-[0.1em] uppercase text-[#876632]">
                Halal-Certified
              </p>
              <p className="mt-1 text-sm font-medium text-[#211813]">
                Every cake &amp; profiterole tower
              </p>
            </div>
            <div>
              <p className="text-xs tracking-[0.1em] uppercase text-[#876632]">
                Same-Day Pickup
              </p>
              <p className="mt-1 text-sm font-medium text-[#211813]">
                Order before 1:00 PM daily
              </p>
            </div>
            <div>
              <p className="text-xs tracking-[0.1em] uppercase text-[#876632]">
                Next-Day Delivery
              </p>
              <p className="mt-1 text-sm font-medium text-[#211813]">
                Free across Sydney over $90
              </p>
            </div>
            <div>
              <p className="text-xs tracking-[0.1em] uppercase text-[#876632]">
                Six Sydney Stores
              </p>
              <a
                href={PHONE_HREF}
                onClick={() => handlePlayClick('soft')}
                className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#211813] hover:text-[#A68246] transition-colors tabular-nums"
              >
                <span>{PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        </section>

        {/* 2. Postcode Pickup & Delivery Checker Bar */}
        <PostcodeChecker
          onPlayClick={handlePlayClick}
          onStartOrderWithLocation={openInquiryWithLocation}
        />

        {/* 3. Bestselling Cakes Collection */}
        <section
          id="collection"
          aria-labelledby="collection-heading"
          className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24"
        >
          <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#E2D9C9]">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#876632] mb-2">
                Most Loved in Sydney
              </p>
              <h2
                id="collection-heading"
                className="font-serif text-4xl sm:text-5xl font-normal text-[#211813] leading-[1.08]"
              >
                Bestselling Cakes
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#5B4B40] leading-relaxed">
                Select any creation for tasting notes, serving guides, and Halal
                certification details, or inquire directly for your celebration date.
              </p>
            </div>

            {/* Interactive Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter cakes by category"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F2ECE1] rounded-sm w-fit"
            >
              {CATEGORY_TABS.map((tab) => {
                const active = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => {
                      handlePlayClick('tab');
                      setActiveCategory(tab.id);
                    }}
                    className={`px-3.5 sm:px-4 py-2 text-xs font-medium rounded-sm whitespace-nowrap shrink-0 min-h-[38px] transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#211813] text-[#FAF7F2]'
                        : 'text-[#5B4B40] hover:text-[#211813]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 items-stretch">
            {filteredCakes.map((cake, index) => (
              <CakeCard
                key={`${activeCategory}-${cake.id}`}
                cake={cake}
                index={index}
                onQuickView={openQuickView}
                onPlayClick={handlePlayClick}
              />
            ))}
          </div>
        </section>

        {/* 4. Craftsmanship & Six Sydney Boutiques */}
        <section
          id="heritage"
          className="bg-[#F2ECE1] border-t border-[#E2D9C9]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
            <div className="reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#876632] mb-2">
                  Our Patisserie Standard
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#211813] leading-[1.08]">
                  French technique, Sydney generosity.
                </h2>
              </div>

              <div className="lg:col-span-7 space-y-5 text-base text-[#5B4B40] leading-relaxed max-w-2xl">
                <p>
                  Every morning across our Sydney kitchens, fresh batches of choux pastry
                  are piped, baked until crisp and amber, and filled to order with real
                  vanilla bean custard. Whether you are gathering around a classic
                  Profiterole Tower or slicing into our Dubai Chocolate Cake, every
                  creation is crafted strictly to Halal-certified standards.
                </p>
                <p>
                  Order online before 1:00 PM for same-day boutique collection, or
                  schedule chilled next-day delivery anywhere across Greater Sydney —
                  complimentary on orders over $90.
                </p>

                <div className="pt-4 grid grid-cols-3 gap-6 border-t border-[#D8CCB8]">
                  <div>
                    <p className="font-serif text-3xl sm:text-4xl text-[#211813] tabular-nums">
                      6
                    </p>
                    <p className="mt-1 text-xs text-[#5B4B40]">Sydney Boutiques</p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl sm:text-4xl text-[#211813] tabular-nums">
                      1pm
                    </p>
                    <p className="mt-1 text-xs text-[#5B4B40]">Same-Day Cutoff</p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl sm:text-4xl text-[#211813] tabular-nums">
                      $90
                    </p>
                    <p className="mt-1 text-xs text-[#5B4B40]">Free Delivery Over</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Six Sydney Boutiques Directory */}
            <div
              id="boutiques"
              className="mt-16 pt-16 border-t border-[#D8CCB8]"
            >
              <div className="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#876632] mb-2">
                    Visit or Collect
                  </p>
                  <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#211813]">
                    Six Sydney Boutiques
                  </h3>
                </div>
                <a
                  href={PHONE_HREF}
                  onClick={() => handlePlayClick('soft')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#211813] hover:text-[#A68246] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#876632]" aria-hidden="true" />
                  <span>Orders &amp; Concierge: {PHONE_DISPLAY}</span>
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
                {STORES.map((store, idx) => (
                  <div
                    key={store.id}
                    className="reveal pt-6 border-t border-[#D4C7B2] flex flex-col justify-between"
                    style={{ transitionDelay: `${(idx % 3) * 60}ms` }}
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <h4 className="font-serif text-2xl font-medium text-[#211813]">
                          {store.name}
                        </h4>
                        <span className="text-xs text-[#876632] tabular-nums">
                          NSW {store.postcode}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#5B4B40]">{store.region}</p>
                      <p className="mt-3 text-sm text-[#211813]/85">
                        {store.streetNote}
                      </p>
                      <p className="mt-1 text-xs text-[#5B4B40]">{store.hours}</p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3">
                      <span className="text-xs text-[#876632]">
                        {store.pickupCutoff}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          handlePlayClick('primary');
                          openInquiryWithLocation('pickup', store.id, store.postcode);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#211813] hover:text-[#A68246] transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer"
                      >
                        <span>Select Pickup</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#18110D] text-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-12 border-b border-[#D9B982]/20">
            <div className="max-w-sm">
              <div className="flex items-center gap-3 text-[#D9B982]">
                <BrandMark className="w-10 h-10 shrink-0" />
                <span className="font-serif text-2xl font-normal text-[#FAF7F2]">
                  Profiterole Patisserie
                </span>
              </div>
              <p className="mt-4 text-sm text-[#FAF7F2]/70 leading-relaxed">
                Halal-certified cakes, handcrafted profiterole towers, and celebration
                patisserie across six Sydney boutiques.
              </p>
              <a
                href={PHONE_HREF}
                onClick={() => handlePlayClick('soft')}
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#D9B982] hover:text-[#FAF7F2] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{PHONE_DISPLAY}</span>
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
              <div>
                <p className="text-xs tracking-[0.14em] uppercase text-[#D9B982] mb-3">
                  Explore
                </p>
                <ul className="space-y-2.5 text-[#FAF7F2]/75">
                  <li>
                    <a
                      href="#collection"
                      onClick={() => handlePlayClick('soft')}
                      className="hover:text-[#FAF7F2] transition-colors"
                    >
                      Bestselling Cakes
                    </a>
                  </li>
                  <li>
                    <a
                      href="#delivery"
                      onClick={() => handlePlayClick('soft')}
                      className="hover:text-[#FAF7F2] transition-colors"
                    >
                      Postcode Checker
                    </a>
                  </li>
                  <li>
                    <a
                      href="#heritage"
                      onClick={() => handlePlayClick('soft')}
                      className="hover:text-[#FAF7F2] transition-colors"
                    >
                      Our Craft
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        handlePlayClick('primary');
                        openGeneralInquiry();
                      }}
                      className="hover:text-[#FAF7F2] transition-colors cursor-pointer"
                    >
                      Order Inquiry
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-xs tracking-[0.14em] uppercase text-[#D9B982] mb-3">
                  Boutiques
                </p>
                <ul className="space-y-2 text-[#FAF7F2]/75">
                  {STORES.map((s) => (
                    <li key={s.id}>
                      <a
                        href="#boutiques"
                        onClick={() => handlePlayClick('soft')}
                        className="hover:text-[#FAF7F2] transition-colors"
                      >
                        {s.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <p className="text-xs tracking-[0.14em] uppercase text-[#D9B982] mb-3">
                  Fulfillment
                </p>
                <ul className="space-y-2.5 text-[#FAF7F2]/75">
                  <li>Halal-certified kitchen</li>
                  <li>Same-day pickup by 1pm</li>
                  <li>Next-day Sydney delivery</li>
                  <li>Free delivery over $90</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#FAF7F2]/55">
            <p>
              © {new Date().getFullYear()} Profiterole Patisserie Sydney · Redesign
              Showcase Demo
            </p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => {
                  handlePlayClick('soft');
                  setShowSplash(true);
                }}
                className="hover:text-[#D9B982] transition-colors cursor-pointer"
              >
                Replay Welcome
              </button>
              <button
                type="button"
                onClick={handleToggleSound}
                className="hover:text-[#D9B982] transition-colors cursor-pointer"
              >
                Sound: {soundEnabled ? 'On' : 'Off'}
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Quick View & Order Inquiry Modal */}
      <CakeInquiryModal
        open={modalState.open}
        cake={modalState.cake}
        initialTab={modalState.initialTab}
        initialFulfillment={modalState.initialFulfillment}
        initialStoreId={modalState.initialStoreId}
        initialPostcode={modalState.initialPostcode}
        onClose={closeModal}
        onPlayClick={handlePlayClick}
      />
    </div>
  );
}
