export const reengagementCohorts = [
  { age: '0-30 days', pool: 3200, attempted: 2800, resurrected: 644, rate: 23, quality: 68, orders: 145 },
  { age: '31-60 days', pool: 4100, attempted: 3500, resurrected: 630, rate: 18, quality: 62, orders: 98 },
  { age: '61-90 days', pool: 3800, attempted: 2900, resurrected: 348, rate: 12, quality: 55, orders: 48 },
  { age: '91-120 days', pool: 2900, attempted: 1800, resurrected: 144, rate: 8, quality: 48, orders: 17 },
  { age: '120+ days', pool: 8500, attempted: 3200, resurrected: 128, rate: 4, quality: 35, orders: 11 },
];

export const reengagementChannels = [
  { channel: 'WhatsApp', attempts: 8200, responses: 2460, resurrected: 861, responseRate: 30, convRate: 35, cost: 0.5 },
  { channel: 'SMS', attempts: 6500, responses: 1300, resurrected: 390, responseRate: 20, convRate: 30, cost: 0.3 },
  { channel: 'Email', attempts: 12000, responses: 1440, resurrected: 360, responseRate: 12, convRate: 25, cost: 0.1 },
  { channel: 'Chatbot', attempts: 4500, responses: 900, resurrected: 315, responseRate: 20, convRate: 35, cost: 0.2 },
  { channel: 'CRM Outbound', attempts: 2800, responses: 840, resurrected: 378, responseRate: 30, convRate: 45, cost: 8.0 },
];

export const reengagementTimingHeatmap = {
  days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  hours: ['9AM', '10AM', '11AM', '12PM', '1PM', '2PM', '3PM', '4PM', '5PM', '6PM', '7PM', '8PM'],
  data: [
    [12, 15, 18, 14, 10, 8, 12, 15, 22, 25, 20, 15],
    [14, 16, 19, 15, 11, 9, 13, 16, 23, 26, 21, 16],
    [13, 15, 17, 14, 10, 8, 12, 15, 21, 24, 19, 14],
    [15, 17, 20, 16, 12, 10, 14, 17, 24, 27, 22, 17],
    [11, 13, 15, 12, 8, 6, 10, 13, 19, 22, 17, 12],
    [18, 22, 25, 20, 15, 12, 16, 20, 28, 32, 26, 20],
    [16, 20, 23, 18, 14, 11, 15, 19, 26, 30, 24, 18],
  ],
};

export const reengagementQualityMetrics = {
  resurrectedHotRate: 58,
  originalHotRate: 67,
  resurrectedOrderRate: 42,
  avgTimeToResurrect: 3.2,
  bestWindow: '0-30 days',
};

export const reengagementOverviewMetrics = [
  { label: 'Total Cold Pool', value: '22,500', sub: 'Available for re-engagement', status: 'neutral' },
  { label: 'Attempted MTD', value: '14,200', sub: '63% of pool', status: 'good' },
  { label: 'Resurrected', value: '2,304', sub: '16.2% success rate', status: 'good' },
  { label: 'Orders from Resurrected', value: '319', sub: '13.8% of orders', status: 'good' },
];

export const reengagementInsights = [
  { type: 'critical', title: '0-30 day window is golden', description: '23% resurrection rate vs. 4% for 120+ days', action: 'Prioritize recent cold leads' },
  { type: 'opportunity', title: 'WhatsApp outperforms', description: '35% conversion rate at lowest cost', action: 'Scale WhatsApp campaigns' },
  { type: 'info', title: 'Best timing', description: 'Saturday evening (6-8PM) shows highest response rates', action: 'Schedule campaigns accordingly' },
];
