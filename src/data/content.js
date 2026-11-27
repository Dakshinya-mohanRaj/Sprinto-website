export const liveSite = 'https://sprinto-spr-student.vercel.app/order';

export const sampleDocuments = [
  {
    id: 'notes',
    name: 'Sprinto Semester Notes',
    file: '/samples/sprinto-notes-sample.pdf',
    size: '1.7 KB',
    pages: 3,
    detail: 'Three pages of notes-style content for a quick campus print.',
  },
  {
    id: 'assignment',
    name: 'Sprinto Assignment Draft',
    file: '/samples/sprinto-assignment-sample.pdf',
    size: '1.2 KB',
    pages: 2,
    detail: 'A short assignment sample with a double-sided print preference.',
  },
];

export const demoPricing = {
  single: 8,
  double: 12,
  landscape: 2,
};

export const shopOrders = [
  {
    id: 'SP-DEMO-1042',
    reference: 'Student reference ST-01',
    document: 'Sprinto Semester Notes',
    copies: 2,
    sides: 'Single-sided',
    orientation: 'Portrait',
    amount: 16,
    placed: 'Incoming · 09:10',
  },
  {
    id: 'SP-DEMO-1043',
    reference: 'Student reference ST-02',
    document: 'Sprinto Assignment Draft',
    copies: 1,
    sides: 'Double-sided',
    orientation: 'Landscape',
    amount: 14,
    placed: 'Incoming · 09:24',
  },
  {
    id: 'SP-DEMO-1044',
    reference: 'Student reference ST-03',
    document: 'Sprinto Semester Notes',
    copies: 3,
    sides: 'Double-sided',
    orientation: 'Portrait',
    amount: 36,
    placed: 'Incoming · 09:41',
  },
];
