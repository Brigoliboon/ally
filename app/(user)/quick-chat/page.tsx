'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FiArrowLeft, FiSend } from 'react-icons/fi';

export default function QuickChatPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialMessage = searchParams.get('message');
  
  const [messages, setMessages] = useState<{ id: string; text: string; sender: 'user' | 'agent'; timestamp: string }[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasInitialized, setHasInitialized] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Initialize with message from query param
  useEffect(() => {
    if (initialMessage && !hasInitialized) {
      setHasInitialized(true);
      
      // Add user message from query param
      const userMessage = {
        id: Date.now().toString(),
        text: initialMessage,
        sender: 'user' as const,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsTyping(true);

      // Simulate agent response after delay
      setTimeout(() => {
        const lowerMessage = initialMessage.toLowerCase();
        let response = 'Thank you for reaching out. A healthcare personnel will get to you shortly. Please wait a moment while we connect you with the right specialist.';
        
        if (lowerMessage.includes('help') || lowerMessage.includes('support')) {
          response = 'I understand you need assistance. A healthcare personnel will get to you shortly. In the meantime, could you please describe your concern in more detail?';
        } else if (lowerMessage.includes('emergency') || lowerMessage.includes('urgent')) {
          response = 'This sounds urgent. A healthcare personnel will get to you shortly. If this is a medical emergency, please call 911 or your local emergency number immediately.';
        } else if (lowerMessage.includes('appointment') || lowerMessage.includes('schedule')) {
          response = 'I can help with that. A healthcare personnel will get to you shortly to assist with your appointment scheduling.';
        } else if (lowerMessage.includes('medicine') || lowerMessage.includes('prescription') || lowerMessage.includes('medication')) {
          response = 'For medication-related concerns, a healthcare personnel will get to you shortly to provide proper guidance.';
        } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
          response = 'Hello! A healthcare personnel will get to you shortly. How can we assist you today?';
        }

        const agentMessage = {
          id: (Date.now() + 1).toString(),
          text: response,
          sender: 'agent' as const,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setIsTyping(false);
        setMessages((prev) => [...prev, agentMessage]);
      }, 2000);
    }
  }, [initialMessage, hasInitialized]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      text: inputValue.trim(),
      sender: 'user' as const,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate agent response after delay
    setTimeout(() => {
      const lowerMessage = inputValue.toLowerCase();
      let response = 'Thank you for reaching out. A healthcare personnel will get to you shortly. Please wait a moment while we connect you with the right specialist.';
      
      if (lowerMessage.includes('help') || lowerMessage.includes('support')) {
        response = 'I understand you need assistance. A healthcare personnel will get to you shortly. In the meantime, could you please describe your concern in more detail?';
      } else if (lowerMessage.includes('emergency') || lowerMessage.includes('urgent')) {
        response = 'This sounds urgent. A healthcare personnel will get to you shortly. If this is a medical emergency, please call 911 or your local emergency number immediately.';
      } else if (lowerMessage.includes('appointment') || lowerMessage.includes('schedule')) {
        response = 'I can help with that. A healthcare personnel will get to you shortly to assist with your appointment scheduling.';
      } else if (lowerMessage.includes('medicine') || lowerMessage.includes('prescription') || lowerMessage.includes('medication')) {
        response = 'For medication-related concerns, a healthcare personnel will get to you shortly to provide proper guidance.';
      } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
        response = 'Hello! A healthcare personnel will get to you shortly. How can we assist you today?';
      }

      const agentMessage = {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: 'agent' as const,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setIsTyping(false);
      setMessages((prev) => [...prev, agentMessage]);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <header className="flex items-center gap-3 px-4 py-3 bg-white border-b border-gray-200 shadow-sm">
        <button
          onClick={() => router.back()}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          aria-label="Go back"
        >
          <FiArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <span className="text-base font-semibold text-gray-900">Quick Chat</span>
          <p className="text-xs text-green-600 flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Online
          </p>
        </div>
      </header>

      {/* Messages */}
      <main className="flex-grow overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500 text-sm">Start a conversation with our healthcare team.</p>
            <p className="text-gray-400 text-xs mt-2">Type a message below to get started.</p>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                msg.sender === 'user'
                  ? 'bg-blue-500 text-white rounded-br-md'
                  : 'bg-white text-gray-800 shadow-md rounded-bl-md'
              }`}
            >
              <p className="text-sm">{msg.text}</p>
              <p
                className={`text-xs mt-1 ${
                  msg.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                }`}
              >
                {msg.timestamp}
              </p>
            </div>
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white shadow-md rounded-2xl rounded-bl-md px-4 py-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </main>

      {/* Input Form */}
      <footer className="p-4 bg-white border-t border-gray-200">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type your message..."
            className="flex-grow px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="p-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            <FiSend className="w-5 h-5" />
          </button>
        </form>
      </footer>
    </div>
  );
}
