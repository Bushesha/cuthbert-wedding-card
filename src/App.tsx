import { useEffect, useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { Download } from 'lucide-react';
import { ActionSidebar } from './components/ActionSidebar';
import { CardStudioSection } from './components/CardStudioSection';
import { RsvpSection } from './components/RsvpSection';
import { VenueSection } from './components/VenueSection';
import { WeddingCard } from './components/WeddingCard';
import {
  DEFAULT_GUESTS,
  DEFAULT_WEDDING_DETAILS,
  INITIAL_WISHES,
} from './data/defaultWedding';
import { CardPassType, GuestEntry, RsvpWish, WeddingDetails } from './types/invitation';
import { formatCoupleLabel } from './utils/invitationHelpers';

const STORAGE_KEYS = {
  wedding: 'kadi_harusi_wedding_v8',
  guests: 'kadi_harusi_guests_v8',
  wishes: 'kadi_harusi_wishes_v8',
};

function loadInitialWedding(): WeddingDetails {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.wedding);
    if (saved) {
      return { ...DEFAULT_WEDDING_DETAILS, ...JSON.parse(saved) };
    }
  } catch {
    // ignore storage read error
  }
  return DEFAULT_WEDDING_DETAILS;
}

function loadInitialGuests(): { guests: GuestEntry[]; activeId: string } {
  let baseGuests = DEFAULT_GUESTS;
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.guests);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        baseGuests = parsed;
      }
    }
  } catch {
    // ignore storage read error
  }

  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const paramName = params.get('mgeni')?.trim();
    const paramCard = params.get('kadi')?.trim();
    const paramType = params.get('aina')?.trim().toUpperCase();

    if (paramName) {
      const upperName = paramName.toUpperCase();
      const cardNo = paramCard || '0259';
      const passType: CardPassType = paramType === 'SINGLE' ? 'SINGLE' : 'DOUBLE';
      const existing = baseGuests.find(
        (g) => g.guestName === upperName && g.cardNo === cardNo
      );
      if (existing) {
        return { guests: baseGuests, activeId: existing.id };
      }
      const queryGuest: GuestEntry = {
        id: `guest-url-${Date.now()}`,
        guestName: upperName,
        cardNo,
        passType,
        referenceCode: `A21F${cardNo}`,
      };
      return { guests: [queryGuest, ...baseGuests], activeId: queryGuest.id };
    }
  }

  return { guests: baseGuests, activeId: baseGuests[0].id };
}

function loadInitialWishes(): RsvpWish[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.wishes);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage read error
  }
  return INITIAL_WISHES;
}

