// Performance targets configuration
// These targets are used to calculate performance indicators (red/amber/green)

export const targets = {
  // Global targets (apply to all brands/countries)
  global: {
    contactRate: 85, // % of leads contacted
    hotLeadRate: 60, // % of contacted leads marked as hot
    testDriveRate: 20, // % of hot leads that take test drive
    opportunityRate: 75, // % of test drives that become opportunities
    conversionRate: 35, // % of opportunities that convert to orders
    invoiceRate: 95, // % of orders that become invoices
    responseTime: 1, // hours - max time to first contact
    followUpTime: 24, // hours - max time between follow-ups
    cpl: 150, // cost per lead in AED
    cpo: 1500, // cost per order in AED
    roi: 300, // % return on investment
    leadToOrderDays: 14, // avg days from lead to order
    customerSatisfaction: 90 // % satisfaction score
  },

  // Brand-specific targets
  byBrand: {
    toyota: {
      contactRate: 88,
      hotLeadRate: 65,
      conversionRate: 38,
      cpl: 120,
      cpo: 1200
    },
    lexus: {
      contactRate: 92,
      hotLeadRate: 70,
      conversionRate: 42,
      testDriveRate: 35,
      cpl: 280,
      cpo: 2500
    },
    honda: {
      contactRate: 85,
      hotLeadRate: 62,
      conversionRate: 35,
      cpl: 110,
      cpo: 1100
    },
    'byd-uae': {
      contactRate: 90,
      hotLeadRate: 68,
      conversionRate: 40,
      testDriveRate: 30,
      cpl: 95,
      cpo: 900
    },
    'byd-ksa': {
      contactRate: 88,
      hotLeadRate: 65,
      conversionRate: 38,
      testDriveRate: 28,
      cpl: 105,
      cpo: 1000
    },
    jeep: {
      contactRate: 86,
      hotLeadRate: 58,
      conversionRate: 32,
      cpl: 180,
      cpo: 1800
    },
    volvo: {
      contactRate: 90,
      hotLeadRate: 68,
      conversionRate: 40,
      testDriveRate: 32,
      cpl: 250,
      cpo: 2200
    },
    dodge: {
      contactRate: 84,
      hotLeadRate: 55,
      conversionRate: 30,
      cpl: 160,
      cpo: 1600
    },
    ram: {
      contactRate: 85,
      hotLeadRate: 60,
      conversionRate: 35,
      cpl: 200,
      cpo: 2000
    },
    chrysler: {
      contactRate: 82,
      hotLeadRate: 52,
      conversionRate: 28,
      cpl: 140,
      cpo: 1400
    }
  },

  // Country-specific targets
  byCountry: {
    uae: {
      cpl: 150,
      cpo: 1500,
      roi: 320,
      responseTime: 0.5, // 30 minutes
      customerSatisfaction: 92
    },
    ksa: {
      cpl: 180,
      cpo: 1800,
      roi: 280,
      responseTime: 1,
      customerSatisfaction: 88
    }
  },

  // Channel-specific targets
  byChannel: {
    retail: {
      conversionRate: 35,
      hotLeadRate: 58,
      testDriveRate: 22,
      cpl: 150
    },
    corporate: {
      conversionRate: 45,
      hotLeadRate: 72,
      testDriveRate: 15,
      cpl: 80
    },
    fleet: {
      conversionRate: 55,
      hotLeadRate: 78,
      testDriveRate: 10,
      cpl: 50
    }
  },

  // SLA buckets for lead aging
  slaBuckets: {
    hot: {
      green: 2, // hours
      amber: 4, // hours
      red: 8 // hours - beyond this is critical
    },
    warm: {
      green: 24, // hours
      amber: 48, // hours
      red: 72 // hours
    },
    cold: {
      green: 72, // hours
      amber: 168, // hours (1 week)
      red: 336 // hours (2 weeks)
    }
  },

  // Thresholds for status indicators
  thresholds: {
    // Green: >= target, Amber: 80-99% of target, Red: <80% of target
    green: 1.0,
    amber: 0.8,
    red: 0 // below amber
  }
};

// Helper functions
export function getTarget(metric, options = {}) {
  const { brand, country, channel } = options;

  // Start with global target
  let target = targets.global[metric];

  // Override with more specific targets
  if (channel && targets.byChannel[channel]?.[metric] !== undefined) {
    target = targets.byChannel[channel][metric];
  }
  if (country && country !== 'all' && targets.byCountry[country]?.[metric] !== undefined) {
    target = targets.byCountry[country][metric];
  }
  if (brand && brand !== 'all' && targets.byBrand[brand]?.[metric] !== undefined) {
    target = targets.byBrand[brand][metric];
  }

  return target;
}

export function getStatus(actual, target) {
  if (target === 0) return 'green';
  const ratio = actual / target;

  if (ratio >= targets.thresholds.green) return 'green';
  if (ratio >= targets.thresholds.amber) return 'amber';
  return 'red';
}

export function getStatusColor(status) {
  const colors = {
    green: 'text-green-500',
    amber: 'text-amber-500',
    red: 'text-red-500'
  };
  return colors[status] || colors.amber;
}

export function getStatusBgColor(status) {
  const colors = {
    green: 'bg-green-500/10',
    amber: 'bg-amber-500/10',
    red: 'bg-red-500/10'
  };
  return colors[status] || colors.amber;
}

export default targets;
