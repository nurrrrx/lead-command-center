export const salesBranches = [
  { name: 'SZR', hotLeads: 4001, actioned: 97, opps: 3898, testDrives: 111, orders: 1233, convRate: 32, tdRate: 3, status: 'warning' },
  { name: 'DFC', hotLeads: 3460, actioned: 94, opps: 3337, testDrives: 382, orders: 1936, convRate: 58, tdRate: 11, status: 'good' },
  { name: 'Abu Dhabi Airport Rd', hotLeads: 3530, actioned: 91, opps: 1995, testDrives: 359, orders: 1305, convRate: 65, tdRate: 18, status: 'top' },
  { name: 'Sharjah', hotLeads: 1705, actioned: 89, opps: 1470, testDrives: 255, orders: 820, convRate: 56, tdRate: 17, status: 'good' },
  { name: 'Dubai Airport', hotLeads: 1515, actioned: 86, opps: 1637, testDrives: 31, orders: 938, convRate: 57, tdRate: 2, status: 'warning' },
  { name: 'Al Ain Auto Park', hotLeads: 1533, actioned: 82, opps: 1278, testDrives: 0, orders: 848, convRate: 66, tdRate: 0, status: 'concern' },
];

export const salesFunnelStages = [
  { stage: 'Hot Leads Received', value: 15744, pct: 100 },
  { stage: 'Actioned within SLA', value: 14406, pct: 92 },
  { stage: 'Converted to Opportunity', value: 13615, pct: 86 },
  { stage: 'Test Drive Completed', value: 1138, pct: 7 },
  { stage: 'Orders Placed', value: 7080, pct: 45 },
  { stage: 'Invoiced', value: 4107, pct: 26 },
];

export const salesTestDriveComparison = {
  withTestDrive: { orders: 855, conversion: 75, avgDays: 4.2 },
  withoutTestDrive: { orders: 6225, conversion: 43, avgDays: 8.7 },
  impact: '+32 percentage points conversion with test drive',
};

export const salesSEPerformance = [
  { name: 'Khalid M.', branch: 'Abu Dhabi', hotLeads: 245, orders: 172, convRate: 70, tdRate: 24, trend: 'up' },
  { name: 'Hassan A.', branch: 'DFC', hotLeads: 198, orders: 128, convRate: 65, tdRate: 18, trend: 'stable' },
  { name: 'Ali R.', branch: 'Sharjah', hotLeads: 187, orders: 117, convRate: 63, tdRate: 22, trend: 'up' },
  { name: 'Yusuf K.', branch: 'DFC', hotLeads: 176, orders: 106, convRate: 60, tdRate: 15, trend: 'stable' },
  { name: 'Ahmed K.', branch: 'SZR', hotLeads: 312, orders: 75, convRate: 24, tdRate: 2, trend: 'down' },
  { name: 'Omar H.', branch: 'SZR', hotLeads: 265, orders: 58, convRate: 22, tdRate: 1, trend: 'down' },
  { name: 'Layla S.', branch: 'SZR', hotLeads: 278, orders: 56, convRate: 20, tdRate: 0, trend: 'down' },
];

export const salesUnansweredDetails = {
  total: 895,
  percentage: 33,
  byBranch: [
    { branch: 'SZR', count: 342, pct: 38 },
    { branch: 'Dubai Airport', count: 198, pct: 22 },
    { branch: 'Al Ain', count: 156, pct: 17 },
    { branch: 'DFC', count: 112, pct: 13 },
    { branch: 'Others', count: 87, pct: 10 },
  ],
};

export const salesInsights = [
  { type: 'critical', text: 'SZR has highest volume but lowest conversion at 32%', action: 'Review SE assignments' },
  { type: 'opportunity', text: 'Test drive rate at 7% vs. 35% potential capacity', action: 'Auto-schedule test drives' },
  { type: 'positive', text: 'Abu Dhabi maintaining 65% conversion with highest TD rate', action: 'Replicate process' },
];
