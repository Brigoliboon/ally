export interface CallHistory {
  id: string;
  callerName: string;
  agency: string;
  duration: string;
  timestamp: string;
  profileSrc: string;
  contactNumber: string;
  email?: string;
  website?: string;
}

export const callHistory: CallHistory[] = [
  {
    id: '1',
    callerName: 'DOH Mental Health Crisis Hotline',
    agency: 'Mental Health',
    duration: '5:32',
    timestamp: 'Mar 24, 2026 10:30 AM',
    profileSrc: '/logos/doh.png',
    contactNumber: '1553',
  },
  {
    id: '2',
    callerName: 'National Emergency Hotline',
    agency: 'Women and Children',
    duration: '12:45',
    timestamp: 'Mar 23, 2026 3:15 PM',
    profileSrc: '/logos/pnp.png',
    contactNumber: '911',
  },
  {
    id: '3',
    callerName: 'DSWD Financial Assistance',
    agency: 'DSWD',
    duration: '8:20',
    timestamp: 'Mar 22, 2026 9:00 AM',
    profileSrc: '/logos/dswd.png',
    contactNumber: '(02) 8931-8101',
    email: 'inquiry@dswd.gov.ph',
    website: 'https://dswd.gov.ph',
  },
  {
    id: '4',
    callerName: 'PNP-ACG (Anti-Cybercrime Group)',
    agency: 'Cyber Crime',
    duration: '15:10',
    timestamp: 'Mar 21, 2026 2:45 PM',
    profileSrc: '/logos/pnp-acg.png',
    contactNumber: '(02) 8414-1560',
  },
  {
    id: '5',
    callerName: 'Public Attorney\'s Office',
    agency: 'Legal Concerns',
    duration: '20:05',
    timestamp: 'Mar 20, 2026 11:20 AM',
    profileSrc: '/logos/pao.png',
    contactNumber: '(02) 8929-8301',
    website: 'https://pao.gov.ph',
  },
  {
    id: '6',
    callerName: 'Makabata Helpline',
    agency: 'Women and Children',
    duration: '4:15',
    timestamp: 'Mar 19, 2026 4:30 PM',
    profileSrc: '/logos/makabata.png',
    contactNumber: '1383',
  },
  {
    id: '7',
    callerName: 'National Privacy Commission',
    agency: 'Cyber Crime',
    duration: '7:50',
    timestamp: 'Mar 18, 2026 1:00 PM',
    profileSrc: '/logos/npc.png',
    contactNumber: '(02) 8234-2228',
    email: 'info@privacy.gov.ph',
    website: 'https://privacy.gov.ph',
  },
  {
    id: '8',
    callerName: 'Commission on Human Rights',
    agency: 'Legal Concerns',
    duration: '18:30',
    timestamp: 'Mar 17, 2026 10:00 AM',
    profileSrc: '/logos/chr.png',
    contactNumber: '(02) 8294-8724',
    website: 'https://chr.gov.ph',
  },
];
