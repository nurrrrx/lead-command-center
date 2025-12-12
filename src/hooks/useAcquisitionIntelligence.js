// Hook for Acquisition Intelligence page data
import { useMemo } from 'react';
import { useFilteredData } from './useFilteredData';
import { getSourceById, getSourceCategories } from '@/data/config/channels';
import { formatNumber, formatPercent, formatCurrency } from '@/data/utils/formatters';
import { getStatus } from '@/data/config/targets';

export function useAcquisitionIntelligence() {
  const {
    data,
    metrics,
    rates,
    trends,
    bySource,
    byChannel,
    dailyTrend,
    targets,
    filters
  } = useFilteredData();

  return useMemo(() => {
    // KPI cards
    const kpiCards = [
      {
        title: 'Total Leads Acquired',
        value: formatNumber(metrics.leads),
        trend: trends.leads.trend
      },
      {
        title: 'Cost Per Lead',
        value: formatCurrency(rates.cpl, filters.country === 'all' ? 'uae' : filters.country, false),
        target: formatCurrency(targets.cpl),
        status: rates.cpl <= targets.cpl ? 'green' : rates.cpl <= targets.cpl * 1.2 ? 'amber' : 'red'
      },
      {
        title: 'Total Spend',
        value: formatCurrency(metrics.cost, filters.country === 'all' ? 'uae' : filters.country),
        trend: trends.cost.trend
      },
      {
        title: 'ROI',
        value: formatPercent(rates.roi),
        target: formatPercent(targets.roi),
        status: getStatus(rates.roi, targets.roi)
      },
      {
        title: 'Lead Quality (Hot %)',
        value: formatPercent(rates.hotLeadRate),
        target: formatPercent(targets.hotLeadRate),
        status: getStatus(rates.hotLeadRate, targets.hotLeadRate)
      }
    ];

    // Source performance with enriched data
    const sourcePerformance = bySource.map(source => {
      const sourceInfo = getSourceById(source.source);
      return {
        id: source.source,
        name: sourceInfo?.name || source.source,
        category: sourceInfo?.category || 'unknown',
        type: sourceInfo?.type || 'unknown',
        leads: source.leads,
        hotLeads: source.hotLeads,
        orders: source.orders,
        revenue: source.revenue,
        cost: source.cost,
        cpl: source.cpl,
        cpo: source.cpo,
        roi: source.roi,
        hotLeadRate: source.hotLeadRate,
        conversionRate: source.conversionRate,
        status: source.roi >= targets.roi ? 'green' : source.roi >= targets.roi * 0.5 ? 'amber' : 'red'
      };
    }).sort((a, b) => b.leads - a.leads);

    // Group by category
    const categoryPerformance = getSourceCategories().map(category => {
      const categorySources = sourcePerformance.filter(s => s.category === category.id);
      const totalLeads = categorySources.reduce((sum, s) => sum + s.leads, 0);
      const totalCost = categorySources.reduce((sum, s) => sum + s.cost, 0);
      const totalRevenue = categorySources.reduce((sum, s) => sum + s.revenue, 0);
      const totalOrders = categorySources.reduce((sum, s) => sum + s.orders, 0);
      const totalHotLeads = categorySources.reduce((sum, s) => sum + s.hotLeads, 0);

      return {
        id: category.id,
        name: category.name,
        leads: totalLeads,
        hotLeads: totalHotLeads,
        orders: totalOrders,
        cost: totalCost,
        revenue: totalRevenue,
        cpl: totalLeads > 0 ? totalCost / totalLeads : 0,
        roi: totalCost > 0 ? ((totalRevenue - totalCost) / totalCost) * 100 : 0,
        hotLeadRate: totalLeads > 0 ? (totalHotLeads / totalLeads) * 100 : 0,
        shareOfLeads: metrics.leads > 0 ? (totalLeads / metrics.leads) * 100 : 0,
        sources: categorySources
      };
    }).filter(c => c.leads > 0);

    // Top sources by different metrics
    const topByVolume = [...sourcePerformance].sort((a, b) => b.leads - a.leads).slice(0, 5);
    const topByROI = [...sourcePerformance].filter(s => s.leads >= 10).sort((a, b) => b.roi - a.roi).slice(0, 5);
    const topByQuality = [...sourcePerformance].filter(s => s.leads >= 10).sort((a, b) => b.hotLeadRate - a.hotLeadRate).slice(0, 5);
    const worstPerformers = [...sourcePerformance].filter(s => s.leads >= 10).sort((a, b) => a.roi - b.roi).slice(0, 5);

    // Channel (retail/corporate/fleet) breakdown
    const channelBreakdown = byChannel.map(channel => ({
      name: channel.channel,
      leads: channel.leads,
      percentage: metrics.leads > 0 ? (channel.leads / metrics.leads) * 100 : 0,
      hotLeadRate: channel.hotLeadRate,
      conversionRate: channel.conversionRate,
      cpl: channel.cpl,
      roi: channel.roi
    }));

    // Web funnel (simulated based on source data)
    const digitalSources = sourcePerformance.filter(s =>
      s.category === 'paid' || s.category === 'organic'
    );
    const webLeads = digitalSources.reduce((sum, s) => sum + s.leads, 0);
    const webFunnel = {
      sessions: Math.round(webLeads * 25), // Assuming 4% conversion
      uniqueVisitors: Math.round(webLeads * 20),
      formViews: Math.round(webLeads * 8),
      formStarts: Math.round(webLeads * 3),
      formCompletions: webLeads,
      conversionRate: 4.0
    };

    // Daily acquisition trend
    const dailyAcquisition = dailyTrend.slice(-30).map(day => ({
      date: day.date,
      leads: day.leads,
      cost: day.cost,
      cpl: day.cpl
    }));

    // Budget allocation recommendations
    const budgetRecommendations = sourcePerformance
      .filter(s => s.leads >= 5)
      .map(source => {
        let recommendation = 'maintain';
        let reason = '';

        if (source.roi > targets.roi * 1.5 && source.hotLeadRate > targets.hotLeadRate) {
          recommendation = 'increase';
          reason = 'High ROI and lead quality';
        } else if (source.roi < targets.roi * 0.5) {
          recommendation = 'decrease';
          reason = 'Low ROI';
        } else if (source.hotLeadRate < targets.hotLeadRate * 0.5) {
          recommendation = 'decrease';
          reason = 'Poor lead quality';
        }

        return {
          source: source.name,
          currentSpend: source.cost,
          recommendation,
          reason,
          potentialSavings: recommendation === 'decrease' ? source.cost * 0.3 : 0,
          potentialGain: recommendation === 'increase' ? source.revenue * 0.2 : 0
        };
      })
      .filter(r => r.recommendation !== 'maintain');

    return {
      kpiCards,
      sourcePerformance,
      categoryPerformance,
      topByVolume,
      topByROI,
      topByQuality,
      worstPerformers,
      channelBreakdown,
      webFunnel,
      dailyAcquisition,
      budgetRecommendations,
      metrics,
      rates,
      trends,
      targets
    };
  }, [data, metrics, rates, trends, bySource, byChannel, dailyTrend, targets, filters]);
}

export default useAcquisitionIntelligence;
