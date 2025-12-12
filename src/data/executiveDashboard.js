export const executiveFunnelData = [
  { stage: 'Leads', value: 28329, target: 55491, pct: 51, trend: -18.3, colorClass: 'bg-chart-1' },
  { stage: 'Hot Leads', value: 19121, target: 32546, pct: 59, trend: -41.3, colorClass: 'bg-chart-2' },
  { stage: 'Opportunities', value: 17836, target: 25953, pct: 69, trend: -31.3, colorClass: 'bg-chart-3' },
  { stage: 'Orders', value: 10023, target: 13108, pct: 76, trend: -23.5, colorClass: 'bg-chart-4' },
  { stage: 'Invoices', value: 5852, target: 7381, pct: 79, trend: -20.7, colorClass: 'bg-chart-5' },
];

export const executiveConversionRates = [
  { from: 'Leads', to: 'Hot', rate: 67, target: 80 },
  { from: 'Hot', to: 'Opp', rate: 93, target: 80 },
  { from: 'Opp', to: 'Order', rate: 56, target: 51 },
  { from: 'Order', to: 'Invoice', rate: 58, target: 56 },
];

export const executiveAlerts = [
  { level: 'critical', icon: '🔴', text: 'No Response rate at 65% — 1,170 leads lost at qualification', action: 'View CEC Analysis' },
  { level: 'warning', icon: '🟠', text: 'Showroom unanswered: 895 hot leads (33%) auto-closed', action: 'View Branch Detail' },
  { level: 'watch', icon: '🟡', text: 'Test drive rate only 7% — missing conversion opportunity', action: 'View Test Drive Impact' },
  { level: 'positive', icon: '🟢', text: 'Hot Lead to Opp at 93% — exceeding 80% target', action: null },
];

export const executiveKeyRates = [
  { label: 'Lead → Order', actual: 35.4, target: 23.6 },
  { label: 'Lead → Opp', actual: 63.0, target: 46.8 },
  { label: 'Opp → Order', actual: 56.2, target: 50.5 },
  { label: 'Order → Invoice', actual: 58.0, target: 56.3 },
];

export const executiveTrendMonths = [2.1, 4.0, 4.1, 3.5, 3.0, 2.8, 3.1, 3.2, 3.0, 2.8, null, null];

export const executiveResurrectionPreview = [
  { age: '0-30d', rate: 23, color: 'bg-chart-2' },
  { age: '31-60d', rate: 18, color: 'bg-chart-4' },
  { age: '61-90d', rate: 12, color: 'bg-chart-3' },
  { age: '91-120d', rate: 8, color: 'bg-chart-1' },
  { age: '120d+', rate: 4, color: 'bg-chart-5' },
];

export const executiveLeakageData = [
  { label: '▼ 9,208 lost (32%)', color: 'text-destructive' },
  { label: '▼ 1,285 lost (7%)', color: 'text-chart-1' },
  { label: '▼ 7,813 lost (44%)', color: 'text-chart-1' },
  { label: '▼ 4,171 lost (42%)', color: 'text-chart-1' },
];

export const executiveSimulatorDefaults = {
  testDriveRate: 7,
  contactSpeed: 2.4,
  multipliers: {
    testDrive: 50,
    contactSpeed: 200,
  },
  avgOrderValue: 125000,
};

export const executiveAiBriefing = {
  generatedTime: '6:00 AM',
  priority: 'SZR branch',
  priorityDetail: 'is trending 12% below target this week, primarily due to 3 underperforming SEs (Ahmed K., Layla S., Omar H.)',
  secondary: 'BYD leads spiked 40%',
  secondaryDetail: 'but hot lead conversion is lagging at 52% vs. 67% average — consider reallocating CEC capacity',
  positive: 'Test drive conversions improved 8 points this week after the new scheduling process',
};
