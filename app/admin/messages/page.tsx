'use client';

import { useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { FiSearch, FiEye, FiArchive } from 'react-icons/fi';

interface Message {
  id: string;
  user: string;
  agency: string;
  subject: string;
  preview: string;
  status: 'unread' | 'read' | 'archived';
  date: string;
}

const dummyMessages: Message[] = [
  { id: '1', user: 'John Doe', agency: 'DOH Mental Health Crisis Hotline', subject: 'Inquiry about services', preview: 'I would like to know more about your counseling services...', status: 'unread', date: 'Mar 24, 2026' },
  { id: '2', user: 'Jane Smith', agency: 'National Emergency Hotline', subject: 'Emergency response time', preview: 'What is the average response time for emergency calls...', status: 'read', date: 'Mar 23, 2026' },
  { id: '3', user: 'Mike Johnson', agency: 'DSWD Financial Assistance', subject: 'Application status', preview: 'I submitted my application last week and wanted to check...', status: 'read', date: 'Mar 22, 2026' },
  { id: '4', user: 'Sarah Lee', agency: 'PNP-ACG', subject: 'Report cybercrime incident', preview: 'I need to report an online scam that I encountered...', status: 'unread', date: 'Mar 21, 2026' },
  { id: '5', user: 'Carlos Garcia', agency: 'Public Attorney\'s Office', subject: 'Legal consultation request', preview: 'I need legal advice regarding a tenant dispute...', status: 'archived', date: 'Mar 20, 2026' },
];

export default function AdminMessagesPage() {
  const [messages] = useState<Message[]>(dummyMessages);
  const [filter, setFilter] = useState<'all' | 'unread' | 'read' | 'archived'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMessages = messages.filter((msg) => {
    const matchesFilter = filter === 'all' || msg.status === filter;
    const matchesSearch = msg.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.subject.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'unread': return 'bg-blue-100 text-blue-700';
      case 'read': return 'bg-gray-100 text-gray-700';
      case 'archived': return 'bg-yellow-100 text-yellow-700';
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
          <p className="text-gray-600 mt-1">View and manage user messages</p>
        </div>

        {/* Filters */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex gap-2">
            {(['all', 'unread', 'read', 'archived'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors capitalize ${
                  filter === f
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="relative max-w-md w-full">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search messages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Messages List */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Agency</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredMessages.map((msg) => (
                <tr key={msg.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                        <span className="text-xs font-semibold text-blue-600">{msg.user.charAt(0)}</span>
                      </div>
                      <span className="font-medium text-gray-900">{msg.user}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">
                    {msg.agency}
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900">{msg.subject}</p>
                    <p className="text-sm text-gray-500 truncate max-w-xs">{msg.preview}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize ${getStatusColor(msg.status)}`}>
                      {msg.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {msg.date}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="View">
                        <FiEye className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Archive">
                        <FiArchive className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-sm text-blue-600">Unread</p>
            <p className="text-2xl font-bold text-blue-700">{messages.filter(m => m.status === 'unread').length}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600">Read</p>
            <p className="text-2xl font-bold text-gray-700">{messages.filter(m => m.status === 'read').length}</p>
          </div>
          <div className="bg-yellow-50 rounded-lg p-4">
            <p className="text-sm text-yellow-600">Archived</p>
            <p className="text-2xl font-bold text-yellow-700">{messages.filter(m => m.status === 'archived').length}</p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
