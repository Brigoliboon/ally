"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FiChevronDown, FiChevronRight, FiMenu, FiUser, FiFileText, FiClock, FiSettings, FiLogOut, FiX } from "react-icons/fi";
import { agencyCategories } from "../constants/agencyData";

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ isOpen = true, onClose }: SidebarProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const toggleCategory = () => {
    setExpandedCategory(expandedCategory === 'Agencies' ? null : 'Agencies');
  };

  const handleLinkClick = () => {
    onClose?.();
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      <aside
        className={`
          fixed lg:static top-0 left-0 z-50 lg:z-auto
          w-64 h-screen
          flex flex-col border-r border-gray-200 dark:border-gray-800 flex-shrink-0
          transform transition-transform duration-300 ease-in-out
          lg:transform-none lg:sticky lg:top-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
        style={{ backgroundColor: '#AB9AFF' }}
      >
      <div className="p-4 border-b border-white/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/30 flex items-center justify-center">
              <FiUser className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Welcome</p>
              <p className="text-xs text-white/70">User</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded hover:bg-white/20 transition-colors"
          >
            <FiX className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-2">
          {/* Agencies Dropdown */}
          <li>
            <button
              onClick={toggleCategory}
              className="w-full flex items-center justify-between py-2 px-4 rounded hover:bg-white/20 transition-colors text-left text-white font-medium"
            >
              <span className="flex items-center gap-2">
                <FiMenu className="w-4 h-4" />
                Agencies
              </span>
              {expandedCategory === 'Agencies' ? (
                <FiChevronDown className="w-4 h-4" />
              ) : (
                <FiChevronRight className="w-4 h-4" />
              )}
            </button>
            {expandedCategory === 'Agencies' && (
              <ul className="mt-2 ml-6 space-y-1">
                {agencyCategories.map((category) => (
                  <li key={category.id}>
                    <Link
                      href={`/agency/${category.id}`}
                      onClick={handleLinkClick}
                      className="w-full flex items-center justify-between py-1 px-2 text-sm rounded hover:bg-white/20 transition-colors text-left text-white/90"
                    >
                      <span>{category.name}</span>
                      <FiChevronRight className="w-3 h-3" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>

          {/* Wellness Blogs */}
          <li>
            <Link
              href="/blog"
              onClick={handleLinkClick}
              className="block py-2 px-4 rounded hover:bg-white/20 transition-colors flex items-center gap-2 text-white font-medium"
            >
              <FiFileText className="w-4 h-4" />
              Wellness Blogs
            </Link>
          </li>

          {/* History */}
          <li>
            <Link
              href="/profile"
              onClick={handleLinkClick}
              className="block py-2 px-4 rounded hover:bg-white/20 transition-colors flex items-center gap-2 text-white font-medium"
            >
              <FiClock className="w-4 h-4" />
              History
            </Link>
          </li>

          {/* Settings */}
          <li>
            <Link
              href="/settings"
              onClick={handleLinkClick}
              className="block py-2 px-4 rounded hover:bg-white/20 transition-colors flex items-center gap-2 text-white font-medium"
            >
              <FiSettings className="w-4 h-4" />
              Settings
            </Link>
          </li>
        </ul>
      </nav>
      <div className="p-4 border-t border-white/20">
        <button className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-white/30 text-white rounded hover:bg-white/40 transition-colors font-semibold">
          <FiLogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
      </aside>
    </>
  );
}