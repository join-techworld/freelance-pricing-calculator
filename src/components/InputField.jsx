import React from 'react';

export default function InputField({
  label,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  helpText = '',
  min,
  step,
  prefix = ''
}) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
        {label}
      </label>
      <div className="relative rounded-md shadow-sm">
        {prefix && (
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <span className="text-slate-500 sm:text-sm">{prefix}</span>
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={onChange}
          min={min}
          step={step}
          className={`block w-full rounded-md border-0 py-2 text-slate-900 dark:text-white dark:bg-slate-800 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 ${prefix ? 'pl-7' : 'pl-3'}`}
          placeholder={placeholder}
        />
      </div>
      {helpText && (
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{helpText}</p>
      )}
    </div>
  );
}
