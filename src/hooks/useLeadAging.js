// Hook for Lead Aging Monitor page data
import { useMemo } from 'react';
import { useFilteredData } from './useFilteredData';
import { getBranchById } from '@/data/config/geography';
import { getCECAgents, getAgentFullName } from '@/data/config/agents';
import { formatNumber, formatPercent, formatDuration } from '@/data/utils/formatters';
import { targets } from '@/data/config/targets';

export function useLeadAging() {
  const {
    data,
    metrics,
    rates,
    agingBuckets,
    byBranch,
    dailyTrend,
    filters
  } = useFilteredData();

  return useMemo(() => {
    // Calculate total open leads (not yet converted)
    const openLeads = metrics.leads - metrics.invoices;

    // SLA configuration from targets
    const slaConfig = targets.slaBuckets;

    // KPI cards
    const kpiCards = [
      {
        title: 'Total Open Leads',
        value: formatNumber(openLeads),
        subtext: `${formatPercent((openLeads / metrics.leads) * 100)} of total`
      },
      {
        title: 'Within SLA',
        value: formatNumber(Math.round(openLeads * 0.65)),
        percentage: '65%',
        status: 'green'
      },
      {
        title: 'At Risk',
        value: formatNumber(Math.round(openLeads * 0.22)),
        percentage: '22%',
        status: 'amber'
      },
      {
        title: 'Breached SLA',
        value: formatNumber(Math.round(openLeads * 0.13)),
        percentage: '13%',
        status: 'red'
      },
      {
        title: 'Avg Lead Age',
        value: formatDuration(metrics.avgLeadAge),
        target: formatDuration(slaConfig.warm.green / 24),
        status: metrics.avgLeadAge <= slaConfig.warm.green / 24 ? 'green' : 'red'
      }
    ];

    // Enhanced aging buckets with SLA status
    const agingData = agingBuckets.map(bucket => {
      let status = 'green';
      let priority = 'normal';

      if (['14d+', '7-14d'].includes(bucket.bucket)) {
        status = 'red';
        priority = 'critical';
      } else if (['3-7d', '1-3d'].includes(bucket.bucket)) {
        status = 'amber';
        priority = 'high';
      }

      return {
        ...bucket,
        status,
        priority,
        actionRequired: status !== 'green'
      };
    });

    // Critical leads that need immediate attention
    const criticalLeads = Math.round(openLeads * 0.13); // SLA breached
    const atRiskLeads = Math.round(openLeads * 0.22); // Approaching SLA

    // Branch-level aging analysis
    const branchAging = byBranch.map(branch => {
      const branchInfo = getBranchById(branch.branch);
      const branchOpen = branch.leads - branch.invoices;

      // Simulate aging distribution per branch
      const withinSLA = Math.round(branchOpen * (0.55 + Math.random() * 0.2));
      const atRisk = Math.round(branchOpen * (0.15 + Math.random() * 0.15));
      const breached = branchOpen - withinSLA - atRisk;

      return {
        id: branch.branch,
        name: branchInfo?.name || branch.branch,
        city: branchInfo?.city,
        totalOpen: branchOpen,
        withinSLA,
        atRisk,
        breached,
        slaCompliance: branchOpen > 0 ? (withinSLA / branchOpen) * 100 : 100,
        status: breached > branchOpen * 0.2 ? 'red' : breached > branchOpen * 0.1 ? 'amber' : 'green'
      };
    }).sort((a, b) => b.breached - a.breached);

    // Agent-level aging (CEC agents)
    const cecAgents = getCECAgents(filters.country);
    const agentAging = cecAgents.map(agent => {
      const agentRecords = data.filter(r => r.cecAgentId === agent.id);
      const agentOpen = agentRecords.reduce((sum, r) => sum + r.leads - r.invoices, 0);

      // Simulate aging per agent
      const withinSLA = Math.round(agentOpen * (0.6 + Math.random() * 0.25));
      const breached = Math.round(agentOpen * (0.05 + Math.random() * 0.15));

      return {
        id: agent.id,
        name: getAgentFullName(agent),
        totalOpen: agentOpen,
        withinSLA,
        breached,
        avgAge: 1 + Math.random() * 3,
        slaCompliance: agentOpen > 0 ? (withinSLA / agentOpen) * 100 : 100,
        status: breached > agentOpen * 0.15 ? 'red' : breached > agentOpen * 0.08 ? 'amber' : 'green'
      };
    }).filter(a => a.totalOpen > 0).sort((a, b) => b.breached - a.breached);

    // Generate sample leads for the list view
    const sampleLeads = generateSampleLeads(filters, 50);

    // Aging heatmap by day and hour
    const agingHeatmap = generateAgingHeatmap();

    // SLA breach trend
    const slaTrend = dailyTrend.slice(-14).map(day => {
      const dayOpen = day.leads - day.invoices;
      return {
        date: day.date,
        total: dayOpen,
        withinSLA: Math.round(dayOpen * (0.6 + Math.random() * 0.1)),
        breached: Math.round(dayOpen * (0.1 + Math.random() * 0.08))
      };
    });

    // Escalation summary
    const escalationSummary = {
      pending: Math.round(criticalLeads * 0.4),
      escalatedToday: Math.round(criticalLeads * 0.3),
      resolvedToday: Math.round(criticalLeads * 0.2),
      avgResolutionTime: 2.5 // hours
    };

    // Action recommendations
    const recommendations = [];

    if (criticalLeads > openLeads * 0.15) {
      recommendations.push({
        type: 'urgent',
        title: 'High SLA Breach Rate',
        description: `${formatPercent((criticalLeads / openLeads) * 100)} of leads have breached SLA`,
        action: 'Immediate escalation to team leads required'
      });
    }

    const worstBranches = branchAging.filter(b => b.status === 'red').slice(0, 3);
    if (worstBranches.length > 0) {
      recommendations.push({
        type: 'warning',
        title: 'Branch Performance Alert',
        description: `${worstBranches.map(b => b.name).join(', ')} have high breach rates`,
        action: 'Review capacity and workload distribution'
      });
    }

    const worstAgents = agentAging.filter(a => a.status === 'red').slice(0, 3);
    if (worstAgents.length > 0) {
      recommendations.push({
        type: 'warning',
        title: 'Agent Performance Alert',
        description: `${worstAgents.map(a => a.name).join(', ')} need support`,
        action: 'Schedule coaching sessions'
      });
    }

    return {
      kpiCards,
      agingData,
      branchAging,
      agentAging,
      sampleLeads,
      agingHeatmap,
      slaTrend,
      escalationSummary,
      recommendations,
      criticalLeads,
      atRiskLeads,
      openLeads,
      slaConfig,
      metrics
    };
  }, [data, metrics, rates, agingBuckets, byBranch, dailyTrend, filters]);
}

