export interface NotificationData {
  id: string;
  profileSrc?: string;
  profileAlt?: string;
  title: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  href?: string;
}

export const notifications: NotificationData[] = [
  {
    id: '1',
    profileSrc: '/avatars/officer-santos.jpg',
    profileAlt: 'Officer Santos',
    title: 'Report Update',
    content: 'Your report #2026-0342 has been reviewed. Click to see the status.',
    timestamp: '10 minutes ago',
    isRead: false,
    href: '/inbox/1',
  },
  {
    id: '2',
    profileSrc: '/avatars/dr-reyes.jpg',
    profileAlt: 'Dr. Reyes',
    title: 'Appointment Reminder',
    content: 'You have an appointment scheduled for tomorrow at 2:00 PM with Dr. Antonio Reyes.',
    timestamp: '1 hour ago',
    isRead: false,
    href: '/inbox/2',
  },
  {
    id: '3',
    profileSrc: '/avatars/mrs-ramos.jpg',
    profileAlt: 'Elena Ramos',
    title: 'Workshop Invitation',
    content: 'Join our mindfulness workshop this Friday. Limited slots available!',
    timestamp: '3 hours ago',
    isRead: true,
    href: '/feed/5',
  },
  {
    id: '4',
    profileSrc: '/avatars/ms-cruz.jpg',
    profileAlt: 'Linda Cruz',
    title: 'Application Approved',
    content: 'Your DSWD assistance application has been approved. Visit our office to complete paperwork.',
    timestamp: 'Yesterday',
    isRead: false,
    href: '/inbox/3',
  },
  {
    id: '5',
    profileSrc: '/avatars/mr-garcia.jpg',
    profileAlt: 'Carlos Garcia',
    title: 'Safety Inspection',
    content: 'Fire safety inspection scheduled for March 28, 2026. Please ensure someone is available.',
    timestamp: 'Mar 22',
    isRead: true,
    href: '/inbox/4',
  },
  {
    id: '6',
    title: 'System Update',
    content: 'New features have been added to improve your experience. Check them out!',
    timestamp: 'Mar 20',
    isRead: true,
    href: '/settings',
  },
  {
    id: '7',
    profileSrc: '/avatars/officer-dela-cruz.jpg',
    profileAlt: 'Officer Dela Cruz',
    title: 'Traffic Advisory',
    content: 'Road construction on Main Street continues until March 30. Plan your routes accordingly.',
    timestamp: 'Mar 18',
    isRead: true,
    href: '/feed/6',
  },
  {
    id: '8',
    title: 'Weekly Summary',
    content: 'You have 3 new messages and 2 upcoming appointments this week.',
    timestamp: 'Mar 15',
    isRead: true,
    href: '/inbox',
  },
];
