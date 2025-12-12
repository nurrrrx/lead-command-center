// Hook for Marketing ROI page data
import { useMemo } from 'react';
import { useFilteredData } from './useFilteredData';
import { getSourceById, getPaidSources, getDigitalSources } from '@/data/config/channels';
import { formatNumber, formatPercent, formatCurrency } from '@/data/utils/formatters';
import { getStatus } from '@/data/config/targets';

export function useMarketingROI() {
  const {
    data,
    metrics,
    rates,
    trends,
    bySource,
    monthlyTrend,
    targets,
    filters
  } = useFilteredData();

  return useMemo(() => {
    const currency = filters.country === 'all' ? 'uae' : filters.country;

    // KPI cards
    const kpiCards = [
      {
        title: 'Total Marketing Spend',
        value: formatCurrency(metrics.cost, currency),
        trend: trends.cost.trend
      },
      {
        title: 'Revenue Generated',
        value: formatCurrency(metrics.revenue, currency),
        trend: trends.revenue.trend
      },
      {
        title: 'Overall ROI',
        value: formatPercent(rates.roi),
        target: formatPercent(targets.roi),
        status: getStatus(rates.roi, targets.roi)
      },
      {
        title: 'Cost Per Lead',
        value: formatCurrency(rates.cpl, currency, false),
        target: formatCurrency(targets.cpl, currency, false),
        status: rates.cpl <= targets.cpl ? 'green' : 'amber'
      },
      {
        title: 'Cost Per Order',
        value: formatCurrency(rates.cpo, currency, false),
        trend: trends.cpl?.trend || 0
      },
      {
        title: 'ROAS',
        value: `${(metrics.revenue / Math.max(metrics.cost, 1)).toFixed(1)}x`
      }
    ];

    // Channel ROI analysis
    const channelROI = bySource.map(source => {
      const sourceInfo = getSourceById(source.source);
      return {
        id: source.source,
        name: sourceInfo?.name || source.source,
        category: sourceInfo?.category || 'unknown',
        spend: source.cost,
        revenue: source.revenue,
        profit: source.profit,
        leads: source.leads,
        orders: source.orders,
        cpl: source.cpl,
        cpo: source.cpo,
        roi: source.roi,
        roas: source.cost > 0 ? source.revenue / source.cost : 0,
        shareOfSpend: metrics.cost > 0 ? (source.cost / metrics.cost) * 100 : 0,
        shareOfRevenue: metrics.revenue > 0 ? (source.revenue / metrics.revenue) * 100 : 0,
        efficiency: source.cost > 0 && source.orders > 0 ? source.revenue / source.cost : 0
      };
    }).filter(c => c.spend > 0).sort((a, b) => b.roi - a.roi);

    // Paid vs Organic breakdown
    const paidChannels = channelROI.filter(c => c.category === 'paid');
    const organicChannels = channelROI.filter(c => c.category === 'organic');
    const partnerChannels = channelROI.filter(c => c.category === 'partner');
    const offlineChannels = channelROI.filter(c => c.category === 'offline');

    const channelSummary = {
      paid: {
        spend: paidChannels.reduce((sum, c) => sum + c.spend, 0),
        revenue: paidChannels.reduce((sum, c) => sum + c.revenue, 0),
        leads: paidChannels.reduce((sum, c) => sum + c.leads, 0),
        orders: paidChannels.reduce((sum, c) => sum + c.orders, 0)
      },
      organic: {
        spend: organicChannels.reduce((sum, c) => sum + c.spend, 0),
        revenue: organicChannels.reduce((sum, c) => sum + c.revenue, 0),
        leads: organicChannels.reduce((sum, c) => sum + c.leads, 0),
        orders: organicChannels.reduce((sum, c) => sum + c.orders, 0)
      },
      partner: {
        spend: partnerChannels.reduce((sum, c) => sum + c.spend, 0),
        revenue: partnerChannels.reduce((sum, c) => sum + c.revenue, 0),
        leads: partnerChannels.reduce((sum, c) => sum + c.leads, 0),
        orders: partnerChannels.reduce((sum, c) => sum + c.orders, 0)
      },
      offline: {
        spend: offlineChannels.reduce((sum, c) => sum + c.spend, 0),
        revenue: offlineChannels.reduce((sum, c) => sum + c.revenue, 0),
        leads: offlineChannels.reduce((sum, c) => sum + c.leads, 0),
        orders: offlineChannels.reduce((sum, c) => sum + c.orders, 0)
      }
    };

    // Calculate ROI for each category
    Object.keys(channelSummary).forEach(key => {
      const cat = channelSummary[key];
      cat.roi = cat.spend > 0 ? ((cat.revenue - cat.spend) / cat.spend) * 100 : 0;
      cat.cpl = cat.leads > 0 ? cat.spend / cat.leads : 0;
    });

    // Monthly spend trend
    const monthlySpendTrend = monthlyTrend.map(month => ({
      month: month.date,
      spend: month.cost,
      revenue: month.revenue,
      leads: month.leads,
      orders: month.orders,
      roi: month.cost > 0 ? ((month.revenue - month.cost) / month.cost) * 100 : 0
    }));

    // Campaign performance (simulated)
    const campaigns = generateCampaignData(channelROI, filters);

    // Budget allocation chart data
    const budgetAllocation = channelROI
      .filter(c => c.spend > 0)
      .map(c => ({
        name: c.name,
        value: c.spend,
        roi: c.roi
      }));

    // ROI bubble chart data (spend vs ROI vs lead volume)
    const roiBubbleData = channelROI.map(c => ({
      name: c.name,
      x: c.spend,
      y: c.roi,
      z: c.leads,
      category: c.category
    }));

    // Efficiency quadrant analysis
    const avgCPL = rates.cpl;
    const avgROI = rates.roi;
    const quadrantAnalysis = {
      stars: channelROI.filter(c => c.cpl <= avgCPL && c.roi >= avgROI), // Low cost, High ROI
      workhorses: channelROI.filter(c => c.cpl > avgCPL && c.roi >= avgROI), // High cost, High ROI
      questionMarks: channelROI.filter(c => c.cpl <= avgCPL && c.roi < avgROI), // Low cost, Low ROI
      dogs: channelROI.filter(c => c.cpl > avgCPL && c.roi < avgROI) // High cost, Low ROI
    };

    // Optimization recommendations
    const recommendations = [];

    // Find underperformers
    channelROI.filter(c => c.roi < targets.roi * 0.5 && c.spend > metrics.cost * 0.05).forEach(c => {
      recommendations.push({
        type: 'reduce',
        channel: c.name,
        currentSpend: c.spend,
        suggestedAction: `Reduce budget by 30%`,
        potentialSavings: c.spend * 0.3,
        reason: `ROI of ${formatPercent(c.roi)} is below target`
      });
    });

    // Find high performers
    channelROI.filter(c => c.roi > targets.roi * 1.5).forEach(c => {
      recommendations.push({
        type: 'increase',
        channel: c.name,
        currentSpend: c.spend,
        suggestedAction: `Increase budget by 20%`,
        potentialGain: c.revenue * 0.2,
        reason: `Strong ROI of ${formatPercent(c.roi)}`
      });
    });

    return {
      kpiCards,
      channelROI,
      channelSummary,
      monthlySpendTrend,
      campaigns,
      budgetAllocation,
      roiBubbleData,
      quadrantAnalysis,
      recommendations,
      metrics,
      rates,
      trends,
      targets
    };
  }, [data, metrics, rates, trends, bySource, monthlyTrend, targets, filters]);
}

