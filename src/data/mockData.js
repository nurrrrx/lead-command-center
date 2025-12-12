export const funnelData = {
  stages: [
    { stage: 'Leads', value: 28329, target: 55491, pct: 51, trend: -18.3 },
    { stage: 'Hot Leads', value: 19121, target: 32546, pct: 59, trend: -41.3 },
    { stage: 'Opportunities', value: 17836, target: 25953, pct: 69, trend: -31.3 },
    { stage: 'Orders', value: 10023, target: 13108, pct: 76, trend: -23.5 },
    { stage: 'Invoices', value: 5852, target: 7381, pct: 79, trend: -20.7 },
  ],
  conversionRates: [
    { from: 'Leads', to: 'Hot Leads', rate: 67, target: 80 },
    { from: 'Hot Leads', to: 'Opportunities', rate: 93, target: 80 },
    { from: 'Opportunities', to: 'Orders', rate: 56, target: 51 },
    { from: 'Orders', to: 'Invoices', rate: 58, target: 56 },
  ]
};

export const alerts = [
  { 
    level: 'critical', 
    icon: '🔴', 
    text: 'No Response rate at 65% — 1,170 leads lost at qualification', 
    action: 'View CEC Analysis',
    link: '/cec'
  },
  { 
    level: 'warning', 
    icon: '🟠', 
    text: 'Showroom unanswered: 895 hot leads (33%) auto-closed', 
    action: 'View Branch Detail',
    link: '/conversion'
  },
  { 
    level: 'watch', 
    icon: '🟡', 
    text: 'Test drive rate only 7% — missing conversion opportunity', 
    action: 'View Test Drive Impact',
    link: '/conversion'
  },
  { 
    level: 'positive', 
    icon: '🟢', 
    text: 'Hot Lead to Opp conversion at 93% — exceeding 80% target', 
    action: null 
  },
];

export const cecMetrics = {
  overview: [
    { label: 'Total Leads', value: '4,509', sub: '-11% vs TAR', status: 'warning' },
    { label: 'Contact Rate', value: '74%', sub: 'Target: 85%', status: 'bad' },
    { label: 'Hot Lead Rate', value: '59%', sub: 'of contacted', status: 'good' },
    { label: 'Avg Speed to Contact', value: '2.4 hrs', sub: 'Target: <1 hr', status: 'warning' },
    { label: 'Calls per Lead', value: '2.1', sub: 'Before resolution', status: 'neutral' },
  ],
  lossReasons: [
    { reason: 'No Response', count: 1170, pct: 65, color: '#EF4444' },
    { reason: 'Duplicate', count: 402, pct: 22, color: '#F97316' },
    { reason: 'Invalid Info', count: 117, pct: 7, color: '#FBBF24' },
    { reason: 'General Inquiry', count: 112, pct: 6, color: '#A3A3A3' },
  ],
  agents: [
    { name: 'Ahmed K.', leads: 312, contactRate: 82, hotRate: 64, avgCalls: 1.8, score: 'top' },
    { name: 'Sara M.', leads: 298, contactRate: 79, hotRate: 61, avgCalls: 2.0, score: 'top' },
    { name: 'Mohammed R.', leads: 287, contactRate: 75, hotRate: 58, avgCalls: 2.1, score: 'mid' },
    { name: 'Fatima A.', leads: 301, contactRate: 71, hotRate: 55, avgCalls: 2.3, score: 'mid' },
    { name: 'Omar H.', leads: 265, contactRate: 68, hotRate: 52, avgCalls: 2.5, score: 'low' },
    { name: 'Layla S.', leads: 278, contactRate: 65, hotRate: 48, avgCalls: 2.8, score: 'low' },
  ]
};

export const branches = [
  { name: 'SZR', hotLeads: 4001, actioned: 97, opps: 3898, testDrives: 111, orders: 1233, convRate: 32, tdRate: 3, status: 'warning' },
  { name: 'DFC', hotLeads: 3460, actioned: 94, opps: 3337, testDrives: 382, orders: 1936, convRate: 58, tdRate: 11, status: 'good' },
  { name: 'Abu Dhabi Airport Rd', hotLeads: 3530, actioned: 91, opps: 1995, testDrives: 359, orders: 1305, convRate: 65, tdRate: 18, status: 'top' },
  { name: 'Sharjah', hotLeads: 1705, actioned: 89, opps: 1470, testDrives: 255, orders: 820, convRate: 56, tdRate: 17, status: 'good' },
  { name: 'Dubai Airport', hotLeads: 1515, actioned: 86, opps: 1637, testDrives: 31, orders: 938, convRate: 57, tdRate: 2, status: 'warning' },
  { name: 'Al Ain Auto Park', hotLeads: 1533, actioned: 82, opps: 1278, testDrives: 0, orders: 848, convRate: 66, tdRate: 0, status: 'concern' },
];

