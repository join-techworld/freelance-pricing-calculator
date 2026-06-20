export function formatCurrency(amount) {
  if (isNaN(amount) || amount === null || amount === undefined) {
    return '$0.00';
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}
