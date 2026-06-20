const STORAGE_KEY = 'freelance_pricing_estimates';

export function getSavedEstimates() {
  try {
    const estimates = localStorage.getItem(STORAGE_KEY);
    return estimates ? JSON.parse(estimates) : [];
  } catch (error) {
    console.error('Error reading from localStorage', error);
    return [];
  }
}

export function saveEstimate(estimate) {
  try {
    const estimates = getSavedEstimates();
    const newEstimate = {
      ...estimate,
      id: crypto.randomUUID(),
      dateCreated: new Date().toISOString(),
      status: estimate.status || 'Draft'
    };
    estimates.push(newEstimate);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(estimates));
    return newEstimate;
  } catch (error) {
    console.error('Error saving to localStorage', error);
    return null;
  }
}

export function updateEstimate(id, updatedData) {
  try {
    const estimates = getSavedEstimates();
    const index = estimates.findIndex(e => e.id === id);
    if (index !== -1) {
      estimates[index] = { ...estimates[index], ...updatedData };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(estimates));
      return estimates[index];
    }
    return null;
  } catch (error) {
    console.error('Error updating localStorage', error);
    return null;
  }
}

export function deleteEstimate(id) {
  try {
    const estimates = getSavedEstimates();
    const filtered = estimates.filter(e => e.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.error('Error deleting from localStorage', error);
    return false;
  }
}
