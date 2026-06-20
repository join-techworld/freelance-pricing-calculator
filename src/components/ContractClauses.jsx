import React from 'react';
import { Copy } from 'lucide-react';
import { copyToClipboard } from '../utils/copyToClipboard';

export default function ContractClauses({ clauses }) {
  if (!clauses || clauses.length === 0) return null;

  const handleCopy = async () => {
    const text = clauses.map(c => `${c.title}:\n${c.text}`).join('\n\n');
    await copyToClipboard(text);
    alert('Contract clauses copied to clipboard!');
  };

  return (
    <div className="mt-8 bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Suggested Contract Clauses</h3>
        <button
          onClick={handleCopy}
          className="flex items-center text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          <Copy size={14} className="mr-1" /> Copy Clauses
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {clauses.map((clause, idx) => (
          <div key={idx} className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg border border-slate-100 dark:border-slate-700">
            <h4 className="font-semibold text-sm mb-2 text-slate-800 dark:text-slate-200">{clause.title}</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">{clause.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
