// Hook for What-If Simulator page data
import { useMemo, useState, useCallback } from 'react';
import { useFilteredData } from './useFilteredData';
import { formatNumber, formatCurrency, formatPercent } from '@/data/utils/formatters';

export function useWhatIfSimulator() {
  const {
    metrics,
    rates,
    trends,
    targets,
    filters
  } = useFilteredData();

  // Scenario state
  const [scenario, setScenario] = useState({
    contactRate: rates.contactRate,
    hotLeadRate: rates.hotLeadRate,
    testDriveRate: rates.testDriveRate,
    conversionRate: rates.conversionRate,
    leadVolume: 100, // percentage of current
    avgDealSize: rates.avgDealSize
  });

  // Calculate baseline (current state)
  const baseline = useMemo(() => ({
    leads: metrics.leads,
    contacted: metrics.contacted,
    hotLeads: metrics.hotLeads,
    testDrives: metrics.testDrives,
    opportunities: metrics.opportunities,
    orders: metrics.orders,
    revenue: metrics.revenue,
    contactRate: rates.contactRate,
    hotLeadRate: rates.hotLeadRate,
    testDriveRate: rates.testDriveRate,
    conversionRate: rates.conversionRate,
    avgDealSize: rates.avgDealSize
  }), [metrics, rates]);

  // Calculate projected results based on scenario
  const projected = useMemo(() => {
    const adjustedLeads = Math.round(baseline.leads * (scenario.leadVolume / 100));
    const contacted = Math.round(adjustedLeads * (scenario.contactRate / 100));
    const hotLeads = Math.round(contacted * (scenario.hotLeadRate / 100));
    const testDrives = Math.round(hotLeads * (scenario.testDriveRate / 100));
    const opportunities = Math.round(testDrives * 0.75); // Fixed opportunity rate
    const orders = Math.round(opportunities * (scenario.conversionRate / 100));
    const revenue = orders * scenario.avgDealSize;

    return {
      leads: adjustedLeads,
      contacted,
      hotLeads,
      testDrives,
      opportunities,
      orders,
      revenue,
      contactRate: scenario.contactRate,
      hotLeadRate: scenario.hotLeadRate,
      testDriveRate: scenario.testDriveRate,
      conversionRate: scenario.conversionRate,
      avgDealSize: scenario.avgDealSize
    };
  }, [baseline, scenario]);

  // Calculate impact (difference between projected and baseline)
  const impact = useMemo(() => {
    const calcChange = (projected, baseline) => ({
      value: projected - baseline,
      percent: baseline > 0 ? ((projected - baseline) / baseline) * 100 : 0
    });

    return {
      leads: calcChange(projected.leads, baseline.leads),
      contacted: calcChange(projected.contacted, baseline.contacted),
      hotLeads: calcChange(projected.hotLeads, baseline.hotLeads),
      testDrives: calcChange(projected.testDrives, baseline.testDrives),
      orders: calcChange(projected.orders, baseline.orders),
      revenue: calcChange(projected.revenue, baseline.revenue)
    };
  }, [projected, baseline]);

  // Preset scenarios
  const presetScenarios = useMemo(() => [
    {
      id: 'target-all',
      name: 'Hit All Targets',
      description: 'What if we hit all KPI targets?',
      values: {
        contactRate: targets.contactRate,
        hotLeadRate: targets.hotLeadRate,
        testDriveRate: targets.testDriveRate,
        conversionRate: targets.conversionRate,
        leadVolume: 100,
        avgDealSize: baseline.avgDealSize
      }
    },
    {
      id: 'improve-contact',
      name: 'Improve Contact Rate',
      description: 'What if we improve contact rate by 10%?',
      values: {
        contactRate: Math.min(100, rates.contactRate + 10),
        hotLeadRate: rates.hotLeadRate,
        testDriveRate: rates.testDriveRate,
        conversionRate: rates.conversionRate,
        leadVolume: 100,
        avgDealSize: baseline.avgDealSize
      }
    },
    {
      id: 'improve-hot-lead',
      name: 'Better Lead Quality',
      description: 'What if hot lead rate improves by 15%?',
      values: {
        contactRate: rates.contactRate,
        hotLeadRate: Math.min(100, rates.hotLeadRate + 15),
        testDriveRate: rates.testDriveRate,
        conversionRate: rates.conversionRate,
        leadVolume: 100,
        avgDealSize: baseline.avgDealSize
      }
    },
    {
      id: 'double-leads',
      name: 'Double Lead Volume',
      description: 'What if we double our lead volume?',
      values: {
        contactRate: Math.max(rates.contactRate - 5, 70), // Slight drop with volume
        hotLeadRate: rates.hotLeadRate,
        testDriveRate: rates.testDriveRate,
        conversionRate: rates.conversionRate,
        leadVolume: 200,
        avgDealSize: baseline.avgDealSize
      }
    },
    {
      id: 'premium-focus',
      name: 'Premium Focus',
      description: 'What if we focus on premium models (+30% deal size)?',
      values: {
        contactRate: rates.contactRate,
        hotLeadRate: Math.max(rates.hotLeadRate - 10, 40), // Lower volume
        testDriveRate: rates.testDriveRate + 5,
        conversionRate: rates.conversionRate + 5,
        leadVolume: 80,
        avgDealSize: baseline.avgDealSize * 1.3
      }
    },
    {
      id: 'worst-case',
      name: 'Worst Case',
      description: 'What if all metrics drop by 20%?',
      values: {
        contactRate: rates.contactRate * 0.8,
        hotLeadRate: rates.hotLeadRate * 0.8,
        testDriveRate: rates.testDriveRate * 0.8,
        conversionRate: rates.conversionRate * 0.8,
        leadVolume: 80,
        avgDealSize: baseline.avgDealSize * 0.9
      }
    }
  ], [rates, targets, baseline]);

  // Update scenario handler
  const updateScenario = useCallback((key, value) => {
    setScenario(prev => ({ ...prev, [key]: value }));
  }, []);

  // Apply preset scenario
  const applyPreset = useCallback((presetId) => {
    const preset = presetScenarios.find(p => p.id === presetId);
    if (preset) {
      setScenario(preset.values);
    }
  }, [presetScenarios]);

  // Reset to baseline
  const resetToBaseline = useCallback(() => {
    setScenario({
      contactRate: rates.contactRate,
      hotLeadRate: rates.hotLeadRate,
      testDriveRate: rates.testDriveRate,
      conversionRate: rates.conversionRate,
      leadVolume: 100,
      avgDealSize: rates.avgDealSize
    });
  }, [rates]);

  // Slider configurations
  const sliderConfigs = [
    {
      key: 'leadVolume',
      label: 'Lead Volume',
      min: 50,
      max: 200,
      step: 5,
      unit: '%',
      description: 'Adjust total lead volume relative to current'
    },
    {
      key: 'contactRate',
      label: 'Contact Rate',
      min: 50,
      max: 100,
      step: 1,
      unit: '%',
      target: targets.contactRate,
      description: 'Percentage of leads contacted'
    },
    {
      key: 'hotLeadRate',
      label: 'Hot Lead Rate',
      min: 30,
      max: 90,
      step: 1,
      unit: '%',
      target: targets.hotLeadRate,
      description: 'Percentage of contacted leads marked as hot'
    },
    {
      key: 'testDriveRate',
      label: 'Test Drive Rate',
      min: 5,
      max: 50,
      step: 1,
      unit: '%',
      target: targets.testDriveRate,
      description: 'Percentage of hot leads taking test drive'
    },
    {
      key: 'conversionRate',
      label: 'Conversion Rate',
      min: 10,
      max: 60,
      step: 1,
      unit: '%',
      target: targets.conversionRate,
      description: 'Percentage of opportunities converting to orders'
    },
    {
      key: 'avgDealSize',
      label: 'Avg Deal Size',
      min: Math.round(baseline.avgDealSize * 0.5),
      max: Math.round(baseline.avgDealSize * 1.5),
      step: 5000,
      unit: 'AED',
      description: 'Average revenue per order'
    }
  ];

  // Generate action plan based on scenario
  const generateActionPlan = useCallback(() => {
    const actions = [];

    if (scenario.contactRate > rates.contactRate + 5) {
      actions.push({
        area: 'CEC Operations',
        action: 'Increase staffing or improve response protocols',
        expectedImpact: `+${(scenario.contactRate - rates.contactRate).toFixed(1)}% contact rate`,
        effort: 'Medium',
        timeline: '2-4 weeks'
      });
    }

    if (scenario.hotLeadRate > rates.hotLeadRate + 5) {
      actions.push({
        area: 'Lead Quality',
        action: 'Improve qualification scripts and training',
        expectedImpact: `+${(scenario.hotLeadRate - rates.hotLeadRate).toFixed(1)}% hot lead rate`,
        effort: 'Medium',
        timeline: '4-6 weeks'
      });
    }

    if (scenario.testDriveRate > rates.testDriveRate + 3) {
      actions.push({
        area: 'Sales Process',
        action: 'Incentivize test drives, improve scheduling',
        expectedImpact: `+${(scenario.testDriveRate - rates.testDriveRate).toFixed(1)}% test drive rate`,
        effort: 'Low',
        timeline: '1-2 weeks'
      });
    }

    if (scenario.conversionRate > rates.conversionRate + 3) {
      actions.push({
        area: 'Sales Training',
        action: 'Enhance closing techniques and objection handling',
        expectedImpact: `+${(scenario.conversionRate - rates.conversionRate).toFixed(1)}% conversion rate`,
        effort: 'High',
        timeline: '6-8 weeks'
      });
    }

    if (scenario.leadVolume > 120) {
      actions.push({
        area: 'Marketing',
        action: 'Increase marketing spend and campaign reach',
        expectedImpact: `+${scenario.leadVolume - 100}% lead volume`,
        effort: 'Medium',
        timeline: '2-4 weeks'
      });
    }

    if (scenario.avgDealSize > baseline.avgDealSize * 1.1) {
      actions.push({
        area: 'Product Mix',
        action: 'Focus on premium models and upselling',
        expectedImpact: `+${formatCurrency(scenario.avgDealSize - baseline.avgDealSize)} avg deal size`,
        effort: 'Medium',
        timeline: '4-8 weeks'
      });
    }

    return actions;
  }, [scenario, rates, baseline]);

  // Summary cards
  const summaryCards = useMemo(() => [
    {
      title: 'Projected Orders',
      baseline: formatNumber(baseline.orders),
      projected: formatNumber(projected.orders),
      change: impact.orders.value,
      changePercent: impact.orders.percent
    },
    {
      title: 'Projected Revenue',
      baseline: formatCurrency(baseline.revenue),
      projected: formatCurrency(projected.revenue),
      change: impact.revenue.value,
      changePercent: impact.revenue.percent
    },
    {
      title: 'Additional Orders',
      value: Math.max(0, impact.orders.value),
      description: 'vs current trajectory'
    },
    {
      title: 'Revenue Uplift',
      value: formatCurrency(Math.max(0, impact.revenue.value)),
      description: 'potential gain'
    }
  ], [baseline, projected, impact]);

  return {
    scenario,
    baseline,
    projected,
    impact,
    presetScenarios,
    sliderConfigs,
    summaryCards,
    updateScenario,
    applyPreset,
    resetToBaseline,
    generateActionPlan,
    targets,
    filters
  };
}

export default useWhatIfSimulator;
