import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin } from 'lucide-react';
import { WeddingDetails } from '../types/invitation';
import { buildGoogleMapsUrl } from '../utils/invitationHelpers';

interface VenueSectionProps {
  wedding: WeddingDetails;
}

const HALL_IMAGE_PATH = '/src/assets/images/wedding_hall_atmosphere_1796809849092.jpg';

export function VenueSection({ wedding }: VenueSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [copiedVenue, setCopiedVenue] = useState<'church' | 'hall' | null>(null);

  const handleCopyAddress = async (type: 'church' | 'hall', value: string) => {
    await navigator.clipboard.writeText(value);
    setCopiedVenue(type);
    window.setTimeout(() => setCopiedVenue(null), 2000);
  };

  return (
    <section
      id="ibada-ukumbi"
      className="no-print py-16 sm:py-20 border-t border-[#E5DEC9]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#9A7434]">
            Ratiba &amp; Ramani ya Matukio
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
            Ibada ya Ndoa na Tafrija ya Jioni
          </h2>
          <p className="mt-3 text-[15px] text-[#57534E] leading-relaxed">
            Tunashukuru sana kwa uwepo wako katika siku hii muhimu. Hapo chini ni maelekezo ya
            kanisani na ukumbi wa sherehe pamoja na muda wa ratiba.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Atmospheric Photograph */}
          <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[360px] border border-[#E5DEC9] bg-[#EBE4D6] overflow-hidden">
            {!imgFailed ? (
              <img
                src={HALL_IMAGE_PATH}
                alt={`Mandhari ya ukumbi wa ${wedding.hallName}`}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EFE8DA] to-[#DFD5C3]">
                <MapPin className="w-8 h-8 text-[#9A7434] mb-3" />
                <p className="font-serif text-2xl text-[#1C1917]">{wedding.hallName}</p>
                <p className="text-sm text-[#57534E] mt-1">{wedding.hallTimeSw}</p>
              </div>
            )}

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-5 sm:p-6">
              <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#E6DEC8]">
                Ukumbi wa Sherehe
              </p>
              <p className="mt-1 font-serif text-2xl text-white">
                {wedding.hallName} · {wedding.hallTimeSw}
              </p>
            </div>
          </div>

          {/* Right Structured Venue Details */}
          <div className="lg:col-span-6 flex flex-col justify-between divide-y divide-[#E5DEC9] border-t border-b border-[#E5DEC9]">
            {/* Church Row */}
            <div className="py-6 space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs font-mono uppercase tracking-[0.15em] text-[#1B3B2B]">
                  01. Ibada ya Kanisani
                </span>
                <span className="text-sm font-mono tabular-nums text-[#57534E]">
                  {wedding.displayDateSw} · {wedding.churchTimeSw}
                </span>
              </div>

              <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                {wedding.churchName}
              </h3>

              <p className="text-sm text-[#57534E] leading-relaxed">
                Wageni wanaombwa kufika mapema kabla ya {wedding.churchTimeSw} kwa ajili ya
                mapokezi kabla ya ibada rasmi ya ndoa takatifu kuanza.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={buildGoogleMapsUrl(wedding.churchMapQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#1B3B2B] text-[#FBF8F3] text-xs font-medium hover:bg-[#142C20] transition-colors whitespace-nowrap"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Fungua Ramani ya Kanisa</span>
                  <ExternalLink className="w-3 h-3 opacity-80" />
                </a>

                <button
                  type="button"
                  onClick={() => handleCopyAddress('church', wedding.churchName)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#D6C7A9] bg-white text-xs font-medium text-[#1C1917] hover:bg-[#F3EDE2] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedVenue === 'church' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1B3B2B]" />
                      <span>Jina Limenakiliwa</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#57534E]" />
                      <span>Nakili Jina</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Reception Row */}
            <div className="py-6 space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs font-mono uppercase tracking-[0.15em] text-[#9A7434]">
                  02. Tafrija &amp; Ukumbi
                </span>
                <span className="text-sm font-mono tabular-nums text-[#57534E]">
                  {wedding.displayDateSw} · {wedding.hallTimeSw}
                </span>
              </div>

              <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                {wedding.hallName}
              </h3>

              <p className="text-sm text-[#57534E] leading-relaxed">
                Tafadhali fika na kadi yako au namba ya QR ({wedding.dressCode}). Chakula cha jioni,
                muziki, na pongezi kwa maharusi vitafuata ukumbini.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={buildGoogleMapsUrl(wedding.hallMapQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#1B3B2B] text-[#FBF8F3] text-xs font-medium hover:bg-[#142C20] transition-colors whitespace-nowrap"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Location ya Ukumbi</span>
                  <ExternalLink className="w-3 h-3 opacity-80" />
                </a>

                <button
                  type="button"
                  onClick={() => handleCopyAddress('hall', wedding.hallName)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#D6C7A9] bg-white text-xs font-medium text-[#1C1917] hover:bg-[#F3EDE2] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedVenue === 'hall' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1B3B2B]" />
                      <span>Jina Limenakiliwa</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#57534E]" />
                      <span>Nakili Jina</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
