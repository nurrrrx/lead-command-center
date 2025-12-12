// Navigation utilities

// Navigate with filters preserved in URL
export function navigateWithFilters(navigate, path, filters = {}) {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== 'all') {
      params.set(key, String(value));
    }
  });

  const queryString = params.toString();
  const fullPath = queryString ? `${path}?${queryString}` : path;

  navigate(fullPath);
}

// Parse filters from URL search params
export function parseFiltersFromURL(searchParams) {
  const filters = {};

  const validKeys = ['period', 'year', 'month', 'country', 'brand', 'channel', 'branch'];

  validKeys.forEach(key => {
    const value = searchParams.get(key);
    if (value) {
      // Convert numeric values
      if (['year', 'month'].includes(key)) {
        filters[key] = parseInt(value, 10);
      } else {
        filters[key] = value;
      }
    }
  });

  return filters;
}

// Build URL with current filters
export function buildURLWithFilters(basePath, filters) {
  const params = new URLSearchParams();

  if (filters.period && filters.period !== 'mtd') {
    params.set('period', filters.period);
  }
  if (filters.country && filters.country !== 'all') {
    params.set('country', filters.country);
  }
  if (filters.brand && filters.brand !== 'all') {
    params.set('brand', filters.brand);
  }
  if (filters.channel && filters.channel !== 'all') {
    params.set('channel', filters.channel);
  }
  if (filters.branch && filters.branch !== 'all') {
    params.set('branch', filters.branch);
  }

  const queryString = params.toString();
  return queryString ? `${basePath}?${queryString}` : basePath;
}

// Navigation paths
export const paths = {
  dashboard: '/',
  acquisition: '/acquisition',
  cec: '/cec',
  conversion: '/conversion',
  reengagement: '/reengagement',
  marketing: '/marketing',
  product: '/product',
  trends: '/trends',
  aging: '/aging',
  simulator: '/simulator',
  aiBriefing: '/ai-briefing'
};

// Navigate to simulator with specific scenario
export function navigateToSimulator(navigate, scenario = {}) {
  const params = new URLSearchParams();

  if (scenario.contactRate) params.set('contactRate', scenario.contactRate);
  if (scenario.hotLeadRate) params.set('hotLeadRate', scenario.hotLeadRate);
  if (scenario.testDriveRate) params.set('testDriveRate', scenario.testDriveRate);
  if (scenario.conversionRate) params.set('conversionRate', scenario.conversionRate);
  if (scenario.preset) params.set('preset', scenario.preset);

  const queryString = params.toString();
  navigate(`/simulator${queryString ? `?${queryString}` : ''}`);
}

// Navigate to branch details
export function navigateToBranch(navigate, branchId, filters = {}) {
  navigateWithFilters(navigate, '/conversion', { ...filters, branch: branchId });
}

// Navigate to source details
export function navigateToSource(navigate, sourceId, filters = {}) {
  navigateWithFilters(navigate, '/acquisition', { ...filters, source: sourceId });
}

export default {
  navigateWithFilters,
  parseFiltersFromURL,
  buildURLWithFilters,
  paths,
  navigateToSimulator,
  navigateToBranch,
  navigateToSource
};
