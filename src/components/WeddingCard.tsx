import { forwardRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { CARD_THEMES } from '../data/defaultWedding';
import { GuestEntry, WeddingDetails } from '../types/invitation';
import { formatCoupleLabel, formatPhoneDisplay } from '../utils/invitationHelpers';

interface WeddingCardProps {
  wedding: WeddingDetails;
  guest: GuestEntry;
}

const CREST_IMAGE_PATH = '/src/assets/images/wedding_floral_crest_1796809849128.jpg';

function BotanicalSvgCrest({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 120 88"
      className="h-20 w-28 mx-auto"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M60 76C42 71 26 57 22 36C28 40 34 45 38 52M60 76C78 71 94 57 98 36C92 40 86 45 82 52"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M60 72V22M60 22C54 14 44 16 44 26C44 35 55 40 60 46M60 22C66 14 76 16 76 26C76 35 65 40 60 46"
        stroke={color}
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="60" cy="28" r="2.2" fill={color} />
      <path
        d="M33 61C27 56 23 48 24 41M87 61C93 56 97 48 96 41"
        stroke={color}
        strokeWidth="1"
        strokeLinecap="round"
        strokeDasharray="2 3"
      />
    </svg>
  );
}

export const WeddingCard = forwardRef<HTMLDivElement, WeddingCardProps>(
  function WeddingCard({ wedding, guest }, ref) {
    const theme = CARD_THEMES[wedding.theme];
    const [imgFailed, setImgFailed] = useState(false);

    const qrPayload = JSON.stringify({
      event: formatCoupleLabel(wedding),
      kadi: guest.cardNo,
      aina: guest.passType,
      mgeni: guest.guestName,
      ref: guest.referenceCode,
    });

    const hasBride = Boolean(wedding.brideName.trim());

    return (
      <article
        ref={ref}
        id="invitation-card"
        aria-label={`Kadi ya mwaliko kwa ${guest.guestName}`}
        className="print-only-card w-full max-w-[640px] mx-auto transition-colors duration-200"
        style={{
          backgroundColor: theme.cardBg,
          color: theme.cardText,
          border: `1px solid ${theme.frameBorder}`,
          boxShadow: theme.isDark
            ? '0 22px 48px -24px rgba(0, 0, 0, 0.55)'
            : '0 20px 44px -26px rgba(28, 25, 23, 0.16)',
        }}
      >
        <div className="p-4 sm:p-6">
          <div
            className="px-5 py-7 sm:px-10 sm:py-10"
            style={{ border: `1px solid ${theme.innerBorder}` }}
          >
            {/* Top unboxed card metadata */}
            <div
              className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs font-mono tracking-[0.16em] uppercase tabular-nums"
              style={{ color: theme.mutedText }}
            >
              <span>Mwaliko Rasmi</span>
              <span aria-hidden="true">·</span>
              <span>Kadi No. {guest.cardNo}</span>
              <span aria-hidden="true">·</span>
              <span style={{ color: theme.accentText }} className="font-medium">
                {guest.passType}
              </span>
            </div>

            {/* Botanical crest */}
            <div className="my-5 flex justify-center">
              {theme.isDark || imgFailed ? (
                <BotanicalSvgCrest color={theme.accentText} />
              ) : (
                <div className="h-24 w-24 overflow-hidden flex items-center justify-center">
                  <img
                    src={CREST_IMAGE_PATH}
                    alt="Alama ya maua ya mwaliko wa harusi"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-28 w-28 object-contain mix-blend-multiply select-none"
                  />
                </div>
              )}
            </div>

            {/* Family Host & Guest Salutation */}
            <div className="text-center space-y-2.5">
              <p
                className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.14em]"
                style={{ color: theme.mutedText }}
              >
                Mgeni: <span style={{ color: theme.accentText }}>{guest.guestName}</span>
              </p>

              {wedding.familyHost.trim() && (
                <p
                  className="font-serif text-lg sm:text-xl font-medium leading-snug max-w-lg mx-auto"
                  style={{ color: theme.cardText }}
                >
                  {wedding.familyHost}
                </p>
              )}

              {wedding.invitationIntro.trim() && (
                <p
                  className="text-sm sm:text-[15px] leading-relaxed max-w-md mx-auto"
                  style={{ color: theme.mutedText }}
                >
                  {wedding.invitationIntro}
                </p>
              )}
            </div>

            {/* Groom / Couple Display Lockup */}
            <div className="my-6 sm:my-7 text-center">
              <h1
                className="font-serif text-[clamp(1.85rem,3.8vw,2.75rem)] font-semibold tracking-[0.04em] leading-[1.12]"
                style={{ color: theme.accentText }}
              >
                {wedding.groomName}
              </h1>

              {hasBride && (
                <>
                  <div
                    className="my-1.5 font-serif italic text-2xl sm:text-3xl"
                    style={{ color: theme.accentText }}
                  >
                    na
                  </div>
                  <h1
                    className="font-serif text-[clamp(1.85rem,3.8vw,2.75rem)] font-semibold tracking-[0.04em] leading-[1.12]"
                    style={{ color: theme.accentText }}
                  >
                    {wedding.brideName}
                  </h1>
                </>
              )}

              {wedding.ceremonyPromiseLine.trim() && (
                <p
                  className="mt-3 text-sm sm:text-[15px] leading-relaxed"
                  style={{ color: theme.mutedText }}
                >
                  {wedding.ceremonyPromiseLine}
                </p>
              )}
            </div>

            {/* Editorial Hairline Divider */}
            <div
              className="w-24 mx-auto my-5"
              style={{ borderTop: `1px solid ${theme.frameBorder}` }}
            />

            {/* Date Line */}
            <p
              className="text-center font-serif text-lg sm:text-xl italic mb-6 tabular-nums"
              style={{ color: theme.cardText }}
            >
              {wedding.displayDateSw}
            </p>

            {/* Two-Column Ceremony & Reception Block */}
            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6"
              style={{
                borderTop: `1px solid ${theme.divider}`,
                borderBottom: `1px solid ${theme.divider}`,
              }}
            >
              <div className="text-center sm:text-left space-y-1.5">
                <p
                  className="text-[11px] font-mono uppercase tracking-[0.16em]"
                  style={{ color: theme.accentText }}
                >
                  Ibada ya Kanisani
                </p>
                <p
                  className="font-serif text-xl font-semibold leading-snug"
                  style={{ color: theme.cardText }}
                >
                  {wedding.churchName}
                </p>
                <p
                  className="text-sm font-mono tabular-nums"
                  style={{ color: theme.mutedText }}
                >
                  {wedding.churchTimeSw}
                </p>
              </div>

              <div
                className="text-center sm:text-left space-y-1.5 pt-5 sm:pt-0 sm:pl-6 border-t sm:border-t-0 sm:border-l"
                style={{
                  borderColor: theme.divider,
                }}
              >
                <p
                  className="text-[11px] font-mono uppercase tracking-[0.16em]"
                  style={{ color: theme.accentText }}
                >
                  Tafrija &amp; Ukumbi
                </p>
                <p
                  className="font-serif text-xl font-semibold leading-snug"
                  style={{ color: theme.cardText }}
                >
                  {wedding.hallName}
                </p>
                <p
                  className="text-sm font-mono tabular-nums"
                  style={{ color: theme.mutedText }}
                >
                  {wedding.hallTimeSw}
                </p>
              </div>
            </div>

            {/* Dress code note if provided */}
            {wedding.dressCode.trim() && (
              <p
                className="text-center text-xs tracking-wide mt-5"
                style={{ color: theme.mutedText }}
              >
                {wedding.dressCode}
              </p>
            )}

            {/* Card Footer: Contacts + Verification QR */}
            <div className="mt-7 pt-6 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="text-center sm:text-left space-y-2">
                {wedding.contacts.length > 0 && (
                  <div>
                    <p
                      className="text-[11px] font-mono uppercase tracking-[0.15em]"
                      style={{ color: theme.mutedText }}
                    >
                      Mawasiliano
                    </p>
                    <p
                      className="mt-1 text-sm font-mono tabular-nums space-x-2"
                      style={{ color: theme.cardText }}
                    >
                      {wedding.contacts.map((phone, idx) => (
                        <span key={`${phone}-${idx}`}>
                          {formatPhoneDisplay(phone)}
                          {idx < wedding.contacts.length - 1 ? ' · ' : ''}
                        </span>
                      ))}
                    </p>
                  </div>
                )}

                <p
                  className="font-serif italic text-lg"
                  style={{ color: theme.accentText }}
                >
                  {wedding.closingNote}
                </p>

                <p
                  className="text-[11px] font-mono tracking-wider tabular-nums"
                  style={{ color: theme.mutedText }}
                >
                  Ref: {guest.referenceCode} ·{' '}
                  {guest.passType === 'DOUBLE' ? 'Wageni Wawili (2)' : 'Mgeni Mmoja (1)'}
                </p>
              </div>

              <div className="flex flex-col items-center shrink-0">
                <div
                  className="p-2.5 bg-white"
                  style={{ border: `1px solid ${theme.frameBorder}` }}
                >
                  <QRCodeSVG
                    value={qrPayload}
                    size={84}
                    level="M"
                    fgColor="#1C1917"
                    bgColor="#FFFFFF"
                  />
                </div>
                <span
                  className="mt-1.5 text-[10px] font-mono uppercase tracking-[0.14em]"
                  style={{ color: theme.mutedText }}
                >
                  Skani Mlangoni
                </span>
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  }
);
