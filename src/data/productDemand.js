export const productModels = [
  { name: 'Land Cruiser', segment: 'SUV Premium', leads: 4200, hotRate: 72, orderRate: 38, avgPrice: 285000, trend: 'up', stock: 'low' },
  { name: 'Camry', segment: 'Sedan', leads: 5800, hotRate: 68, orderRate: 42, avgPrice: 125000, trend: 'stable', stock: 'good' },
  { name: 'RAV4', segment: 'SUV', leads: 4500, hotRate: 70, orderRate: 40, avgPrice: 145000, trend: 'up', stock: 'medium' },
  { name: 'Corolla', segment: 'Sedan', leads: 6200, hotRate: 65, orderRate: 45, avgPrice: 95000, trend: 'stable', stock: 'good' },
  { name: 'Hilux', segment: 'Pickup', leads: 3100, hotRate: 75, orderRate: 48, avgPrice: 165000, trend: 'up', stock: 'low' },
  { name: 'Fortuner', segment: 'SUV', leads: 2800, hotRate: 71, orderRate: 44, avgPrice: 195000, trend: 'stable', stock: 'medium' },
  { name: 'Yaris', segment: 'Compact', leads: 3500, hotRate: 62, orderRate: 38, avgPrice: 75000, trend: 'down', stock: 'high' },
  { name: 'Prado', segment: 'SUV Premium', leads: 1800, hotRate: 74, orderRate: 42, avgPrice: 245000, trend: 'stable', stock: 'low' },
];

export const productMonthlyDemand = {
  months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
  models: {
    'Land Cruiser': [380, 420, 450, 390, 380, 360, 410, 440, 420, 400],
    'Camry': [520, 580, 620, 550, 540, 510, 560, 600, 580, 560],
    'RAV4': [400, 450, 480, 420, 410, 390, 430, 470, 450, 430],
    'Corolla': [580, 620, 660, 590, 580, 550, 600, 640, 620, 600],
    'Hilux': [280, 310, 340, 290, 280, 260, 300, 330, 310, 290],
    'Fortuner': [250, 280, 300, 260, 250, 240, 270, 290, 280, 260],
    'Yaris': [320, 350, 380, 330, 320, 310, 340, 370, 350, 330],
    'Prado': [160, 180, 200, 170, 160, 150, 170, 190, 180, 170],
  },
};

export const productStockAlerts = [
  { model: 'Land Cruiser', leads: 4200, stock: 'low', daysOfStock: 12, recommendation: 'Expedite shipment' },
  { model: 'Hilux', leads: 3100, stock: 'low', daysOfStock: 8, recommendation: 'Critical - prioritize allocation' },
  { model: 'Prado', leads: 1800, stock: 'low', daysOfStock: 15, recommendation: 'Monitor closely' },
];

export const productOverstockAlerts = [
  { model: 'Yaris', leads: 3500, stock: 'high', daysOfStock: 65, recommendation: 'Consider promotional campaign' },
];

export const productOverviewMetrics = [
  { label: 'Total Model Interest', value: '31,900', change: '+8%' },
  { label: 'Top Demand', value: 'Corolla', sub: '6,200 leads' },
  { label: 'Best Converter', value: 'Hilux', sub: '48% order rate' },
  { label: 'Avg Conversion', value: '42%', sub: 'Lead → Order' },
  { label: 'Stock Alert', value: '3', sub: 'Models low stock', status: 'warning' },
];

export const productInsights = {
  positive: 'Hilux has highest order rate at 48% despite low stock',
  concern: 'Yaris declining trend with high inventory - consider incentives',
  opportunity: 'Land Cruiser demand up 15% but constrained by supply',
};
