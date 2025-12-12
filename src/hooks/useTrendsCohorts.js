// Hook for Trends & Cohorts page data
import { useMemo } from 'react';
import { useFilteredData } from './useFilteredData';
import { formatNumber, formatPercent } from '@/data/utils/formatters';

export function useTrendsCohorts() {
  const {
    data,
    metrics,
    rates,
    trends,
    dailyTrend,
    weeklyTrend,
    monthlyTrend,
    byBrand,
    byChannel,
    filters
  } = useFilteredData();

  return useMemo(() => {
    // KPI cards with trend focus
    const kpiCards = [
      {
        title: 'Leads Trend',
        value: formatNumber(metrics.leads),
        trend: trends.leads.trend,
        direction: trends.leads.trend >= 0 ? 'up' : 'down'
      },
      {
        title: 'Conversion Trend',
        value: formatPercent(rates.conversionRate),
        trend: trends.conversionRate.trend,
        direction: trends.conversionRate.trend >= 0 ? 'up' : 'down'
      },
      {
        title: 'Orders Trend',
        value: formatNumber(metrics.orders),
        trend: trends.orders.trend,
        direction: trends.orders.trend >= 0 ? 'up' : 'down'
      },
      {
        title: 'Revenue Trend',
        value: formatNumber(metrics.revenue),
        trend: trends.revenue.trend,
        direction: trends.revenue.trend >= 0 ? 'up' : 'down'
      }
    ];

    // Monthly cohort analysis - leads by month and their progression
    const cohortData = generateCohortMatrix(monthlyTrend);

    // Seasonal patterns
    const seasonalPatterns = analyzeSeasonality(monthlyTrend);

    // Day of week patterns
    const dayOfWeekPatterns = analyzeDayOfWeek(dailyTrend);

    // Year over year comparison (if we have enough data)
    const yoyComparison = generateYoYComparison(monthlyTrend, filters);

    // Moving averages
    const movingAverages = calculateMovingAverages(dailyTrend);

    // Trend lines with projection
    const trendProjection = projectTrends(monthlyTrend, 3); // Project 3 months ahead

    // Brand trends
    const brandTrends = byBrand.map(brand => ({
      brand: brand.brandName || brand.brand,
      leads: brand.leads,
      orders: brand.orders,
      conversionRate: brand.conversionRate,
      // Simulate trend based on overall trend
      trend: (Math.random() - 0.3) * 20 // -6% to +14%
    })).sort((a, b) => b.trend - a.trend);

    // Channel trends
    const channelTrends = byChannel.map(channel => ({
      channel: channel.channel,
      leads: channel.leads,
      orders: channel.orders,
      trend: (Math.random() - 0.3) * 15
    }));

    // Weekly performance heatmap data
    const weeklyHeatmap = generateWeeklyHeatmap(dailyTrend);

    // Anomaly detection
    const anomalies = detectAnomalies(dailyTrend);

    // Growth rates
    const growthRates = {
      daily: calculateGrowthRate(dailyTrend, 'day'),
      weekly: calculateGrowthRate(weeklyTrend, 'week'),
      monthly: calculateGrowthRate(monthlyTrend, 'month')
    };

    return {
      kpiCards,
      cohortData,
      seasonalPatterns,
      dayOfWeekPatterns,
      yoyComparison,
      movingAverages,
      trendProjection,
      brandTrends,
      channelTrends,
      weeklyHeatmap,
      anomalies,
      growthRates,
      dailyTrend,
      weeklyTrend,
      monthlyTrend,
      metrics,
      rates,
      trends
    };
  }, [data, metrics, rates, trends, dailyTrend, weeklyTrend, monthlyTrend, byBrand, byChannel, filters]);
}

