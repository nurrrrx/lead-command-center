export const aiBriefingExecutiveSummary = {
  overall: 'amber',
  headline: 'Lead volume recovering but conversion efficiency needs attention',
  keyMetrics: [
    { metric: 'Leads MTD', value: '28,329', status: 'warning', note: '-11% vs target' },
    { metric: 'Hot Lead Rate', value: '67%', status: 'warning', note: 'vs 80% target' },
    { metric: 'Orders MTD', value: '10,023', status: 'good', note: '-1% vs target' },
    { metric: 'Pipeline Value', value: 'AED 2.2B', status: 'good', note: '+3% vs LM' }
  ]
};

export const aiBriefingPriorityInsights = [
  {
    id: 1,
    priority: 'critical',
    icon: '🚨',
    title: 'No Response Crisis at CEC',
    summary: '65% of lost leads are No Response — 1,170 leads in the last 2 weeks alone',
    impact: 'Potential AED 146M in lost revenue',
    recommendation: 'Implement WhatsApp as secondary contact channel. Leads contacted via WhatsApp show 40% higher response rate.',
    evidence: ['No Response rate increased from 58% to 65% over past 30 days', 'Average contact attempts before giving up: 2.1 (industry best: 5+)', 'Peak No Response hours: 2-4pm (during lunch break)'],
    action: 'Launch multi-channel contact pilot'
  },
  {
    id: 2,
    priority: 'warning',
    icon: '⚠️',
    title: 'SZR Branch Underperforming',
    summary: 'SZR has highest volume but lowest conversion at 32% vs 58% average',
    impact: 'Missing ~200 orders/month vs potential',
    recommendation: 'Three SEs (Ahmed K., Omar H., Layla S.) are below 25% conversion. Pair with top performers for coaching.',
    evidence: ['SZR receives 22% of all hot leads', 'Test drive rate at SZR is only 3% vs 11% at DFC', 'Avg response time at SZR: 4.2 hours vs 1.8 hours at other branches'],
    action: 'Schedule branch performance review'
  },
  {
    id: 3,
    priority: 'warning',
    icon: '📉',
    title: 'Test Drive Opportunity',
    summary: 'Only 7% of opportunities get test drives, but they convert 35% better',
    impact: 'Increasing to 15% could yield +285 orders/month',
    recommendation: 'Implement automatic test drive scheduling when opportunity is created. Remove friction in booking process.',
    evidence: ['With test drive: 74% order conversion', 'Without test drive: 55% order conversion', 'Current test drive capacity utilization: 45%'],
    action: 'Enable auto-scheduling'
  },
  {
    id: 4,
    priority: 'positive',
    icon: '✅',
    title: 'BYD Momentum Building',
    summary: 'BYD leads up 40% MoM, hot lead rate improving to 58%',
    impact: 'New segment capturing market interest',
    recommendation: 'Reallocate 10% more marketing budget to BYD. Current demand exceeds lead generation.',
    evidence: ['BYD leads: 2,400 this month vs 1,700 last month', 'Competitor intelligence: Tesla wait times increasing', 'BYD test drive requests up 65%'],
    action: 'Increase BYD marketing'
  },
  {
    id: 5,
    priority: 'info',
    icon: '💡',
    title: 'Resurrection Opportunity',
    summary: 'Cold lead pool has 3,200 leads from 0-30 days ago with 23% resurrection potential',
    impact: 'Potential 736 hot leads recoverable',
    recommendation: 'Launch targeted re-engagement campaign for leads that went cold in the last 30 days.',
    evidence: ['0-30 day cold leads: 23% resurrection rate', '30-60 day: 18% rate', '90+ days: only 6% rate'],
    action: 'Launch re-engagement'
  }
];

export const aiBriefingTrendAlerts = [
  { metric: 'Lead Volume', trend: 'up', change: '+8%', note: 'vs last week' },
  { metric: 'Contact Speed', trend: 'down', change: '-15 min', note: 'improving' },
  { metric: 'Facebook Quality', trend: 'down', change: '-12 pts', note: 'hot lead rate declining' },
  { metric: 'Weekend Coverage', trend: 'down', change: '+45%', note: 'aging vs weekday' }
];

export const aiBriefingSuggestedQuestions = [
  'Why did SZR conversion drop this week?',
  'Which sources have the best ROI?',
  'Show me agents who need coaching',
  'What would happen if we improved contact speed?'
];

export const aiBriefingTomorrowFocus = [
  'Follow up on No Response pilot results',
  'SZR branch manager meeting at 10am',
  'BYD marketing budget reallocation review',
  'Weekly conversion trend analysis'
];

export const aiBriefingMeta = {
  date: 'Tuesday, October 21, 2025',
  generatedTime: '6:00 AM GST',
};
