"use client";

import React, { useState } from "react";
import AgentHeader from "../components/AgentHeader";
import CallHistoryDialog from "../components/CallHistoryDialog";
import { FiPhone, FiClock, FiUser, FiSave } from "react-icons/fi";
import { BiHistory } from "react-icons/bi";

// Dummy data for current call
const currentCall = {
  callId: "CALL-001",
  phoneNumber: "0917-123-4567",
  callerName: "Juan Dela Cruz",
  callTime: "10:30 AM",
  state: "Connected",
  duration: "5:32",
};

// Dummy call history
const callHistory = [
  { callId: "CALL-001", phoneNumber: "0917-123-4567", callerName: "Juan Dela Cruz", date: "2024-01-15", time: "10:30 AM", duration: "5:32", status: "ongoing" as const },
  { callId: "CALL-002", phoneNumber: "0918-234-5678", callerName: "Maria Santos", date: "2024-01-15", time: "10:15 AM", duration: "12:45", status: "completed" as const },
  { callId: "CALL-003", phoneNumber: "0919-345-6789", callerName: "Pedro Reyes", date: "2024-01-15", time: "09:45 AM", duration: "8:20", status: "completed" as const },
  { callId: "CALL-004", phoneNumber: "0920-456-7890", callerName: "Ana Garcia", date: "2024-01-14", time: "04:20 PM", duration: "15:10", status: "completed" as const },
  { callId: "CALL-005", phoneNumber: "0921-567-8901", callerName: "Unknown", date: "2024-01-14", time: "03:55 PM", duration: "0:45", status: "missed" as const },
];

// Active calls queue
const activeCalls = [
  { callId: "CALL-001", phoneNumber: "0917-123-4567", name: "Juan Dela Cruz" },
  { callId: "CALL-006", phoneNumber: "0922-678-9012", name: "Sofia Martinez" },
  { callId: "CALL-007", phoneNumber: "0923-789-0123", name: "Miguel Torres" },
];

export default function OngoingCallPage() {
  const [notes, setNotes] = useState("");
  const [historyOpen, setHistoryOpen] = useState(false);

  const handleSaveNotes = () => {
    // TODO: Implement save notes logic
    console.log("Saving notes:", notes);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <AgentHeader
        agencyName="DOH Mental Health Crisis Hotline"
        agencyLogo="/logos/doh.png"
      />

      <main className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Contact Info Header */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center">
                  <FiUser className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    {currentCall.callerName}
                  </h2>
                  <p className="text-gray-500 dark:text-gray-400">{currentCall.phoneNumber}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <FiPhone className="w-4 h-4" />
                <span>Call ID: {currentCall.callId}</span>
              </div>
            </div>

            {/* Active Calls Table */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Active Calls</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Call ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Phone Number
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Name
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {activeCalls.map((call) => (
                      <tr 
                        key={call.callId} 
                        className={`hover:bg-gray-50 dark:hover:bg-gray-700 ${
                          call.callId === currentCall.callId ? "bg-blue-50 dark:bg-blue-900/10" : ""
                        }`}
                      >
                        <td className="px-6 py-4 text-sm font-medium text-blue-600 dark:text-blue-400">
                          {call.callId}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                          {call.phoneNumber}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                          {call.name}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Notes Form */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Call Notes</h3>
                <button
                  onClick={handleSaveNotes}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
                >
                  <FiSave className="w-4 h-4" />
                  Save
                </button>
              </div>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Take notes during the call..."
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* User History Button */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
              <button
                onClick={() => setHistoryOpen(true)}
                className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-xl transition-colors"
              >
                <BiHistory className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                  View Call History
                </span>
              </button>
            </div>

            {/* Call Status */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                Call Status
              </h3>
              <div className="space-y-6">
                {/* State */}
                <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">State</span>
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-lg font-bold text-green-600 dark:text-green-400">
                      {currentCall.state}
                    </span>
                  </span>
                </div>

                {/* Number */}
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Number</span>
                  <span className="text-lg font-semibold text-gray-900 dark:text-white">
                    {currentCall.phoneNumber}
                  </span>
                </div>

                {/* Call Time */}
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <FiClock className="w-5 h-5" />
                    <span className="text-sm font-medium">Call Time</span>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">
                      {currentCall.callTime}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Duration: {currentCall.duration}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Quick Actions
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <button className="px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium">
                  End Call
                </button>
                <button className="px-4 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium">
                  Hold
                </button>
                <button className="px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium">
                  Transfer
                </button>
                <button className="px-4 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium">
                  Mute
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Call History Dialog */}
      <CallHistoryDialog
        isOpen={historyOpen}
        onClose={() => setHistoryOpen(false)}
        history={callHistory}
      />
    </div>
  );
}
