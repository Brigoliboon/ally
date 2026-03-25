'use client';

import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { FiPhone, FiArrowLeft } from 'react-icons/fi';
import { inboxMessages, conversationMessages } from '../../../constants/inboxData';

export default function MessageConversation() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const conversation = inboxMessages.find((msg) => msg.id === id);
  const messages = conversationMessages[id] || [];

  if (!conversation) {
    return (
      <div className="p-4">
        <p className="text-gray-500">Conversation not found.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-200 shadow-sm">
        {/* Left: Back Button + Profile + Info */}
        <div className="flex items-center gap-3">
          {/* Back Button */}
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Go back"
          >
            <FiArrowLeft className="w-5 h-5 text-gray-600" />
          </button>

          {/* Profile Picture */}
          <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-gray-200">
            <Image
              src={conversation.profileSrc}
              alt={conversation.profileAlt}
              fill
              className="object-cover"
            />
          </div>

          {/* Name and Department */}
          <div>
            <span className="text-sm font-semibold text-gray-900">{conversation.name}</span>
            <p className="text-xs text-gray-500">
              {conversation.department}{conversation.agency && ` • ${conversation.agency}`}
            </p>
          </div>
        </div>

        {/* Right: Call Action */}
        <button
          className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors shadow-md"
          aria-label="Call agent"
        >
          <FiPhone className="w-4 h-4" />
          <span className="text-sm font-medium">Call</span>
        </button>
      </header>

      {/* Messages */}
      <main className="flex-grow overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.senderType === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[75%] px-4 py-3 rounded-2xl ${
                msg.senderType === 'user'
                  ? 'bg-blue-500 text-white rounded-br-md'
                  : 'bg-white text-gray-800 shadow-md rounded-bl-md'
              }`}
            >
              <p className="text-sm">{msg.content}</p>
              <p
                className={`text-xs mt-1 ${
                  msg.senderType === 'user' ? 'text-blue-100' : 'text-gray-500'
                }`}
              >
                {msg.timestamp}
              </p>
            </div>
          </div>
        ))}
      </main>

      {/* Message Input (disabled placeholder) */}
      <footer className="p-4 bg-white border-t border-gray-200">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Type a message..."
            className="flex-grow px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled
          />
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:bg-gray-300"
            disabled
          >
            Send
          </button>
        </div>
      </footer>
    </div>
  );
}
