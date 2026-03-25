import Image from 'next/image';

interface InboxCardProps {
  profileSrc: string;
  profileAlt: string;
  name: string;
  department: string;
  agency?: string;
  messagePreview: string;
  timestamp: string;
  isRead: boolean;
  href?: string;
  onClick?: () => void;
}

const InboxCard: React.FC<InboxCardProps> = ({
  profileSrc,
  profileAlt,
  name,
  department,
  agency,
  messagePreview,
  timestamp,
  isRead,
  href,
  onClick,
}) => {
  const cardContent = (
    <div
      className={`flex justify-center items-center gap-3 p-4 rounded-lg cursor-pointer transition-all duration-200 ${
        isRead
          ? 'bg-white hover:bg-gray-50'
          : 'bg-blue-50 hover:bg-blue-100'
      }`}
      onClick={onClick}
    >
      {/* Profile Picture */}
      <div className="flex-shrink-0">
        <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-gray-200">
          <Image
            src={profileSrc}
            alt={profileAlt}
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* Message Details - Vertical Layout */}
      <div className="flex-grow min-w-0">
        {/* Name and Timestamp */}
        <div className="flex justify-between items-center mb-1">
          <h4 className={`text-sm font-semibold truncate ${!isRead ? 'text-gray-900' : 'text-gray-700'}`}>
            {name}
          </h4>
          <span className="text-xs text-gray-500 flex-shrink-0 ml-2">{timestamp}</span>
        </div>

        {/* Department/Agency */}
        <p className="text-xs text-gray-500 truncate mb-1">
          {department}{agency && ` • ${agency}`}
        </p>

        {/* Message Preview */}
        <p className={`text-sm truncate ${!isRead ? 'text-gray-800 font-medium' : 'text-gray-600'}`}>
          {messagePreview}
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

export default InboxCard;
