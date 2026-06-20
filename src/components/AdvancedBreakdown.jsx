import React from 'react';
import { Copy, Save } from 'lucide-react';
import StatCard from './StatCard';
import { formatCurrency } from '../utils/formatCurrency';
import { copyToClipboard } from '../utils/copyToClipboard';

export default function AdvancedBreakdown({ results, score, onSave }) {
  if (!results) return null;

  const handleCopy = async () => {
    const text = `Advanced Pricing Quote:
-------------------
Labor Subtotal: ${formatCurrency(results.laborCost + results.researchCost + results.meetingCost + results.adminCost)}
Expenses & Tools: ${formatCurrency(results.toolsCost + results.outsourcingCost)}
Total Adjustments & Fees: ${formatCurrency(results.adjustedSubtotal - results.subtotal)}
Taxes & Platform Fees: ${formatCurrency(results.taxEstimate + results.platformFeeAdjustment)}
Target Profit Margin: ${formatCurrency(results.profitMarginAdjustment)}
-------------------
Final Recommended Quote: ${formatCurrency(results.finalQuote)}
Suggested Deposit: ${formatCurrency(results.deposit)}
Effective Hourly Rate: ${formatCurrency(results.effectiveHourlyRate)}/hr`;

    await copyToClipboard(text);
    alert('Quote breakdown copied to clipboard!');
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Advanced Quote Breakdown</h2>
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Recommended Quote"
          value={formatCurrency(results.finalQuote)}
          highlight={true}
        />
        <StatCard
          title="Suggested Deposit"
          value={formatCurrency(results.deposit)}
        />
        <StatCard
          title="Payment Schedule"
          value={results.paymentSchedule || "50% upfront / 50% delivery"}
        />
        <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-800 flex flex-col justify-center">
          <div className="flex justify-between items-center mb-1">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Confidence</p>
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
              score >= 80 ? 'bg-green-100 text-green-700' :
              score >= 60 ? 'bg-yellow-100 text-yellow-700' :
              'bg-red-100 text-red-700'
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 rounded-lg p-5 border border-slate-200 dark:border-slate-800">
          <h3 className="font-semibold mb-3 text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">Cost Breakdown</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between"><span className="text-slate-600 dark:text-slate-400">Labor (Execution)</span> <span className="font-medium">{formatCurrency(results.laborCost)}</span></li>
            <li className="flex justify-between"><span className="text-slate-600 dark:text-slate-400">Research Time</span> <span className="font-medium">{formatCurrency(results.researchCost)}</span></li>
            <li className="flex justify-between"><span className="text-slate-600 dark:text-slate-400">Meetings</span> <span className="font-medium">{formatCurrency(results.meetingCost)}</span></li>
            <li className="flex justify-between"><span className="text-slate-600 dark:text-slate-400">Admin Time</span> <span className="font-medium">{formatCurrency(results.adminCost)}</span></li>
            <li className="flex justify-between"><span className="text-slate-600 dark:text-slate-400">Tools/Software</span> <span className="font-medium">{formatCurrency(results.toolsCost)}</span></li>
            <li className="flex justify-between"><span className="text-slate-600 dark:text-slate-400">Outsourcing</span> <span className="font-medium">{formatCurrency(results.outsourcingCost)}</span></li>
            <li className="flex justify-between pt-2 mt-2 border-t border-slate-100 dark:border-slate-800 font-semibold">
              <span>Subtotal</span> <span>{formatCurrency(results.subtotal)}</span>
            </li>
          </ul>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-lg p-5 border border-slate-200 dark:border-slate-800">
          <h3 className="font-semibold mb-3 text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">Adjustments & Margins</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between"><span className="text-slate-600 dark:text-slate-400">Risk & Value Adjustments</span> <span className="font-medium">{formatCurrency(results.adjustedSubtotal - results.subtotal)}</span></li>
            <li className="flex justify-between"><span className="text-slate-600 dark:text-slate-400">Platform Fees</span> <span className="font-medium">{formatCurrency(results.platformFeeAdjustment)}</span></li>
            <li className="flex justify-between"><span className="text-slate-600 dark:text-slate-400">Est. Taxes</span> <span className="font-medium">{formatCurrency(results.taxEstimate)}</span></li>
            <li className="flex justify-between"><span className="text-slate-600 dark:text-slate-400 text-blue-600 dark:text-blue-400">Profit Margin</span> <span className="font-medium text-blue-600 dark:text-blue-400">{formatCurrency(results.profitMarginAdjustment)}</span></li>
            <li className="flex justify-between pt-2 mt-2 border-t border-slate-100 dark:border-slate-800 font-semibold">
              <span>Final Quote</span> <span>{formatCurrency(results.finalQuote)}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