export const marketingChannels = [
  { name: 'Google Search', spend: 850000, leads: 8200, hotLeads: 5740, orders: 2870, revenue: 358750000, cpl: 104, cphl: 148, cpo: 296, roi: 422, quality: 70, trend: 'up' },
  { name: 'Instagram', spend: 620000, leads: 6100, hotLeads: 3660, orders: 1525, revenue: 190625000, cpl: 102, cphl: 169, cpo: 407, roi: 307, quality: 60, trend: 'stable' },
  { name: 'Facebook', spend: 480000, leads: 5200, hotLeads: 2860, orders: 1144, revenue: 143000000, cpl: 92, cphl: 168, cpo: 420, roi: 298, quality: 55, trend: 'down' },
  { name: 'TikTok', spend: 320000, leads: 4800, hotLeads: 2160, orders: 720, revenue: 90000000, cpl: 67, cphl: 148, cpo: 444, roi: 281, quality: 45, trend: 'up' },
  { name: 'Website Direct', spend: 150000, leads: 3906, hotLeads: 2734, orders: 1367, revenue: 170875000, cpl: 38, cphl: 55, cpo: 110, roi: 1139, quality: 70, trend: 'stable' },
  { name: '3rd Party', spend: 280000, leads: 1550, hotLeads: 775, orders: 310, revenue: 38750000, cpl: 181, cphl: 361, cpo: 903, roi: 138, quality: 50, trend: 'down' },
  { name: 'Events', spend: 450000, leads: 933, hotLeads: 653, orders: 327, revenue: 40875000, cpl: 482, cphl: 689, cpo: 1376, roi: 91, quality: 70, trend: 'stable' },
];

export const cohortData = [
  { month: 'Jan', leads: 3036, m0: 15, m1: 22, m2: 26, m3: 28, m4: 29, m5: 30, m6: 30, m7: 31, m8: 31 },
  { month: 'Feb', leads: 3433, m0: 14, m1: 21, m2: 25, m3: 27, m4: 28, m5: 29, m6: 30, m7: 30, m8: null },
  { month: 'Mar', leads: 3601, m0: 16, m1: 23, m2: 27, m3: 29, m4: 30, m5: 31, m6: 31, m7: null, m8: null },
  { month: 'Apr', leads: 1873, m0: 13, m1: 19, m2: 23, m3: 25, m4: 26, m5: 27, m6: null, m7: null, m8: null },
  { month: 'May', leads: 2795, m0: 12, m1: 18, m2: 21, m3: 23, m4: 24, m5: null, m6: null, m7: null, m8: null },
  { month: 'Jun', leads: 2219, m0: 14, m1: 20, m2: 24, m3: 26, m4: null, m5: null, m6: null, m7: null, m8: null },
  { month: 'Jul', leads: 3640, m0: 15, m1: 22, m2: 26, m3: null, m4: null, m5: null, m6: null, m7: null, m8: null },
  { month: 'Aug', leads: 2637, m0: 13, m1: 19, m2: null, m3: null, m4: null, m5: null, m6: null, m7: null, m8: null },
  { month: 'Sep', leads: 1887, m0: 14, m1: null, m2: null, m3: null, m4: null, m5: null, m6: null, m7: null, m8: null },
];

export const resurrectionData = {
  cohorts: [
    { age: '0-30 days', pool: 3200, attempted: 2800, resurrected: 644, rate: 23, quality: 68, orders: 145 },
    { age: '31-60 days', pool: 4100, attempted: 3500, resurrected: 630, rate: 18, quality: 62, orders: 98 },
    { age: '61-90 days', pool: 3800, attempted: 2900, resurrected: 348, rate: 12, quality: 55, orders: 48 },
    { age: '91-120 days', pool: 2900, attempted: 1800, resurrected: 144, rate: 8, quality: 48, orders: 17 },
    { age: '120+ days', pool: 8500, attempted: 3200, resurrected: 128, rate: 4, quality: 35, orders: 11 },
  ],
  channels: [
    { channel: 'WhatsApp', attempts: 8200, responses: 2460, resurrected: 861, responseRate: 30, convRate: 35, cost: 0.5 },
    { channel: 'SMS', attempts: 6500, responses: 1300, resurrected: 390, responseRate: 20, convRate: 30, cost: 0.3 },
    { channel: 'Email', attempts: 12000, responses: 1440, resurrected: 360, responseRate: 12, convRate: 25, cost: 0.1 },
    { channel: 'Chatbot', attempts: 4500, responses: 900, resurrected: 315, responseRate: 20, convRate: 35, cost: 0.2 },
    { channel: 'CRM Outbound', attempts: 2800, responses: 840, resurrected: 378, responseRate: 30, convRate: 45, cost: 8.0 },
  ]
};

export const models = [
  { name: 'Land Cruiser', segment: 'SUV Premium', leads: 4200, hotRate: 72, orderRate: 38, avgPrice: 285000, trend: 'up', stock: 'low' },
  { name: 'Camry', segment: 'Sedan', leads: 5800, hotRate: 68, orderRate: 42, avgPrice: 125000, trend: 'stable', stock: 'good' },
  { name: 'RAV4', segment: 'SUV', leads: 4500, hotRate: 70, orderRate: 40, avgPrice: 145000, trend: 'up', stock: 'medium' },
  { name: 'Corolla', segment: 'Sedan', leads: 6200, hotRate: 65, orderRate: 45, avgPrice: 95000, trend: 'stable', stock: 'good' },
  { name: 'Hilux', segment: 'Pickup', leads: 3100, hotRate: 75, orderRate: 48, avgPrice: 165000, trend: 'up', stock: 'low' },
  { name: 'Fortuner', segment: 'SUV', leads: 2800, hotRate: 71, orderRate: 44, avgPrice: 195000, trend: 'stable', stock: 'medium' },
  { name: 'Yaris', segment: 'Compact', leads: 3500, hotRate: 62, orderRate: 38, avgPrice: 75000, trend: 'down', stock: 'high' },
  { name: 'Prado', segment: 'SUV Premium', leads: 1800, hotRate: 74, orderRate: 42, avgPrice: 245000, trend: 'stable', stock: 'low' },
];