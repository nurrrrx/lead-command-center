export const marketingChannels = [
  { name: 'Google Search', spend: 850000, leads: 8200, hotLeads: 5740, orders: 2870, revenue: 358750000, cpl: 104, cphl: 148, cpo: 296, roi: 422, quality: 70, trend: 'up' },
  { name: 'Instagram', spend: 620000, leads: 6100, hotLeads: 3660, orders: 1525, revenue: 190625000, cpl: 102, cphl: 169, cpo: 407, roi: 307, quality: 60, trend: 'stable' },
  { name: 'Facebook', spend: 480000, leads: 5200, hotLeads: 2860, orders: 1144, revenue: 143000000, cpl: 92, cphl: 168, cpo: 420, roi: 298, quality: 55, trend: 'down' },
  { name: 'TikTok', spend: 320000, leads: 4800, hotLeads: 2160, orders: 720, revenue: 90000000, cpl: 67, cphl: 148, cpo: 444, roi: 281, quality: 45, trend: 'up' },
  { name: 'Website Direct', spend: 150000, leads: 3906, hotLeads: 2734, orders: 1367, revenue: 170875000, cpl: 38, cphl: 55, cpo: 110, roi: 1139, quality: 70, trend: 'stable' },
  { name: '3rd Party', spend: 280000, leads: 1550, hotLeads: 775, orders: 310, revenue: 38750000, cpl: 181, cphl: 361, cpo: 903, roi: 138, quality: 50, trend: 'down' },
  { name: 'Events', spend: 450000, leads: 933, hotLeads: 653, orders: 327, revenue: 40875000, cpl: 482, cphl: 689, cpo: 1376, roi: 91, quality: 70, trend: 'stable' },
];

export const marketingCampaigns = [
  { name: 'Ramadan Special 2025', channel: 'Mixed', spend: 180000, leads: 2400, orders: 480, roi: 333, status: 'completed' },
  { name: 'Land Cruiser Launch', channel: 'Google + Social', spend: 250000, leads: 3100, orders: 620, roi: 310, status: 'completed' },
  { name: 'Summer Sale', channel: 'Social', spend: 120000, leads: 1800, orders: 270, roi: 281, status: 'completed' },
  { name: 'Back to School', channel: 'Mixed', spend: 95000, leads: 980, orders: 147, roi: 193, status: 'active' },
  { name: 'National Day', channel: 'Mixed', spend: 200000, leads: 0, orders: 0, roi: null, status: 'planned' },
];

export const marketingSpendTrend = [
  { month: 'Jan', spend: 280, orders: 720 },
  { month: 'Feb', spend: 320, orders: 890 },
  { month: 'Mar', spend: 380, orders: 1100 },
  { month: 'Apr', spend: 350, orders: 980 },
  { month: 'May', spend: 290, orders: 780 },
  { month: 'Jun', spend: 270, orders: 750 },
  { month: 'Jul', spend: 310, orders: 820 },
  { month: 'Aug', spend: 340, orders: 920 },
  { month: 'Sep', spend: 320, orders: 870 },
  { month: 'Oct', spend: 290, orders: 800 },
];

export const marketingAIRecommendation = {
  increase: [
    { channel: 'Website Direct', amount: 50000, reason: 'highest ROI at 1139%' },
    { channel: 'TikTok', amount: 30000, reason: 'growing quality, lowest CPL' },
  ],
  decrease: [
    { channel: '3rd Party', amount: 80000, reason: 'poor ROI at 138%' },
  ],
  review: [
    { channel: 'Events', reason: 'high CPO, consider format change' },
  ],
  projectedImpact: { orders: 180, revenue: 22500000 },
};

export const marketingOverviewMetrics = {
  totalSpend: 3150000,
  totalLeads: 30689,
  totalOrders: 8263,
  totalRevenue: 1033000000,
  avgCPL: 103,
  avgROI: 328,
};
