// Formatting utilities for display
import { getCountryById } from '../config/geography';

// Format large numbers with K, M, B suffixes
export function formatNumber(num, decimals = 1) {
  if (num === null || num === undefined || isNaN(num)) return '0';

  const absNum = Math.abs(num);
  const sign = num < 0 ? '-' : '';

  if (absNum >= 1e9) {
    return sign + (absNum / 1e9).toFixed(decimals) + 'B';
  }
  if (absNum >= 1e6) {
    return sign + (absNum / 1e6).toFixed(decimals) + 'M';
  }
  if (absNum >= 1e3) {
    return sign + (absNum / 1e3).toFixed(decimals) + 'K';
  }

  return sign + absNum.toLocaleString();
}

// Format currency with appropriate symbol
export function formatCurrency(amount, country = 'uae', compact = true) {
  if (amount === null || amount === undefined || isNaN(amount)) return '-';

  const countryData = getCountryById(country);
  const currency = countryData?.currency || 'AED';
  const symbol = countryData?.currencySymbol || 'AED';

  if (compact) {
    return `${symbol} ${formatNumber(amount)}`;
  }

  return new Intl.NumberFormat('en-AE', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
}

// Format percentage with optional decimal places
export function formatPercent(value, decimals = 1) {
  if (value === null || value === undefined || isNaN(value)) return '0%';
  return `${value.toFixed(decimals)}%`;
}

// Format percentage with sign for trends
export function formatTrend(value, decimals = 1) {
  if (value === null || value === undefined || isNaN(value)) return '0%';
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(decimals)}%`;
}

// Format time duration (hours/days)
export function formatDuration(hours) {
  if (hours === null || hours === undefined || isNaN(hours)) return '-';

  if (hours < 1) {
    return `${Math.round(hours * 60)}m`;
  }
  if (hours < 24) {
    return `${hours.toFixed(1)}h`;
  }
  const days = hours / 24;
  return `${days.toFixed(1)}d`;
}

// Format date for display
export function formatDate(date, format = 'short') {
  if (!date) return '-';

  const d = new Date(date);

  switch (format) {
    case 'short':
      return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
    case 'medium':
      return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    case 'long':
      return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
    case 'iso':
      return d.toISOString().split('T')[0];
    default:
      return d.toLocaleDateString('en-GB');
  }
}

// Format month/year
export function formatMonthYear(year, month) {
  const date = new Date(year, month - 1, 1);
  return date.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
}

// Get period label
export function getPeriodLabel(period, year, month) {
  const monthName = new Date(year, month - 1, 1).toLocaleDateString('en-GB', { month: 'short' });

  switch (period) {
    case 'mtd':
      return `${monthName} ${year}`;
    case 'qtd':
      const quarter = Math.ceil(month / 3);
      return `Q${quarter} ${year}`;
    case 'ytd':
      return `YTD ${year}`;
    default:
      return `${monthName} ${year}`;
  }
}

// Format conversion rate with color indicator
export function formatConversionWithStatus(rate, target) {
  const value = formatPercent(rate);
  const ratio = target > 0 ? rate / target : 1;

  let status;
  if (ratio >= 1) status = 'green';
  else if (ratio >= 0.8) status = 'amber';
  else status = 'red';

  return { value, status };
}

// Format number change with arrow
export function formatChange(current, previous) {
  if (previous === 0) {
    return { change: current, percent: 0, direction: current > 0 ? 'up' : 'neutral' };
  }

  const change = current - previous;
  const percent = (change / previous) * 100;
  const direction = change > 0 ? 'up' : change < 0 ? 'down' : 'neutral';

  return { change, percent, direction };
}

// Get status color classes
export function getStatusClasses(status) {
  const classes = {
    green: {
      text: 'text-green-600 dark:text-green-400',
      bg: 'bg-green-100 dark:bg-green-900/30',
      border: 'border-green-200 dark:border-green-800'
    },
    amber: {
      text: 'text-amber-600 dark:text-amber-400',
      bg: 'bg-amber-100 dark:bg-amber-900/30',
      border: 'border-amber-200 dark:border-amber-800'
    },
    red: {
      text: 'text-red-600 dark:text-red-400',
      bg: 'bg-red-100 dark:bg-red-900/30',
      border: 'border-red-200 dark:border-red-800'
    }
  };

  return classes[status] || classes.amber;
}

// Format for chart tooltips
export function formatTooltipValue(value, type = 'number') {
  switch (type) {
    case 'currency':
      return formatCurrency(value, 'uae', false);
    case 'percent':
      return formatPercent(value);
    case 'number':
    default:
      return value.toLocaleString();
  }
}

// Truncate text with ellipsis
export function truncate(text, maxLength = 20) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + '...';
}

export default {
  formatNumber,
  formatCurrency,
  formatPercent,
  formatTrend,
  formatDuration,
  formatDate,
  formatMonthYear,
  getPeriodLabel,
  formatConversionWithStatus,
  formatChange,
  getStatusClasses,
  formatTooltipValue,
  truncate
};
