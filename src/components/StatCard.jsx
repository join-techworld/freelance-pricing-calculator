import React from 'react';

export default function StatCard({ title, value, subtext, highlight = false }) {
  return (
    <div className={`rounded-xl p-5 border ${
      highlight
        ? 'bg-blue-600 border-blue-600 text-white shadow-md'
        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
    }`}>
      <h3 className={`text-sm font-medium mb-1 ${
        highlight ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'
      }`}>
        {title}
      </h3>
      <p className={`text-2xl font-bold mb-1 ${
        highlight ? 'text-white' : 'text-slate-900 dark:text-white'
      }`}>
        {value}
      </p>
      {subtext && (
        <p className={`text-xs ${
          highlight ? 'text-blue-200' : 'text-slate-400 dark:text-slate-500'
        }`}>
          {subtext}
        </p>
      )}
    </div>
  );
}
