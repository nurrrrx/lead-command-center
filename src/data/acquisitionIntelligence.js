export const acquisitionSources = [
  { name: 'Google Search', leads: 8200, hotRate: 70, quality: 'high', cpl: 104, trend: 'up', share: 27 },
  { name: 'Instagram', leads: 6100, hotRate: 60, quality: 'medium', cpl: 102, trend: 'stable', share: 20 },
  { name: 'Facebook', leads: 5200, hotRate: 55, quality: 'medium', cpl: 92, trend: 'down', share: 17 },
  { name: 'TikTok', leads: 4800, hotRate: 45, quality: 'low', cpl: 67, trend: 'up', share: 16 },
  { name: 'Website Direct', leads: 3906, hotRate: 70, quality: 'highest', cpl: 38, trend: 'stable', share: 13 },
  { name: '3rd Party', leads: 1550, hotRate: 50, quality: 'medium', cpl: 181, trend: 'down', share: 5 },
  { name: 'Events', leads: 933, hotRate: 70, quality: 'high', cpl: 482, trend: 'stable', share: 3 },
  { name: 'Walk-in', enquiries: 1200, leads: 980, hotRate: 85, quality: 'highest', cpl: 0, trend: 'stable', share: 3 },
];

export const acquisitionWebFunnel = [
  { stage: 'Website Visits', value: 245000, rate: null },
  { stage: 'Model Page Views', value: 89000, rate: 36 },
  { stage: 'Config Started', value: 12500, rate: 14 },
  { stage: 'Config Completed', value: 4200, rate: 34 },
  { stage: 'Lead Submitted', value: 3906, rate: 93 },
];

export const acquisitionQualityBreakdown = [
  { outcome: 'Qualified Hot', count: 19121, pct: 67, colorClass: 'bg-chart-2' },
  { outcome: 'No Response', count: 5666, pct: 20, colorClass: 'bg-chart-5' },
  { outcome: 'Duplicate', count: 1983, pct: 7, colorClass: 'bg-chart-1' },
  { outcome: 'Invalid/Junk', count: 1133, pct: 4, colorClass: 'bg-chart-3' },
  { outcome: 'General Inquiry', count: 426, pct: 2, colorClass: 'bg-muted-foreground' },
];

export const acquisitionDigitalMetrics = {
  totalSpend: 3150000,
  totalLeads: 30689,
  avgCpl: 103,
  avgHotRate: 62,
  bestChannel: 'Website Direct',
  worstChannel: '3rd Party',
  monthOverMonth: {
    leads: -8,
    cpl: +12,
    hotRate: -5,
  },
};

export const acquisitionInsights = [
  { type: 'opportunity', title: 'Website Direct has highest ROI', description: 'CPL of AED 38 vs. average 103, with 70% hot rate', action: 'Increase SEO investment' },
  { type: 'concern', title: '3rd Party declining', description: 'ROI down 23% this quarter with quality issues', action: 'Review vendor contracts' },
  { type: 'positive', title: 'TikTok growing', description: '40% volume increase, consider quality optimization', action: 'Test targeting refinements' },
];

export const acquisitionTreemapData = [
  { name: 'Google Search', value: 8200, hot: 5740 },
  { name: 'Instagram', value: 6100, hot: 3660 },
  { name: 'Facebook', value: 5200, hot: 2860 },
  { name: 'TikTok', value: 4800, hot: 2160 },
  { name: 'Website', value: 3906, hot: 2734 },
  { name: '3rd Party', value: 1550, hot: 775 },
  { name: 'Events', value: 933, hot: 653 },
];
