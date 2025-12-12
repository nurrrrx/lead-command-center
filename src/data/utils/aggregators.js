// Data filtering and aggregation utilities
import { getMasterData } from '../generators/masterData';

// Filter data by date range
export function filterByDateRange(data, startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);

  return data.filter(record => {
    const recordDate = new Date(record.date);
    return recordDate >= start && recordDate <= end;
  });
}

// Filter by period (MTD, QTD, YTD)
export function filterByPeriod(data, period, year, month) {
  let startDate, endDate;

  switch (period) {
    case 'mtd':
      startDate = new Date(year, month - 1, 1);
      endDate = new Date(year, month, 0); // Last day of month
      break;
    case 'qtd':
      const quarterStart = Math.floor((month - 1) / 3) * 3;
      startDate = new Date(year, quarterStart, 1);
      endDate = new Date(year, month, 0);
      break;
    case 'ytd':
      startDate = new Date(year, 0, 1);
      endDate = new Date(year, month, 0);
      break;
    default:
      startDate = new Date(year, month - 1, 1);
      endDate = new Date(year, month, 0);
  }

  return filterByDateRange(data, startDate, endDate);
}

// Filter by country
export function filterByCountry(data, country) {
  if (country === 'all') return data;
  return data.filter(record => record.country === country);
}

// Filter by brand
export function filterByBrand(data, brand) {
  if (brand === 'all') return data;
  return data.filter(record => record.brand === brand);
}

// Filter by channel
export function filterByChannel(data, channel) {
  if (channel === 'all') return data;
  return data.filter(record => record.channel === channel);
}

// Filter by branch
export function filterByBranch(data, branch) {
  if (branch === 'all') return data;
  return data.filter(record => record.branch === branch);
}

// Apply all filters
export function applyFilters(data, filters) {
  let filtered = data;

  // Apply date/period filter
  if (filters.period === 'custom' && filters.dateRange?.start && filters.dateRange?.end) {
    filtered = filterByDateRange(filtered, filters.dateRange.start, filters.dateRange.end);
  } else {
    filtered = filterByPeriod(filtered, filters.period, filters.year, filters.month);
  }

  // Apply dimension filters
  filtered = filterByCountry(filtered, filters.country);
  filtered = filterByBrand(filtered, filters.brand);
  filtered = filterByChannel(filtered, filters.channel);
  filtered = filterByBranch(filtered, filters.branch);

  return filtered;
}

// Aggregate numeric fields
export function aggregateMetrics(data) {
  if (data.length === 0) {
    return {
      leads: 0,
      contacted: 0,
      notContacted: 0,
      hotLeads: 0,
      warmLeads: 0,
      coldLeads: 0,
      testDrives: 0,
      opportunities: 0,
      orders: 0,
      invoices: 0,
      revenue: 0,
      cost: 0,
      profit: 0,
      avgResponseTime: 0,
      avgLeadAge: 0
    };
  }

  const sum = (field) => data.reduce((acc, r) => acc + (r[field] || 0), 0);
  const avg = (field) => {
    const values = data.filter(r => r[field] !== undefined && r[field] !== null);
    if (values.length === 0) return 0;
    return values.reduce((acc, r) => acc + r[field], 0) / values.length;
  };

  return {
    leads: sum('leads'),
    contacted: sum('contacted'),
    notContacted: sum('notContacted'),
    hotLeads: sum('hotLeads'),
    warmLeads: sum('warmLeads'),
    coldLeads: sum('coldLeads'),
    testDrives: sum('testDrives'),
    opportunities: sum('opportunities'),
    orders: sum('orders'),
    invoices: sum('invoices'),
    revenue: sum('revenue'),
    cost: sum('cost'),
    profit: sum('profit'),
    avgResponseTime: avg('avgResponseTime'),
    avgLeadAge: avg('avgLeadAge')
  };
}

