import Image from 'next/image';
import { FiPhone, FiMessageCircle, FiGlobe, FiMail, FiFacebook } from 'react-icons/fi';

interface AgencyCardProps {
  logo: string;
  name: string;
  contactNumbers: string[];
  email?: string;
  website?: string;
  facebook?: string;
  description: string;
  available24_7?: boolean;
  onChat?: () => void;
  onCall?: () => void;
}

const AgencyCard: React.FC<AgencyCardProps> = ({
  logo,
  name,
  contactNumbers,
  email,
  website,
  facebook,
  description,
  available24_7,
  onChat,
  onCall,
}) => {
  return (
    <div className="flex flex-col sm:flex-row bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
      {/* Logo - Full Height */}
      <div className="sm:min-w-48 flex-shrink-0 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-3">
        <Image
          src={logo}
          alt={`${name} logo`}
          width={180}
          height={180}
          className="object-contain w-full h-auto"
        />
      </div>

      {/* Content - Vertical Layout */}
      <div className="flex-grow p-4 flex flex-col justify-between min-w-0">
        <div>
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-base font-semibold text-gray-900">{name}</h3>
            {available24_7 && (
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                24/7
              </span>
            )}
          </div>
          <p className="text-sm text-gray-600 line-clamp-2 mb-3">{description}</p>
        </div>

        {/* Contact Information */}
        <div className="space-y-2">
          {/* Phone Numbers */}
          {contactNumbers.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {contactNumbers.map((number, index) => (
                <a
                  key={index}
                  href={`tel:${number.replace(/[^0-9+]/g, '')}`}
                  className="inline-flex items-center gap-1 text-sm text-gray-700 hover:text-blue-600 transition-colors"
                >
                  <FiPhone className="w-3 h-3 text-blue-500" />
                  <span className="truncate">{number}</span>
                </a>
              ))}
            </div>
          )}

          {/* Email, Website, Facebook */}
          <div className="flex flex-wrap gap-3 pt-2 border-t border-gray-100">
            {email && (
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-blue-600 transition-colors"
              >
                <FiMail className="w-3 h-3" />
                Email
              </a>
            )}
            {website && (
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-blue-600 transition-colors"
              >
                <FiGlobe className="w-3 h-3" />
                Website
              </a>
            )}
            {facebook && (
              <a
                href={facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-blue-600 transition-colors"
              >
                <FiFacebook className="w-3 h-3" />
                Facebook
              </a>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 mt-3">
          <button
            onClick={onCall}
            className="flex-1 px-3 py-2 text-sm bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
          >
            <FiPhone className="w-4 h-4" />
            Call
          </button>
          <button
            onClick={onChat}
            className="flex-1 px-3 py-2 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
          >
            <FiMessageCircle className="w-4 h-4" />
            Chat
          </button>
        </div>
      </div>
    </div>
  );
};

export default AgencyCard;
