// Brand configurations with models, market segments, and pricing tiers
export const brands = [
  {
    id: 'toyota',
    name: 'Toyota',
    country: 'all',
    segment: 'volume',
    avgPrice: 145000,
    models: [
      { name: 'Land Cruiser', segment: 'suv', tier: 'premium', basePrice: 285000 },
      { name: 'Prado', segment: 'suv', tier: 'mid', basePrice: 195000 },
      { name: 'Fortuner', segment: 'suv', tier: 'entry', basePrice: 145000 },
      { name: 'RAV4', segment: 'suv', tier: 'entry', basePrice: 125000 },
      { name: 'Camry', segment: 'sedan', tier: 'mid', basePrice: 115000 },
      { name: 'Corolla', segment: 'sedan', tier: 'entry', basePrice: 85000 },
      { name: 'Hilux', segment: 'pickup', tier: 'mid', basePrice: 135000 },
      { name: 'Yaris', segment: 'hatchback', tier: 'entry', basePrice: 65000 }
    ]
  },
  {
    id: 'lexus',
    name: 'Lexus',
    country: 'all',
    segment: 'luxury',
    avgPrice: 285000,
    models: [
      { name: 'LX', segment: 'suv', tier: 'flagship', basePrice: 485000 },
      { name: 'GX', segment: 'suv', tier: 'premium', basePrice: 325000 },
      { name: 'RX', segment: 'suv', tier: 'mid', basePrice: 265000 },
      { name: 'NX', segment: 'suv', tier: 'entry', basePrice: 215000 },
      { name: 'ES', segment: 'sedan', tier: 'mid', basePrice: 225000 },
      { name: 'IS', segment: 'sedan', tier: 'entry', basePrice: 195000 }
    ]
  },
  {
    id: 'honda',
    name: 'Honda',
    country: 'all',
    segment: 'volume',
    avgPrice: 115000,
    models: [
      { name: 'Pilot', segment: 'suv', tier: 'mid', basePrice: 175000 },
      { name: 'CR-V', segment: 'suv', tier: 'entry', basePrice: 125000 },
      { name: 'HR-V', segment: 'suv', tier: 'entry', basePrice: 95000 },
      { name: 'Accord', segment: 'sedan', tier: 'mid', basePrice: 125000 },
      { name: 'Civic', segment: 'sedan', tier: 'entry', basePrice: 95000 }
    ]
  },
  {
    id: 'byd-uae',
    name: 'BYD UAE',
    country: 'uae',
    segment: 'ev',
    avgPrice: 165000,
    models: [
      { name: 'Tang', segment: 'suv', tier: 'premium', basePrice: 245000 },
      { name: 'Han', segment: 'sedan', tier: 'premium', basePrice: 225000 },
      { name: 'Seal', segment: 'sedan', tier: 'mid', basePrice: 175000 },
      { name: 'Atto 3', segment: 'suv', tier: 'entry', basePrice: 145000 },
      { name: 'Dolphin', segment: 'hatchback', tier: 'entry', basePrice: 115000 }
    ]
  },
  {
    id: 'byd-ksa',
    name: 'BYD KSA',
    country: 'ksa',
    segment: 'ev',
    avgPrice: 175000,
    models: [
      { name: 'Tang', segment: 'suv', tier: 'premium', basePrice: 255000 },
      { name: 'Han', segment: 'sedan', tier: 'premium', basePrice: 235000 },
      { name: 'Seal', segment: 'sedan', tier: 'mid', basePrice: 185000 },
      { name: 'Atto 3', segment: 'suv', tier: 'entry', basePrice: 155000 },
      { name: 'Dolphin', segment: 'hatchback', tier: 'entry', basePrice: 125000 }
    ]
  },
  {
    id: 'jeep',
    name: 'Jeep',
    country: 'all',
    segment: 'specialty',
    avgPrice: 215000,
    models: [
      { name: 'Grand Cherokee', segment: 'suv', tier: 'premium', basePrice: 295000 },
      { name: 'Wrangler', segment: 'suv', tier: 'mid', basePrice: 225000 },
      { name: 'Gladiator', segment: 'pickup', tier: 'mid', basePrice: 235000 },
      { name: 'Compass', segment: 'suv', tier: 'entry', basePrice: 145000 }
    ]
  },
  {
    id: 'volvo',
    name: 'Volvo',
    country: 'all',
    segment: 'luxury',
    avgPrice: 245000,
    models: [
      { name: 'XC90', segment: 'suv', tier: 'flagship', basePrice: 345000 },
      { name: 'XC60', segment: 'suv', tier: 'mid', basePrice: 245000 },
      { name: 'XC40', segment: 'suv', tier: 'entry', basePrice: 185000 },
      { name: 'S90', segment: 'sedan', tier: 'premium', basePrice: 275000 },
      { name: 'V60', segment: 'wagon', tier: 'mid', basePrice: 225000 }
    ]
  },
  {
    id: 'dodge',
    name: 'Dodge',
    country: 'all',
    segment: 'specialty',
    avgPrice: 195000,
    models: [
      { name: 'Durango', segment: 'suv', tier: 'mid', basePrice: 245000 },
      { name: 'Charger', segment: 'sedan', tier: 'mid', basePrice: 185000 },
      { name: 'Challenger', segment: 'coupe', tier: 'mid', basePrice: 175000 }
    ]
  },
  {
    id: 'ram',
    name: 'RAM',
    country: 'all',
    segment: 'truck',
    avgPrice: 235000,
    models: [
      { name: 'TRX', segment: 'pickup', tier: 'flagship', basePrice: 395000 },
      { name: '1500', segment: 'pickup', tier: 'mid', basePrice: 225000 },
      { name: '2500', segment: 'pickup', tier: 'premium', basePrice: 275000 },
      { name: '3500', segment: 'pickup', tier: 'premium', basePrice: 295000 }
    ]
  },
  {
    id: 'chrysler',
    name: 'Chrysler',
    country: 'all',
    segment: 'volume',
    avgPrice: 175000,
    models: [
      { name: 'Pacifica', segment: 'minivan', tier: 'mid', basePrice: 185000 },
      { name: '300', segment: 'sedan', tier: 'mid', basePrice: 165000 }
    ]
  }
];

// Helper functions
export function getBrandById(brandId) {
  return brands.find(b => b.id === brandId);
}

export function getBrandsForCountry(country) {
  if (country === 'all') return brands;
  return brands.filter(b => b.country === 'all' || b.country === country);
}

export function getModelsForBrand(brandId) {
  const brand = getBrandById(brandId);
  return brand ? brand.models : [];
}

export function getAllModels() {
  return brands.flatMap(brand =>
    brand.models.map(model => ({
      ...model,
      brandId: brand.id,
      brandName: brand.name
    }))
  );
}

export default brands;
