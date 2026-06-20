import React from 'react';
import { Copy, Save } from 'lucide-react';
import StatCard from './StatCard';
import { formatCurrency } from '../utils/formatCurrency';
import { copyToClipboard } from '../utils/copyToClipboard';

export default function PricingResults({ results, score, onSave }) {
  if (!results) return null;

  const handleCopy = async () => {
    const text = `Pricing Estimate:
Minimum Price: ${formatCurrency(results.minimumPrice)}
Recommended Price: ${formatCurrency(results.finalPrice)}
Premium Price: ${formatCurrency(results.premiumPrice)}
Effective Hourly Rate: ${formatCurrency(results.effectiveHourlyRate)}/hr`;

    await copyToClipboard(text);
    alert('Estimate copied to clipboard!');
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Pricing Estimate</h2>
        <div className="flex space-x-2">
          <button
            onClick={onSave}
            className="flex items-center text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50 px-3 py-1.5 rounded-lg transition-colors"
          >
            <Save size={16} className="mr-1.5" /> Save
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center text-sm font-medium text-slate-600 bg-white hover:bg-slate-50 border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 px-3 py-1.5 rounded-lg transition-colors"
          >
            <Copy size={16} className="mr-1.5" /> Copy
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <StatCard
          title="Minimum Price"
          value={formatCurrency(results.minimumPrice)}
          subtext="Absolute baseline"
        />
        <StatCard
          title="Recommended Price"
          value={formatCurrency(results.finalPrice)}
          highlight={true}
          subtext="Target quote"
        />
        <StatCard
          title="Premium Price"
          value={formatCurrency(results.premiumPrice)}
          subtext="High-value positioning"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-lg p-4 border border-slate-200 dark:border-slate-800">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Effective Hourly Rate</p>
          <p className="text-lg font-semibold text-slate-900 dark:text-white">{formatCurrency(results.effectiveHourlyRate)}/hr</p>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-lg p-4 border border-slate-200 dark:border-slate-800 flex flex-col justify-center">
          <div className="flex justify-between items-center mb-1">
            <p className="text-sm text-slate-500 dark:text-slate-400">Confidence Score</p>
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
              score >= 80 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
              score >= 60 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
              'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
            }`}>
              {score}/100
            </span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 mt-2">
            <div
              className={`h-2 rounded-full ${
                score >= 80 ? 'bg-green-500' :
                score >= 60 ? 'bg-yellow-500' :
                'bg-red-500'
              }`}
              style={{ width: `${score}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}
