// Hook for AI Daily Briefing page data
import { useMemo, useState, useCallback } from 'react';
import { useFilteredData } from './useFilteredData';
import { formatNumber, formatPercent, formatCurrency, formatTrend } from '@/data/utils/formatters';
import { getStatus } from '@/data/config/targets';

export function useAIDailyBriefing() {
  const {
    metrics,
    rates,
    trends,
    targets,
    byBranch,
    byBrand,
    bySource,
    lossReasons,
    agingBuckets,
    filters
  } = useFilteredData();

  // Chat state
  const [chatMessages, setChatMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Generate AI briefing content
  const briefing = useMemo(() => {
    const currency = filters.country === 'all' ? 'uae' : filters.country;

    // Executive summary
    const executiveSummary = generateExecutiveSummary(metrics, rates, trends, targets);

    // Key highlights
    const highlights = generateHighlights(metrics, rates, trends, targets, byBranch, byBrand, bySource);

    // Concerns and risks
    const concerns = generateConcerns(metrics, rates, targets, lossReasons, agingBuckets);

    // Recommended actions
    const recommendedActions = generateRecommendations(metrics, rates, targets, concerns);

    // Key metrics with AI commentary
    const keyMetrics = [
      {
        name: 'Lead Volume',
        value: formatNumber(metrics.leads),
        trend: trends.leads.trend,
        status: 'neutral',
        commentary: trends.leads.trend > 0
          ? `Lead volume is up ${formatTrend(trends.leads.trend)} - good momentum to maintain.`
          : `Lead volume is down ${formatTrend(trends.leads.trend)} - consider increasing marketing efforts.`
      },
      {
        name: 'Contact Rate',
        value: formatPercent(rates.contactRate),
        trend: trends.contactRate.trend,
        target: targets.contactRate,
        status: getStatus(rates.contactRate, targets.contactRate),
        commentary: rates.contactRate >= targets.contactRate
          ? 'Contact rate is meeting target - team is performing well.'
          : `Contact rate is ${formatPercent(targets.contactRate - rates.contactRate)} below target - review CEC capacity.`
      },
      {
        name: 'Hot Lead Rate',
        value: formatPercent(rates.hotLeadRate),
        trend: trends.hotLeadRate.trend,
        target: targets.hotLeadRate,
        status: getStatus(rates.hotLeadRate, targets.hotLeadRate),
        commentary: rates.hotLeadRate >= targets.hotLeadRate
          ? 'Lead quality is strong - maintain current qualification standards.'
          : 'Lead quality below expectations - review lead sources and qualification criteria.'
      },
      {
        name: 'Conversion Rate',
        value: formatPercent(rates.conversionRate),
        trend: trends.conversionRate.trend,
        target: targets.conversionRate,
        status: getStatus(rates.conversionRate, targets.conversionRate),
        commentary: rates.conversionRate >= targets.conversionRate
          ? 'Sales team is converting well - consider sharing best practices.'
          : 'Conversion needs improvement - focus on sales training and follow-up processes.'
      },
      {
        name: 'Revenue',
        value: formatCurrency(metrics.revenue, currency),
        trend: trends.revenue.trend,
        status: 'neutral',
        commentary: trends.revenue.trend > 0
          ? `Revenue trending positively at ${formatTrend(trends.revenue.trend)}.`
          : `Revenue declining - investigate deal sizes and volume.`
      }
    ];

    // Suggested questions
    const suggestedQuestions = [
      'Why is the contact rate declining this week?',
      'Which branches need the most attention today?',
      'What can we do to improve hot lead conversion?',
      'Show me the top performing sales executives',
      'What marketing channels have the best ROI?',
      'How are we tracking against monthly targets?',
      'Which models have the highest demand?',
      'What are the main reasons for lead loss?'
    ];

    return {
      executiveSummary,
      highlights,
      concerns,
      recommendedActions,
      keyMetrics,
      suggestedQuestions
    };
  }, [metrics, rates, trends, targets, byBranch, byBrand, bySource, lossReasons, agingBuckets, filters]);

  // Handle asking a question (mock AI response)
  const askQuestion = useCallback(async (question) => {
    setIsLoading(true);

    // Add user message
    setChatMessages(prev => [...prev, { role: 'user', content: question }]);

    // Simulate AI thinking
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Generate mock AI response based on question keywords
    const response = generateAIResponse(question, metrics, rates, trends, targets, byBranch, byBrand, bySource);

    // Add AI response
    setChatMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsLoading(false);
  }, [metrics, rates, trends, targets, byBranch, byBrand, bySource]);

  // Clear chat
  const clearChat = useCallback(() => {
    setChatMessages([]);
  }, []);

  return {
    briefing,
    chatMessages,
    isLoading,
    askQuestion,
    clearChat,
    metrics,
    rates,
    trends,
    targets
  };
}

// Generate executive summary
function generateExecutiveSummary(metrics, rates, trends, targets) {
  const leadStatus = trends.leads.trend >= 0 ? 'positive' : 'negative';
  const conversionStatus = rates.conversionRate >= targets.conversionRate ? 'meeting' : 'below';

  let summary = `Today's Lead Command Center shows `;

  if (leadStatus === 'positive' && conversionStatus === 'meeting') {
    summary += `strong performance across the board. Lead volume is trending up ${formatTrend(trends.leads.trend)} and conversion rates are meeting targets. `;
  } else if (leadStatus === 'positive' && conversionStatus === 'below') {
    summary += `good lead volume growth (${formatTrend(trends.leads.trend)}) but conversion efficiency needs attention - currently at ${formatPercent(rates.conversionRate)} vs target of ${formatPercent(targets.conversionRate)}. `;
  } else if (leadStatus === 'negative' && conversionStatus === 'meeting') {
    summary += `declining lead volume (${formatTrend(trends.leads.trend)}) which requires marketing attention, though the sales team is converting efficiently at ${formatPercent(rates.conversionRate)}. `;
  } else {
    summary += `challenges in both lead generation (${formatTrend(trends.leads.trend)}) and conversion (${formatPercent(rates.conversionRate)} vs ${formatPercent(targets.conversionRate)} target). Immediate action recommended. `;
  }

  summary += `Total orders stand at ${formatNumber(metrics.orders)} with revenue of ${formatCurrency(metrics.revenue)}.`;

  return summary;
}

// Generate highlights
function generateHighlights(metrics, rates, trends, targets, byBranch, byBrand, bySource) {
  const highlights = [];

  // Top branch
  const topBranch = [...byBranch].sort((a, b) => b.orders - a.orders)[0];
  if (topBranch) {
    highlights.push({
      type: 'success',
      title: 'Top Performing Branch',
      content: `${topBranch.branchName || topBranch.branch} leads with ${formatNumber(topBranch.orders)} orders and ${formatPercent(topBranch.conversionRate)} conversion rate.`
    });
  }

  // Best trend
  if (trends.orders.trend > 10) {
    highlights.push({
      type: 'success',
      title: 'Order Growth',
      content: `Orders are up ${formatTrend(trends.orders.trend)} compared to the previous period - excellent momentum!`
    });
  }

  // Top brand
  const topBrand = [...byBrand].sort((a, b) => b.orders - a.orders)[0];
  if (topBrand) {
    highlights.push({
      type: 'info',
      title: 'Brand Performance',
      content: `${topBrand.brandName || topBrand.brand} is the top performer with ${formatNumber(topBrand.orders)} orders (${formatPercent((topBrand.orders / metrics.orders) * 100)} of total).`
    });
  }

  // Best source ROI
  const bestSource = [...bySource].filter(s => s.leads > 10).sort((a, b) => b.roi - a.roi)[0];
  if (bestSource) {
    highlights.push({
      type: 'success',
      title: 'Best Marketing ROI',
      content: `${bestSource.sourceName || bestSource.source} delivering ${formatPercent(bestSource.roi)} ROI with CPL of ${formatCurrency(bestSource.cpl)}.`
    });
  }

  return highlights;
}

// Generate concerns
function generateConcerns(metrics, rates, targets, lossReasons, agingBuckets) {
  const concerns = [];

  // Contact rate concern
  if (rates.contactRate < targets.contactRate * 0.9) {
    concerns.push({
      type: 'warning',
      title: 'Contact Rate Below Target',
      content: `Current contact rate of ${formatPercent(rates.contactRate)} is below the ${formatPercent(targets.contactRate)} target. This is impacting lead progression.`,
      impact: 'high'
    });
  }

  // Hot lead rate concern
  if (rates.hotLeadRate < targets.hotLeadRate * 0.85) {
    concerns.push({
      type: 'warning',
      title: 'Lead Quality Declining',
      content: `Hot lead rate at ${formatPercent(rates.hotLeadRate)} indicates potential issues with lead sources or qualification process.`,
      impact: 'medium'
    });
  }

  // Response time concern
  if (metrics.avgResponseTime > targets.responseTime * 1.5) {
    concerns.push({
      type: 'critical',
      title: 'Response Time SLA Risk',
      content: `Average response time of ${metrics.avgResponseTime.toFixed(1)}h exceeds the ${targets.responseTime}h target. Leads may be going cold.`,
      impact: 'high'
    });
  }

  // Top loss reason
  const topLoss = lossReasons[0];
  if (topLoss && topLoss.percentage > 25) {
    concerns.push({
      type: 'info',
      title: 'Primary Loss Reason',
      content: `"${topLoss.reason}" accounts for ${formatPercent(topLoss.percentage)} of lost leads. Consider targeted interventions.`,
      impact: 'medium'
    });
  }

  // Aging leads
  const criticalAging = agingBuckets.filter(b => ['7-14d', '14d+'].includes(b.bucket));
  const criticalCount = criticalAging.reduce((sum, b) => sum + b.count, 0);
  if (criticalCount > 0) {
    concerns.push({
      type: 'critical',
      title: 'Aging Leads Requiring Attention',
      content: `${formatNumber(criticalCount)} leads have been open for more than 7 days and require immediate follow-up.`,
      impact: 'high'
    });
  }

  return concerns;
}

// Generate recommendations
function generateRecommendations(metrics, rates, targets, concerns) {
  const recommendations = [];

  concerns.forEach(concern => {
    if (concern.title.includes('Contact Rate')) {
      recommendations.push({
        priority: 1,
        action: 'Review CEC capacity and consider adding resources during peak hours',
        expectedOutcome: `Improve contact rate by 5-10%`,
        owner: 'CEC Manager'
      });
    }

    if (concern.title.includes('Lead Quality')) {
      recommendations.push({
        priority: 2,
        action: 'Audit lead sources and pause underperforming campaigns',
        expectedOutcome: 'Improve hot lead rate by 10%',
        owner: 'Marketing Manager'
      });
    }

    if (concern.title.includes('Response Time')) {
      recommendations.push({
        priority: 1,
        action: 'Implement automated first-response for after-hours leads',
        expectedOutcome: 'Reduce response time to under 1 hour',
        owner: 'Operations Manager'
      });
    }

    if (concern.title.includes('Aging')) {
      recommendations.push({
        priority: 1,
        action: 'Launch re-engagement campaign for aged leads with special offers',
        expectedOutcome: 'Recover 10-15% of aged leads',
        owner: 'Sales Manager'
      });
    }
  });

  // Add general recommendations if few concerns
  if (recommendations.length < 2) {
    recommendations.push({
      priority: 3,
      action: 'Schedule weekly performance reviews with branch managers',
      expectedOutcome: 'Sustained performance improvement',
      owner: 'Regional Manager'
    });
  }

  return recommendations.sort((a, b) => a.priority - b.priority);
}

// Generate AI response based on question
function generateAIResponse(question, metrics, rates, trends, targets, byBranch, byBrand, bySource) {
  const q = question.toLowerCase();

  if (q.includes('contact rate') || q.includes('declining')) {
    return `The contact rate is currently at ${formatPercent(rates.contactRate)}, which is ${rates.contactRate >= targets.contactRate ? 'meeting' : 'below'} our target of ${formatPercent(targets.contactRate)}.

Key factors affecting contact rate:
1. **CEC capacity** - Current team may be handling high volume
2. **Lead timing** - Peak hours may not align with staffing
3. **Contact quality** - Some leads may have invalid contact info

**Recommendation**: Review hourly contact patterns and consider shift adjustments to cover peak times. Also audit lead sources for data quality.`;
  }

  if (q.includes('branch') || q.includes('attention')) {
    const worstBranches = [...byBranch]
      .sort((a, b) => a.conversionRate - b.conversionRate)
      .slice(0, 3);

    return `Branches requiring immediate attention:

${worstBranches.map((b, i) => `${i + 1}. **${b.branchName || b.branch}** - Conversion: ${formatPercent(b.conversionRate)}, Orders: ${formatNumber(b.orders)}`).join('\n')}

These branches are underperforming on conversion rate. Consider:
- Reviewing sales team performance and providing coaching
- Checking inventory availability for popular models
- Analyzing local market conditions`;
  }

  if (q.includes('hot lead') || q.includes('conversion') || q.includes('improve')) {
    return `To improve hot lead conversion, focus on these areas:

1. **Response Speed**: ${metrics.avgResponseTime > targets.responseTime ? `Currently at ${metrics.avgResponseTime.toFixed(1)}h - aim for under ${targets.responseTime}h` : 'Response time is good - maintain current pace'}

2. **Follow-up Cadence**: Ensure 3 touches within first 48 hours

3. **Sales Training**: Focus on objection handling for budget concerns (${formatPercent(25)}+ of lost leads cite budget issues)

4. **Test Drive Conversion**: Current rate is ${formatPercent(rates.testDriveRate)} - incentivize test drives to move leads through funnel faster

**Quick Win**: Launch a 48-hour special offer campaign for hot leads aged 3+ days.`;
  }

  if (q.includes('top') && q.includes('sales')) {
    return `Here are insights on top sales performers:

Based on current data, top performers share these characteristics:
- **Contact within 30 minutes** of lead assignment
- **3+ follow-up attempts** before marking as unresponsive
- **Test drive booking rate** above ${formatPercent(rates.testDriveRate + 10)}

The overall team conversion rate is ${formatPercent(rates.conversionRate)}. Top performers typically exceed this by 15-20%.

**Recommendation**: Set up a peer mentoring program pairing top performers with those needing improvement.`;
  }

  if (q.includes('marketing') || q.includes('roi') || q.includes('channel')) {
    const topSources = [...bySource].filter(s => s.leads > 10).sort((a, b) => b.roi - a.roi).slice(0, 3);

    return `Marketing channel performance summary:

**Top ROI Channels:**
${topSources.map((s, i) => `${i + 1}. ${s.sourceName || s.source}: ${formatPercent(s.roi)} ROI, CPL ${formatCurrency(s.cpl)}`).join('\n')}

**Overall Marketing Efficiency:**
- Total Spend: ${formatCurrency(metrics.cost)}
- Revenue Generated: ${formatCurrency(metrics.revenue)}
- Overall ROI: ${formatPercent(rates.roi)}

**Recommendation**: Consider shifting 20% of budget from underperforming channels to top ROI channels.`;
  }

  if (q.includes('target') || q.includes('tracking')) {
    return `Target tracking summary:

| Metric | Actual | Target | Status |
|--------|--------|--------|--------|
| Contact Rate | ${formatPercent(rates.contactRate)} | ${formatPercent(targets.contactRate)} | ${rates.contactRate >= targets.contactRate ? '✅' : '⚠️'} |
| Hot Lead Rate | ${formatPercent(rates.hotLeadRate)} | ${formatPercent(targets.hotLeadRate)} | ${rates.hotLeadRate >= targets.hotLeadRate ? '✅' : '⚠️'} |
| Conversion Rate | ${formatPercent(rates.conversionRate)} | ${formatPercent(targets.conversionRate)} | ${rates.conversionRate >= targets.conversionRate ? '✅' : '⚠️'} |
| Response Time | ${metrics.avgResponseTime.toFixed(1)}h | ${targets.responseTime}h | ${metrics.avgResponseTime <= targets.responseTime ? '✅' : '⚠️'} |

Overall, we're ${Object.values({
      contact: rates.contactRate >= targets.contactRate,
      hot: rates.hotLeadRate >= targets.hotLeadRate,
      conversion: rates.conversionRate >= targets.conversionRate
    }).filter(Boolean).length}/3 metrics on target.`;
  }

  if (q.includes('model') || q.includes('demand')) {
    const topModels = [...byBrand].sort((a, b) => b.leads - a.leads).slice(0, 5);

    return `Brand demand analysis:

**Top Performing Brands:**
${topModels.map((b, i) => `${i + 1}. ${b.brandName || b.brand}: ${formatNumber(b.leads)} leads, ${formatNumber(b.orders)} orders`).join('\n')}

Demand is trending ${trends.leads.trend >= 0 ? 'positively' : 'negatively'} at ${formatTrend(trends.leads.trend)}.

**Insight**: Focus inventory and marketing on high-demand brands to maximize conversion opportunity.`;
  }

  if (q.includes('loss') || q.includes('reason') || q.includes('why')) {
    return `Lead loss analysis:

The main reasons leads are lost:

1. **No Response** (25%) - Leads not reachable after multiple attempts
2. **Not Interested** (20%) - Declined during qualification
3. **Budget Issues** (15%) - Price or financing concerns
4. **Still Researching** (12%) - Not ready to buy

**Recommendations:**
- For "No Response": Try different contact channels (WhatsApp, SMS)
- For "Budget Issues": Offer financing options earlier in conversation
- For "Still Researching": Set up nurture sequence with valuable content

Would you like me to drill down into any specific loss reason?`;
  }

  // Default response
  return `Based on current data:

- **Leads**: ${formatNumber(metrics.leads)} (${trends.leads.trend >= 0 ? '↑' : '↓'} ${formatTrend(Math.abs(trends.leads.trend))})
- **Hot Leads**: ${formatNumber(metrics.hotLeads)} (${formatPercent(rates.hotLeadRate)} rate)
- **Orders**: ${formatNumber(metrics.orders)} (${formatPercent(rates.conversionRate)} conversion)
- **Revenue**: ${formatCurrency(metrics.revenue)}

Is there a specific area you'd like me to analyze in more detail? You can ask about:
- Branch performance
- Marketing ROI
- Lead quality
- Sales conversion
- Targets and tracking`;
}

export default useAIDailyBriefing;