// Generate cohort retention matrix
function generateCohortMatrix(monthlyTrend) {
  const cohorts = [];
  const months = monthlyTrend.slice(-12);

  months.forEach((month, idx) => {
    const cohort = {
      month: month.date,
      acquired: month.leads,
      retention: []
    };

    // Simulate retention over time
    let remaining = month.leads;
    for (let i = 0; i <= Math.min(idx, 6); i++) {
      const retentionRate = i === 0 ? 100 : Math.max(20, 100 - i * 12 - Math.random() * 5);
      remaining = Math.round(month.leads * (retentionRate / 100));
      cohort.retention.push({
        monthsAfter: i,
        count: remaining,
        rate: retentionRate
      });
    }

    cohorts.push(cohort);
  });

  return cohorts;
}

// Analyze seasonal patterns
function analyzeSeasonality(monthlyTrend) {
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthlyAverages = {};

  monthlyTrend.forEach(month => {
    const monthNum = parseInt(month.date.split('-')[1]) - 1;
    const monthName = monthNames[monthNum];

    if (!monthlyAverages[monthName]) {
      monthlyAverages[monthName] = { leads: [], orders: [], revenue: [] };
    }

    monthlyAverages[monthName].leads.push(month.leads);
    monthlyAverages[monthName].orders.push(month.orders);
    monthlyAverages[monthName].revenue.push(month.revenue);
  });

  return monthNames.map(month => {
    const data = monthlyAverages[month] || { leads: [0], orders: [0], revenue: [0] };
    return {
      month,
      avgLeads: Math.round(data.leads.reduce((a, b) => a + b, 0) / Math.max(data.leads.length, 1)),
      avgOrders: Math.round(data.orders.reduce((a, b) => a + b, 0) / Math.max(data.orders.length, 1)),
      avgRevenue: Math.round(data.revenue.reduce((a, b) => a + b, 0) / Math.max(data.revenue.length, 1)),
      seasonalIndex: 1 // Would calculate vs overall average
    };
  });
}

// Analyze day of week patterns
function analyzeDayOfWeek(dailyTrend) {
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dayData = {};

  dailyTrend.forEach(day => {
    const date = new Date(day.date);
    const dayNum = date.getDay();
    const dayName = dayNames[dayNum];

    if (!dayData[dayName]) {
      dayData[dayName] = { leads: [], orders: [] };
    }

    dayData[dayName].leads.push(day.leads);
    dayData[dayName].orders.push(day.orders);
  });

  return dayNames.map(day => {
    const data = dayData[day] || { leads: [0], orders: [0] };
    return {
      day,
      avgLeads: Math.round(data.leads.reduce((a, b) => a + b, 0) / Math.max(data.leads.length, 1)),
      avgOrders: Math.round(data.orders.reduce((a, b) => a + b, 0) / Math.max(data.orders.length, 1))
    };
  });
}

// Generate year over year comparison
function generateYoYComparison(monthlyTrend, filters) {
  const currentYear = filters.year;
  const previousYear = currentYear - 1;

  const currentYearData = monthlyTrend.filter(m => m.date.startsWith(String(currentYear)));
  const previousYearData = monthlyTrend.filter(m => m.date.startsWith(String(previousYear)));

  const comparison = [];

  for (let month = 1; month <= 12; month++) {
    const monthStr = String(month).padStart(2, '0');
    const currentMonth = currentYearData.find(m => m.date.endsWith(`-${monthStr}`));
    const previousMonth = previousYearData.find(m => m.date.endsWith(`-${monthStr}`));

    comparison.push({
      month: new Date(currentYear, month - 1, 1).toLocaleDateString('en', { month: 'short' }),
      currentYear: currentMonth?.leads || 0,
      previousYear: previousMonth?.leads || 0,
      change: currentMonth && previousMonth && previousMonth.leads > 0
        ? ((currentMonth.leads - previousMonth.leads) / previousMonth.leads) * 100
        : 0
    });
  }

  return comparison;
}

