import React from 'react';

export default function ModeTabs({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'simple', label: 'Simple Calculator' },
    { id: 'advanced', label: 'Advanced Calculator' },
    { id: 'saved', label: 'Saved Estimates' },
    { id: 'tips', label: 'Freelancer Tips' }
  ];

  return (
    <div className="flex overflow-x-auto border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 md:px-8">
      <div className="max-w-6xl mx-auto w-full flex space-x-2 md:space-x-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm md:text-base transition-colors ${
              activeTab === tab.id
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300 dark:text-slate-400 dark:hover:text-slate-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
