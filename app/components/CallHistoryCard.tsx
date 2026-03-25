import Image from 'next/image';

interface CallHistoryCardProps {
  callerName: string;
  agency?: string;
  duration: string;
  timestamp: string;
  profileSrc?: string;
  onClick?: () => void;
}

const CallHistoryCard: React.FC<CallHistoryCardProps> = ({
  callerName,
  agency,
  duration,
  timestamp,
  profileSrc,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer"
    >
      {/* Caller Name (Left) */}
      <div className="flex items-center gap-3 flex-grow">
        {profileSrc && (
          <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-gray-200 flex-shrink-0">
            <Image
              src={profileSrc}
              alt={callerName}
              fill
              className="object-cover"
            />
          </div>
        )}
        <div>
          <h4 className="text-sm font-semibold text-gray-900">{callerName}</h4>
          {agency && (
            <p className="text-xs text-gray-500">{agency}</p>
          )}
        </div>
      </div>

      {/* Duration (Right) */}
      <div className="flex-shrink-0">
        <span className="text-sm text-gray-600">{duration}</span>
        <p className="text-xs text-gray-400">{timestamp}</p>
      </div>
    </div>
  );
};

export default CallHistoryCard;
