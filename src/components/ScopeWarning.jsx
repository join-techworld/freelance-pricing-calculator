import React from 'react';
import { ShieldAlert } from 'lucide-react';

export default function ScopeWarning({ warning }) {
  if (!warning) return null;

  return (
    <div className="mt-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 p-4 rounded-lg flex items-start">
      <ShieldAlert className="h-5 w-5 text-orange-500 mr-3 flex-shrink-0 mt-0.5" />
      <p className="text-sm text-orange-800 dark:text-orange-300">
        <strong className="font-semibold block mb-1">Scope Warning:</strong>
        {warning}
      </p>
    </div>
  );
}
