export interface PostData {
  id: string;
  profileSrc: string;
  profileAlt: string;
  userName: string;
  timestamp: string;
  content: string;
  images?: string[];
  likeCount: number;
  commentCount: number;
  isLiked?: boolean;
}

export interface CommentData {
  id: string;
  profileSrc: string;
  profileAlt: string;
  userName: string;
  timestamp: string;
  content: string;
}

export const posts: PostData[] = [
  {
    id: '1',
    profileSrc: '/avatars/silent-echo.jpg',
    profileAlt: 'silent_echo',
    userName: '@silent_echo',
    timestamp: '2 hours ago',
    content: 'I used to think staying quiet meant staying safe.\nBut silence slowly erased me.\nNow I\'m learning that my voice deserves space too, even if it shakes.',
    likeCount: 1200,
    commentCount: 34,
    isLiked: false,
  },
  {
    id: '2',
    profileSrc: '/avatars/midnight-ash.jpg',
    profileAlt: 'midnight_ash',
    userName: '@midnight_ash',
    timestamp: '5 hours ago',
    content: 'Some scars don\'t show, but they change everything.\nHealing isn\'t about forgetting—it\'s about learning how to carry it without letting it carry you.',
    likeCount: 879,
    commentCount: 19,
    isLiked: true,
  },
  {
    id: '3',
    profileSrc: '/avatars/ghostsignal.jpg',
    profileAlt: 'ghostsignal',
    userName: '@ghostsignal',
    timestamp: '1 day ago',
    content: 'To the person who feels invisible:\nYou are not hard to love.\nYou were just surrounded by people who didn\'t know how.',
    likeCount: 2400,
    commentCount: 60,
    isLiked: false,
  },
  {
    id: '4',
    profileSrc: '/avatars/fractured-light.jpg',
    profileAlt: 'fracturedlight',
    userName: '@fracturedlight',
    timestamp: '2 days ago',
    content: 'They told me I was "too sensitive."\nTurns out I was just feeling everything they refused to face.',
    likeCount: 654,
    commentCount: 12,
    isLiked: false,
  },
  {
    id: '5',
    profileSrc: '/avatars/quiet-resistance.jpg',
    profileAlt: 'quiet_resistance',
    userName: '@quiet_resistance',
    timestamp: '3 days ago',
    content: 'I didn\'t speak up for years because I thought no one would believe me.\nToday, I said one sentence.\nThat\'s enough for now.',
    likeCount: 1700,
    commentCount: 48,
    isLiked: true,
  },
  {
    id: '6',
    profileSrc: '/avatars/hollowpages.jpg',
    profileAlt: 'hollowpages',
    userName: '@hollowpages',
    timestamp: '4 days ago',
    content: 'I kept rewriting my story to make others comfortable.\nNow I\'m writing it for myself—and it finally makes sense.',
    likeCount: 932,
    commentCount: 20,
    isLiked: false,
  },
  {
    id: '7',
    profileSrc: '/avatars/unheard-frequency.jpg',
    profileAlt: 'unheard_frequency',
    userName: '@unheard_frequency',
    timestamp: '5 days ago',
    content: 'If you\'ve been through something no one talks about,\njust know: you\'re not alone, even if it feels like it.',
    likeCount: 1100,
    commentCount: 27,
    isLiked: false,
  },
  {
    id: '8',
    profileSrc: '/avatars/broken-but-breathing.jpg',
    profileAlt: 'broken_but_breathing',
    userName: '@broken_but_breathing',
    timestamp: '1 week ago',
    content: 'I spent years pretending everything was fine.\nTruth is, I was just surviving.\nNow I\'m trying to live—even if it\'s messy.',
    images: ['/posts/image.png'],
    likeCount: 2900,
    commentCount: 81,
    isLiked: true,
  },
  {
    id: '9',
    profileSrc: '/avatars/storm-inside.jpg',
    profileAlt: 'storminside',
    userName: '@storminside',
    timestamp: '1 week ago',
    content: 'No one saw the storm because I learned to smile through it.\nBut storms don\'t disappear—they pass.\nAnd I\'m still here.',
    images: ['/posts/image3.jpg'],
    likeCount: 1500,
    commentCount: 36,
    isLiked: false,
  },
  {
    id: '10',
    profileSrc: '/avatars/coded-silence.jpg',
    profileAlt: 'coded_silence',
    userName: '@coded_silence',
    timestamp: '2 weeks ago',
    content: 'They made me feel like speaking up would break everything.\nBut staying silent broke me instead.\nI\'m choosing myself now.',
    images: ['/posts/image2.jpg'],
    likeCount: 3300,
    commentCount: 92,
    isLiked: true,
  },
];

