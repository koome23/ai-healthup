/**
 * General utility functions
 */

/**
 * Format a number with appropriate unit
 */
export function formatMetricValue(value: number, unit: string): string {
  if (unit === 'count' || unit === 'bpm') {
    return Math.round(value).toString();
  }
  if (unit === 'kcal') {
    return `${Math.round(value)} ${unit}`;
  }
  if (unit === 'mi' || unit === 'km') {
    return `${value.toFixed(2)} ${unit}`;
  }
  return `${value} ${unit}`;
}

/**
 * Format date for display
 */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Calculate date range for a time period
 */
export function getDateRange(period: string): { start: Date; end: Date } {
  const end = new Date();
  const start = new Date();
  
  switch (period) {
    case 'today':
      start.setHours(0, 0, 0, 0);
      break;
    case 'last7days':
      start.setDate(start.getDate() - 7);
      break;
    case 'last30days':
      start.setDate(start.getDate() - 30);
      break;
    case 'last90days':
      start.setDate(start.getDate() - 90);
      break;
    case 'lastYear':
      start.setFullYear(start.getFullYear() - 1);
      break;
    default:
      start.setFullYear(2000); // All time
  }
  
  return { start, end };
}

/**
 * Combine class names (cn utility)
 * Useful for conditional styling
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

