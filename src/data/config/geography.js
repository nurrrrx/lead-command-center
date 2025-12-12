// Geographic configurations - countries and branches
export const countries = [
  {
    id: 'uae',
    name: 'UAE',
    currency: 'AED',
    currencySymbol: 'AED',
    locale: 'en-AE',
    timezone: 'Asia/Dubai'
  },
  {
    id: 'ksa',
    name: 'KSA',
    currency: 'SAR',
    currencySymbol: 'SAR',
    locale: 'en-SA',
    timezone: 'Asia/Riyadh'
  }
];

export const branches = {
  uae: [
    { id: 'szr', name: 'SZR', city: 'Dubai', region: 'dubai', size: 'large', capacity: 150 },
    { id: 'dfc', name: 'DFC', city: 'Dubai', region: 'dubai', size: 'large', capacity: 180 },
    { id: 'dubai-airport', name: 'Dubai Airport', city: 'Dubai', region: 'dubai', size: 'medium', capacity: 100 },
    { id: 'abu-dhabi-airport', name: 'Abu Dhabi Airport Rd', city: 'Abu Dhabi', region: 'abu-dhabi', size: 'large', capacity: 160 },
    { id: 'sharjah', name: 'Sharjah', city: 'Sharjah', region: 'sharjah', size: 'medium', capacity: 90 },
    { id: 'al-ain', name: 'Al Ain Auto Park', city: 'Al Ain', region: 'al-ain', size: 'medium', capacity: 80 },
    { id: 'rak', name: 'Ras Al Khaimah', city: 'Ras Al Khaimah', region: 'northern-emirates', size: 'small', capacity: 50 },
    { id: 'fujairah', name: 'Fujairah', city: 'Fujairah', region: 'northern-emirates', size: 'small', capacity: 40 }
  ],
  ksa: [
    { id: 'riyadh-olaya', name: 'Riyadh - Olaya', city: 'Riyadh', region: 'central', size: 'large', capacity: 200 },
    { id: 'riyadh-exit10', name: 'Riyadh - Exit 10', city: 'Riyadh', region: 'central', size: 'large', capacity: 180 },
    { id: 'jeddah-tahlia', name: 'Jeddah - Tahlia', city: 'Jeddah', region: 'western', size: 'large', capacity: 170 },
    { id: 'jeddah-corniche', name: 'Jeddah - Corniche', city: 'Jeddah', region: 'western', size: 'medium', capacity: 120 },
    { id: 'dammam', name: 'Dammam', city: 'Dammam', region: 'eastern', size: 'large', capacity: 150 },
    { id: 'khobar', name: 'Khobar', city: 'Khobar', region: 'eastern', size: 'medium', capacity: 100 },
    { id: 'makkah', name: 'Makkah', city: 'Makkah', region: 'western', size: 'medium', capacity: 90 },
    { id: 'madinah', name: 'Madinah', city: 'Madinah', region: 'western', size: 'medium', capacity: 80 }
  ]
};

// Helper functions
export function getCountryById(countryId) {
  return countries.find(c => c.id === countryId);
}

export function getBranchesForCountry(countryId) {
  if (countryId === 'all') {
    return [...branches.uae, ...branches.ksa];
  }
  return branches[countryId] || [];
}

export function getBranchById(branchId) {
  const allBranches = [...branches.uae, ...branches.ksa];
  return allBranches.find(b => b.id === branchId);
}

export function getCurrencyForCountry(countryId) {
  const country = getCountryById(countryId);
  return country ? country.currency : 'AED';
}

export function formatCurrency(amount, countryId = 'uae') {
  const country = getCountryById(countryId);
  const currency = country ? country.currency : 'AED';
  const locale = country ? country.locale : 'en-AE';

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
}

export default { countries, branches };
