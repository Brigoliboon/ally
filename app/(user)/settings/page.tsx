'use client';

import { useState } from 'react';
import { FiUser, FiBell, FiLock, FiMoon, FiGlobe, FiShield } from 'react-icons/fi';

export default function SettingsPage() {
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
  });

  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('en');
  const [twoFactor, setTwoFactor] = useState(false);

  return (
    <div className="max-w-full  ">
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">Settings</h2>

      {/* Profile Settings */}
      <section className="bg-white rounded-xl shadow-md p-6 mb-4">
        <div className="flex items-center gap-3 mb-4">
          <FiUser className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Profile</h3>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Display Name
            </label>
            <input
              type="text"
              defaultValue="User"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              defaultValue="user@example.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              defaultValue="0917-123-4567"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </section>

      {/* Notification Settings */}
      <section className="bg-white rounded-xl shadow-md p-6 mb-4">
        <div className="flex items-center gap-3 mb-4">
          <FiBell className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
        </div>
        <div className="space-y-3">
          <label className="flex items-center justify-between">
            <span className="text-sm text-gray-700">Email Notifications</span>
            <input
              type="checkbox"
              checked={notifications.email}
              onChange={(e) => setNotifications({ ...notifications, email: e.target.checked })}
              className="w-5 h-5 text-blue-500 rounded focus:ring-blue-500"
            />
          </label>
          <label className="flex items-center justify-between">
            <span className="text-sm text-gray-700">Push Notifications</span>
            <input
              type="checkbox"
              checked={notifications.push}
              onChange={(e) => setNotifications({ ...notifications, push: e.target.checked })}
              className="w-5 h-5 text-blue-500 rounded focus:ring-blue-500"
            />
          </label>
          <label className="flex items-center justify-between">
            <span className="text-sm text-gray-700">SMS Notifications</span>
            <input
              type="checkbox"
              checked={notifications.sms}
              onChange={(e) => setNotifications({ ...notifications, sms: e.target.checked })}
              className="w-5 h-5 text-blue-500 rounded focus:ring-blue-500"
            />
          </label>
        </div>
      </section>

      {/* Privacy & Security */}
      <section className="bg-white rounded-xl shadow-md p-6 mb-4">
        <div className="flex items-center gap-3 mb-4">
          <FiLock className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Privacy & Security</h3>
        </div>
        <div className="space-y-3">
          <label className="flex items-center justify-between">
            <div>
              <span className="text-sm font-medium text-gray-700">Two-Factor Authentication</span>
              <p className="text-xs text-gray-500">Add an extra layer of security</p>
            </div>
            <input
              type="checkbox"
              checked={twoFactor}
              onChange={(e) => setTwoFactor(e.target.checked)}
              className="w-5 h-5 text-blue-500 rounded focus:ring-blue-500"
            />
          </label>
          <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
            Change Password
          </button>
        </div>
      </section>

      {/* Appearance */}
      <section className="bg-white rounded-xl shadow-md p-6 mb-4">
        <div className="flex items-center gap-3 mb-4">
          <FiMoon className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Appearance</h3>
        </div>
        <label className="flex items-center justify-between">
          <span className="text-sm text-gray-700">Dark Mode</span>
          <input
            type="checkbox"
            checked={darkMode}
            onChange={(e) => setDarkMode(e.target.checked)}
            className="w-5 h-5 text-blue-500 rounded focus:ring-blue-500"
          />
        </label>
      </section>

      {/* Language */}
      <section className="bg-white rounded-xl shadow-md p-6 mb-4">
        <div className="flex items-center gap-3 mb-4">
          <FiGlobe className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Language</h3>
        </div>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="en">English</option>
          <option value="fil">Filipino</option>
        </select>
      </section>

      {/* Data & Privacy */}
      <section className="bg-white rounded-xl shadow-md p-6 mb-4">
        <div className="flex items-center gap-3 mb-4">
          <FiShield className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Data & Privacy</h3>
        </div>
        <div className="space-y-2">
          <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
            Download My Data
          </button>
          <p className="text-xs text-gray-500">
            Get a copy of your personal data and call history.
          </p>
        </div>
      </section>

      {/* Save Button */}
      <div className="flex justify-end gap-3 mt-6">
        <button className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
          Cancel
        </button>
        <button className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
          Save Changes
        </button>
      </div>
    </div>
  );
}
