import React from 'react';
import { Calculator } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-4 px-6 md:px-8">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <Calculator size={24} />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
              Freelance Pricing Calculator
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Price your online services with confidence.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
