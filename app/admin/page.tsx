'use client';

import { agencyCategories } from '../constants/agencyData';

// Dummy data for call logs
const callLogs = [
  { callId: 'CALL-001', phoneNumber: '0917-123-4567', agency: 'DOH Mental Health Crisis Hotline', agent: 'Maria Santos', time: '10:30 AM', duration: '5:32' },
  { callId: 'CALL-002', phoneNumber: '0918-234-5678', agency: 'National Emergency Hotline', agent: 'Juan Dela Cruz', time: '10:28 AM', duration: '12:45' },
  { callId: 'CALL-003', phoneNumber: '0919-345-6789', agency: 'DSWD Financial Assistance', agent: 'Ana Reyes', time: '10:25 AM', duration: '8:20' },
  { callId: 'CALL-004', phoneNumber: '0920-456-7890', agency: 'PNP-ACG', agent: 'Carlos Garcia', time: '10:20 AM', duration: '15:10' },
  { callId: 'CALL-005', phoneNumber: '0921-567-8901', agency: 'Public Attorney\'s Office', agent: 'Lisa Wong', time: '10:15 AM', duration: '20:05' },
  { callId: 'CALL-006', phoneNumber: '0922-678-9012', agency: 'Makabata Helpline', agent: 'Pedro Lopez', time: '10:10 AM', duration: '4:15' },
  { callId: 'CALL-007', phoneNumber: '0923-789-0123', agency: 'National Privacy Commission', agent: 'Sofia Martinez', time: '10:05 AM', duration: '7:50' },
  { callId: 'CALL-008', phoneNumber: '0924-890-1234', agency: 'Commission on Human Rights', agent: 'Miguel Torres', time: '10:00 AM', duration: '18:30' },
];

// Dummy data for calls by category (today)
const callsByCategory = [
  { category: 'Mental Health', calls: 145 },
  { category: 'Women and Children', calls: 98 },
  { category: 'DSWD', calls: 87 },
  { category: 'Cyber Crime', calls: 52 },
  { category: 'Legal Concerns', calls: 76 },
];

// Dummy data for calls per minute (last 60 minutes)
const callsPerMinute = Array.from({ length: 60 }, (_, i) => ({
  minute: i,
  calls: Math.floor(Math.random() * 15) + 3,
}));

export default function AdminDashboard() {
  // Sort categories by calls (ranking)
  const sortedCategories = [...callsByCategory].sort((a, b) => b.calls - a.calls);
  const maxCategoryCalls = Math.max(...callsByCategory.map(c => c.calls));
  const maxMinuteCalls = Math.max(...callsPerMinute.map(m => m.calls));

  // Generate SVG path for line graph
  const linePath = callsPerMinute.map((point, idx) => {
    const x = (idx / (callsPerMinute.length - 1)) * 100;
    const y = 100 - (point.calls / maxMinuteCalls) * 100;
    return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  const areaPath = `${linePath} L 100 100 L 0 100 Z`;

  return (
    <div className="p-6 space-y-6">
      {/* Page Title */}
      <div>
        <span className="text-2xl font-bold text-gray-900">Dashboard</span>
        <p className="text-gray-600 mt-1">Call center analytics and monitoring</p>
      </div>

      {/* Graphs - Side by Side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Graph - Calls by Category (Ranking) */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Calls by Category (Today)</h3>
          <div className="space-y-3">
            {sortedCategories.map((cat, idx) => (
              <div key={cat.category} className="flex items-center gap-3">
                <span className="w-6 text-sm font-bold text-gray-400">#{idx + 1}</span>
                <span className="w-32 text-sm text-gray-700 truncate">{cat.category}</span>
                <div className="flex-1 bg-gray-200 rounded-full h-6 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full transition-all duration-500"
                    style={{ width: `${(cat.calls / maxCategoryCalls) * 100}%` }}
                  />
                </div>
                <span className="w-12 text-sm font-semibold text-gray-900 text-right">{cat.calls}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Line Graph - Calls per Minute */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Calls Received per Minute</h3>
          <div className="relative h-48">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-8 w-8 flex flex-col justify-between text-xs text-gray-400">
              <span>{maxMinuteCalls}</span>
              <span>{Math.floor(maxMinuteCalls / 2)}</span>
              <span>0</span>
            </div>

            {/* SVG Line Graph */}
            <div className="ml-10 h-40">
              <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
                {/* Grid lines */}
                <line x1="0" y1="0" x2="100" y2="0" stroke="#e5e7eb" strokeWidth="0.5" />
                <line x1="0" y1="50" x2="100" y2="50" stroke="#e5e7eb" strokeWidth="0.5" />
                <line x1="0" y1="100" x2="100" y2="100" stroke="#e5e7eb" strokeWidth="0.5" />

                {/* Area fill */}
                <path d={areaPath} fill="url(#gradient)" opacity="0.3" />

                {/* Line */}
                <path d={linePath} fill="none" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

                {/* Gradient definition */}
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* X-axis labels */}
            <div className="ml-10 mt-2 text-xs text-gray-400 flex justify-between">
              <span>10:00</span>
              <span>10:30</span>
              <span>11:00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Call Logs Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Recent Call Logs</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Call ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone Number</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Agency</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Agent</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {callLogs.map((log) => (
                <tr key={log.callId} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-blue-600">{log.callId}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{log.phoneNumber}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{log.agency}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{log.agent}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{log.time}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{log.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