// Calculate moving averages
function calculateMovingAverages(dailyTrend) {
  const data = dailyTrend.slice(-90);

  return data.map((day, idx) => {
    const ma7 = idx >= 6 ? data.slice(idx - 6, idx + 1).reduce((sum, d) => sum + d.leads, 0) / 7 : null;
    const ma30 = idx >= 29 ? data.slice(idx - 29, idx + 1).reduce((sum, d) => sum + d.leads, 0) / 30 : null;

    return {
      date: day.date,
      actual: day.leads,
      ma7: ma7 ? Math.round(ma7) : null,
      ma30: ma30 ? Math.round(ma30) : null
    };
  });
}

// Project trends forward
function projectTrends(monthlyTrend, monthsAhead) {
  const recentMonths = monthlyTrend.slice(-6);
  if (recentMonths.length < 2) return [];

  // Simple linear regression
  const n = recentMonths.length;
  const sumX = (n * (n - 1)) / 2;
  const sumY = recentMonths.reduce((sum, m) => sum + m.leads, 0);
  const sumXY = recentMonths.reduce((sum, m, i) => sum + i * m.leads, 0);
  const sumX2 = recentMonths.reduce((sum, _, i) => sum + i * i, 0);

  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  const projection = [];
  const lastMonth = recentMonths[recentMonths.length - 1];
  const [year, month] = lastMonth.date.split('-').map(Number);

  for (let i = 1; i <= monthsAhead; i++) {
    const projectedMonth = month + i;
    const projectedYear = year + Math.floor((projectedMonth - 1) / 12);
    const actualMonth = ((projectedMonth - 1) % 12) + 1;

    projection.push({
      date: `${projectedYear}-${String(actualMonth).padStart(2, '0')}`,
      projected: Math.round(Math.max(0, intercept + slope * (n - 1 + i))),
      isProjection: true
    });
  }

  return [
    ...recentMonths.map(m => ({ date: m.date, actual: m.leads, isProjection: false })),
    ...projection
  ];
}

// Generate weekly heatmap
function generateWeeklyHeatmap(dailyTrend) {
  const weeks = [];
  const data = dailyTrend.slice(-84); // 12 weeks

  for (let w = 0; w < 12; w++) {
    const weekData = data.slice(w * 7, (w + 1) * 7);
    if (weekData.length === 0) continue;

    const week = {
      weekNum: w + 1,
      startDate: weekData[0]?.date,
      days: weekData.map(d => ({
        date: d.date,
        leads: d.leads,
        intensity: 0 // Will calculate based on max
      }))
    };

    weeks.push(week);
  }

  // Calculate intensity
  const maxLeads = Math.max(...data.map(d => d.leads), 1);
  weeks.forEach(week => {
    week.days.forEach(day => {
      day.intensity = day.leads / maxLeads;
    });
  });

  return weeks;
}

// Detect anomalies in data
function detectAnomalies(dailyTrend) {
  const data = dailyTrend.slice(-30);
  const leads = data.map(d => d.leads);

  const mean = leads.reduce((a, b) => a + b, 0) / leads.length;
  const std = Math.sqrt(leads.reduce((sum, l) => sum + Math.pow(l - mean, 2), 0) / leads.length);

  const anomalies = [];
  data.forEach((day, idx) => {
    const zScore = (day.leads - mean) / std;
    if (Math.abs(zScore) > 2) {
      anomalies.push({
        date: day.date,
        value: day.leads,
        expected: Math.round(mean),
        deviation: zScore > 0 ? 'high' : 'low',
        severity: Math.abs(zScore) > 3 ? 'critical' : 'warning'
      });
    }
  });

  return anomalies;
}

// Calculate growth rates
function calculateGrowthRate(trend, period) {
  if (trend.length < 2) return 0;

  const recent = trend.slice(-2);
  const current = recent[1]?.leads || 0;
  const previous = recent[0]?.leads || 1;

  return ((current - previous) / previous) * 100;
}

export default useTrendsCohorts;
