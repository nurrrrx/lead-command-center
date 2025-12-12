// Hook for Re-engagement Hub page data
import { useMemo } from 'react';
import { useFilteredData } from './useFilteredData';
import { formatNumber, formatPercent, formatCurrency } from '@/data/utils/formatters';

export function useReengagementHub() {
  const {
    data,
    metrics,
    rates,
    trends,
    lossReasons,
    agingBuckets,
    bySource,
    monthlyTrend,
    filters
  } = useFilteredData();

  return useMemo(() => {
    const currency = filters.country === 'all' ? 'uae' : filters.country;

    // Calculate re-engagement pool (leads that didn't convert)
    const lostLeads = metrics.leads - metrics.orders;
    const notContacted = metrics.notContacted;
    const contactedNotHot = metrics.contacted - metrics.hotLeads;
    const hotNotConverted = metrics.hotLeads - metrics.orders;

    // KPI cards
    const kpiCards = [
      {
        title: 'Re-engagement Pool',
        value: formatNumber(lostLeads),
        subtext: 'Leads available for re-engagement'
      },
      {
        title: 'Not Contacted',
        value: formatNumber(notContacted),
        percentage: formatPercent((notContacted / metrics.leads) * 100),
        priority: 'high'
      },
      {
        title: 'Contacted - Not Hot',
        value: formatNumber(contactedNotHot),
        percentage: formatPercent((contactedNotHot / metrics.leads) * 100),
        priority: 'medium'
      },
      {
        title: 'Hot - Not Converted',
        value: formatNumber(hotNotConverted),
        percentage: formatPercent((hotNotConverted / metrics.leads) * 100),
        priority: 'high'
      },
      {
        title: 'Estimated Recovery Value',
        value: formatCurrency(hotNotConverted * rates.avgDealSize * 0.15, currency),
        subtext: 'At 15% recovery rate'
      }
    ];

    // Cohort analysis - group leads by age
    const cohorts = [
      {
        name: '0-7 Days',
        range: 'Recent',
        count: Math.round(lostLeads * 0.25),
        recoveryRate: 25,
        priority: 'urgent',
        recommendedAction: 'Immediate follow-up call'
      },
      {
        name: '8-14 Days',
        range: 'Warm',
        count: Math.round(lostLeads * 0.20),
        recoveryRate: 18,
        priority: 'high',
        recommendedAction: 'Personalized email + call'
      },
      {
        name: '15-30 Days',
        range: 'Cooling',
        count: Math.round(lostLeads * 0.18),
        recoveryRate: 12,
        priority: 'medium',
        recommendedAction: 'Special offer campaign'
      },
      {
        name: '31-60 Days',
        range: 'Cold',
        count: Math.round(lostLeads * 0.17),
        recoveryRate: 8,
        priority: 'low',
        recommendedAction: 'Re-activation campaign'
      },
      {
        name: '61-90 Days',
        range: 'Very Cold',
        count: Math.round(lostLeads * 0.12),
        recoveryRate: 5,
        priority: 'low',
        recommendedAction: 'Brand awareness touchpoint'
      },
      {
        name: '90+ Days',
        range: 'Dormant',
        count: Math.round(lostLeads * 0.08),
        recoveryRate: 2,
        priority: 'archive',
        recommendedAction: 'Nurture sequence'
      }
    ];

    // Add calculated values to cohorts
    cohorts.forEach(cohort => {
      cohort.potentialRecovery = Math.round(cohort.count * (cohort.recoveryRate / 100));
      cohort.potentialValue = cohort.potentialRecovery * rates.avgDealSize;
    });

    // Channel effectiveness for re-engagement
    const reengagementChannels = [
      {
        name: 'Phone Call',
        reachRate: 65,
        conversionRate: 18,
        costPerContact: 5,
        bestFor: 'Hot leads, recent drops'
      },
      {
        name: 'WhatsApp',
        reachRate: 82,
        conversionRate: 12,
        costPerContact: 0.5,
        bestFor: 'All cohorts'
      },
      {
        name: 'Email',
        reachRate: 35,
        conversionRate: 4,
        costPerContact: 0.1,
        bestFor: 'Nurture sequences'
      },
      {
        name: 'SMS',
        reachRate: 78,
        conversionRate: 6,
        costPerContact: 0.3,
        bestFor: 'Time-sensitive offers'
      },
      {
        name: 'Retargeting Ads',
        reachRate: 45,
        conversionRate: 3,
        costPerContact: 2,
        bestFor: 'Cold leads'
      }
    ];

    // Calculate ROI for each channel
    reengagementChannels.forEach(channel => {
      const contacted = lostLeads * (channel.reachRate / 100);
      const converted = contacted * (channel.conversionRate / 100);
      const cost = contacted * channel.costPerContact;
      const revenue = converted * rates.avgDealSize;
      channel.expectedConversions = Math.round(converted);
      channel.cost = cost;
      channel.revenue = revenue;
      channel.roi = cost > 0 ? ((revenue - cost) / cost) * 100 : 0;
    });

    // Loss reasons analysis for targeting
    const lossReasonTargeting = lossReasons.map(reason => {
      let strategy = '';
      let channel = '';
      let priority = 'medium';

      switch (reason.reason) {
        case 'No Response':
          strategy = 'Multi-channel outreach with different timing';
          channel = 'WhatsApp + SMS';
          priority = 'high';
          break;
        case 'Not Interested':
          strategy = 'Wait 30 days, then send value proposition';
          channel = 'Email nurture';
          priority = 'low';
          break;
        case 'Budget Issues':
          strategy = 'Offer financing options or entry models';
          channel = 'Phone call';
          priority = 'high';
          break;
        case 'Bought Elsewhere':
          strategy = 'Archive for service follow-up';
          channel = 'None';
          priority = 'archive';
          break;
        case 'Still Researching':
          strategy = 'Send comparison guides and test drive invite';
          channel = 'Email + WhatsApp';
          priority = 'urgent';
          break;
        case 'Wrong Number':
          strategy = 'Data cleansing, remove from active campaigns';
          channel = 'None';
          priority = 'archive';
          break;
        default:
          strategy = 'General nurture sequence';
          channel = 'Email';
          priority = 'low';
      }

      return {
        ...reason,
        strategy,
        recommendedChannel: channel,
        priority
      };
    });

    // Campaign templates
    const campaignTemplates = [
      {
        id: 'urgent-followup',
        name: 'Urgent Follow-up',
        targetCohort: '0-7 Days',
        channels: ['Phone', 'WhatsApp'],
        estimatedReach: Math.round(lostLeads * 0.25),
        expectedConversion: 25,
        duration: '3 days'
      },
      {
        id: 'special-offer',
        name: 'Limited Time Offer',
        targetCohort: '8-30 Days',
        channels: ['WhatsApp', 'SMS', 'Email'],
        estimatedReach: Math.round(lostLeads * 0.38),
        expectedConversion: 15,
        duration: '7 days'
      },
      {
        id: 'test-drive-invite',
        name: 'Exclusive Test Drive Event',
        targetCohort: '15-60 Days',
        channels: ['Email', 'SMS'],
        estimatedReach: Math.round(lostLeads * 0.35),
        expectedConversion: 10,
        duration: '14 days'
      },
      {
        id: 'reactivation',
        name: 'Re-activation Campaign',
        targetCohort: '60+ Days',
        channels: ['Email', 'Retargeting'],
        estimatedReach: Math.round(lostLeads * 0.20),
        expectedConversion: 5,
        duration: '30 days'
      }
    ];

    // Monthly re-engagement trend
    const monthlyReengagement = monthlyTrend.map(month => ({
      month: month.date,
      pool: month.leads - month.orders,
      recovered: Math.round((month.leads - month.orders) * 0.08), // 8% recovery rate
      value: Math.round((month.leads - month.orders) * 0.08 * rates.avgDealSize)
    }));

    // Summary stats
    const summary = {
      totalPool: lostLeads,
      highPriority: notContacted + hotNotConverted,
      estimatedRecoverable: Math.round(lostLeads * 0.12),
      potentialRevenue: Math.round(lostLeads * 0.12 * rates.avgDealSize),
      recommendedBudget: Math.round(lostLeads * 0.12 * 50) // $50 per potential recovery
    };

    return {
      kpiCards,
      cohorts,
      reengagementChannels,
      lossReasonTargeting,
      campaignTemplates,
      monthlyReengagement,
      summary,
      lostLeads,
      metrics,
      rates
    };
  }, [data, metrics, rates, trends, lossReasons, agingBuckets, bySource, monthlyTrend, filters]);
}

export default useReengagementHub;
