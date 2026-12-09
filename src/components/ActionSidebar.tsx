import { useEffect, useState } from 'react';
import {
  CalendarPlus,
  Check,
  Copy,
  Download,
  Link2,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
} from 'lucide-react';
import { GuestEntry, WeddingDetails } from '../types/invitation';
import {
  buildGoogleMapsUrl,
  buildPersonalShareUrl,
  buildWhatsAppInvitationText,
  downloadWeddingIcs,
  formatCoupleLabel,
  formatPhoneDisplay,
  formatPhoneLink,
  getPublicBaseUrl,
} from '../utils/invitationHelpers';

interface ActionSidebarProps {
  wedding: WeddingDetails;
  guest: GuestEntry;
  onDownloadPng: () => Promise<void>;
  isDownloading: boolean;
  onOpenStudio: () => void;
}

interface CountdownState {
  isPast: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeCountdown(dateISO: string, time24: string): CountdownState {
  const target = new Date(`${dateISO}T${time24 || '12:00'}:00`);
  const diff = target.getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { isPast: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { isPast: false, days, hours, minutes, seconds };
}

export function ActionSidebar({
  wedding,
  guest,
  onDownloadPng,
  isDownloading,
  onOpenStudio,
}: ActionSidebarProps) {
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    computeCountdown(wedding.eventDateISO, wedding.churchTime24)
  );
  const [copiedAction, setCopiedAction] = useState<'whatsapp' | 'link' | 'general' | null>(null);

  useEffect(() => {
    setCountdown(computeCountdown(wedding.eventDateISO, wedding.churchTime24));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(wedding.eventDateISO, wedding.churchTime24));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [wedding.eventDateISO, wedding.churchTime24]);

  const personalShareUrl = buildPersonalShareUrl(guest);
  const publicBaseUrl = getPublicBaseUrl();
  const whatsappInviteText = buildWhatsAppInvitationText(
    wedding,
    guest,
    personalShareUrl
  );

  const handleCopyWhatsApp = async () => {
    await navigator.clipboard.writeText(whatsappInviteText);
    setCopiedAction('whatsapp');
    window.setTimeout(() => setCopiedAction(null), 2200);
  };

  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(personalShareUrl);
    setCopiedAction('link');
    window.setTimeout(() => setCopiedAction(null), 2200);
  };

  const handleCopyGeneralLink = async () => {
    await navigator.clipboard.writeText(publicBaseUrl);
    setCopiedAction('general');
    window.setTimeout(() => setCopiedAction(null), 2200);
  };

  const coupleLabel = formatCoupleLabel(wedding);
  const whatsappDirectText = encodeURIComponent(
    `Habari! Ninaomba maelezo zaidi kuhusu harusi ya ${coupleLabel} (Kadi No: ${guest.cardNo} - ${guest.guestName}).`
  );

