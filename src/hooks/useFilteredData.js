// Central hook for accessing filtered data
import { useMemo } from 'react';
import { useFilters } from '@/context/FilterContext';
import { getMasterData } from '@/data/generators/masterData';
import {
  applyFilters,
  aggregateMetrics,
  calculateRates,
  aggregateBy,
  aggregateByDate,
  calculateTrends,
  getPreviousPeriodData,
  aggregateLossReasons,
  aggregateAgingBuckets,
  getFunnelData
} from '@/data/utils/aggregators';
import { getTarget } from '@/data/config/targets';

export function useFilteredData() {
  const { filters, dateRange } = useFilters();

  return useMemo(() => {
    const allData = getMasterData();
    const filtered = applyFilters(allData, filters);
    const previousPeriod = getPreviousPeriodData(allData, filters);

    // Core metrics
    const metrics = aggregateMetrics(filtered);
    const rates = calculateRates(metrics);
    const trends = calculateTrends(filtered, previousPeriod);

    // Funnel data
    const funnel = getFunnelData(filtered);

    // Aggregations by dimension
    const byBranch = aggregateBy(filtered, 'branch');
    const byBrand = aggregateBy(filtered, 'brand');
    const byChannel = aggregateBy(filtered, 'channel');
    const bySource = aggregateBy(filtered, 'source');
    const byModel = aggregateBy(filtered, 'model');

    // Time series
    const dailyTrend = aggregateByDate(filtered, 'day');
    const weeklyTrend = aggregateByDate(filtered, 'week');
    const monthlyTrend = aggregateByDate(filtered, 'month');

    // Loss and aging
    const lossReasons = aggregateLossReasons(filtered);
    const agingBuckets = aggregateAgingBuckets(filtered);

    // Targets for current filter context
    const targets = {
      contactRate: getTarget('contactRate', filters),
      hotLeadRate: getTarget('hotLeadRate', filters),
      testDriveRate: getTarget('testDriveRate', filters),
      conversionRate: getTarget('conversionRate', filters),
      cpl: getTarget('cpl', filters),
      roi: getTarget('roi', filters),
      responseTime: getTarget('responseTime', filters)
    };

    return {
      // Raw filtered data
      data: filtered,
      recordCount: filtered.length,

      // Aggregated metrics
      metrics,
      rates,
      trends,

      // Funnel
      funnel,

      // By dimension
      byBranch,
      byBrand,
      byChannel,
      bySource,
      byModel,

      // Time series
      dailyTrend,
      weeklyTrend,
      monthlyTrend,

      // Loss and aging
      lossReasons,
      agingBuckets,

      // Targets
      targets,

      // Filter context
      filters,
      dateRange
    };
  }, [filters, dateRange]);
}

export default useFilteredData;
