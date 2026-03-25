export interface InboxMessage {
  id: string;
  profileSrc: string;
  profileAlt: string;
  name: string;
  department: string;
  agency?: string;
  messagePreview: string;
  timestamp: string;
  isRead: boolean;
  href?: string;
}

export interface ConversationMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderType: 'user' | 'agent';
  content: string;
  timestamp: string;
}

export const inboxMessages: InboxMessage[] = [
  {
    id: '1',
    profileSrc: '/avatars/officer-santos.jpg',
    profileAlt: 'Officer Santos',
    name: 'Officer Maria Santos',
    department: 'Police Department',
    agency: 'NCRP',
    messagePreview: 'Your report #2026-0342 has been received and is under review.',
    timestamp: '10:30 AM',
    isRead: false,
    href: '/inbox/1',
  },
  {
    id: '2',
    profileSrc: '/avatars/dr-reyes.jpg',
    profileAlt: 'Dr. Reyes',
    name: 'Dr. Antonio Reyes',
    department: 'Emergency Response',
    agency: 'City Hospital',
    messagePreview: 'Your appointment has been scheduled for March 25, 2026 at 2:00 PM.',
    timestamp: '9:15 AM',
    isRead: false,
    href: '/inbox/2',
  },
  {
    id: '3',
    profileSrc: '/avatars/ms-cruz.jpg',
    profileAlt: 'Ms. Cruz',
    name: 'Linda Cruz',
    department: 'Social Services',
    agency: 'DSWD',
    messagePreview: 'Your assistance application has been approved. Please visit our office.',
    timestamp: 'Yesterday',
    isRead: true,
    href: '/inbox/3',
  },
  {
    id: '4',
    profileSrc: '/avatars/mr-garcia.jpg',
    profileAlt: 'Mr. Garcia',
    name: 'Carlos Garcia',
    department: 'Fire Department',
    agency: 'BFP',
    messagePreview: 'Fire safety inspection scheduled for your building next week.',
    timestamp: 'Mar 22',
    isRead: true,
    href: '/inbox/4',
  },
  {
    id: '5',
    profileSrc: '/avatars/mrs-ramos.jpg',
    profileAlt: 'Mrs. Ramos',
    name: 'Elena Ramos',
    department: 'Mental Health Services',
    agency: 'DOH',
    messagePreview: 'Thank you for attending our wellness seminar. Here are additional resources.',
    timestamp: 'Mar 20',
    isRead: true,
    href: '/inbox/5',
  },
  {
    id: '6',
    profileSrc: '/avatars/officer-dela-cruz.jpg',
    profileAlt: 'Officer Dela Cruz',
    name: 'Officer Juan Dela Cruz',
    department: 'Traffic Division',
    agency: 'NCRP',
    messagePreview: 'Your vehicle registration inquiry has been processed successfully.',
    timestamp: 'Mar 18',
    isRead: true,
    href: '/inbox/6',
  },
];

