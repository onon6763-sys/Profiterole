import { FormEvent, useState } from 'react';
import { Check, Info, MapPin, Truck } from 'lucide-react';
import { checkSydneyPostcode, PostcodeResult } from '../data/patisserie';
import { ClickTone } from '../utils/sound';

interface PostcodeCheckerProps {
  onPlayClick: (tone?: ClickTone) => void;
  onStartOrderWithLocation: (
    mode: 'pickup' | 'delivery',
    storeId: string,
    postcode: string
  ) => void;
}

const QUICK_POSTCODES = [
  { code: '2135', label: 'Strathfield' },
  { code: '2161', label: 'Guildford' },
  { code: '2145', label: 'Mays Hill' },
  { code: '2114', label: 'Melrose Park' },
  { code: '2196', label: 'Roselands' },
  { code: '2750', label: 'Penrith' },
];

export function PostcodeChecker({
  onPlayClick,
  onStartOrderWithLocation,
}: PostcodeCheckerProps) {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<PostcodeResult | null>(null);
  const [error, setError] = useState('');

  const runCheck = (raw: string) => {
    const cleaned = raw.replace(/\D/g, '').slice(0, 4);
    if (cleaned.length !== 4) {
      setResult(null);
      setError('Please enter a valid 4-digit NSW postcode (e.g. 2135).');
      return;
    }
    setError('');
    setResult(checkSydneyPostcode(cleaned));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onPlayClick('primary');
    runCheck(input);
  };

  const handleQuickSelect = (code: string) => {
    onPlayClick('tab');
    setInput(code);
    runCheck(code);
  };

  return (
    <section
      id="delivery"
      aria-labelledby="delivery-checker-heading"
      className="bg-[#F2ECE1] border-y border-[#E2D9C9]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#876632] mb-2">
              Sydney Pickup &amp; Delivery
            </p>
            <h2
              id="delivery-checker-heading"
              className="font-serif text-3xl sm:text-4xl font-normal text-[#211813] leading-tight"
            >
              Check your postcode
            </h2>
            <p className="mt-2 text-sm text-[#5B4B40] leading-relaxed">
              Enter your postcode to confirm same-day pickup by 1:00 PM at your nearest boutique
              or next-day chilled delivery (free over $90).
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            noValidate
          >
            <label htmlFor="sydney-postcode" className="sr-only">
              Sydney postcode
            </label>
            <div className="relative flex-1 sm:w-56">
              <MapPin
                className="w-4 h-4 text-[#876632] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="sydney-postcode"
                type="text"
                inputMode="numeric"
                maxLength={4}
                placeholder="e.g. 2135"
                value={input}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, '').slice(0, 4);
                  setInput(val);
                  if (error) setError('');
                }}
                className="w-full pl-10 pr-4 py-3 bg-[#FAF7F2] border border-[#D4C7B2] rounded-sm text-sm text-[#211813] placeholder:text-[#8B7B6E] tabular-nums focus:border-[#A68246] focus:outline-none min-h-[46px]"
              />
            </div>
            <button
              type="submit"
              className="px-7 py-3 bg-[#211813] text-[#FAF7F2] text-sm font-medium rounded-sm hover:bg-[#A68246] transition-colors whitespace-nowrap shrink-0 min-h-[46px] cursor-pointer"
            >
              Check Availability
            </button>
          </form>
        </div>

        {/* Quick-select boutique postcodes */}
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#5B4B40]">
          <span className="shrink-0">Try a suburb:</span>
          {QUICK_POSTCODES.map((suburb) => (
            <button
              key={suburb.code}
              type="button"
              onClick={() => handleQuickSelect(suburb.code)}
              className={`py-1 underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                input === suburb.code && result
                  ? 'text-[#211813] font-medium decoration-[#A68246]'
                  : 'text-[#5B4B40] decoration-[#CBBCA5] hover:text-[#211813] hover:decoration-[#A68246]'
              }`}
            >
              {suburb.code} {suburb.label}
            </button>
          ))}
        </div>

        {error && (
          <div
            role="alert"
            className="mt-5 flex items-center gap-2 text-sm text-[#7B2D26]"
          >
            <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {result && (
          <div
            aria-live="polite"
            className="mt-7 pt-6 border-t border-[#D8CCB8] grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
          >
            <div className="md:col-span-5">
              <div className="flex items-center gap-2 text-sm font-medium text-[#211813]">
                <Check className="w-4 h-4 text-[#876632] shrink-0" aria-hidden="true" />
                <span>{result.suburbNote}</span>
              </div>
              <p className="mt-1.5 text-sm text-[#5B4B40] leading-relaxed">
                {result.pickupSummary}
              </p>
            </div>

            <div className="md:col-span-4">
              <div className="flex items-center gap-2 text-sm font-medium text-[#211813]">
                {result.eligibleDelivery ? (
                  <Truck className="w-4 h-4 text-[#876632] shrink-0" aria-hidden="true" />
                ) : (
                  <Info className="w-4 h-4 text-[#876632] shrink-0" aria-hidden="true" />
                )}
                <span>
                  {result.eligibleDelivery
                    ? 'Next-Day Delivery Available'
                    : 'Custom Quote Required'}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-[#5B4B40] leading-relaxed">
                {result.deliverySummary}
              </p>
            </div>

            <div className="md:col-span-3 flex flex-wrap md:justify-end gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onPlayClick('primary');
                  onStartOrderWithLocation(
                    result.eligibleDelivery ? 'delivery' : 'pickup',
                    result.nearestStore.id,
                    result.postcode
                  );
                }}
                className="px-5 py-2.5 bg-[#FAF7F2] border border-[#211813] text-[#211813] text-xs font-medium tracking-[0.04em] rounded-sm hover:bg-[#211813] hover:text-[#FAF7F2] transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
              >
                {result.eligibleDelivery ? 'Inquire for Delivery' : 'Select Pickup'}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
