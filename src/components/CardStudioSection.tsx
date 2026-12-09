import { FormEvent, useState } from 'react';
import { Check, Copy, Eye, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { CARD_THEMES } from '../data/defaultWedding';
import { CardPassType, CardThemeId, GuestEntry, WeddingDetails } from '../types/invitation';
import { buildPersonalShareUrl, buildWhatsAppInvitationText } from '../utils/invitationHelpers';

interface CardStudioSectionProps {
  wedding: WeddingDetails;
  onUpdateWedding: (next: WeddingDetails) => void;
  guests: GuestEntry[];
  activeGuestId: string;
  onSelectGuest: (id: string) => void;
  onAddGuest: (guest: Omit<GuestEntry, 'id' | 'referenceCode'>) => void;
  onRemoveGuest: (id: string) => void;
  onResetDefaults: () => void;
}

export function CardStudioSection({
  wedding,
  onUpdateWedding,
  guests,
  activeGuestId,
  onSelectGuest,
  onAddGuest,
  onRemoveGuest,
  onResetDefaults,
}: CardStudioSectionProps) {
  const activeGuest = guests.find((g) => g.id === activeGuestId) ?? guests[0];

  const nextCardNumber = (() => {
    const maxNo = guests.reduce((acc, item) => {
      const parsed = Number.parseInt(item.cardNo, 10);
      return Number.isNaN(parsed) ? acc : Math.max(acc, parsed);
    }, 259);
    return String(maxNo + 1).padStart(4, '0');
  })();

  const [newGuestName, setNewGuestName] = useState('');
  const [newCardNo, setNewCardNo] = useState(nextCardNumber);
  const [newPassType, setNewPassType] = useState<CardPassType>('DOUBLE');
  const [copiedGuestId, setCopiedGuestId] = useState<string | null>(null);

  const handleAddGuestSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newGuestName.trim()) return;
    const cardNoClean = newCardNo.trim() || nextCardNumber;
    onAddGuest({
      guestName: newGuestName.trim().toUpperCase(),
      cardNo: cardNoClean,
      passType: newPassType,
    });
    setNewGuestName('');
    const nextNum = Number.parseInt(cardNoClean, 10);
    setNewCardNo(
      Number.isNaN(nextNum) ? nextCardNumber : String(nextNum + 1).padStart(4, '0')
    );
  };

  const handleCopyGuestMessage = async (guest: GuestEntry) => {
    const url = buildPersonalShareUrl(guest) || wedding.referenceUrl;
    const text = buildWhatsAppInvitationText(wedding, guest, url);
    await navigator.clipboard.writeText(text);
    setCopiedGuestId(guest.id);
    window.setTimeout(() => setCopiedGuestId(null), 2000);
  };

  const handleSelectAndScroll = (guestId: string) => {
    onSelectGuest(guestId);
    const cardEl = document.getElementById('kadi-mwaliko');
    if (cardEl) {
      cardEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const contactsRaw = wedding.contacts.join(', ');
  const activeMessagePreview = buildWhatsAppInvitationText(
    wedding,
    activeGuest,
    buildPersonalShareUrl(activeGuest) || wedding.referenceUrl
  );

  return (
    <section
      id="tengeneza-kadi"
      className="no-print py-16 sm:py-20 border-t border-[#E5DEC9]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-[#E5DEC9]">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#9A7434]">
              Studio ya Mwaliko
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
              Hariri Kadi &amp; Tengeneza Kwa Wageni Wengine
            </h2>
            <p className="mt-2 text-sm text-[#57534E] leading-relaxed">
              Badilisha rangi ya kadi, taarifa za harusi, au ongeza orodha ya wageni wako ili
              kupata kadi ya picha na ujumbe wa WhatsApp kwa kila mgeni.
            </p>
          </div>

          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex items-center gap-2 px-4 py-2 border border-[#D6C7A9] bg-white text-xs font-medium text-[#57534E] hover:text-[#1C1917] hover:bg-[#F3EDE2] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Rudisha Kadi ya Awali</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left: Wedding Details & Theme Customizer */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                01. Muonekano na Taarifa za Harusi
              </h3>
              <p className="text-xs text-[#78716C] mt-1">
                Mabadiliko yoyote hapa yanaonekana moja kwa moja kwenye kadi hapo juu.
              </p>
            </div>

            {/* Theme Switcher */}
            <div>
              <span className="block text-xs font-medium uppercase tracking-wider text-[#57534E] mb-2">
                Chagua Rangi ya Kadi
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {(Object.keys(CARD_THEMES) as CardThemeId[]).map((themeId) => {
                  const t = CARD_THEMES[themeId];
                  const isActive = wedding.theme === themeId;
                  return (
                    <button
                      key={themeId}
                      type="button"
                      onClick={() => onUpdateWedding({ ...wedding, theme: themeId })}
                      className={`p-3 text-left border transition-all cursor-pointer ${
                        isActive
                          ? 'border-[#1B3B2B] bg-white ring-1 ring-[#1B3B2B]'
                          : 'border-[#D6C7A9] bg-white/70 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="w-4 h-4 border border-black/15 shrink-0"
                          style={{ backgroundColor: t.cardBg }}
                        />
                        <span
                          className="w-4 h-4 shrink-0"
                          style={{ backgroundColor: t.accentText }}
                        />
                      </div>
                      <p className="mt-2 text-xs font-semibold text-[#1C1917] whitespace-nowrap truncate">
                        {t.label}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Family Announcement Inputs */}
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="edit-family-host"
                  className="block text-xs font-medium uppercase tracking-wider text-[#57534E] mb-1.5"
                >
                  Familia / Waandaaji wa Mwaliko
                </label>
                <input
                  id="edit-family-host"
                  type="text"
                  value={wedding.familyHost}
                  onChange={(e) =>
                    onUpdateWedding({ ...wedding, familyHost: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-[#D6C7A9] text-sm text-[#1C1917] focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="edit-intro-line"
                    className="block text-xs font-medium uppercase tracking-wider text-[#57534E] mb-1.5"
                  >
                    Utangulizi wa Mwaliko
                  </label>
                  <input
                    id="edit-intro-line"
                    type="text"
                    value={wedding.invitationIntro}
                    onChange={(e) =>
                      onUpdateWedding({ ...wedding, invitationIntro: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D6C7A9] text-sm text-[#1C1917] focus:outline-none focus:border-[#1B3B2B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="edit-promise-line"
                    className="block text-xs font-medium uppercase tracking-wider text-[#57534E] mb-1.5"
                  >
                    Kauli Chini ya Jina
                  </label>
                  <input
                    id="edit-promise-line"
                    type="text"
                    value={wedding.ceremonyPromiseLine}
                    onChange={(e) =>
                      onUpdateWedding({ ...wedding, ceremonyPromiseLine: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D6C7A9] text-sm text-[#1C1917] focus:outline-none focus:border-[#1B3B2B]"
                  />
                </div>
              </div>
            </div>

            {/* Couple Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="edit-groom"
                  className="block text-xs font-medium uppercase tracking-wider text-[#57534E] mb-1.5"
                >
                  Bwana Harusi
                </label>
                <input
                  id="edit-groom"
                  type="text"
                  value={wedding.groomName}
                  onChange={(e) =>
                    onUpdateWedding({ ...wedding, groomName: e.target.value.toUpperCase() })
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-[#D6C7A9] text-sm text-[#1C1917] focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-bride"
                  className="block text-xs font-medium uppercase tracking-wider text-[#57534E] mb-1.5"
                >
                  Bibi Harusi (Hiari)
                </label>
                <input
                  id="edit-bride"
                  type="text"
                  value={wedding.brideName}
                  placeholder="Andika jina la bibi harusi..."
                  onChange={(e) =>
                    onUpdateWedding({ ...wedding, brideName: e.target.value.toUpperCase() })
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-[#D6C7A9] text-sm text-[#1C1917] focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>
            </div>

            {/* Date Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="edit-date-display"
                  className="block text-xs font-medium uppercase tracking-wider text-[#57534E] mb-1.5"
                >
                  Tarehe (Kiswahili Kwenye Kadi)
                </label>
                <input
                  id="edit-date-display"
                  type="text"
                  value={wedding.displayDateSw}
                  onChange={(e) =>
                    onUpdateWedding({ ...wedding, displayDateSw: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-[#D6C7A9] text-sm text-[#1C1917] focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-date-iso"
                  className="block text-xs font-medium uppercase tracking-wider text-[#57534E] mb-1.5"
                >
                  Tarehe ya Kalenda (Countdown)
                </label>
                <input
                  id="edit-date-iso"
                  type="date"
                  value={wedding.eventDateISO}
                  onChange={(e) =>
                    onUpdateWedding({ ...wedding, eventDateISO: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-[#D6C7A9] text-sm text-[#1C1917] font-mono tabular-nums focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>
            </div>

            {/* Church Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="edit-church"
                  className="block text-xs font-medium uppercase tracking-wider text-[#57534E] mb-1.5"
                >
                  Kanisa
                </label>
                <input
                  id="edit-church"
                  type="text"
                  value={wedding.churchName}
                  onChange={(e) =>
                    onUpdateWedding({
                      ...wedding,
                      churchName: e.target.value,
                      churchMapQuery: e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-[#D6C7A9] text-sm text-[#1C1917] focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-church-time"
                  className="block text-xs font-medium uppercase tracking-wider text-[#57534E] mb-1.5"
                >
                  Saa ya Ibada
                </label>
                <input
                  id="edit-church-time"
                  type="text"
                  value={wedding.churchTimeSw}
                  onChange={(e) =>
                    onUpdateWedding({ ...wedding, churchTimeSw: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-[#D6C7A9] text-sm text-[#1C1917] focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>
            </div>

            {/* Reception Hall Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="edit-hall"
                  className="block text-xs font-medium uppercase tracking-wider text-[#57534E] mb-1.5"
                >
                  Ukumbi wa Sherehe
                </label>
                <input
                  id="edit-hall"
                  type="text"
                  value={wedding.hallName}
                  onChange={(e) =>
                    onUpdateWedding({
                      ...wedding,
                      hallName: e.target.value,
                      hallMapQuery: e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-[#D6C7A9] text-sm text-[#1C1917] focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-hall-time"
                  className="block text-xs font-medium uppercase tracking-wider text-[#57534E] mb-1.5"
                >
                  Saa ya Tafrija
                </label>
                <input
                  id="edit-hall-time"
                  type="text"
                  value={wedding.hallTimeSw}
                  onChange={(e) =>
                    onUpdateWedding({ ...wedding, hallTimeSw: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-[#D6C7A9] text-sm text-[#1C1917] focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>
            </div>

            {/* Contacts & Dress code */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="edit-contacts"
                  className="block text-xs font-medium uppercase tracking-wider text-[#57534E] mb-1.5"
                >
                  Namba za Mawasiliano
                </label>
                <input
                  id="edit-contacts"
                  type="text"
                  value={contactsRaw}
                  onChange={(e) =>
                    onUpdateWedding({
                      ...wedding,
                      contacts: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder="255765624247, 255758025177"
                  className="w-full px-3.5 py-2.5 bg-white border border-[#D6C7A9] text-sm font-mono text-[#1C1917] focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-dress"
                  className="block text-xs font-medium uppercase tracking-wider text-[#57534E] mb-1.5"
                >
                  Maelezo ya Mavazi / Ziada
                </label>
                <input
                  id="edit-dress"
                  type="text"
                  value={wedding.dressCode}
                  onChange={(e) =>
                    onUpdateWedding({ ...wedding, dressCode: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-[#D6C7A9] text-sm text-[#1C1917] focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>
            </div>
          </div>

          {/* Right: Batch Guest List & WhatsApp Text Preview */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                02. Orodha ya Wageni &amp; Kadi Zao
              </h3>
              <p className="text-xs text-[#78716C] mt-1">
                Ongeza wageni hapa chini ili kutengeneza kadi zenye majina na namba zao za kipekee.
              </p>
            </div>

            {/* Add New Guest Form */}
            <form
              onSubmit={handleAddGuestSubmit}
              className="p-4 border border-[#D6C7A9] bg-white space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-6">
                  <label
                    htmlFor="new-guest-name"
                    className="block text-[11px] font-medium uppercase tracking-wider text-[#57534E] mb-1"
                  >
                    Jina la Mgeni
                  </label>
                  <input
                    id="new-guest-name"
                    type="text"
                    required
                    value={newGuestName}
                    onChange={(e) => setNewGuestName(e.target.value)}
                    placeholder="Mfano: NEEMA KWEKA"
                    className="w-full px-3 py-2 border border-[#D6C7A9] text-sm text-[#1C1917] focus:outline-none focus:border-[#1B3B2B]"
                  />
                </div>

                <div className="sm:col-span-3">
                  <label
                    htmlFor="new-card-no"
                    className="block text-[11px] font-medium uppercase tracking-wider text-[#57534E] mb-1"
                  >
                    Kadi No.
                  </label>
                  <input
                    id="new-card-no"
                    type="text"
                    value={newCardNo}
                    onChange={(e) => setNewCardNo(e.target.value)}
                    className="w-full px-3 py-2 border border-[#D6C7A9] text-sm font-mono tabular-nums text-[#1C1917] focus:outline-none focus:border-[#1B3B2B]"
                  />
                </div>

                <div className="sm:col-span-3">
                  <label
                    htmlFor="new-pass-type"
                    className="block text-[11px] font-medium uppercase tracking-wider text-[#57534E] mb-1"
                  >
                    Aina
                  </label>
                  <select
                    id="new-pass-type"
                    value={newPassType}
                    onChange={(e) => setNewPassType(e.target.value as CardPassType)}
                    className="w-full px-2.5 py-2 border border-[#D6C7A9] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#1B3B2B]"
                  >
                    <option value="DOUBLE">DOUBLE</option>
                    <option value="SINGLE">SINGLE</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full min-h-10 px-4 py-2 bg-[#1B3B2B] text-[#FBF8F3] text-xs font-medium inline-flex items-center justify-center gap-2 hover:bg-[#142C20] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>Ongeza Mgeni &amp; Tengeneza Kadi</span>
              </button>
            </form>

            {/* Guest List */}
            <div className="border border-[#D6C7A9] bg-white divide-y divide-[#E5DEC9]">
              {guests.map((item) => {
                const isSelected = item.id === activeGuest.id;
                return (
                  <div
                    key={item.id}
                    className={`p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                      isSelected ? 'bg-[#F5EFE4]' : 'bg-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-sm text-[#1C1917] truncate">
                        {item.guestName}
                      </p>
                      <p className="text-xs font-mono tabular-nums text-[#78716C] mt-0.5">
                        Kadi No: {item.cardNo} · {item.passType} · Ref: {item.referenceCode}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleSelectAndScroll(item.id)}
                        className={`px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1.5 border transition-colors cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#1B3B2B] text-[#FBF8F3] border-[#1B3B2B]'
                            : 'bg-white text-[#1C1917] border-[#D6C7A9] hover:bg-[#F3EDE2]'
                        }`}
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{isSelected ? 'Inaonekana' : 'Ona Kadi'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopyGuestMessage(item)}
                        className="px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1.5 border border-[#D6C7A9] bg-white text-[#1C1917] hover:bg-[#F3EDE2] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {copiedGuestId === item.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#1B3B2B]" />
                            <span>Imenakiliwa</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#57534E]" />
                            <span>WhatsApp</span>
                          </>
                        )}
                      </button>

                      {guests.length > 1 && (
                        <button
                          type="button"
                          aria-label={`Futa ${item.guestName}`}
                          onClick={() => onRemoveGuest(item.id)}
                          className="p-1.5 text-[#78716C] hover:text-red-700 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Live WhatsApp Text Preview */}
            <div className="border border-[#E5DEC9] bg-[#F5EFE4]/70 p-4">
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E5DEC9]">
                <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#57534E]">
                  Muonekano wa Ujumbe wa WhatsApp ({activeGuest.guestName})
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyGuestMessage(activeGuest)}
                  className="text-xs font-medium text-[#1B3B2B] hover:underline cursor-pointer whitespace-nowrap"
                >
                  {copiedGuestId === activeGuest.id ? 'Umenakiliwa' : 'Nakili Ujumbe'}
                </button>
              </div>
              <pre className="mt-3 whitespace-pre-wrap font-sans text-xs sm:text-[13px] text-[#44403C] leading-relaxed">
                {activeMessagePreview}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
