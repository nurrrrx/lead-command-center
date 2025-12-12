export const simulatorBaseline = {
  leads: 28329,
  hotLeads: 19121,
  opportunities: 17836,
  orders: 10023,
  avgOrderValue: 125000,
  currentRevenue: 1252875000,
  currentContactSpeed: 2.4,
  currentNoResponseRate: 65,
  currentTestDriveRate: 7,
  currentUnansweredRate: 33,
};

export const simulatorScenarios = [
  { name: 'Conservative', contactSpeed: 1.5, noResponse: 55, testDrive: 12, unanswered: 25 },
  { name: 'Moderate', contactSpeed: 1.0, noResponse: 45, testDrive: 18, unanswered: 18 },
  { name: 'Aggressive', contactSpeed: 0.5, noResponse: 35, testDrive: 25, unanswered: 10 }
];

export const simulatorMultipliers = {
  contactSpeed: 300,  // orders per hour improvement
  noResponse: 18,     // orders per percentage point reduction
  testDrive: 38,      // orders per percentage point increase
  unanswered: 25,     // orders per percentage point reduction
};

export const simulatorRanges = {
  contactSpeed: { min: 0.5, max: 2.4, step: 0.1, current: 2.4, best: 0.5 },
  noResponse: { min: 20, max: 65, step: 1, current: 65, best: 20 },
  testDrive: { min: 7, max: 35, step: 1, current: 7, best: 35 },
  unanswered: { min: 5, max: 33, step: 1, current: 33, best: 5 },
};

export const simulatorBenchmarks = {
  contactSpeed: { industryBest: 0.5, label: 'Best in class response time' },
  noResponse: { industryBest: 20, label: 'Industry best practice' },
  testDrive: { industryBest: 35, label: 'Top performer target' },
  unanswered: { industryBest: 5, label: 'Best practice' },
};

export const simulatorImpactCategories = [
  { key: 'contactSpeed', label: 'Faster Contact', color: 'bg-blue-500' },
  { key: 'noResponse', label: 'Reduce No Response', color: 'bg-red-500' },
  { key: 'testDrive', label: 'More Test Drives', color: 'bg-green-500' },
  { key: 'unanswered', label: 'Reduce Unanswered', color: 'bg-amber-500' },
];

export const simulatorActionPlan = {
  noResponse: 'Multi-channel contact strategy to reduce No Response',
  contactSpeed: 'Speed-to-contact SLA enforcement',
  testDrive: 'Test drive scheduling automation',
  unanswered: 'Showroom lead assignment optimization',
};
