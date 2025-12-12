// Hook for CEC Qualification page data
import { useMemo } from 'react';
import { useFilteredData } from './useFilteredData';
import { getCECAgents, getAgentFullName } from '@/data/config/agents';
import { formatNumber, formatPercent, formatDuration } from '@/data/utils/formatters';
import { getStatus } from '@/data/config/targets';

export function useCECQualification() {
  const {
    data,
    metrics,
    rates,
    trends,
    lossReasons,
    dailyTrend,
    targets,
    filters
  } = useFilteredData();

  return useMemo(() => {
    // Get CEC agents for the selected country
    const cecAgents = getCECAgents(filters.country);

    // Calculate agent-level metrics
    const agentMetrics = cecAgents.map(agent => {
      const agentRecords = data.filter(r => r.cecAgentId === agent.id);
      const totalLeads = agentRecords.reduce((sum, r) => sum + r.leads, 0);
      const contacted = agentRecords.reduce((sum, r) => sum + r.contacted, 0);
      const hotLeads = agentRecords.reduce((sum, r) => sum + r.hotLeads, 0);
      const avgResponseTime = agentRecords.length > 0
        ? agentRecords.reduce((sum, r) => sum + r.avgResponseTime, 0) / agentRecords.length
        : 0;

      const contactRate = totalLeads > 0 ? (contacted / totalLeads) * 100 : 0;
      const hotLeadRate = contacted > 0 ? (hotLeads / contacted) * 100 : 0;

      return {
        id: agent.id,
        name: getAgentFullName(agent),
        firstName: agent.firstName,
        lastName: agent.lastName,
        totalLeads,
        contacted,
        hotLeads,
        contactRate,
        hotLeadRate,
        avgResponseTime,
        targetContactRate: agent.targetContactRate || targets.contactRate,
        targetHotLeadRate: agent.targetHotLeadRate || targets.hotLeadRate,
        contactRateStatus: getStatus(contactRate, agent.targetContactRate || targets.contactRate),
        hotLeadRateStatus: getStatus(hotLeadRate, agent.targetHotLeadRate || targets.hotLeadRate),
        responseTimeStatus: avgResponseTime <= targets.responseTime ? 'green' : avgResponseTime <= targets.responseTime * 2 ? 'amber' : 'red'
      };
    }).filter(a => a.totalLeads > 0);

    // Sort agents by performance
    const topPerformers = [...agentMetrics]
      .sort((a, b) => b.hotLeadRate - a.hotLeadRate)
      .slice(0, 5);

    const needsAttention = agentMetrics
      .filter(a => a.contactRateStatus === 'red' || a.responseTimeStatus === 'red')
      .slice(0, 5);

    // KPI cards
    const kpiCards = [
      {
        title: 'Total Leads Received',
        value: formatNumber(metrics.leads),
        trend: trends.leads.trend
      },
      {
        title: 'Contacted',
        value: formatNumber(metrics.contacted),
        rate: formatPercent(rates.contactRate),
        target: targets.contactRate,
        status: getStatus(rates.contactRate, targets.contactRate)
      },
      {
        title: 'Hot Leads',
        value: formatNumber(metrics.hotLeads),
        rate: formatPercent(rates.hotLeadRate),
        target: targets.hotLeadRate,
        status: getStatus(rates.hotLeadRate, targets.hotLeadRate)
      },
      {
        title: 'Not Contacted',
        value: formatNumber(metrics.notContacted),
        rate: formatPercent(100 - rates.contactRate),
        status: metrics.notContacted > metrics.leads * 0.2 ? 'red' : 'green'
      },
      {
        title: 'Avg Response Time',
        value: formatDuration(metrics.avgResponseTime),
        target: formatDuration(targets.responseTime),
        status: metrics.avgResponseTime <= targets.responseTime ? 'green' : 'red'
      }
    ];

    // Loss reasons chart data
    const lossReasonsData = lossReasons.map(reason => ({
      name: reason.reason,
      value: reason.count,
      percentage: reason.percentage,
      displayValue: `${formatNumber(reason.count)} (${formatPercent(reason.percentage)})`
    }));

    // Contact time distribution (mock based on patterns)
    const contactTimeDistribution = [
      { hour: '8-9', contacts: Math.round(metrics.contacted * 0.08) },
      { hour: '9-10', contacts: Math.round(metrics.contacted * 0.12) },
      { hour: '10-11', contacts: Math.round(metrics.contacted * 0.14) },
      { hour: '11-12', contacts: Math.round(metrics.contacted * 0.12) },
      { hour: '12-13', contacts: Math.round(metrics.contacted * 0.06) },
      { hour: '13-14', contacts: Math.round(metrics.contacted * 0.08) },
      { hour: '14-15', contacts: Math.round(metrics.contacted * 0.10) },
      { hour: '15-16', contacts: Math.round(metrics.contacted * 0.11) },
      { hour: '16-17', contacts: Math.round(metrics.contacted * 0.10) },
      { hour: '17-18', contacts: Math.round(metrics.contacted * 0.09) }
    ];

    // Daily trend
    const dailyPerformance = dailyTrend.slice(-14).map(day => ({
      date: day.date,
      leads: day.leads,
      contacted: day.contacted,
      hotLeads: day.hotLeads,
      contactRate: day.contactRate,
      hotLeadRate: day.hotLeadRate
    }));

    // Lead quality breakdown
    const leadQuality = {
      hot: { count: metrics.hotLeads, percentage: rates.hotLeadRate },
      warm: { count: metrics.warmLeads, percentage: metrics.contacted > 0 ? (metrics.warmLeads / metrics.contacted) * 100 : 0 },
      cold: { count: metrics.coldLeads, percentage: metrics.contacted > 0 ? (metrics.coldLeads / metrics.contacted) * 100 : 0 }
    };

    // Improvement opportunity calculation
    const improvementOpportunity = {
      contactRateGap: Math.max(0, targets.contactRate - rates.contactRate),
      hotLeadRateGap: Math.max(0, targets.hotLeadRate - rates.hotLeadRate),
      potentialHotLeads: Math.round(metrics.leads * (targets.contactRate / 100) * (targets.hotLeadRate / 100) - metrics.hotLeads),
      responseTimeGap: Math.max(0, metrics.avgResponseTime - targets.responseTime)
    };

    return {
      kpiCards,
      agentMetrics,
      topPerformers,
      needsAttention,
      lossReasonsData,
      contactTimeDistribution,
      dailyPerformance,
      leadQuality,
      improvementOpportunity,
      metrics,
      rates,
      trends,
      targets
    };
  }, [data, metrics, rates, trends, lossReasons, dailyTrend, targets, filters]);
}

export default useCECQualification;
