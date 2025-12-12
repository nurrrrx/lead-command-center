// Hook for Sales Conversion page data
import { useMemo } from 'react';
import { useFilteredData } from './useFilteredData';
import { getSalesAgents, getAgentFullName } from '@/data/config/agents';
import { getBranchById } from '@/data/config/geography';
import { formatNumber, formatPercent, formatCurrency } from '@/data/utils/formatters';
import { getStatus } from '@/data/config/targets';

export function useSalesConversion() {
  const {
    data,
    metrics,
    rates,
    trends,
    byBranch,
    byModel,
    dailyTrend,
    targets,
    filters
  } = useFilteredData();

  return useMemo(() => {
    // KPI cards
    const kpiCards = [
      {
        title: 'Hot Leads Received',
        value: formatNumber(metrics.hotLeads),
        trend: trends.hotLeads.trend
      },
      {
        title: 'Test Drives',
        value: formatNumber(metrics.testDrives),
        rate: formatPercent(rates.testDriveRate),
        target: targets.testDriveRate,
        status: getStatus(rates.testDriveRate, targets.testDriveRate)
      },
      {
        title: 'Opportunities',
        value: formatNumber(metrics.opportunities),
        rate: formatPercent(rates.opportunityRate)
      },
      {
        title: 'Orders',
        value: formatNumber(metrics.orders),
        rate: formatPercent(rates.conversionRate),
        target: targets.conversionRate,
        status: getStatus(rates.conversionRate, targets.conversionRate)
      },
      {
        title: 'Revenue',
        value: formatCurrency(metrics.revenue, filters.country === 'all' ? 'uae' : filters.country),
        trend: trends.revenue.trend
      },
      {
        title: 'Avg Deal Size',
        value: formatCurrency(rates.avgDealSize, filters.country === 'all' ? 'uae' : filters.country)
      }
    ];

    // Branch performance with details
    const branchPerformance = byBranch.map(branch => {
      const branchInfo = getBranchById(branch.branch);
      return {
        id: branch.branch,
        name: branchInfo?.name || branch.branch,
        city: branchInfo?.city,
        hotLeads: branch.hotLeads,
        testDrives: branch.testDrives,
        opportunities: branch.opportunities,
        orders: branch.orders,
        revenue: branch.revenue,
        testDriveRate: branch.testDriveRate,
        conversionRate: branch.conversionRate,
        avgDealSize: branch.avgDealSize,
        status: getStatus(branch.conversionRate, targets.conversionRate)
      };
    }).sort((a, b) => b.orders - a.orders);

    // Top and bottom branches
    const topBranches = branchPerformance.slice(0, 5);
    const bottomBranches = [...branchPerformance].sort((a, b) => a.conversionRate - b.conversionRate).slice(0, 5);

    // Sales Executive metrics
    const salesAgents = getSalesAgents(filters.country, filters.branch);
    const seMetrics = salesAgents.map(agent => {
      const agentRecords = data.filter(r => r.salesAgentId === agent.id);
      const hotLeads = agentRecords.reduce((sum, r) => sum + r.hotLeads, 0);
      const testDrives = agentRecords.reduce((sum, r) => sum + r.testDrives, 0);
      const opportunities = agentRecords.reduce((sum, r) => sum + r.opportunities, 0);
      const orders = agentRecords.reduce((sum, r) => sum + r.orders, 0);
      const revenue = agentRecords.reduce((sum, r) => sum + r.revenue, 0);

      const conversionRate = opportunities > 0 ? (orders / opportunities) * 100 : 0;
      const testDriveRate = hotLeads > 0 ? (testDrives / hotLeads) * 100 : 0;

      return {
        id: agent.id,
        name: getAgentFullName(agent),
        branch: agent.branch,
        hotLeads,
        testDrives,
        opportunities,
        orders,
        revenue,
        testDriveRate,
        conversionRate,
        avgDealSize: orders > 0 ? revenue / orders : 0,
        targetDeals: agent.targetDeals,
        targetConversion: agent.targetConversion,
        status: getStatus(conversionRate, agent.targetConversion || targets.conversionRate)
      };
    }).filter(a => a.hotLeads > 0);

    // Top performers
    const topSEs = [...seMetrics].sort((a, b) => b.orders - a.orders).slice(0, 10);

    // Model performance in sales
    const modelPerformance = byModel.map(model => ({
      name: model.model,
      testDrives: model.testDrives,
      orders: model.orders,
      revenue: model.revenue,
      conversionRate: model.conversionRate,
      avgDealSize: model.avgDealSize
    })).sort((a, b) => b.orders - a.orders).slice(0, 10);

    // Daily sales trend
    const dailySales = dailyTrend.slice(-30).map(day => ({
      date: day.date,
      testDrives: day.testDrives,
      opportunities: day.opportunities,
      orders: day.orders,
      revenue: day.revenue
    }));

    // Pipeline summary
    const pipeline = {
      testDrives: { count: metrics.testDrives, value: metrics.testDrives * rates.avgDealSize * 0.3 },
      opportunities: { count: metrics.opportunities, value: metrics.opportunities * rates.avgDealSize * 0.6 },
      negotiation: { count: Math.round(metrics.opportunities * 0.4), value: Math.round(metrics.opportunities * 0.4) * rates.avgDealSize * 0.8 },
      closedWon: { count: metrics.orders, value: metrics.revenue }
    };

    // Conversion funnel for sales stage
    const salesFunnel = [
      { stage: 'Hot Leads', value: metrics.hotLeads },
      { stage: 'Test Drives', value: metrics.testDrives },
      { stage: 'Opportunities', value: metrics.opportunities },
      { stage: 'Orders', value: metrics.orders },
      { stage: 'Invoiced', value: metrics.invoices }
    ];

    return {
      kpiCards,
      branchPerformance,
      topBranches,
      bottomBranches,
      seMetrics,
      topSEs,
      modelPerformance,
      dailySales,
      pipeline,
      salesFunnel,
      metrics,
      rates,
      trends,
      targets
    };
  }, [data, metrics, rates, trends, byBranch, byModel, dailyTrend, targets, filters]);
}

export default useSalesConversion;
