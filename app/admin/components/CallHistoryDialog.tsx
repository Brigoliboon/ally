"use client";

import React from "react";
import { FiX, FiPhone, FiClock, FiCalendar } from "react-icons/fi";

interface CallHistoryEntry {
  callId: string;
  phoneNumber: string;
  callerName: string;
  date: string;
  time: string;
  duration: string;
  status: "completed" | "missed" | "ongoing";
}

interface CallHistoryDialogProps {
  isOpen: boolean;
  onClose: () => void;
  history: CallHistoryEntry[];
}

export default function CallHistoryDialog({
  isOpen,
  onClose,
  history,
}: CallHistoryDialogProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />
      
      {/* Dialog */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Call History</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <FiX className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Content */}
          <div className="overflow-y-auto p-6">
            {history.length === 0 ? (
              <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                No call history available
              </p>
            ) : (
              <div className="space-y-3">
                {history.map((call) => (
                  <div
                    key={call.callId}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        call.status === "ongoing" 
                          ? "bg-green-100 text-green-600" 
                          : call.status === "missed"
                          ? "bg-red-100 text-red-600"
                          : "bg-blue-100 text-blue-600"
                      }`}>
                        <FiPhone className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {call.callerName || call.phoneNumber}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {call.phoneNumber}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center gap-1">
                        <FiCalendar className="w-4 h-4" />
                        <span>{call.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FiClock className="w-4 h-4" />
                        <span>{call.duration}</span>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        call.status === "ongoing"
                          ? "bg-green-100 text-green-700"
                          : call.status === "missed"
                          ? "bg-red-100 text-red-700"
                          : "bg-gray-200 text-gray-700"
                      }`}>
                        {call.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
