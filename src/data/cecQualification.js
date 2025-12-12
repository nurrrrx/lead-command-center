export const cecOverviewMetrics = [
  { label: 'Total Leads', value: '4,509', sub: '-11% vs TAR', status: 'warning' },
  { label: 'Contact Rate', value: '74%', sub: 'Target: 85%', status: 'bad' },
  { label: 'Hot Lead Rate', value: '59%', sub: 'of contacted', status: 'good' },
  { label: 'Avg Speed to Contact', value: '2.4 hrs', sub: 'Target: <1 hr', status: 'warning' },
  { label: 'Calls per Lead', value: '2.1', sub: 'Before resolution', status: 'neutral' },
];

export const cecLossReasons = [
  { reason: 'No Response', count: 1170, pct: 65, colorClass: 'bg-chart-5' },
  { reason: 'Duplicate', count: 402, pct: 22, colorClass: 'bg-chart-1' },
  { reason: 'Invalid Info', count: 117, pct: 7, colorClass: 'bg-chart-3' },
  { reason: 'General Inquiry', count: 112, pct: 6, colorClass: 'bg-muted-foreground' },
];

export const cecNoResponseByAttempts = [
  { attempts: '1 call', count: 234, pct: 20 },
  { attempts: '2 calls', count: 351, pct: 30 },
  { attempts: '3 calls', count: 421, pct: 36 },
  { attempts: '4+ calls', count: 164, pct: 14 },
];

export const cecAgents = [
  { name: 'Ahmed K.', leads: 312, contactRate: 82, hotRate: 64, avgCalls: 1.8, score: 'top' },
  { name: 'Sara M.', leads: 298, contactRate: 79, hotRate: 61, avgCalls: 2.0, score: 'top' },
  { name: 'Mohammed R.', leads: 287, contactRate: 75, hotRate: 58, avgCalls: 2.1, score: 'mid' },
  { name: 'Fatima A.', leads: 301, contactRate: 71, hotRate: 55, avgCalls: 2.3, score: 'mid' },
  { name: 'Omar H.', leads: 265, contactRate: 68, hotRate: 52, avgCalls: 2.5, score: 'low' },
  { name: 'Layla S.', leads: 278, contactRate: 65, hotRate: 48, avgCalls: 2.8, score: 'low' },
];

export const cecTimeDistribution = [
  { hour: '<1hr', leads: 890, conversion: 72 },
  { hour: '1-2hr', leads: 1120, conversion: 65 },
  { hour: '2-4hr', leads: 980, conversion: 54 },
  { hour: '4-8hr', leads: 620, conversion: 41 },
  { hour: '8-24hr', leads: 540, conversion: 32 },
  { hour: '>24hr', leads: 359, conversion: 18 },
];

export const cecQualificationFlow = [
  { stage: 'New Leads', value: 4509, pct: 100 },
  { stage: 'Contact Attempted', value: 4057, pct: 90 },
  { stage: 'Contacted', value: 3341, pct: 74 },
  { stage: 'Qualified Hot', value: 1971, pct: 59 },
];

export const cecInsights = {
  primary: {
    title: 'Primary Issue: No Response at 65%',
    description: '70% of No Response cases had only 1-2 call attempts',
    action: 'Implement minimum 4 attempt policy with varied timing',
  },
  secondary: {
    title: 'Speed Impact',
    description: 'Leads contacted within 1hr have 72% hot rate vs. 18% for >24hr',
    action: 'Prioritize speed-to-contact SLA',
  },
};