// Generate mock campaign data
function generateCampaignData(channelROI, filters) {
  const campaignNames = [
    'Summer Sale 2025',
    'Ramadan Campaign',
    'Year End Clearance',
    'New Model Launch',
    'Trade-In Promotion',
    'Fleet Special',
    'Corporate Program',
    'Brand Awareness'
  ];

  return campaignNames.slice(0, 6).map((name, idx) => {
    const baseChannel = channelROI[idx % channelROI.length] || {};
    const multiplier = 0.1 + Math.random() * 0.3;

    return {
      id: `campaign-${idx}`,
      name,
      status: idx < 2 ? 'active' : idx < 4 ? 'completed' : 'planned',
      startDate: new Date(filters.year, filters.month - 2 + idx, 1).toISOString(),
      endDate: new Date(filters.year, filters.month - 1 + idx, 28).toISOString(),
      budget: Math.round((baseChannel.spend || 50000) * multiplier),
      spent: Math.round((baseChannel.spend || 50000) * multiplier * (idx < 4 ? 0.85 : 0)),
      leads: Math.round((baseChannel.leads || 100) * multiplier),
      orders: Math.round((baseChannel.orders || 20) * multiplier),
      revenue: Math.round((baseChannel.revenue || 500000) * multiplier),
      roi: (baseChannel.roi || 200) * (0.8 + Math.random() * 0.4)
    };
  });
}

export default useMarketingROI;
