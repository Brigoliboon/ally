import Image from 'next/image';

interface NotificationCardProps {
  profileSrc?: string;
  profileAlt?: string;
  title: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  href?: string;
  onClick?: () => void;
}

const NotificationCard: React.FC<NotificationCardProps> = ({
  profileSrc,
  profileAlt,
  title,
  content,
  timestamp,
  isRead,
  href,
  onClick,
}) => {
  const cardContent = (
    <div
      className={`flex items-start gap-3 p-4 rounded-lg cursor-pointer transition-all duration-200 ${
        isRead
          ? 'bg-white hover:bg-gray-50'
          : 'bg-blue-50 hover:bg-blue-100'
      }`}
      onClick={onClick}
    >
      {/* Profile Picture or Icon */}
      <div className="flex-shrink-0">
        {profileSrc ? (
          <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-gray-200">
            <Image
              src={profileSrc}
              alt={profileAlt || 'Profile'}
              fill
              className="object-cover"
            />
          </div>
        ) : (
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </div>
        )}
      </div>

      {/* Notification Content */}
      <div className="flex-grow min-w-0">
        <div className="flex justify-between items-start mb-1">
          <h4 className={`text-sm font-semibold truncate ${!isRead ? 'text-gray-900' : 'text-gray-700'}`}>
            {title}
          </h4>
          <span className="text-xs text-gray-500 flex-shrink-0 ml-2">{timestamp}</span>
        </div>
        <p className={`text-sm truncate ${!isRead ? 'text-gray-800 font-medium' : 'text-gray-600'}`}>
          {content}
        </p>
      </div>

      {/* Unread Indicator */}
      {!isRead && (
        <div className="flex-shrink-0 self-center">
          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <a href={href} className="block">
        {cardContent}
      </a>
    );
  }

  return cardContent;
};

export default NotificationCard;