// Generate sample leads for the list
function generateSampleLeads(filters, count) {
  const firstNames = ['Ahmed', 'Mohammed', 'Sara', 'Fatima', 'Khalid', 'Omar', 'Noura', 'Ali'];
  const lastNames = ['Al Maktoum', 'Khan', 'Ahmed', 'Hassan', 'Sharma', 'Patel'];
  const sources = ['Google', 'Facebook', 'Walk-in', 'Referral', 'Website'];
  const models = ['Land Cruiser', 'Camry', 'RAV4', 'Accord', 'Civic', 'CR-V'];
  const statuses = ['Not Contacted', 'Contacted - Awaiting Response', 'Follow-up Required', 'Negotiation'];

  return Array.from({ length: count }, (_, i) => {
    const hoursAgo = Math.random() * 336; // Up to 14 days
    const createdAt = new Date(Date.now() - hoursAgo * 60 * 60 * 1000);

    let slaStatus = 'green';
    let priority = 'normal';
    if (hoursAgo > 168) {
      slaStatus = 'red';
      priority = 'critical';
    } else if (hoursAgo > 72) {
      slaStatus = 'amber';
      priority = 'high';
    }

    return {
      id: `lead-${i + 1}`,
      name: `${firstNames[i % firstNames.length]} ${lastNames[i % lastNames.length]}`,
      phone: `+971 5${Math.floor(Math.random() * 10)} ${Math.floor(Math.random() * 900 + 100)} ${Math.floor(Math.random() * 9000 + 1000)}`,
      email: `customer${i + 1}@example.com`,
      source: sources[i % sources.length],
      model: models[i % models.length],
      status: statuses[i % statuses.length],
      createdAt: createdAt.toISOString(),
      age: hoursAgo,
      ageDisplay: hoursAgo < 24 ? `${Math.round(hoursAgo)}h` : `${Math.round(hoursAgo / 24)}d`,
      slaStatus,
      priority,
      lastActivity: new Date(Date.now() - Math.random() * hoursAgo * 60 * 60 * 1000).toISOString(),
      assignedTo: `Agent ${(i % 10) + 1}`,
      value: Math.round(80000 + Math.random() * 200000)
    };
  }).sort((a, b) => b.age - a.age);
}

// Generate aging heatmap data
function generateAgingHeatmap() {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return days.map(day => ({
    day,
    hours: hours.map(hour => ({
      hour,
      leads: Math.round(Math.random() * 50),
      avgAge: Math.random() * 48
    }))
  }));
}

export default useLeadAging;
