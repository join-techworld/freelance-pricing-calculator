import React from 'react';
import InputField from './InputField';
import SelectField from './SelectField';
import { serviceCategories } from '../data/serviceCategories';

export default function SimpleCalculator({ formData, handleChange, handleCategoryChange }) {
  const currentCategory = serviceCategories.find(c => c.id === formData.serviceCategory);

  const skillLevels = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
  const complexities = ['Low', 'Medium', 'High'];
  const clientTypes = ['Individual', 'Creator', 'Small Business', 'Startup', 'Corporate'];
  const deadlines = ['Flexible', 'Normal', 'Rush'];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Project Details</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <SelectField
            label="Service Category"
            value={formData.serviceCategory}
            onChange={handleCategoryChange}
            options={serviceCategories.map(c => ({ value: c.id, label: c.name }))}
            helpText={currentCategory ? currentCategory.description : ''}
          />
        </div>

        <div>
          <SelectField
            label="Specific Service Type"
            value={formData.specificService}
            onChange={(e) => handleChange('specificService', e.target.value)}
            options={currentCategory ? currentCategory.examples : []}
          />
        </div>

        <SelectField
          label="Skill Level"
          value={formData.skillLevel}
          onChange={(e) => handleChange('skillLevel', e.target.value)}
          options={skillLevels}
        />

        <div className="grid grid-cols-2 gap-4">
          <InputField
            label="Estimated Hours"
            type="number"
            min="0"
            step="0.5"
            value={formData.estimatedHours}
            onChange={(e) => handleChange('estimatedHours', e.target.value)}
            helpText="How long will this take you?"
          />
          <InputField
            label="Desired Hourly Rate"
            type="number"
            min="0"
            prefix="$"
            value={formData.desiredRate}
            onChange={(e) => handleChange('desiredRate', e.target.value)}
            helpText="Your target rate"
          />
        </div>

        <SelectField
          label="Project Complexity"
          value={formData.complexity}
          onChange={(e) => handleChange('complexity', e.target.value)}
          options={complexities}
          helpText="Higher complexity increases price"
        />

        <SelectField
          label="Client Type"
          value={formData.clientType}
          onChange={(e) => handleChange('clientType', e.target.value)}
          options={clientTypes}
          helpText="Corporate clients often expect higher rates"
        />

        <SelectField
          label="Deadline"
          value={formData.deadline}
          onChange={(e) => handleChange('deadline', e.target.value)}
          options={deadlines}
          helpText="Rush jobs incur a premium"
        />

        <InputField
          label="Number of Revisions Included"
          type="number"
          min="0"
          value={formData.revisions}
          onChange={(e) => handleChange('revisions', e.target.value)}
          helpText="More than 2 revisions will increase price"
        />
      </div>
    </div>
  );
}
