import { FormEvent, useEffect, useState } from 'react';
import { Check, Send } from 'lucide-react';
import { GuestEntry, RsvpWish, WeddingDetails } from '../types/invitation';
import { formatCoupleLabel } from '../utils/invitationHelpers';

interface RsvpSectionProps {
  wedding: WeddingDetails;
  guest: GuestEntry;
  wishes: RsvpWish[];
  onAddWish: (wish: RsvpWish) => void;
}

const ATTENDANCE_LABELS: Record<RsvpWish['attending'], string> = {
  'yes-double': 'Tutakuwepo (Wawili · Double)',
  'yes-single': 'Nitakuwepo (Mmoja · Single)',
  no: 'Samahani, Sitoweza Kufika',
};

export function RsvpSection({
  wedding,
  guest,
  wishes,
  onAddWish,
}: RsvpSectionProps) {
  const [guestName, setGuestName] = useState(guest.guestName);
  const [attending, setAttending] = useState<RsvpWish['attending']>(
    guest.passType === 'DOUBLE' ? 'yes-double' : 'yes-single'
  );
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setGuestName(guest.guestName);
    setAttending(guest.passType === 'DOUBLE' ? 'yes-double' : 'yes-single');
  }, [guest.id, guest.guestName, guest.passType]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;

    const coupleLabel = formatCoupleLabel(wedding);
    const newWish: RsvpWish = {
      id: `wish-${Date.now()}`,
      guestName: guestName.trim().toUpperCase(),
      cardNo: guest.cardNo,
      attending,
      message: message.trim() || `Hongereni sana ${coupleLabel}!`,
      submittedAt: new Date().toISOString().slice(0, 10),
    };

    onAddWish(newWish);
    setMessage('');
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <section
      id="thibitisha"
      className="no-print py-16 sm:py-20 border-t border-[#E5DEC9] bg-[#F5EFE4]/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Form */}
          <div className="lg:col-span-5">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#9A7434]">
              Thibitisha Kuhudhuria (RSVP)
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
              Thibitisha Nafasi Yako &amp; Acha Pongezi
            </h2>
            <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
              Tafadhali tujulishe uwepo wako mapema ili tusaidie maandalizi mazuri ya meza kwa
              ajili yako ({guest.cardNo} · {guest.passType}).
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="rsvp-name"
                  className="block text-xs font-medium uppercase tracking-wider text-[#57534E] mb-1.5"
                >
                  Jina Kamili la Mgeni
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#D6C7A9] text-sm text-[#1C1917] focus:outline-none focus:border-[#1B3B2B]"
                  placeholder="Mfano: DAVID MPONEJA"
                />
              </div>

              <div>
                <span className="block text-xs font-medium uppercase tracking-wider text-[#57534E] mb-1.5">
                  Uhakika wa Kuhudhuria
                </span>
                <div className="grid grid-cols-1 gap-2">
                  {(['yes-double', 'yes-single', 'no'] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setAttending(option)}
                      className={`px-3.5 py-2.5 text-left text-sm border transition-colors cursor-pointer ${
                        attending === option
                          ? 'bg-[#1B3B2B] text-[#FBF8F3] border-[#1B3B2B]'
                          : 'bg-white text-[#1C1917] border-[#D6C7A9] hover:bg-[#F3EDE2]'
                      }`}
                    >
                      {ATTENDANCE_LABELS[option]}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="rsvp-message"
                  className="block text-xs font-medium uppercase tracking-wider text-[#57534E] mb-1.5"
                >
                  Salamu za Pongezi kwa Maharusi
                </label>
                <textarea
                  id="rsvp-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#D6C7A9] text-sm text-[#1C1917] focus:outline-none focus:border-[#1B3B2B]"
                  placeholder="Andika neno la baraka na pongezi kwa James & Gloria..."
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-11 px-5 py-3 bg-[#1B3B2B] text-[#FBF8F3] text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-[#142C20] transition-colors cursor-pointer whitespace-nowrap"
              >
                {submitted ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Asante! Uthibitisho Wako Umehifadhiwa</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Tuma Uthibitisho</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Wishes Guestbook */}
          <div className="lg:col-span-7 lg:pl-6">
            <div className="flex items-baseline justify-between pb-3 border-b border-[#D6C7A9]">
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                Daftari la Pongezi ({wishes.length})
              </h3>
              <span className="text-xs font-mono text-[#78716C]">Salamu za Wageni</span>
            </div>

            <div className="divide-y divide-[#E5DEC9]">
              {wishes.map((wish) => (
                <article key={wish.id} className="py-5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="font-semibold text-[#1C1917]">{wish.guestName}</span>
                      <span aria-hidden="true" className="text-[#9A7434]">·</span>
                      <span className="font-mono text-xs text-[#78716C] tabular-nums">
                        Kadi {wish.cardNo}
                      </span>
                    </div>
                    <span className="text-xs text-[#1B3B2B] font-medium">
                      {ATTENDANCE_LABELS[wish.attending]}
                    </span>
                  </div>
                  <p className="font-serif italic text-lg text-[#44403C] leading-relaxed">
                    &ldquo;{wish.message}&rdquo;
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