// Calculate conversion rates from aggregated metrics
export function calculateRates(metrics) {
  const safeRate = (num, denom) => denom > 0 ? (num / denom) * 100 : 0;

  return {
    contactRate: safeRate(metrics.contacted, metrics.leads),
    hotLeadRate: safeRate(metrics.hotLeads, metrics.contacted),
    testDriveRate: safeRate(metrics.testDrives, metrics.hotLeads),
    opportunityRate: safeRate(metrics.opportunities, metrics.testDrives),
    conversionRate: safeRate(metrics.orders, metrics.opportunities),
    invoiceRate: safeRate(metrics.invoices, metrics.orders),
    overallConversion: safeRate(metrics.orders, metrics.leads),
    cpl: metrics.leads > 0 ? metrics.cost / metrics.leads : 0,
    cpo: metrics.orders > 0 ? metrics.cost / metrics.orders : 0,
    roi: metrics.cost > 0 ? ((metrics.revenue - metrics.cost) / metrics.cost) * 100 : 0,
    avgDealSize: metrics.invoices > 0 ? metrics.revenue / metrics.invoices : 0
  };
}

// Group by a dimension and aggregate
export function aggregateBy(data, groupByField) {
  const groups = {};

  data.forEach(record => {
    const key = record[groupByField];
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(record);
  });

  const results = Object.entries(groups).map(([key, records]) => {
    const metrics = aggregateMetrics(records);
    const rates = calculateRates(metrics);

    // Get display name from first record if available
    const firstRecord = records[0];
    const nameFields = {
      brand: firstRecord?.brandName,
      branch: firstRecord?.branchName,
      source: firstRecord?.sourceName,
      model: firstRecord?.model,
      channel: firstRecord?.channel
    };

    return {
      [groupByField]: key,
      [`${groupByField}Name`]: nameFields[groupByField] || key,
      // Also include additional context fields
      ...(groupByField === 'brand' && { brandSegment: firstRecord?.brandSegment }),
      ...(groupByField === 'branch' && { branchCity: firstRecord?.branchCity, branchSize: firstRecord?.branchSize }),
      ...(groupByField === 'source' && { sourceCategory: firstRecord?.sourceCategory, sourceType: firstRecord?.sourceType }),
      ...(groupByField === 'model' && { modelSegment: firstRecord?.modelSegment, modelTier: firstRecord?.modelTier }),
      ...metrics,
      ...rates,
      recordCount: records.length
    };
  });

  return results;
}