// Conversation messages for each inbox item
export const conversationMessages: Record<string, ConversationMessage[]> = {
  '1': [
    {
      id: '1-1',
      senderId: 'user',
      senderName: 'You',
      senderType: 'user',
      content: 'I would like to file a report regarding a stolen vehicle.',
      timestamp: '10:15 AM',
    },
    {
      id: '1-2',
      senderId: '1',
      senderName: 'Officer Maria Santos',
      senderType: 'agent',
      content: 'Thank you for contacting us. Can you provide the vehicle details and location of the incident?',
      timestamp: '10:18 AM',
    },
    {
      id: '1-3',
      senderId: 'user',
      senderName: 'You',
      senderType: 'user',
      content: '2019 Toyota Vios, white. It was parked near SM Mall of Asia last night around 11 PM.',
      timestamp: '10:22 AM',
    },
    {
      id: '1-4',
      senderId: '1',
      senderName: 'Officer Maria Santos',
      senderType: 'agent',
      content: 'Your report #2026-0342 has been received and is under review. We will contact you within 24-48 hours for further updates.',
      timestamp: '10:30 AM',
    },
  ],
  '2': [
    {
      id: '2-1',
      senderId: 'user',
      senderName: 'You',
      senderType: 'user',
      content: 'I need to schedule a check-up appointment.',
      timestamp: '9:00 AM',
    },
    {
      id: '2-2',
      senderId: '2',
      senderName: 'Dr. Antonio Reyes',
      senderType: 'agent',
      content: 'Good day! I can help you with that. What type of check-up do you need?',
      timestamp: '9:05 AM',
    },
    {
      id: '2-3',
      senderId: 'user',
      senderName: 'You',
      senderType: 'user',
      content: 'General physical examination and blood work.',
      timestamp: '9:10 AM',
    },
    {
      id: '2-4',
      senderId: '2',
      senderName: 'Dr. Antonio Reyes',
      senderType: 'agent',
      content: 'Your appointment has been scheduled for March 25, 2026 at 2:00 PM. Please bring your ID and insurance card.',
      timestamp: '9:15 AM',
    },
  ],
  '3': [
    {
      id: '3-1',
      senderId: 'user',
      senderName: 'You',
      senderType: 'user',
      content: 'I submitted my financial assistance application last week.',
      timestamp: 'Mar 20',
    },
    {
      id: '3-2',
      senderId: '3',
      senderName: 'Linda Cruz',
      senderType: 'agent',
      content: 'Thank you for your patience. I have reviewed your application and I have good news!',
      timestamp: 'Yesterday',
    },
    {
      id: '3-3',
      senderId: '3',
      senderName: 'Linda Cruz',
      senderType: 'agent',
      content: 'Your assistance application has been approved. Please visit our office to complete the paperwork and receive your aid.',
      timestamp: 'Yesterday',
    },
  ],
  '4': [
    {
      id: '4-1',
      senderId: '4',
      senderName: 'Carlos Garcia',
      senderType: 'agent',
      content: 'Good day! This is to inform you that a fire safety inspection is scheduled for your building next week.',
      timestamp: 'Mar 22',
    },
    {
      id: '4-2',
      senderId: 'user',
      senderName: 'You',
      senderType: 'user',
      content: 'Thank you for the notice. What day and time will the inspection be?',
      timestamp: 'Mar 22',
    },
    {
      id: '4-3',
      senderId: '4',
      senderName: 'Carlos Garcia',
      senderType: 'agent',
      content: 'The inspection will be on March 28, 2026 between 9:00 AM and 12:00 PM. Please ensure someone is available to assist.',
      timestamp: 'Mar 22',
    },
  ],
  '5': [
    {
      id: '5-1',
      senderId: '5',
      senderName: 'Elena Ramos',
      senderType: 'agent',
      content: 'Thank you for attending our wellness seminar yesterday!',
      timestamp: 'Mar 20',
    },
    {
      id: '5-2',
      senderId: '5',
      senderName: 'Elena Ramos',
      senderType: 'agent',
      content: 'As promised, here are additional resources for mental health support. Feel free to reach out if you need someone to talk to.',
      timestamp: 'Mar 20',
    },
    {
      id: '5-3',
      senderId: 'user',
      senderName: 'You',
      senderType: 'user',
      content: 'Thank you so much! The seminar was very helpful.',
      timestamp: 'Mar 20',
    },
  ],
  '6': [
    {
      id: '6-1',
      senderId: 'user',
      senderName: 'You',
      senderType: 'user',
      content: 'I have a question about my vehicle registration renewal.',
      timestamp: 'Mar 18',
    },
    {
      id: '6-2',
      senderId: '6',
      senderName: 'Officer Juan Dela Cruz',
      senderType: 'agent',
      content: 'Hello! I can help you with that. What would you like to know?',
      timestamp: 'Mar 18',
    },
    {
      id: '6-3',
      senderId: 'user',
      senderName: 'You',
      senderType: 'user',
      content: 'Can I renew my registration online or do I need to visit the office?',
      timestamp: 'Mar 18',
    },
    {
      id: '6-4',
      senderId: '6',
      senderName: 'Officer Juan Dela Cruz',
      senderType: 'agent',
      content: 'Good news! You can renew online through our portal. Your inquiry has been processed and you should receive an email with instructions shortly.',
      timestamp: 'Mar 18',
    },
  ],
};
