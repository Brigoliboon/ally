import Image from 'next/image';
import { FiX, FiPhone, FiMail, FiGlobe } from 'react-icons/fi';

interface CallerDialogCardProps {
  profileSrc: string;
  name: string;
  agency: string;
  contactNumber: string;
  email?: string;
  website?: string;
  callDuration: string;
  callTimestamp: string;
  onClose: () => void;
}

const CallerDialogCard: React.FC<CallerDialogCardProps> = ({
  profileSrc,
  name,
  agency,
  contactNumber,
  email,
  website,
  callDuration,
  callTimestamp,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full overflow-hidden">
        {/* Header with Close Button */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Caller Details</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close"
          >
            <FiX className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Profile Section */}
        <div className="p-6 flex flex-col items-center">
          <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-blue-100 mb-4">
            <Image
              src={profileSrc}
              alt={name}
              fill
              className="object-cover"
            />
          </div>
          <h2 className="text-xl font-bold text-gray-900">{name}</h2>
          <p className="text-sm text-gray-500">{agency}</p>
        </div>

        {/* Call Details */}
        <div className="px-6 pb-4">
          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Call Duration</span>
              <span className="text-sm font-semibold text-gray-900">{callDuration}</span>
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-sm text-gray-500">Call Time</span>
              <span className="text-sm font-semibold text-gray-900">{callTimestamp}</span>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-3">
            <a
              href={`tel:${contactNumber.replace(/[^0-9+]/g, '')}`}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <FiPhone className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Phone</p>
                <p className="text-sm font-medium text-gray-900">{contactNumber}</p>
              </div>
            </a>

            {email && (
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <FiMail className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Email</p>
                  <p className="text-sm font-medium text-gray-900">{email}</p>
                </div>
              </a>
            )}

            {website && (
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                  <FiGlobe className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Website</p>
                  <p className="text-sm font-medium text-gray-900">{website}</p>
                </div>
              </a>
            )}
          </div>
        </div>

        {/* Action Button */}
        <div className="p-4 border-t border-gray-200">
          <a
            href={`tel:${contactNumber.replace(/[^0-9+]/g, '')}`}
            className="w-full py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2 font-medium"
          >
            <FiPhone className="w-5 h-5" />
            Call Back
          </a>
        </div>
      </div>
    </div>
  );
};

export default CallerDialogCard;
