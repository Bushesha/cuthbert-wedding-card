import { CardThemeId, GuestEntry, RsvpWish, WeddingDetails } from '../types/invitation';

export const DEFAULT_WEDDING_DETAILS: WeddingDetails = {
  familyHost: 'Familia ya Bwana David Mponeja na Prof. Magreth Bushesha',
  invitationIntro: 'tunayo furaha kuwajulisha kwamba kijana wetu',
  groomName: 'CUTHBERT DAVID MPONEJA',
  brideName: 'MARY SIMON NKWABI',
  ceremonyPromiseLine: 'wanatarajia kufunga ndoa takatifu',
  eventDateISO: '2026-12-26',
  displayDateSw: 'Jumamosi, tarehe 26/12/2026',
  churchName: 'Kanisa la Bikira Maria Mtakatifu - Mbopo',
  churchTimeSw: 'Saa 12:00',
  churchTime24: '12:00',
  churchMapQuery: 'Kanisa la Bikira Maria Mtakatifu Mbopo Dar es Salaam',
  hallName: 'JC Hall Mbezi Beach, Dar es Salaam',
  hallTimeSw: 'Saa 19:00',
  hallTime24: '19:00',
  hallMapQuery: 'JC Hall Mbezi Beach Dar es Salaam',
  contacts: ['255767785534', '255764713032'],
  closingNote: 'Karibu sana.',
  referenceUrl: 'https://ais-pre-y3u374aesjubdc3jqa4uqn-782507250480.europe-west2.run.app',
  dressCode: 'Rangi ya Sherehe: Gold & Orange',
  theme: 'gold-orange',
};

export const DEFAULT_GUESTS: GuestEntry[] = [
  {
    id: 'guest-0001',
    guestName: 'MGENI MWALIKWA',
    cardNo: '0001',
    passType: 'DOUBLE',
    referenceCode: 'CM261201',
  },
];

export const INITIAL_WISHES: RsvpWish[] = [
  {
    id: 'wish-1',
    guestName: 'FAMILIA YA DAVID MPONEJA',
    cardNo: '0001',
    attending: 'yes-double',
    message:
      'Tunamshukuru Mungu kwa hatua hii njema ya Cuthbert na Mary. Karibuni tusherehekee pamoja.',
    submittedAt: '2026-12-09',
  },
];

export interface CardThemeTokens {
  id: CardThemeId;
  label: string;
  description: string;
  cardBg: string;
  cardText: string;
  mutedText: string;
  accentText: string;
  frameBorder: string;
  innerBorder: string;
  divider: string;
  qrFg: string;
  qrBg: string;
  isDark: boolean;
}

export const CARD_THEMES: Record<CardThemeId, CardThemeTokens> = {
  'gold-orange': {
    id: 'gold-orange',
    label: 'Gold & Orange',
    description: 'Dhahabu ya kifahari na machungwa ya joto kwenye karatasi ya pembe',
    cardBg: '#FFFCF7',
    cardText: '#1F1610',
    mutedText: '#665445',
    accentText: '#9A3412',
    frameBorder: '#C99A3B',
    innerBorder: '#E9D39F',
    divider: '#EAD8B3',
    qrFg: '#1F1610',
    qrBg: '#FFFFFF',
    isDark: false,
  },
  'ivory-forest': {
    id: 'ivory-forest',
    label: 'Pembe & Kijani',
    description: 'Karatasi nyeupe ya kifahari na kijani cha mzeituni',
    cardBg: '#FFFFFF',
    cardText: '#1C1917',
    mutedText: '#57534E',
    accentText: '#1B3B2B',
    frameBorder: '#D6C7A9',
    innerBorder: '#E8DFCE',
    divider: '#E6DEC8',
    qrFg: '#1B3B2B',
    qrBg: '#FFFFFF',
    isDark: false,
  },
  'champagne-midnight': {
    id: 'champagne-midnight',
    label: 'Usiku & Dhahabu',
    description: 'Giza tulivu la kifahari na maandishi ya dhahabu',
    cardBg: '#161B18',
    cardText: '#F6F1E7',
    mutedText: '#B8B2A6',
    accentText: '#D7B46A',
    frameBorder: '#4A4231',
    innerBorder: '#342E22',
    divider: '#2E3430',
    qrFg: '#161B18',
    qrBg: '#F6F1E7',
    isDark: true,
  },
  'alabaster-burgundy': {
    id: 'alabaster-burgundy',
    label: 'Shampeni & Divai',
    description: 'Karatasi ya joto na rangi nzito ya divai',
    cardBg: '#FDFBF7',
    cardText: '#23181A',
    mutedText: '#6B585B',
    accentText: '#6E1E2B',
    frameBorder: '#D8C2C5',
    innerBorder: '#EADADD',
    divider: '#E6D6D8',
    qrFg: '#6E1E2B',
    qrBg: '#FDFBF7',
    isDark: false,
  },
};
