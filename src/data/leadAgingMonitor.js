export const leadAgingHeatmapData = {
  'Mon 14': {6: 2, 7: 3, 8: 5, 9: 8, 10: 12, 11: 10, 12: 8, 13: 6, 14: 7, 15: 9, 16: 11, 17: 14, 18: 16, 19: 13, 20: 10, 21: 7, 22: 4, 23: 2},
  'Tue 15': {6: 1, 7: 2, 8: 4, 9: 6, 10: 8, 11: 7, 12: 5, 13: 4, 14: 5, 15: 6, 16: 8, 17: 11, 18: 13, 19: 10, 20: 8, 21: 5, 22: 3, 23: 1},
  'Wed 16': {6: 2, 7: 3, 8: 5, 9: 7, 10: 10, 11: 9, 12: 7, 13: 5, 14: 6, 15: 8, 16: 10, 17: 13, 18: 15, 19: 12, 20: 9, 21: 6, 22: 4, 23: 2},
  'Thu 17': {6: 1, 7: 2, 8: 4, 9: 7, 10: 9, 11: 8, 12: 6, 13: 5, 14: 6, 15: 7, 16: 9, 17: 12, 18: 14, 19: 11, 20: 8, 21: 5, 22: 3, 23: 1},
  'Fri 18': {6: 1, 7: 2, 8: 3, 9: 5, 10: 7, 11: 6, 12: 5, 13: 4, 14: 4, 15: 5, 16: 7, 17: 9, 18: 11, 19: 9, 20: 7, 21: 4, 22: 2, 23: 1},
  'Sat 19': {6: 3, 7: 5, 8: 8, 9: 12, 10: 16, 11: 14, 12: 11, 13: 9, 14: 10, 15: 12, 16: 15, 17: 18, 18: 20, 19: 17, 20: 14, 21: 10, 22: 6, 23: 3},
  'Sun 20': {6: 2, 7: 4, 8: 6, 9: 10, 10: 13, 11: 11, 12: 9, 13: 7, 14: 8, 15: 10, 16: 12, 17: 15, 18: 17, 19: 14, 20: 11, 21: 8, 22: 5, 23: 2}
};

export const leadAgingDays = ['Mon 14', 'Tue 15', 'Wed 16', 'Thu 17', 'Fri 18', 'Sat 19', 'Sun 20'];
export const leadAgingHours = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23];

export const leadAgingSLABuckets = [
  { label: '< 1 hour', status: 'ok', count: 127, color: 'bg-chart-2' },
  { label: '1-2 hours', status: 'warning', count: 43, color: 'bg-chart-4' },
  { label: '2-4 hours', status: 'alert', count: 28, color: 'bg-chart-1' },
  { label: '4-8 hours', status: 'critical', count: 15, color: 'bg-chart-5' },
  { label: '8-24 hours', status: 'breach', count: 8, color: 'bg-destructive' },
  { label: '> 24 hours', status: 'severe', count: 3, color: 'bg-chart-3' }
];

export const leadAgingLeads = [
  { id: 'L-78234', source: 'Instagram', age: '4h 23m', assignee: 'Ahmed K.', branch: 'SZR', model: 'Camry', status: 'No Contact' },
  { id: 'L-78198', source: 'Google', age: '5h 12m', assignee: 'Sara M.', branch: 'DFC', model: 'RAV4', status: 'No Contact' },
  { id: 'L-78156', source: 'Website', age: '6h 45m', assignee: 'Unassigned', branch: '-', model: 'Corolla', status: 'Pending Assignment' },
  { id: 'L-78089', source: 'Facebook', age: '8h 30m', assignee: 'Omar H.', branch: 'Sharjah', model: 'Land Cruiser', status: 'No Contact' },
  { id: 'L-77945', source: 'Events', age: '12h 15m', assignee: 'Layla S.', branch: 'SZR', model: 'Fortuner', status: 'Call Failed' },
  { id: 'L-77823', source: 'Walk-in', age: '26h 40m', assignee: 'Mohammed R.', branch: 'Abu Dhabi', model: 'Hilux', status: 'No Response' }
];

export const leadAgingSLATargets = {
  firstContact: 'Under 1 hour',
  qualificationComplete: 'Under 4 hours',
  branchHandoff: 'Under 2 hours after hot',
};

export const leadAgingPatterns = [
  { type: 'warning', title: 'Pattern Detected', description: 'Lead aging spikes at 5-7pm daily - CEC shift change creates backlog' },
  { type: 'critical', title: 'Weekend Issue', description: 'Saturday shows 45% higher aging - consider weekend CEC coverage' },
  { type: 'success', title: 'Best Performance', description: 'Tuesday 10am-2pm shows lowest aging - replicate staffing pattern' },
];

export const leadAgingAlertSummary = {
  totalPastSLA: 47,
  over24Hours: 3,
  over8Hours: 8,
  unassigned: 5,
};
