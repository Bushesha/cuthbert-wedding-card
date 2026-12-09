import { GuestEntry, WeddingDetails } from '../types/invitation';

export function formatPhoneDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('255') && digits.length === 12) {
    return `+255 ${digits.slice(3, 6)} ${digits.slice(6, 9)} ${digits.slice(9, 12)}`;
  }
  return raw.trim();
}

export function formatPhoneLink(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  return digits.startsWith('255') ? `+${digits}` : raw.trim();
}

export function formatCoupleLabel(wedding: WeddingDetails): string {
  return wedding.brideName.trim()
    ? `${wedding.groomName} na ${wedding.brideName}`
    : wedding.groomName;
}

export function buildWhatsAppInvitationText(
  wedding: WeddingDetails,
  guest: GuestEntry,
  shareLink?: string
): string {
  const contactsBlock = wedding.contacts.map((c) => c.trim()).filter(Boolean).join(', \n');
  const linkToUse = shareLink || wedding.referenceUrl;
  const coupleOrGroom = formatCoupleLabel(wedding);

  return `Habari ${guest.guestName},

${wedding.familyHost} ${wedding.invitationIntro} ${coupleOrGroom} ${wedding.ceremonyPromiseLine} tarehe ${wedding.displayDateSw}.

Ibada ya Kanisani:
Kanisa: ${wedding.churchName}
${wedding.displayDateSw} ${wedding.churchTimeSw}

Tafrija & Ukumbi:
Ukumbi: ${wedding.hallName}
${wedding.displayDateSw} ${wedding.hallTimeSw}

Kadi No: ${guest.cardNo} - ${guest.passType}.
${wedding.dressCode ? `${wedding.dressCode}\n` : ''}
${contactsBlock ? `Mawasiliano:\n${contactsBlock}\n\n` : ''}${wedding.closingNote}
Kwa maelezo zaidi na Location ya Ukumbi bonyeza:
${linkToUse}`;
}

export function getPublicBaseUrl(): string {
  if (typeof window === 'undefined') {
    return 'https://ais-pre-y3u374aesjubdc3jqa4uqn-782507250480.europe-west2.run.app';
  }
  const origin = window.location.origin.replace('://ais-dev-', '://ais-pre-');
  return `${origin}${window.location.pathname}`;
}

export function buildPersonalShareUrl(guest: GuestEntry): string {
  const base = getPublicBaseUrl();
  const url = new URL(base);
  url.searchParams.set('mgeni', guest.guestName);
  url.searchParams.set('kadi', guest.cardNo);
  url.searchParams.set('aina', guest.passType);
  return url.toString();
}

export function buildGoogleMapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function downloadWeddingIcs(wedding: WeddingDetails, guest: GuestEntry): void {
  const dateCompact = wedding.eventDateISO.replace(/-/g, '');
  const churchStart = `${dateCompact}T${wedding.churchTime24.replace(':', '')}00`;
  const churchEndHour = String(
    Math.min(23, Number(wedding.churchTime24.split(':')[0] || 12) + 2)
  ).padStart(2, '0');
  const churchEnd = `${dateCompact}T${churchEndHour}${wedding.churchTime24.split(':')[1] || '00'}00`;

  const hallStart = `${dateCompact}T${wedding.hallTime24.replace(':', '')}00`;
  const hallEndHour = String(
    Math.min(23, Number(wedding.hallTime24.split(':')[0] || 19) + 4)
  ).padStart(2, '0');
  const hallEnd = `${dateCompact}T${hallEndHour}${wedding.hallTime24.split(':')[1] || '00'}00`;

  const coupleOrGroom = formatCoupleLabel(wedding);

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Kadi ya Harusi//SW',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:church-${guest.cardNo}-${dateCompact}@kadiyaharusi`,
    `DTSTART:${churchStart}`,
    `DTEND:${churchEnd}`,
    `SUMMARY:Ibada ya Ndoa — ${coupleOrGroom}`,
    `LOCATION:${wedding.churchName}`,
    `DESCRIPTION:${wedding.familyHost}. Mgeni: ${guest.guestName} (Kadi No: ${guest.cardNo} - ${guest.passType})`,
    'END:VEVENT',
    'BEGIN:VEVENT',
    `UID:reception-${guest.cardNo}-${dateCompact}@kadiyaharusi`,
    `DTSTART:${hallStart}`,
    `DTEND:${hallEnd}`,
    `SUMMARY:Tafrija ya Harusi — ${coupleOrGroom}`,
    `LOCATION:${wedding.hallName}`,
    `DESCRIPTION:Mgeni: ${guest.guestName} (Kadi No: ${guest.cardNo} - ${guest.passType}).`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Harusi-${wedding.groomName.split(' ')[0]}-${guest.cardNo}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
