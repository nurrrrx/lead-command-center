export const formatNumber = (num) => {
  if (num >= 1000000000) {
    return (num / 1000000000).toFixed(2) + 'B';
  }
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toLocaleString();
};

export const formatCurrency = (amount, currency = 'AED') => {
  return `${currency} ${formatNumber(amount)}`;
};

export const formatPercentage = (value, decimals = 0) => {
  return `${value.toFixed(decimals)}%`;
};

export const getStatusColor = (percentage, thresholds = { good: 90, warning: 70 }) => {
  if (percentage >= thresholds.good) return 'green';
  if (percentage >= thresholds.warning) return 'amber';
  return 'red';
};

export const getTrendIcon = (trend) => {
  if (trend > 0) return '↑';
  if (trend < 0) return '↓';
  return '→';
};