// Comments for each post (2-3 comments per post for demo)
export const postComments: Record<string, CommentData[]> = {
  '1': [
    {
      id: '1-1',
      profileSrc: '/avatars/user1.jpg',
      profileAlt: 'Maya R.',
      userName: 'Maya R.',
      timestamp: '1 hour ago',
      content: 'This hit deep. Thank you for sharing 💙',
    },
    {
      id: '1-2',
      profileSrc: '/avatars/user2.jpg',
      profileAlt: 'Alex K.',
      userName: 'Alex K.',
      timestamp: '45 minutes ago',
      content: 'Your voice matters. Keep speaking your truth.',
    },
    {
      id: '1-3',
      profileSrc: '/avatars/user3.jpg',
      profileAlt: 'Jordan P.',
      userName: 'Jordan P.',
      timestamp: '30 minutes ago',
      content: 'I needed to hear this today. You\'re not alone.',
    },
  ],
  '2': [
    {
      id: '2-1',
      profileSrc: '/avatars/user4.jpg',
      profileAlt: 'Sam L.',
      userName: 'Sam L.',
      timestamp: '4 hours ago',
      content: 'Beautifully said. Healing is a journey, not a destination.',
    },
    {
      id: '2-2',
      profileSrc: '/avatars/user5.jpg',
      profileAlt: 'Chris M.',
      userName: 'Chris M.',
      timestamp: '3 hours ago',
      content: 'Learning to carry it without letting it carry me. Thank you.',
    },
  ],
  '3': [
    {
      id: '3-1',
      profileSrc: '/avatars/user6.jpg',
      profileAlt: 'Taylor W.',
      userName: 'Taylor W.',
      timestamp: '20 hours ago',
      content: 'I\'m crying. I really needed this reminder today.',
    },
    {
      id: '3-2',
      profileSrc: '/avatars/user7.jpg',
      profileAlt: 'Riley B.',
      userName: 'Riley B.',
      timestamp: '18 hours ago',
      content: 'You are so loved, even when it doesn\'t feel like it.',
    },
    {
      id: '3-3',
      profileSrc: '/avatars/user8.jpg',
      profileAlt: 'Morgan D.',
      userName: 'Morgan D.',
      timestamp: '15 hours ago',
      content: 'Sending love to everyone who feels invisible right now.',
    },
  ],
  '4': [
    {
      id: '4-1',
      profileSrc: '/avatars/user9.jpg',
      profileAlt: 'Casey H.',
      userName: 'Casey H.',
      timestamp: '1 day ago',
      content: 'Being sensitive is a strength, not a weakness.',
    },
    {
      id: '4-2',
      profileSrc: '/avatars/user10.jpg',
      profileAlt: 'Avery S.',
      userName: 'Avery S.',
      timestamp: '18 hours ago',
      content: 'This called me out. Thank you for this perspective.',
    },
  ],
  '5': [
    {
      id: '5-1',
      profileSrc: '/avatars/user11.jpg',
      profileAlt: 'Quinn F.',
      userName: 'Quinn F.',
      timestamp: '2 days ago',
      content: 'One sentence is a start. Proud of you! 💪',
    },
    {
      id: '5-2',
      profileSrc: '/avatars/user12.jpg',
      profileAlt: 'Dakota N.',
      userName: 'Dakota N.',
      timestamp: '1 day ago',
      content: 'Your voice matters. Keep going, one step at a time.',
    },
    {
      id: '5-3',
      profileSrc: '/avatars/user13.jpg',
      profileAlt: 'Reese T.',
      userName: 'Reese T.',
      timestamp: '1 day ago',
      content: 'That\'s more than enough. Healing isn\'t linear.',
    },
  ],
  '6': [
    {
      id: '6-1',
      profileSrc: '/avatars/user14.jpg',
      profileAlt: 'Peyton G.',
      userName: 'Peyton G.',
      timestamp: '3 days ago',
      content: 'Writing for yourself is the most powerful thing you can do.',
    },
    {
      id: '6-2',
      profileSrc: '/avatars/user15.jpg',
      profileAlt: 'Skylar V.',
      userName: 'Skylar V.',
      timestamp: '2 days ago',
      content: 'Your story is valid exactly as it is. Keep writing.',
    },
  ],
  '7': [
    {
      id: '7-1',
      profileSrc: '/avatars/user16.jpg',
      profileAlt: 'Cameron J.',
      userName: 'Cameron J.',
      timestamp: '4 days ago',
      content: 'Thank you for this reminder. We\'re all in this together.',
    },
    {
      id: '7-2',
      profileSrc: '/avatars/user17.jpg',
      profileAlt: 'Rowan E.',
      userName: 'Rowan E.',
      timestamp: '3 days ago',
      content: 'You\'re not alone. This community is here for you.',
    },
  ],
  '8': [
    {
      id: '8-1',
      profileSrc: '/avatars/user18.jpg',
      profileAlt: 'Finley C.',
      userName: 'Finley C.',
      timestamp: '6 days ago',
      content: 'Surviving is enough. Living is a bonus. Be gentle with yourself.',
    },
    {
      id: '8-2',
      profileSrc: '/avatars/user19.jpg',
      profileAlt: 'Emerson R.',
      userName: 'Emerson R.',
      timestamp: '5 days ago',
      content: 'Messy is okay. Real is beautiful. Keep going.',
    },
    {
      id: '8-3',
      profileSrc: '/avatars/user20.jpg',
      profileAlt: 'Hayden L.',
      userName: 'Hayden L.',
      timestamp: '4 days ago',
      content: 'From surviving to living. That\'s growth. Proud of you! ❤️',
    },
  ],
  '9': [
    {
      id: '9-1',
      profileSrc: '/avatars/user21.jpg',
      profileAlt: 'Sage M.',
      userName: 'Sage M.',
      timestamp: '6 days ago',
      content: 'Storms pass. You\'re proof of that. Keep standing strong.',
    },
    {
      id: '9-2',
      profileSrc: '/avatars/user22.jpg',
      profileAlt: 'River K.',
      userName: 'River K.',
      timestamp: '5 days ago',
      content: 'The smile mask is real. Glad you\'re still here.',
    },
  ],
  '10': [
    {
      id: '10-1',
      profileSrc: '/avatars/user23.jpg',
      profileAlt: 'Phoenix A.',
      userName: 'Phoenix A.',
      timestamp: '1 week ago',
      content: 'Choosing yourself is the bravest thing you can do.',
    },
    {
      id: '10-2',
      profileSrc: '/avatars/user24.jpg',
      profileAlt: 'Drew O.',
      userName: 'Drew O.',
      timestamp: '6 days ago',
      content: 'Silence broke me too. Now I\'m rebuilding. You got this!',
    },
    {
      id: '10-3',
      profileSrc: '/avatars/user25.jpg',
      profileAlt: 'Blake I.',
      userName: 'Blake I.',
      timestamp: '5 days ago',
      content: 'Your voice matters. Keep choosing yourself every day.',
    },
  ],
};
