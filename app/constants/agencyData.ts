export interface Agency {
  id: string;
  name: string;
  logo: string;
  contactNumbers: string[];
  email?: string;
  website?: string;
  facebook?: string;
  description: string;
  available24_7?: boolean;
}

export interface AgencyCategory {
  id: string;
  name: string;
  agencies: Agency[];
}

export const agencyCategories: AgencyCategory[] = [
  {
    id: 'mental-health',
    name: 'Mental Health',
    agencies: [
      { 
        id: 'mh-1', 
        name: 'DOH Mental Health Crisis Hotline',
        logo: '/logos/doh.png',
        contactNumbers: ['1553', '0917-899-USAP (8727)'],
        description: '24/7 toll-free mental health crisis hotline providing counseling and support.',
        available24_7: true,
      },
      { 
        id: 'mh-2', 
        name: 'National 24/7 Crisis Hotlines',
        logo: '/logos/doh.png',
        contactNumbers: ['0966-351-4518', '0917-899-8727 (USAP)', '0919-057-1553'],
        description: 'Mobile crisis hotlines for mental health support and counseling services.',
        available24_7: true,
      },
    ],
  },
  {
    id: 'women-children',
    name: 'Women and Children',
    agencies: [
      { 
        id: 'wc-1', 
        name: 'National Emergency Hotline',
        logo: '/logos/pnp.png',
        contactNumbers: ['911', '0920-907-1717'],
        facebook: 'https://facebook.com/pnpwcpc.alengpulis',
        description: '24/7 emergency response for women and children in crisis situations.',
        available24_7: true,
      },
      { 
        id: 'wc-2', 
        name: 'DSWD Intervention Against Trafficking',
        logo: '/logos/dswd.png',
        contactNumbers: [],
        email: 'iad@dswd.gov.ph',
        description: 'Provides intervention and support for trafficking victims and their families.',
      },
      { 
        id: 'wc-3', 
        name: 'Makabata Helpline (Child Protection)',
        logo: '/logos/makabata.png',
        contactNumbers: ['1383'],
        description: '24/7 helpline for child abuse, bullying, exploitation, and related concerns.',
        available24_7: true,
      },
    ],
  },
  {
    id: 'dswd',
    name: 'DSWD',
    agencies: [
      { 
        id: 'dswd-1', 
        name: 'Department of Social Welfare and Development',
        logo: '/logos/dswd.png',
        contactNumbers: ['(02) 8931-8101 to 8107', '0917-110-5686 (Globe)', '0917-827-2543 (Globe)', '0919-911-6200 (Smart)'],
        email: 'inquiry@dswd.gov.ph',
        description: 'Provides social welfare services, financial assistance, and community support programs.',
      },
    ],
  },
  {
    id: 'cyber-crime',
    name: 'Cyber Crime',
    agencies: [
      { 
        id: 'cc-1', 
        name: 'PNP-ACG (Anti-Cybercrime Group)',
        logo: '/logos/pnp-acg.png',
        contactNumbers: ['(02) 8414-1560', '0998-598-8116'],
        description: '24/7 hotline for cybercrime reporting and investigation assistance.',
        available24_7: true,
      },
      { 
        id: 'cc-2', 
        name: 'National Privacy Commission',
        logo: '/logos/npc.png',
        contactNumbers: ['(02) 8234-2228'],
        email: 'info@privacy.gov.ph',
        website: 'https://privacy.gov.ph',
        description: 'Handles data privacy concerns and protects personal information rights.',
      },
      { 
        id: 'cc-3', 
        name: 'Online Exploitation / Trafficking Hotline',
        logo: '/logos/ictc.png',
        contactNumbers: ['1343', '(02) 8523-8231 local 3454'],
        description: 'Reports and assists with online exploitation and human trafficking cases.',
        available24_7: true,
      },
    ],
  },
  {
    id: 'legal-concerns',
    name: 'Legal Concerns',
    agencies: [
      { 
        id: 'lc-1', 
        name: 'National Privacy Commission',
        logo: '/logos/npc.png',
        contactNumbers: ['(02) 8234-2228'],
        email: 'info@privacy.gov.ph',
        website: 'https://privacy.gov.ph',
        description: 'Enforces data privacy laws and handles privacy-related complaints.',
      },
      { 
        id: 'lc-2', 
        name: 'Anti-Human Trafficking Hotline',
        logo: '/logos/ictc.png',
        contactNumbers: ['1345'],
        description: '24/7 hotline for reporting human trafficking and exploitation cases.',
        available24_7: true,
      },
      { 
        id: 'lc-3', 
        name: 'Commission on Human Rights',
        logo: '/logos/chr.png',
        website: 'https://chr.gov.ph',
        description: 'Investigates human rights violations and provides assistance to victims.',
      },
    ],
  },
];
