'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import CallHistoryCard from '../../components/CallHistoryCard';
import CallerDialogCard from '../../components/CallerDialogCard';
import { callHistory } from '../../constants/callHistoryData';

export default function ProfilePage() {
  const [showPhone, setShowPhone] = useState(false);
  const [selectedCall, setSelectedCall] = useState<typeof callHistory[0] | null>(null);

  return (
    <div className="max-w-full">
      {/* Profile Section */}
      <section className="mb-8">
        <div className="flex items-start gap-4">
          {/* Profile Picture */}
          <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-gray-200 flex-shrink-0">
            <Image
              src="/avatars/user-default.png"
              alt="Profile"
              fill
              className="object-cover"
            />
          </div>

          {/* User Info */}
          <div className="flex-grow pt-1">
            {/* Nickname */}
            <h2 className="text-xl font-bold text-gray-900 mb-1">Mai</h2>

            {/* Phone Number with Toggle */}
            <div className="flex items-center gap-2">
              {showPhone ? (
                <>
                  <span className="text-sm text-gray-600">0917-123-4567</span>
                  <button
                    onClick={() => setShowPhone(false)}
                    className="p-1 hover:bg-gray-100 rounded transition-colors"
                    aria-label="Hide phone number"
                  >
                    <FiEyeOff className="w-4 h-4 text-gray-500" />
                  </button>
                </>
              ) : (
                <>
                  <span className="text-sm text-gray-400">••••••••••</span>
                  <button
                    onClick={() => setShowPhone(true)}
                    className="p-1 hover:bg-gray-100 rounded transition-colors"
                    aria-label="Show phone number"
                  >
                    <FiEye className="w-4 h-4 text-gray-500" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Call History Section */}
      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Call History</h3>

        <div className="space-y-2">
          {callHistory.map((call) => (
            <CallHistoryCard
              key={call.id}
              callerName={call.callerName}
              agency={call.agency}
              duration={call.duration}
              timestamp={call.timestamp}
              profileSrc={call.profileSrc}
              onClick={() => setSelectedCall(call)}
            />
          ))}
        </div>

        {callHistory.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">No call history yet.</p>
          </div>
        )}
      </section>

      {/* Caller Details Dialog */}
      {selectedCall && (
        <CallerDialogCard
          profileSrc={selectedCall.profileSrc}
          name={selectedCall.callerName}
          agency={selectedCall.agency}
          contactNumber={selectedCall.contactNumber}
          email={selectedCall.email}
          website={selectedCall.website}
          callDuration={selectedCall.duration}
          callTimestamp={selectedCall.timestamp}
          onClose={() => setSelectedCall(null)}
        />
      )}
    </div>
  );
}
