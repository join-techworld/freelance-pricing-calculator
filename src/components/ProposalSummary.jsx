import React from 'react';
import { Copy } from 'lucide-react';
import { copyToClipboard } from '../utils/copyToClipboard';

export default function ProposalSummary({ summary }) {
  if (!summary) return null;

  const handleCopy = async () => {
    await copyToClipboard(summary);
    alert('Proposal summary copied to clipboard!');
  };

  return (
    <div className="mt-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-5 rounded-lg">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-300">Client Proposal Summary</h3>
        <button
          onClick={handleCopy}
          className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
        >
          <Copy size={16} />
        </button>
      </div>
      <p className="text-sm text-blue-800 dark:text-blue-200 leading-relaxed italic">
        "{summary}"
      </p>
    </div>
  );
}
