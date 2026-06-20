import React from 'react';
import { Lightbulb } from 'lucide-react';
import { freelancerTips } from '../data/freelancerTips';
import { serviceCategories } from '../data/serviceCategories';

export default function TipsPanel() {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="bg-blue-600 p-6 flex items-center">
          <Lightbulb className="text-white h-8 w-8 mr-4" />
          <h2 className="text-2xl font-bold text-white">Freelancer Pricing Tips</h2>
        </div>

        <div className="p-6 md:p-8 space-y-8">
          <div className="bg-blue-50 dark:bg-blue-900/20 p-5 rounded-lg border border-blue-100 dark:border-blue-800">
            <h3 className="font-bold text-blue-900 dark:text-blue-300 mb-2">Golden Rule</h3>
            <p className="text-sm text-blue-800 dark:text-blue-200">
              {freelancerTips['default']}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {serviceCategories.map(category => (
              <div key={category.id} className="border-b border-slate-100 dark:border-slate-800 pb-4 last:border-0">
                <h4 className="font-semibold text-slate-900 dark:text-white mb-2">{category.name}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {freelancerTips[category.id] || "Always be clear about the scope and charge based on value."}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
