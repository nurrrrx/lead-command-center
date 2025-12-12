export const trendsCohortData = [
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

export const trendsSeasonalData = [
  { week: 1, y2023: 650, y2024: 720, y2025: 780 },
  { week: 5, y2023: 580, y2024: 640, y2025: 690 },
  { week: 9, y2023: 520, y2024: 580, y2025: 620 },
  { week: 13, y2023: 480, y2024: 520, y2025: 550 },
  { week: 17, y2023: 550, y2024: 610, y2025: 670 },
  { week: 21, y2023: 620, y2024: 680, y2025: 740 },
  { week: 25, y2023: 590, y2024: 650, y2025: 710 },
  { week: 29, y2023: 540, y2024: 600, y2025: 660 },
  { week: 33, y2023: 610, y2024: 670, y2025: 730 },
  { week: 37, y2023: 680, y2024: 750, y2025: 810 },
  { week: 41, y2023: 720, y2024: 790, y2025: null },
  { week: 45, y2023: 780, y2024: 850, y2025: null },
  { week: 49, y2023: 850, y2024: 920, y2025: null },
];

export const trendsConversionTrend = [
  { month: 'Jan', leadToHot: 69, hotToOpp: 91, oppToOrder: 52, orderToInvoice: 96 },
  { month: 'Feb', leadToHot: 68, hotToOpp: 92, oppToOrder: 51, orderToInvoice: 71 },
  { month: 'Mar', leadToHot: 70, hotToOpp: 93, oppToOrder: 55, orderToInvoice: 96 },
  { month: 'Apr', leadToHot: 42, hotToOpp: 88, oppToOrder: 58, orderToInvoice: 84 },
  { month: 'May', leadToHot: 48, hotToOpp: 87, oppToOrder: 58, orderToInvoice: 78 },
  { month: 'Jun', leadToHot: 58, hotToOpp: 89, oppToOrder: 48, orderToInvoice: 78 },
  { month: 'Jul', leadToHot: 45, hotToOpp: 91, oppToOrder: 48, orderToInvoice: 83 },
  { month: 'Aug', leadToHot: 64, hotToOpp: 90, oppToOrder: 61, orderToInvoice: 83 },
  { month: 'Sep', leadToHot: 52, hotToOpp: 88, oppToOrder: 61, orderToInvoice: 86 },
  { month: 'Oct', leadToHot: 55, hotToOpp: 92, oppToOrder: 59, orderToInvoice: 66 },
];

export const trendsConversionTargets = {
  leadToHot: 80,
  hotToOpp: 92,
  oppToOrder: 51,
  orderToInvoice: 56,
};

export const trendsSeasonalPatterns = [
  { period: 'Weeks 13-17', impact: 'Lowest', note: 'Ramadan impact', color: 'destructive' },
  { period: 'Weeks 25-33', impact: 'Summer Dip', note: 'Holiday season', color: 'warning' },
  { period: 'Weeks 45-52', impact: 'Peak Season', note: 'Year-end push', color: 'success' },
];

export const trendsInsights = {
  bestCohort: { month: 'March 2025', rate: 31, note: 'strong quality' },
  avgTimeToConvert: { months: 2.3, note: 'Most conversions happen in M1-M2' },
  cohortMaturity: { avgGain: 3, note: 'per month after M2' },
  yoyGrowth: 9,
};