// Aggregate by date for time series
export function aggregateByDate(data, groupBy = 'day') {
  const groups = {};

  data.forEach(record => {
    let key;
    switch (groupBy) {
      case 'day':
        key = record.date;
        break;
      case 'week':
        const d = new Date(record.date);
        const weekStart = new Date(d);
        weekStart.setDate(d.getDate() - d.getDay());
        key = weekStart.toISOString().split('T')[0];
        break;
      case 'month':
        key = `${record.year}-${String(record.month).padStart(2, '0')}`;
        break;
      default:
        key = record.date;
    }

    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(record);
  });

  const results = Object.entries(groups)
    .map(([date, records]) => ({
      date,
      ...aggregateMetrics(records),
      ...calculateRates(aggregateMetrics(records))
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  return results;
}

// Calculate trends vs previous period
export function calculateTrends(currentData, previousData) {
  const current = aggregateMetrics(currentData);
  const previous = aggregateMetrics(previousData);
  const currentRates = calculateRates(current);
  const previousRates = calculateRates(previous);

  const trend = (curr, prev) => {
    if (prev === 0) return curr > 0 ? 100 : 0;
    return ((curr - prev) / prev) * 100;
  };

  return {
    leads: { value: current.leads, trend: trend(current.leads, previous.leads) },
    contacted: { value: current.contacted, trend: trend(current.contacted, previous.contacted) },
    hotLeads: { value: current.hotLeads, trend: trend(current.hotLeads, previous.hotLeads) },
    testDrives: { value: current.testDrives, trend: trend(current.testDrives, previous.testDrives) },
    opportunities: { value: current.opportunities, trend: trend(current.opportunities, previous.opportunities) },
    orders: { value: current.orders, trend: trend(current.orders, previous.orders) },
    invoices: { value: current.invoices, trend: trend(current.invoices, previous.invoices) },
    revenue: { value: current.revenue, trend: trend(current.revenue, previous.revenue) },
    cost: { value: current.cost, trend: trend(current.cost, previous.cost) },
    profit: { value: current.profit, trend: trend(current.profit, previous.profit) },
    contactRate: { value: currentRates.contactRate, trend: trend(currentRates.contactRate, previousRates.contactRate) },
    hotLeadRate: { value: currentRates.hotLeadRate, trend: trend(currentRates.hotLeadRate, previousRates.hotLeadRate) },
    conversionRate: { value: currentRates.conversionRate, trend: trend(currentRates.conversionRate, previousRates.conversionRate) },
    overallConversion: { value: currentRates.overallConversion, trend: trend(currentRates.overallConversion, previousRates.overallConversion) },
    cpl: { value: currentRates.cpl, trend: trend(currentRates.cpl, previousRates.cpl) },
    roi: { value: currentRates.roi, trend: trend(currentRates.roi, previousRates.roi) }
  };
}

// Get previous period data for comparison
export function getPreviousPeriodData(data, filters) {
  const { period, year, month } = filters;

  let prevYear = year;
  let prevMonth = month;

  switch (period) {
    case 'mtd':
      prevMonth = month - 1;
      if (prevMonth < 1) {
        prevMonth = 12;
        prevYear = year - 1;
      }
      break;
    case 'qtd':
      prevMonth = month - 3;
      if (prevMonth < 1) {
        prevMonth += 12;
        prevYear = year - 1;
      }
      break;
    case 'ytd':
      prevYear = year - 1;
      break;
    default:
      prevMonth = month - 1;
      if (prevMonth < 1) {
        prevMonth = 12;
        prevYear = year - 1;
      }
  }

  const prevFilters = { ...filters, year: prevYear, month: prevMonth };
  return applyFilters(data, prevFilters);
}

// Aggregate loss reasons
export function aggregateLossReasons(data) {
  const reasons = {};

  data.forEach(record => {
    if (record.lossReasons) {
      Object.entries(record.lossReasons).forEach(([reason, count]) => {
        reasons[reason] = (reasons[reason] || 0) + count;
      });
    }
  });

  const total = Object.values(reasons).reduce((sum, count) => sum + count, 0);

  return Object.entries(reasons)
    .map(([reason, count]) => ({
      reason,
      count,
      percentage: total > 0 ? (count / total) * 100 : 0
    }))
    .sort((a, b) => b.count - a.count);
}

// Aggregate aging buckets
export function aggregateAgingBuckets(data) {
  const buckets = {};

  data.forEach(record => {
    if (record.aging) {
      Object.entries(record.aging).forEach(([bucket, count]) => {
        buckets[bucket] = (buckets[bucket] || 0) + count;
      });
    }
  });

  const orderedBuckets = ['0-2h', '2-4h', '4-8h', '8-24h', '1-3d', '3-7d', '7-14d', '14d+'];
  const total = Object.values(buckets).reduce((sum, count) => sum + count, 0);

  return orderedBuckets.map(bucket => ({
    bucket,
    count: buckets[bucket] || 0,
    percentage: total > 0 ? ((buckets[bucket] || 0) / total) * 100 : 0
  }));
}

// Get funnel data for visualization
export function getFunnelData(data) {
  const metrics = aggregateMetrics(data);

  return [
    { stage: 'Leads', value: metrics.leads, dropoff: 0 },
    { stage: 'Contacted', value: metrics.contacted, dropoff: metrics.leads - metrics.contacted },
    { stage: 'Hot Leads', value: metrics.hotLeads, dropoff: metrics.contacted - metrics.hotLeads },
    { stage: 'Test Drives', value: metrics.testDrives, dropoff: metrics.hotLeads - metrics.testDrives },
    { stage: 'Opportunities', value: metrics.opportunities, dropoff: metrics.testDrives - metrics.opportunities },
    { stage: 'Orders', value: metrics.orders, dropoff: metrics.opportunities - metrics.orders },
    { stage: 'Invoices', value: metrics.invoices, dropoff: metrics.orders - metrics.invoices }
  ].map((stage, idx, arr) => ({
    ...stage,
    conversionFromPrevious: idx > 0 && arr[idx - 1].value > 0
      ? (stage.value / arr[idx - 1].value) * 100
      : 100,
    conversionFromStart: metrics.leads > 0
      ? (stage.value / metrics.leads) * 100
      : 100
  }));
}

// Main filtered data function
export function getFilteredData(filters) {
  const allData = getMasterData();
  return applyFilters(allData, filters);
}

export default {
  filterByDateRange,
  filterByPeriod,
  filterByCountry,
  filterByBrand,
  filterByChannel,
  filterByBranch,
  applyFilters,
  aggregateMetrics,
  calculateRates,
  aggregateBy,
  aggregateByDate,
  calculateTrends,
  getPreviousPeriodData,
  aggregateLossReasons,
  aggregateAgingBuckets,
  getFunnelData,
  getFilteredData
};
