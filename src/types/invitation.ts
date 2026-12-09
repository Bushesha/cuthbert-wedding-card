export type CardPassType = 'DOUBLE' | 'SINGLE';

export type CardThemeId = 'gold-orange' | 'ivory-forest' | 'champagne-midnight' | 'alabaster-burgundy';

export interface WeddingDetails {
  familyHost: string;
  invitationIntro: string;
  groomName: string;
  brideName: string;
  ceremonyPromiseLine: string;
  eventDateISO: string; // e.g. '2026-12-26'
  displayDateSw: string; // e.g. 'Jumamosi, tarehe 26/12/2026'
  churchName: string;
  churchTimeSw: string; // e.g. 'Saa 12:00'
  churchTime24: string; // e.g. '12:00'
  churchMapQuery: string;
  hallName: string;
  hallTimeSw: string; // e.g. 'Saa 19:00'
  hallTime24: string; // e.g. '19:00'
  hallMapQuery: string;
  contacts: string[];
  closingNote: string;
  referenceUrl: string;
  dressCode: string;
  theme: CardThemeId;
}

export interface GuestEntry {
  id: string;
  guestName: string;
  cardNo: string;
  passType: CardPassType;
  referenceCode: string;
}

export interface RsvpWish {
  id: string;
  guestName: string;
  cardNo: string;
  attending: 'yes-double' | 'yes-single' | 'no';
  message: string;
  submittedAt: string;
}
