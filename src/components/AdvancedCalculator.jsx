import React from 'react';
import InputField from './InputField';
import SelectField from './SelectField';
import { serviceCategories } from '../data/serviceCategories';

export default function AdvancedCalculator({ formData, handleChange, handleCategoryChange }) {
  const currentCategory = serviceCategories.find(c => c.id === formData.serviceCategory);

  const skillLevels = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
  const complexities = ['Low', 'Medium', 'High'];
  const clientTypes = ['Individual', 'Creator', 'Small Business', 'Startup', 'Corporate'];
  const deadlines = ['Flexible', 'Normal', 'Rush'];

  const usageRightsOptions = ['None', '3 months', '6 months', '1 year', 'Unlimited'];
  const booleanOptions = [{ value: false, label: 'No' }, { value: true, label: 'Yes' }];
  const ongoingSupportOptions = ['None', '7 days', '14 days', '30 days'];
  const riskLevels = ['Low', 'Medium', 'High'];
  const communicationLevels = ['Easy', 'Normal', 'Difficult'];
  const portfolioValues = ['Low', 'Medium', 'High'];

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">1. Core Project Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SelectField
            label="Service Category"
            value={formData.serviceCategory}
            onChange={handleCategoryChange}
            options={serviceCategories.map(c => ({ value: c.id, label: c.name }))}
            helpText={currentCategory ? currentCategory.description : ''}
          />
          <SelectField
            label="Specific Service Type"
            value={formData.specificService}
            onChange={(e) => handleChange('specificService', e.target.value)}
            options={currentCategory ? currentCategory.examples : []}
          />
          <SelectField
            label="Skill Level"
            value={formData.skillLevel}
            onChange={(e) => handleChange('skillLevel', e.target.value)}
            options={skillLevels}
          />
          <SelectField
            label="Client Type"
            value={formData.clientType}
            onChange={(e) => handleChange('clientType', e.target.value)}
            options={clientTypes}
          />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">2. Time & Rates</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <InputField
            label="Desired Hourly Rate"
            type="number"
            min="0"
            prefix="$"
            value={formData.desiredRate}
            onChange={(e) => handleChange('desiredRate', e.target.value)}
          />
          <InputField
            label="Execution Hours"
            type="number"
            min="0"
            step="0.5"
            value={formData.estimatedHours}
            onChange={(e) => handleChange('estimatedHours', e.target.value)}
            helpText="Core work time"
          />
          <InputField
            label="Research Hours"
            type="number"
            min="0"
            step="0.5"
            value={formData.researchHours}
            onChange={(e) => handleChange('researchHours', e.target.value)}
          />
          <InputField
            label="Admin Hours"
            type="number"
            min="0"
            step="0.5"
            value={formData.adminHours}
            onChange={(e) => handleChange('adminHours', e.target.value)}
            helpText="Invoicing, emails, etc."
          />
          <InputField
            label="Number of Meetings"
            type="number"
            min="0"
            value={formData.meetings}
            onChange={(e) => handleChange('meetings', e.target.value)}
          />
          <InputField
            label="Number of Revisions"
            type="number"
            min="0"
            value={formData.revisions}
            onChange={(e) => handleChange('revisions', e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">3. Expenses & Margins</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <InputField
            label="Tools/Software Cost"
            type="number"
            min="0"
            prefix="$"
            value={formData.toolsCost}
            onChange={(e) => handleChange('toolsCost', e.target.value)}
          />
          <InputField
            label="Outsourcing Cost"
            type="number"
            min="0"
            prefix="$"
            value={formData.outsourcingCost}
            onChange={(e) => handleChange('outsourcingCost', e.target.value)}
          />
          <InputField
            label="Platform Fees (%)"
            type="number"
            min="0"
            max="100"
            value={formData.platformFeesPercent}
            onChange={(e) => handleChange('platformFeesPercent', e.target.value)}
            helpText="Upwork, Fiverr, Stripe"
          />
          <InputField
            label="Est. Tax (%)"
            type="number"
            min="0"
            max="100"
            value={formData.taxPercent}
            onChange={(e) => handleChange('taxPercent', e.target.value)}
          />
          <InputField
            label="Profit Margin Goal (%)"
            type="number"
            min="0"
            max="100"
            value={formData.profitMarginPercent}
            onChange={(e) => handleChange('profitMarginPercent', e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">4. Value & Risk Factors</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SelectField
            label="Project Complexity"
            value={formData.complexity}
            onChange={(e) => handleChange('complexity', e.target.value)}
            options={complexities}
          />
          <SelectField
            label="Deadline"
            value={formData.deadline}
            onChange={(e) => handleChange('deadline', e.target.value)}
            options={deadlines}
          />
          <SelectField
            label="Usage Rights"
            value={formData.usageRights}
            onChange={(e) => handleChange('usageRights', e.target.value)}
            options={usageRightsOptions}
          />
          <SelectField
            label="Commercial Usage"
            value={formData.commercialUsage}
            onChange={(e) => handleChange('commercialUsage', e.target.value === 'true')}
            options={booleanOptions}
          />
          <SelectField
            label="White-label Work"
            value={formData.whiteLabel}
            onChange={(e) => handleChange('whiteLabel', e.target.value === 'true')}
            options={booleanOptions}
          />
          <SelectField
            label="Ongoing Support"
            value={formData.ongoingSupport}
            onChange={(e) => handleChange('ongoingSupport', e.target.value)}
            options={ongoingSupportOptions}
          />
          <SelectField
            label="Scope Creep Risk"
            value={formData.scopeCreepRisk}
            onChange={(e) => handleChange('scopeCreepRisk', e.target.value)}
            options={riskLevels}
          />
          <SelectField
            label="Communication Difficulty"
            value={formData.communicationDifficulty}
            onChange={(e) => handleChange('communicationDifficulty', e.target.value)}
            options={communicationLevels}
          />
          <SelectField
            label="Portfolio Value"
            value={formData.portfolioValue}
            onChange={(e) => handleChange('portfolioValue', e.target.value)}
            options={portfolioValues}
            helpText="High value may justify a slight discount"
          />
        </div>
      </div>
    </div>
  );
}
