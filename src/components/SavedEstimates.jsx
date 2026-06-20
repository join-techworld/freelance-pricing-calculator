import React, { useState, useEffect } from 'react';
import { Trash2, Copy, Edit2, Calendar } from 'lucide-react';
import { getSavedEstimates, deleteEstimate, updateEstimate } from '../utils/localStorage';
import { formatCurrency } from '../utils/formatCurrency';

export default function SavedEstimates({ onLoadEstimate }) {
  const [estimates, setEstimates] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');

  useEffect(() => {
    setEstimates(getSavedEstimates().reverse());
  }, []);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this estimate?')) {
      if (deleteEstimate(id)) {
        setEstimates(estimates.filter(e => e.id !== id));
      }
    }
  };

  const startEdit = (estimate) => {
    setEditingId(estimate.id);
    setEditName(estimate.projectName || 'Untitled Project');
  };

  const saveEdit = (id) => {
    const updated = updateEstimate(id, { projectName: editName });
    if (updated) {
      setEstimates(estimates.map(e => e.id === id ? updated : e));
    }
    setEditingId(null);
  };

  const updateStatus = (id, newStatus) => {
    const updated = updateEstimate(id, { status: newStatus });
    if (updated) {
      setEstimates(estimates.map(e => e.id === id ? updated : e));
    }
  };

  if (estimates.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-12 text-center">
        <div className="bg-white dark:bg-slate-900 rounded-xl p-12 border border-slate-200 dark:border-slate-800">
          <Calendar className="mx-auto h-12 w-12 text-slate-400 mb-4" />
          <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">No saved estimates</h3>
          <p className="text-slate-500 dark:text-slate-400">
            Create an estimate in the calculator and click "Save" to see it here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-8">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Saved Estimates</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {estimates.map((estimate) => (
          <div key={estimate.id} className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
            <div className="p-5 flex-grow">
              <div className="flex justify-between items-start mb-3">
                {editingId === estimate.id ? (
                  <div className="flex items-center w-full space-x-2">
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="flex-grow text-sm border border-slate-300 rounded px-2 py-1 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                      autoFocus
                    />
                    <button onClick={() => saveEdit(estimate.id)} className="text-green-600 text-xs font-medium">Save</button>
                  </div>
                ) : (
                  <h3 className="font-bold text-slate-900 dark:text-white flex-grow truncate mr-2">
                    {estimate.projectName || 'Untitled Project'}
                  </h3>
                )}
                {!editingId && (
                  <button onClick={() => startEdit(estimate)} className="text-slate-400 hover:text-blue-500 transition-colors flex-shrink-0">
                    <Edit2 size={16} />
                  </button>
                )}
              </div>

              <div className="text-xs text-slate-500 dark:text-slate-400 mb-4 flex items-center">
                <Calendar size={12} className="mr-1" />
                {new Date(estimate.dateCreated).toLocaleDateString()}
              </div>

              <div className="mb-4">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Recommended Price</p>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {formatCurrency(estimate.results?.finalQuote || estimate.results?.finalPrice || 0)}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs px-2 py-1 rounded">
                  {estimate.formData?.serviceCategory}
                </span>
                <span className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs px-2 py-1 rounded">
                  {estimate.isAdvanced ? 'Advanced' : 'Simple'}
                </span>
              </div>

              <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400 block mb-1">Status</label>
                <select
                  value={estimate.status || 'Draft'}
                  onChange={(e) => updateStatus(estimate.id, e.target.value)}
                  className="w-full text-sm border-0 bg-slate-50 dark:bg-slate-800 rounded py-1.5 px-2 text-slate-700 dark:text-slate-300 focus:ring-0"
                >
                  <option value="Draft">Draft</option>
                  <option value="Sent">Sent</option>
                  <option value="Accepted">Accepted</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/50 p-3 flex justify-between border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => handleDelete(estimate.id)}
                className="text-slate-400 hover:text-red-500 transition-colors p-1"
                title="Delete"
              >
                <Trash2 size={18} />
              </button>
              <button
                onClick={() => onLoadEstimate(estimate)}
                className="flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
              >
                <Copy size={16} className="mr-1" /> Load
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
