import React from 'react';
import { Copy } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';
import { copyToClipboard } from '../utils/copyToClipboard';

export default function PackageBuilder({ packages }) {
  if (!packages || packages.length === 0) return null;

  const handleCopy = async () => {
    const text = packages.map(p =>
      `${p.name}:\nPrice: ${formatCurrency(p.price)}\nDeliverables: ${p.deliverables}\nRevisions: ${p.revisions}\nSupport: ${p.support}\nBest for: ${p.bestFor}\n`
    ).join('\n');
    await copyToClipboard(text);
    alert('Packages copied to clipboard!');
  };

  return (
    <div className="mt-8">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Generated Package Tiers</h3>
        <button
          onClick={handleCopy}
          className="flex items-center text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          <Copy size={14} className="mr-1" /> Copy Packages
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {packages.map((pkg, idx) => (
          <div key={idx} className={`rounded-xl p-6 border ${idx === 1 ? 'border-blue-500 shadow-md relative' : 'border-slate-200 dark:border-slate-800'} bg-white dark:bg-slate-900`}>
            {idx === 1 && (
              <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                RECOMMENDED
              </span>
            )}
            <h4 className="font-bold text-lg mb-2 text-slate-900 dark:text-white">{pkg.name}</h4>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">{formatCurrency(pkg.price)}</p>
            <ul className="space-y-3 text-sm mb-6 text-slate-600 dark:text-slate-300">
              <li className="flex items-start"><span className="mr-2 text-green-500">✓</span> <span>{pkg.deliverables}</span></li>
              <li className="flex items-start"><span className="mr-2 text-green-500">✓</span> <span>{pkg.revisions} Revisions</span></li>
              <li className="flex items-start"><span className="mr-2 text-green-500">✓</span> <span>{pkg.support} Support</span></li>
            </ul>
            <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-lg text-xs text-slate-500 dark:text-slate-400 italic border border-slate-100 dark:border-slate-700">
              Best for: {pkg.bestFor}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
