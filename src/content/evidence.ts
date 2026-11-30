import type { EvidenceItem } from './types'

/* ===========================================================================
   EVIDENCE
   ---------------------------------------------------------------------------
   Supporting academic qualifications and credentials.
   =========================================================================== */

export const evidence: EvidenceItem[] = [
  {
    type: 'Thesis',
    title: 'DungeonCrawler – 2D Platform Game',
    year: '2025',
    venue: 'BSc Thesis, Eötvös Loránd University',
    note: 'Independently designed, implemented and tested a 2D platform game in Unity as my Computer Science BSc thesis.',
    links: [
      {
        label: 'Read BSc Thesis (PDF)',
        href: 'https://github.com/FodorAttilaKrisztian/DungeonCrawler/blob/main/FodorAttilaKrisztian_L23J3Q_Szakdolgozat.pdf',
        kind: 'paper',
      },
    ],
  },
  {
    type: 'Certificate',
    title: 'C1 English Language Qualification',
    year: '2021',
    venue: 'Euroexam – State-recognised, one-language examination',
    note: 'Successfully completed the complex C1 examination with an overall result of 82%.',
  },
]