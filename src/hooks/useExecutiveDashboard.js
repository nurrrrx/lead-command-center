// Hook for Executive Dashboard page data
import { useMemo } from 'react';
import { useFilteredData } from './useFilteredData';
import { formatNumber, formatCurrency, formatPercent } from '@/data/utils/formatters';
import { getStatus } from '@/data/config/targets';

export function useExecutiveDashboard() {
  const {
    metrics,
    rates,
    trends,
    funnel,
    byBranch,
    byChannel,
    dailyTrend,
    targets,
    filters
  } = useFilteredData();

  return useMemo(() => {
    // KPI cards data
    const kpiCards = [
      {
        title: 'Total Leads',
        value: formatNumber(metrics.leads),
        trend: trends.leads.trend,
        trendLabel: `${trends.leads.trend >= 0 ? '+' : ''}${trends.leads.trend.toFixed(1)}% vs prev period`,
        status: 'neutral'
      },
      {
        title: 'Hot Leads',
        value: formatNumber(metrics.hotLeads),
        rate: formatPercent(rates.hotLeadRate),
        trend: trends.hotLeads.trend,
        target: targets.hotLeadRate,
        status: getStatus(rates.hotLeadRate, targets.hotLeadRate)
      },
      {
        title: 'Orders',
        value: formatNumber(metrics.orders),
        trend: trends.orders.trend,
        conversionRate: formatPercent(rates.overallConversion),
        status: getStatus(rates.conversionRate, targets.conversionRate)
      },
      {
        title: 'Revenue',
        value: formatCurrency(metrics.revenue, filters.country === 'all' ? 'uae' : filters.country),
        trend: trends.revenue.trend,
        status: 'neutral'
      },
      {
        title: 'Contact Rate',
        value: formatPercent(rates.contactRate),
        target: targets.contactRate,
        trend: trends.contactRate.trend,
        status: getStatus(rates.contactRate, targets.contactRate)
      },
      {
        title: 'Avg Response Time',
        value: `${metrics.avgResponseTime.toFixed(1)}h`,
        target: `${targets.responseTime}h`,
        status: metrics.avgResponseTime <= targets.responseTime ? 'green' : 'red'
      }
    ];

    // Funnel visualization data
    const funnelData = funnel.map(stage => ({
      name: stage.stage,
      value: stage.value,
      displayValue: formatNumber(stage.value),
      conversionRate: formatPercent(stage.conversionFromPrevious),
      dropoff: stage.dropoff,
      fill: getFunnelColor(stage.stage)
    }));

    // Top performing branches
    const topBranches = [...byBranch]
      .sort((a, b) => b.orders - a.orders)
      .slice(0, 5)
      .map(branch => ({
        name: branch.branchName || branch.branch,
        orders: branch.orders,
        revenue: formatCurrency(branch.revenue),
        conversion: formatPercent(branch.conversionRate)
      }));

    // Channel performance
    const channelPerformance = byChannel.map(channel => ({
      name: channel.channel,
      leads: channel.leads,
      orders: channel.orders,
      conversion: channel.conversionRate,
      roi: channel.roi
    }));

    // Daily trend for chart
    const dailyChartData = dailyTrend.slice(-30).map(day => ({
      date: day.date,
      leads: day.leads,
      hotLeads: day.hotLeads,
      orders: day.orders
    }));

    // Alerts based on performance
    const alerts = generateAlerts(rates, targets, metrics);

    // What-if simulator baseline
    const simulatorBaseline = {
      currentLeads: metrics.leads,
      currentContactRate: rates.contactRate,
      currentHotLeadRate: rates.hotLeadRate,
      currentConversion: rates.conversionRate,
      currentOrders: metrics.orders,
      currentRevenue: metrics.revenue
    };

    return {
      kpiCards,
      funnelData,
      topBranches,
      channelPerformance,
      dailyChartData,
      alerts,
      simulatorBaseline,
      metrics,
      rates,
      trends,
      targets
    };
  }, [metrics, rates, trends, funnel, byBranch, byChannel, dailyTrend, targets, filters]);
}

function getFunnelColor(stage) {
  const colors = {
    'Leads': 'hsl(var(--chart-1))',
    'Contacted': 'hsl(var(--chart-2))',
    'Hot Leads': 'hsl(var(--chart-3))',
    'Test Drives': 'hsl(var(--chart-4))',
    'Opportunities': 'hsl(var(--chart-5))',
    'Orders': 'hsl(var(--primary))',
    'Invoices': 'hsl(var(--primary))'
  };
  return colors[stage] || 'hsl(var(--muted))';
}

function generateAlerts(rates, targets, metrics) {
  const alerts = [];

  if (rates.contactRate < targets.contactRate * 0.8) {
    alerts.push({
      type: 'critical',
      title: 'Contact Rate Below Target',
      message: `Current contact rate is ${rates.contactRate.toFixed(1)}%, target is ${targets.contactRate}%`,
      action: 'Review CEC capacity and response times'
    });
  }

  if (rates.hotLeadRate < targets.hotLeadRate * 0.8) {
    alerts.push({
      type: 'warning',
      title: 'Hot Lead Rate Declining',
      message: `Only ${rates.hotLeadRate.toFixed(1)}% of contacted leads are hot`,
      action: 'Check lead quality from sources'
    });
  }

  if (metrics.avgResponseTime > targets.responseTime * 2) {
    alerts.push({
      type: 'critical',
      title: 'Response Time SLA Breach',
      message: `Average response time is ${metrics.avgResponseTime.toFixed(1)}h, target is ${targets.responseTime}h`,
      action: 'Escalate to CEC management'
    });
  }

  if (rates.conversionRate < targets.conversionRate * 0.9) {
    alerts.push({
      type: 'warning',
      title: 'Conversion Rate Below Target',
      message: `Current: ${rates.conversionRate.toFixed(1)}%, Target: ${targets.conversionRate}%`,
      action: 'Review sales process and follow-ups'
    });
  }

  return alerts;
}

export default useExecutiveDashboard;