export default function App() {
  const [wedding, setWedding] = useState<WeddingDetails>(loadInitialWedding);
  const [{ guests, activeId }, setGuestState] = useState(loadInitialGuests);
  const [wishes, setWishes] = useState<RsvpWish[]>(loadInitialWishes);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadFeedback, setDownloadFeedback] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const activeGuest = guests.find((g) => g.id === activeId) ?? guests[0];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wedding, JSON.stringify(wedding));
    } catch {
      // ignore storage write error
    }
  }, [wedding]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.guests, JSON.stringify(guests));
    } catch {
      // ignore storage write error
    }
  }, [guests]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishes, JSON.stringify(wishes));
    } catch {
      // ignore storage write error
    }
  }, [wishes]);

  const handleDownloadPng = async () => {
    if (!cardRef.current || isDownloading) return;
    setIsDownloading(true);
    setDownloadFeedback(null);
    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2.5,
      });
      const link = document.createElement('a');
      const slugGuest = activeGuest.guestName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      link.download = `kadi-${activeGuest.cardNo}-${slugGuest}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloadFeedback('Picha ya kadi imepakuliwa kikamilifu.');
    } catch {
      setDownloadFeedback('Imeshindwa kupakua picha moja kwa moja; tafadhali tumia Chapisha / PDF.');
    } finally {
      setIsDownloading(false);
      window.setTimeout(() => setDownloadFeedback(null), 3500);
    }
  };

  const handleAddGuest = (newGuestData: Omit<GuestEntry, 'id' | 'referenceCode'>) => {
    const cleanCard = newGuestData.cardNo.replace(/[^a-zA-Z0-9]/g, '') || '0260';
    const created: GuestEntry = {
      id: `guest-${Date.now()}`,
      guestName: newGuestData.guestName,
      cardNo: newGuestData.cardNo,
      passType: newGuestData.passType,
      referenceCode: `A21F${cleanCard}`,
    };
    setGuestState((prev) => ({
      guests: [...prev.guests, created],
      activeId: created.id,
    }));
  };

  const handleRemoveGuest = (id: string) => {
    setGuestState((prev) => {
      if (prev.guests.length <= 1) return prev;
      const filtered = prev.guests.filter((g) => g.id !== id);
      const nextActive = prev.activeId === id ? filtered[0].id : prev.activeId;
      return { guests: filtered, activeId: nextActive };
    });
  };

  const handleAddWish = (wish: RsvpWish) => {
    setWishes((prev) => [wish, ...prev]);
  };

  const handleResetDefaults = () => {
    setWedding(DEFAULT_WEDDING_DETAILS);
    setGuestState({ guests: DEFAULT_GUESTS, activeId: DEFAULT_GUESTS[0].id });
  };

  const scrollToStudio = () => {
    const el = document.getElementById('tengeneza-kadi');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toTitle = (s: string) =>
    s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

  const firstNames = wedding.brideName.trim()
    ? `${toTitle(wedding.groomName.split(' ')[0])} & ${toTitle(wedding.brideName.split(' ')[0])}`
    : toTitle(wedding.groomName);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF8F3] text-[#1C1917]">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="no-print sticky top-0 z-30 bg-[#FBF8F3]/95 backdrop-blur-sm border-b border-[#E5DEC9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#kadi-mwaliko"
            className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0"
          >
            {firstNames}
          </a>

          <nav
            aria-label="Urambazaji Mkuu"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
          >
            <a
              href="#kadi-mwaliko"
              className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0"
            >
              Kadi ya Mwaliko
            </a>
            <a
              href="#ibada-ukumbi"
              className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0"
            >
              Ibada &amp; Ukumbi
            </a>
            <a
              href="#thibitisha"
              className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0"
            >
              Thibitisha
            </a>
            <a
              href="#tengeneza-kadi"
              className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0"
            >
              Tengeneza Kadi
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={isDownloading}
              className="px-4 py-2 bg-[#1B3B2B] text-[#FBF8F3] text-xs font-medium inline-flex items-center gap-2 hover:bg-[#142C20] transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>Pakua Kadi</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Invitation Presentation */}
        <section id="kadi-mwaliko" className="py-10 sm:py-14 lg:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Dominant Anchor: Physical-Feel Digital Card */}
              <div className="lg:col-span-7">
                <WeddingCard ref={cardRef} wedding={wedding} guest={activeGuest} />

                {downloadFeedback && (
                  <p
                    role="status"
                    className="no-print mt-3 text-center text-xs font-medium text-[#1B3B2B]"
                  >
                    {downloadFeedback}
                  </p>
                )}
              </div>

              {/* Right Column: Actions, Countdown, Locations & Contacts */}
              <div className="lg:col-span-5">
                <ActionSidebar
                  wedding={wedding}
                  guest={activeGuest}
                  onDownloadPng={handleDownloadPng}
                  isDownloading={isDownloading}
                  onOpenStudio={scrollToStudio}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Church & Reception Venue Showcase */}
        <VenueSection wedding={wedding} />

        {/* Interactive RSVP & Guestbook */}
        <RsvpSection
          wedding={wedding}
          guest={activeGuest}
          wishes={wishes}
          onAddWish={handleAddWish}
        />

        {/* Card Customizer & Batch Guest Generator */}
        <CardStudioSection
          wedding={wedding}
          onUpdateWedding={setWedding}
          guests={guests}
          activeGuestId={activeGuest.id}
          onSelectGuest={(id) => setGuestState((prev) => ({ ...prev, activeId: id }))}
          onAddGuest={handleAddGuest}
          onRemoveGuest={handleRemoveGuest}
          onResetDefaults={handleResetDefaults}
        />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="no-print border-t border-[#E5DEC9] py-8 bg-[#F5EFE4]/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#78716C]">
          <p className="font-serif text-base text-[#1C1917]">
            {formatCoupleLabel(wedding)}
          </p>
          <p className="tabular-nums">
            {wedding.displayDateSw} · {wedding.churchName} &amp; {wedding.hallName}
          </p>
        </div>
      </footer>
    </div>
  );
}
