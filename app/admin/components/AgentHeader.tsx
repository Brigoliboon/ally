"use client";

import React, { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import Image from "next/image";

type AgentStatus = "active" | "unavailable" | "hibernation";

interface AgentHeaderProps {
  agencyName: string;
  agencyLogo: string;
  onStatusChange?: (status: AgentStatus) => void;
}

export default function AgentHeader({
  agencyName,
  agencyLogo,
  onStatusChange,
}: AgentHeaderProps) {
  const [status, setStatus] = useState<AgentStatus>("active");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const statusOptions: { value: AgentStatus; label: string; color: string }[] = [
    { value: "active", label: "Active", color: "bg-green-500" },
    { value: "unavailable", label: "Unavailable", color: "bg-red-500" },
    { value: "hibernation", label: "Hibernation", color: "bg-yellow-500" },
  ];

  const handleStatusChange = (newStatus: AgentStatus) => {
    setStatus(newStatus);
    setDropdownOpen(false);
    onStatusChange?.(newStatus);
  };

  const currentStatus = statusOptions.find((s) => s.value === status);

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-4">
            {/* Status Dropdown */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <span className={`w-3 h-3 rounded-full ${currentStatus?.color}`}></span>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {currentStatus?.label}
                </span>
                <FiChevronDown className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {dropdownOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={() => setDropdownOpen(false)}
                  />
                  <div className="absolute left-0 mt-2 w-40 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-20 overflow-hidden">
                    {statusOptions.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => handleStatusChange(option.value)}
                        className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        <span className={`w-3 h-3 rounded-full ${option.color}`}></span>
                        {option.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Agency Logo and Name */}
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200 dark:border-gray-700">
              <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center overflow-hidden">
                <Image
                  src={agencyLogo}
                  alt={agencyName}
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <span className="font-semibold text-gray-900 dark:text-white">
                {agencyName}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