  return (
    <aside className="no-print space-y-8">
      {/* Countdown or Wedding Date Summary */}
      <section className="pb-7 border-b border-[#E5DEC9]">
        <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#78716C]">
          Tarehe ya Harusi
        </p>
        <p className="mt-1.5 font-serif text-2xl text-[#1C1917] font-medium tabular-nums">
          {wedding.displayDateSw}
        </p>

        {countdown.isPast ? (
          <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
            Sherehe ya ndoa ya {coupleLabel}. Unaweza kubadilisha tarehe kwenye sehemu ya{' '}
            <button
              type="button"
              onClick={onOpenStudio}
              className="underline underline-offset-4 text-[#1B3B2B] font-medium hover:text-[#142C20] cursor-pointer"
            >
              Hariri Kadi
            </button>{' '}
            kuweka harusi mpya.
          </p>
        ) : (
          <div className="mt-4 grid grid-cols-4 gap-3 pt-1">
            {[
              { label: 'Siku', value: countdown.days },
              { label: 'Saa', value: countdown.hours },
              { label: 'Dakika', value: countdown.minutes },
              { label: 'Sekunde', value: countdown.seconds },
            ].map((item) => (
              <div key={item.label} className="border border-[#E5DEC9] bg-white px-2.5 py-3 text-center">
                <div className="font-mono text-xl font-medium text-[#1B3B2B] tabular-nums">
                  {String(item.value).padStart(2, '0')}
                </div>
                <div className="mt-1 text-[11px] uppercase tracking-wider text-[#78716C]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Card Export & Sharing Actions */}
      <section className="pb-7 border-b border-[#E5DEC9] space-y-3">
        <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#78716C]">
          Hifadhi &amp; Tuma Kadi
        </p>

        <a
          href={`https://wa.me/?text=${encodeURIComponent(whatsappInviteText)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-11 px-5 py-3 bg-[#1B3B2B] text-[#FBF8F3] text-sm font-medium flex items-center justify-center gap-2.5 hover:bg-[#142C20] transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>Tuma Mwaliko kwa WhatsApp</span>
        </a>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onDownloadPng}
            disabled={isDownloading}
            className="min-h-11 px-4 py-2.5 border border-[#D6C7A9] bg-white text-[#1C1917] text-xs sm:text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#F3EDE2] transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
          >
            <Download className="w-4 h-4 shrink-0 text-[#57534E]" />
            <span>{isDownloading ? 'Inapakua...' : 'Pakua PNG'}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-11 px-4 py-2.5 border border-[#D6C7A9] bg-white text-[#1C1917] text-xs sm:text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#F3EDE2] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-4 h-4 shrink-0 text-[#57534E]" />
            <span>Chapisha / PDF</span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleCopyLink}
          className="w-full min-h-11 px-4 py-2.5 border border-[#D6C7A9] bg-white text-[#1C1917] text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#F3EDE2] transition-colors cursor-pointer whitespace-nowrap"
        >
          {copiedAction === 'link' ? (
            <>
              <Check className="w-4 h-4 shrink-0 text-[#1B3B2B]" />
              <span>Linki ya {guest.guestName} Imenakiliwa</span>
            </>
          ) : (
            <>
              <Link2 className="w-4 h-4 shrink-0 text-[#57534E]" />
              <span>Nakili Linki ya Mgeni Huyu</span>
            </>
          )}
        </button>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleCopyGeneralLink}
            className="min-h-10 px-3 py-2 border border-[#E5DEC9] bg-transparent text-[#57534E] text-xs font-medium flex items-center justify-center gap-1.5 hover:text-[#1C1917] hover:bg-[#F3EDE2]/60 transition-colors cursor-pointer whitespace-nowrap"
          >
            {copiedAction === 'general' ? (
              <>
                <Check className="w-3.5 h-3.5 shrink-0 text-[#1B3B2B]" />
                <span>Linki Imenakiliwa</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 shrink-0" />
                <span>Nakili Linki Kuu</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => downloadWeddingIcs(wedding, guest)}
            className="min-h-10 px-3 py-2 border border-[#E5DEC9] bg-transparent text-[#57534E] text-xs font-medium flex items-center justify-center gap-1.5 hover:text-[#1C1917] hover:bg-[#F3EDE2]/60 transition-colors cursor-pointer whitespace-nowrap"
          >
            <CalendarPlus className="w-3.5 h-3.5 shrink-0" />
            <span>Kalenda (.ics)</span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleCopyWhatsApp}
          className="w-full min-h-10 px-4 py-2 border border-[#E5DEC9] bg-transparent text-[#57534E] text-xs font-medium flex items-center justify-center gap-2 hover:text-[#1C1917] hover:bg-[#F3EDE2]/60 transition-colors cursor-pointer whitespace-nowrap"
        >
          {copiedAction === 'whatsapp' ? (
            <>
              <Check className="w-3.5 h-3.5 shrink-0 text-[#1B3B2B]" />
              <span>Ujumbe wa WhatsApp Umenakiliwa</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 shrink-0" />
              <span>Nakili Ujumbe Kamili wa WhatsApp</span>
            </>
          )}
        </button>
      </section>

      {/* Direct Venue Map & Contacts */}
      <section className="space-y-4">
        <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#78716C]">
          Location &amp; Mawasiliano
        </p>

        <div className="space-y-2">
          <a
            href={buildGoogleMapsUrl(wedding.hallMapQuery)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between py-2.5 px-3.5 border border-[#E5DEC9] bg-white hover:bg-[#F3EDE2] transition-colors text-sm"
          >
            <span className="font-medium text-[#1C1917] truncate">
              Location: {wedding.hallName}
            </span>
            <MapPin className="w-4 h-4 shrink-0 text-[#9A7434] ml-2" />
          </a>

          <a
            href={buildGoogleMapsUrl(wedding.churchMapQuery)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between py-2.5 px-3.5 border border-[#E5DEC9] bg-white hover:bg-[#F3EDE2] transition-colors text-sm"
          >
            <span className="font-medium text-[#1C1917] truncate">
              Location: {wedding.churchName}
            </span>
            <MapPin className="w-4 h-4 shrink-0 text-[#9A7434] ml-2" />
          </a>
        </div>

        <div className="pt-2 space-y-2.5">
          {wedding.contacts.map((phone) => {
            const digits = phone.replace(/\D/g, '');
            return (
              <div
                key={phone}
                className="flex items-center justify-between gap-2 text-sm py-1.5 border-b border-[#E5DEC9]/70"
              >
                <span className="font-mono tabular-nums text-[#1C1917]">
                  {formatPhoneDisplay(phone)}
                </span>
                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href={`tel:${formatPhoneLink(phone)}`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#57534E] hover:text-[#1B3B2B] whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Piga</span>
                  </a>
                  <a
                    href={`https://wa.me/${digits}?text=${whatsappDirectText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#1B3B2B] hover:underline whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </aside>
  );
}
