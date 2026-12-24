import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Phone, X } from 'lucide-react';
import {
  CAKES,
  CakeItem,
  PHONE_DISPLAY,
  PHONE_HREF,
  STORES,
} from '../data/patisserie';
import { ClickTone } from '../utils/sound';
import { BrandMark } from './BrandMark';

interface CakeInquiryModalProps {
  open: boolean;
  cake: CakeItem | null;
  initialTab: 'details' | 'inquire';
  initialFulfillment?: 'pickup' | 'delivery';
  initialStoreId?: string;
  initialPostcode?: string;
  onClose: () => void;
  onPlayClick: (tone?: ClickTone) => void;
}

interface ConfirmationState {
  reference: string;
  cakeName: string;
  sizeLabel: string;
  price: number;
  fulfillment: 'pickup' | 'delivery';
  storeName: string;
  postcode: string;
  customerName: string;
  eventDate: string;
}

export function CakeInquiryModal({
  open,
  cake,
  initialTab,
  initialFulfillment = 'pickup',
  initialStoreId = 'strathfield',
  initialPostcode = '',
  onClose,
  onPlayClick,
}: CakeInquiryModalProps) {
  const activeCake = cake ?? CAKES[0];

  const [tab, setTab] = useState<'details' | 'inquire'>(initialTab);
  const [selectedCakeId, setSelectedCakeId] = useState(activeCake.id);
  const [sizeIndex, setSizeIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  // Inquiry form fields
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [fulfillment, setFulfillment] = useState<'pickup' | 'delivery'>(
    initialFulfillment
  );
  const [storeId, setStoreId] = useState(initialStoreId);
  const [postcode, setPostcode] = useState(initialPostcode);
  const [eventDate, setEventDate] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmation, setConfirmation] = useState<ConfirmationState | null>(null);

  useEffect(() => {
    if (!open) return;
    const chosen = cake ?? CAKES[0];
    setSelectedCakeId(chosen.id);
    setSizeIndex(0);
    setTab(initialTab);
    setFulfillment(initialFulfillment);
    setStoreId(initialStoreId || 'strathfield');
    setPostcode(initialPostcode || '');
    setImageError(false);
    setFormError('');
    setConfirmation(null);

    // Default event date to tomorrow for quick UX
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setEventDate(tomorrow.toISOString().split('T')[0]);
  }, [open, cake, initialTab, initialFulfillment, initialStoreId, initialPostcode]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const currentCake =
    CAKES.find((item) => item.id === selectedCakeId) ?? activeCake;
  const currentSize = currentCake.sizes[sizeIndex] ?? currentCake.sizes[0];
  const qualifiesFreeDelivery = currentSize.price >= 90;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onPlayClick('primary');

    if (!name.trim() || !contact.trim()) {
      setFormError('Please provide your name and a phone number or email.');
      return;
    }
    if (fulfillment === 'delivery' && postcode.replace(/\D/g, '').length !== 4) {
      setFormError('Please enter a valid 4-digit NSW postcode for delivery.');
      return;
    }

    setFormError('');
    const refNumber = `PP-${Math.floor(1000 + Math.random() * 9000)}`;
    const chosenStore =
      STORES.find((s) => s.id === storeId) ?? STORES[0];

    setConfirmation({
      reference: refNumber,
      cakeName: currentCake.name,
      sizeLabel: currentSize.label,
      price: currentSize.price,
      fulfillment,
      storeName: chosenStore.name,
      postcode,
      customerName: name.trim(),
      eventDate,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${currentCake.name} quick view and order inquiry`}
    >
      <button
        type="button"
        aria-label="Close modal"
        onClick={() => {
          onPlayClick('soft');
          onClose();
        }}
        className="absolute inset-0 bg-[#18110D]/62 backdrop-blur-xs cursor-pointer"
      />

      <div className="modal-panel relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAF7F2] text-[#211813] rounded-sm border border-[#E2D9C9] shadow-2xl grid grid-cols-1 md:grid-cols-12">
        <button
          type="button"
          onClick={() => {
            onPlayClick('soft');
            onClose();
          }}
          aria-label="Close dialog"
          className="absolute top-3.5 right-3.5 z-20 inline-flex items-center justify-center w-10 h-10 rounded-sm bg-[#FAF7F2]/90 text-[#211813] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Left imagery column */}
        <div className="md:col-span-5 bg-[#F2ECE1] flex flex-col justify-between">
          {currentCake.image && !imageError && !currentCake.isBespoke ? (
            <div className="aspect-[4/3] md:aspect-auto md:h-full w-full overflow-hidden">
              <img
                src={currentCake.image}
                alt={currentCake.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="aspect-[4/3] md:aspect-auto md:h-full w-full flex flex-col items-center justify-center bg-[#211813] text-[#FAF7F2] p-8 text-center">
              <BrandMark className="w-16 h-16 text-[#D9B982] mb-4" />
              <p className="text-xs tracking-[0.16em] uppercase text-[#D9B982]">
                Halal-Certified · Sydney
              </p>
              <h4 className="mt-2 font-serif text-3xl font-normal">
                {currentCake.name}
              </h4>
              <p className="mt-3 text-sm text-[#FAF7F2]/75 max-w-xs">
                Custom heights, chocolate glazes, and venue coordination across Sydney.
              </p>
            </div>
          )}
        </div>

        {/* Right details / inquiry column */}
        <div className="md:col-span-7 p-6 sm:p-8">
          <p className="text-xs text-[#876632] pr-8">{currentCake.kicker}</p>
          <div className="mt-1 flex items-baseline justify-between gap-4 pr-8">
            <h3 className="font-serif text-3xl font-normal text-[#211813] leading-tight">
              {currentCake.name}
            </h3>
            <span className="text-lg font-medium text-[#211813] tabular-nums shrink-0">
              ${currentSize.price}
            </span>
          </div>

          {/* Segmented control: Details / Order Inquiry */}
          {!confirmation && (
            <div className="mt-5 inline-flex items-center p-1 bg-[#F2ECE1] rounded-sm">
              <button
                type="button"
                onClick={() => {
                  onPlayClick('tab');
                  setTab('details');
                }}
                className={`px-4 py-2 text-xs font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  tab === 'details'
                    ? 'bg-[#FAF7F2] text-[#211813] shadow-xs'
                    : 'text-[#5B4B40] hover:text-[#211813]'
                }`}
              >
                Tasting Details
              </button>
              <button
                type="button"
                onClick={() => {
                  onPlayClick('tab');
                  setTab('inquire');
                }}
                className={`px-4 py-2 text-xs font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  tab === 'inquire'
                    ? 'bg-[#FAF7F2] text-[#211813] shadow-xs'
                    : 'text-[#5B4B40] hover:text-[#211813]'
                }`}
              >
                Order Inquiry
              </button>
            </div>
          )}

          {confirmation ? (
            <div className="mt-6 py-6 border-t border-[#E2D9C9]">
              <div className="flex items-center gap-2.5 text-[#211813]">
                <CheckCircle2
                  className="w-6 h-6 text-[#876632] shrink-0"
                  aria-hidden="true"
                />
                <h4 className="font-serif text-2xl font-medium">
                  Inquiry {confirmation.reference} Received
                </h4>
              </div>
              <p className="mt-3 text-sm text-[#5B4B40] leading-relaxed">
                Thank you, {confirmation.customerName}. This demo inquiry for your{' '}
                <strong className="font-medium text-[#211813]">
                  {confirmation.cakeName}
                </strong>{' '}
                ({confirmation.sizeLabel}, ${confirmation.price}) is ready. For live orders,
                our Sydney team confirms availability directly on {PHONE_DISPLAY}.
              </p>

              <dl className="mt-5 pt-5 border-t border-[#E2D9C9] grid grid-cols-2 gap-4 text-xs">
                <div>
                  <dt className="text-[#5B4B40]">Fulfillment</dt>
                  <dd className="mt-0.5 font-medium text-[#211813]">
                    {confirmation.fulfillment === 'pickup'
                      ? `Pickup · ${confirmation.storeName}`
                      : `Delivery · NSW ${confirmation.postcode}`}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#5B4B40]">Preferred Date</dt>
                  <dd className="mt-0.5 font-medium text-[#211813] tabular-nums">
                    {confirmation.eventDate || 'Next available'}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={PHONE_HREF}
                  onClick={() => onPlayClick('soft')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#211813] text-[#FAF7F2] text-xs font-medium rounded-sm hover:bg-[#A68246] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Call {PHONE_DISPLAY}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    onPlayClick('soft');
                    onClose();
                  }}
                  className="px-5 py-3 border border-[#D4C7B2] text-[#211813] text-xs font-medium rounded-sm hover:border-[#211813] transition-colors cursor-pointer"
                >
                  Back to Collection
                </button>
              </div>
            </div>
          ) : tab === 'details' ? (
            <div className="mt-5 space-y-5">
              <p className="text-sm text-[#5B4B40] leading-relaxed">
                {currentCake.fullDescription}
              </p>

              {/* Size selector */}
              <div>
                <p className="text-xs font-medium text-[#211813] mb-2.5">
                  Select Size &amp; Serves
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {currentCake.sizes.map((opt, idx) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => {
                        onPlayClick('tab');
                        setSizeIndex(idx);
                      }}
                      className={`text-left p-3 rounded-sm border transition-colors cursor-pointer ${
                        sizeIndex === idx
                          ? 'border-[#211813] bg-[#F2ECE1]'
                          : 'border-[#E2D9C9] bg-[#FAF7F2] hover:border-[#A68246]'
                      }`}
                    >
                      <span className="block text-xs font-medium text-[#211813]">
                        {opt.label}
                      </span>
                      <span className="block mt-0.5 text-[11px] text-[#5B4B40]">
                        {opt.serves}
                      </span>
                      <span className="block mt-1 text-xs font-medium text-[#876632] tabular-nums">
                        ${opt.price}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2D9C9] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="font-medium text-[#211813] mb-1.5">Tasting Notes</p>
                  <ul className="space-y-1 text-[#5B4B40]">
                    {currentCake.tastingNotes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-medium text-[#211813] mb-1.5">
                    Halal &amp; Allergens
                  </p>
                  <p className="text-[#5B4B40] leading-relaxed">
                    {currentCake.allergens}
                  </p>
                  <p className="mt-2 text-[#876632]">
                    {qualifiesFreeDelivery
                      ? 'Qualifies for free next-day Sydney delivery.'
                      : currentCake.leadTimeNote}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onPlayClick('primary');
                    setTab('inquire');
                  }}
                  className="px-6 py-3 bg-[#211813] text-[#FAF7F2] text-xs font-medium tracking-[0.05em] rounded-sm hover:bg-[#A68246] transition-colors min-h-[44px] cursor-pointer"
                >
                  Proceed to Inquiry · ${currentSize.price}
                </button>
                <a
                  href={PHONE_HREF}
                  onClick={() => onPlayClick('soft')}
                  className="px-4 py-3 text-xs font-medium text-[#5B4B40] hover:text-[#211813] min-h-[44px] inline-flex items-center gap-1.5 tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#A68246]" aria-hidden="true" />
                  <span>{PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
              {/* Cake & size quick selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="inquiry-cake"
                    className="block text-xs font-medium text-[#211813] mb-1"
                  >
                    Creation
                  </label>
                  <select
                    id="inquiry-cake"
                    value={currentCake.id}
                    onChange={(e) => {
                      onPlayClick('soft');
                      setSelectedCakeId(e.target.value);
                      setSizeIndex(0);
                    }}
                    className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#D4C7B2] rounded-sm text-sm text-[#211813] focus:border-[#A68246] focus:outline-none min-h-[42px]"
                  >
                    {CAKES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-size"
                    className="block text-xs font-medium text-[#211813] mb-1"
                  >
                    Size
                  </label>
                  <select
                    id="inquiry-size"
                    value={sizeIndex}
                    onChange={(e) => {
                      onPlayClick('soft');
                      setSizeIndex(Number(e.target.value));
                    }}
                    className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#D4C7B2] rounded-sm text-sm text-[#211813] tabular-nums focus:border-[#A68246] focus:outline-none min-h-[42px]"
                  >
                    {currentCake.sizes.map((s, idx) => (
                      <option key={s.label} value={idx}>
                        {s.label} — ${s.price}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Fulfillment toggle */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onPlayClick('tab');
                    setFulfillment('pickup');
                  }}
                  className={`py-2.5 text-xs font-medium rounded-sm border transition-colors min-h-[42px] cursor-pointer ${
                    fulfillment === 'pickup'
                      ? 'bg-[#211813] text-[#FAF7F2] border-[#211813]'
                      : 'bg-[#FAF7F2] text-[#5B4B40] border-[#D4C7B2] hover:border-[#211813]'
                  }`}
                >
                  Same-Day Pickup (by 1pm)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onPlayClick('tab');
                    setFulfillment('delivery');
                  }}
                  className={`py-2.5 text-xs font-medium rounded-sm border transition-colors min-h-[42px] cursor-pointer ${
                    fulfillment === 'delivery'
                      ? 'bg-[#211813] text-[#FAF7F2] border-[#211813]'
                      : 'bg-[#FAF7F2] text-[#5B4B40] border-[#D4C7B2] hover:border-[#211813]'
                  }`}
                >
                  Next-Day Delivery
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {fulfillment === 'pickup' ? (
                  <div>
                    <label
                      htmlFor="inquiry-store"
                      className="block text-xs font-medium text-[#211813] mb-1"
                    >
                      Sydney Boutique
                    </label>
                    <select
                      id="inquiry-store"
                      value={storeId}
                      onChange={(e) => setStoreId(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#D4C7B2] rounded-sm text-sm text-[#211813] focus:border-[#A68246] focus:outline-none min-h-[42px]"
                    >
                      {STORES.map((store) => (
                        <option key={store.id} value={store.id}>
                          {store.name} ({store.postcode})
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div>
                    <label
                      htmlFor="inquiry-postcode"
                      className="block text-xs font-medium text-[#211813] mb-1"
                    >
                      Delivery Postcode
                    </label>
                    <input
                      id="inquiry-postcode"
                      type="text"
                      inputMode="numeric"
                      maxLength={4}
                      placeholder="e.g. 2135"
                      value={postcode}
                      onChange={(e) =>
                        setPostcode(e.target.value.replace(/\D/g, '').slice(0, 4))
                      }
                      className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#D4C7B2] rounded-sm text-sm text-[#211813] tabular-nums focus:border-[#A68246] focus:outline-none min-h-[42px]"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="inquiry-date"
                    className="block text-xs font-medium text-[#211813] mb-1"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="inquiry-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#D4C7B2] rounded-sm text-sm text-[#211813] tabular-nums focus:border-[#A68246] focus:outline-none min-h-[42px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-medium text-[#211813] mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    placeholder="Layla Haddad"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#D4C7B2] rounded-sm text-sm text-[#211813] focus:border-[#A68246] focus:outline-none min-h-[42px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-contact"
                    className="block text-xs font-medium text-[#211813] mb-1"
                  >
                    Phone or Email
                  </label>
                  <input
                    id="inquiry-contact"
                    type="text"
                    required
                    placeholder="04XX XXX XXX"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#D4C7B2] rounded-sm text-sm text-[#211813] focus:border-[#A68246] focus:outline-none min-h-[42px]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-notes"
                  className="block text-xs font-medium text-[#211813] mb-1"
                >
                  Plaque Inscription or Notes (Optional)
                </label>
                <input
                  id="inquiry-notes"
                  type="text"
                  placeholder="e.g. Happy Birthday, ribbon colour, dietary notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#D4C7B2] rounded-sm text-sm text-[#211813] focus:border-[#A68246] focus:outline-none min-h-[42px]"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs text-[#7B2D26]">
                  {formError}
                </p>
              )}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-xs text-[#5B4B40]">
                  {fulfillment === 'delivery'
                    ? qualifiesFreeDelivery
                      ? 'Free next-day delivery unlocked (over $90).'
                      : 'Free delivery over $90 ($12 flat rate).'
                    : 'Demo inquiry · No payment taken now.'}
                </span>
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#211813] text-[#FAF7F2] text-xs font-medium tracking-[0.05em] rounded-sm hover:bg-[#A68246] transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
                >
                  Send Inquiry · ${currentSize.price}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
