/**
 * Script to generate static mock data for the Lead Command Center
 * Run with: node scripts/generateData.js
 *
 * Generates MONTHLY aggregated records with compact structure
 * Records are per: month + country + branch + brand + source (no channel split)
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Seeded random for reproducible data
let globalSeed = 12345;

function seededRandom(seed) {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

function random() {
  globalSeed++;
  return seededRandom(globalSeed);
}

function randomVariance(base, variancePct = 0.2) {
  return base * (1 - variancePct + random() * variancePct * 2);
}

// ============= CONFIG DATA =============

const brands = [
  { id: 'toyota', name: 'Toyota', country: 'all', segment: 'volume', avgPrice: 145000, models: ['Land Cruiser', 'Prado', 'Fortuner', 'RAV4', 'Camry', 'Corolla', 'Hilux', 'Yaris'] },
  { id: 'lexus', name: 'Lexus', country: 'all', segment: 'luxury', avgPrice: 285000, models: ['LX', 'GX', 'RX', 'NX', 'ES', 'IS'] },
  { id: 'honda', name: 'Honda', country: 'all', segment: 'volume', avgPrice: 115000, models: ['Pilot', 'CR-V', 'HR-V', 'Accord', 'Civic'] },
  { id: 'byd-uae', name: 'BYD UAE', country: 'uae', segment: 'ev', avgPrice: 165000, models: ['Tang', 'Han', 'Seal', 'Atto 3', 'Dolphin'] },
  { id: 'byd-ksa', name: 'BYD KSA', country: 'ksa', segment: 'ev', avgPrice: 175000, models: ['Tang', 'Han', 'Seal', 'Atto 3', 'Dolphin'] },
  { id: 'jeep', name: 'Jeep', country: 'all', segment: 'specialty', avgPrice: 215000, models: ['Grand Cherokee', 'Wrangler', 'Gladiator', 'Compass'] },
  { id: 'volvo', name: 'Volvo', country: 'all', segment: 'luxury', avgPrice: 245000, models: ['XC90', 'XC60', 'XC40', 'S90', 'V60'] },
  { id: 'dodge', name: 'Dodge', country: 'all', segment: 'specialty', avgPrice: 195000, models: ['Durango', 'Charger', 'Challenger'] },
  { id: 'ram', name: 'RAM', country: 'all', segment: 'truck', avgPrice: 235000, models: ['TRX', '1500', '2500', '3500'] },
  { id: 'chrysler', name: 'Chrysler', country: 'all', segment: 'volume', avgPrice: 175000, models: ['Pacifica', '300'] }
];

const branches = {
  uae: [
    { id: 'szr', name: 'SZR', city: 'Dubai', size: 'large' },
    { id: 'dfc', name: 'DFC', city: 'Dubai', size: 'large' },
    { id: 'abu-dhabi-airport', name: 'Abu Dhabi Airport Rd', city: 'Abu Dhabi', size: 'large' },
    { id: 'sharjah', name: 'Sharjah', city: 'Sharjah', size: 'medium' },
    { id: 'al-ain', name: 'Al Ain Auto Park', city: 'Al Ain', size: 'medium' }
  ],
  ksa: [
    { id: 'riyadh-olaya', name: 'Riyadh - Olaya', city: 'Riyadh', size: 'large' },
    { id: 'riyadh-exit10', name: 'Riyadh - Exit 10', city: 'Riyadh', size: 'large' },
    { id: 'jeddah-tahlia', name: 'Jeddah - Tahlia', city: 'Jeddah', size: 'large' },
    { id: 'dammam', name: 'Dammam', city: 'Dammam', size: 'large' }
  ]
};

const sources = [
  { id: 'google-search', name: 'Google Search', category: 'paid', type: 'digital', avgCPL: 85 },
  { id: 'google-display', name: 'Google Display', category: 'paid', type: 'digital', avgCPL: 45 },
  { id: 'google-pmax', name: 'Google PMax', category: 'paid', type: 'digital', avgCPL: 95 },
  { id: 'meta-fb', name: 'Facebook Ads', category: 'paid', type: 'social', avgCPL: 65 },
  { id: 'meta-ig', name: 'Instagram Ads', category: 'paid', type: 'social', avgCPL: 75 },
  { id: 'tiktok', name: 'TikTok Ads', category: 'paid', type: 'social', avgCPL: 55 },
  { id: 'youtube', name: 'YouTube Ads', category: 'paid', type: 'video', avgCPL: 110 },
  { id: 'organic-search', name: 'Organic Search', category: 'organic', type: 'digital', avgCPL: 0 },
  { id: 'organic-social', name: 'Organic Social', category: 'organic', type: 'social', avgCPL: 0 },
  { id: 'direct', name: 'Direct Traffic', category: 'organic', type: 'digital', avgCPL: 0 },
  { id: 'walkin', name: 'Walk-in', category: 'offline', type: 'showroom', avgCPL: 0 },
  { id: 'phone', name: 'Phone Inquiry', category: 'offline', type: 'call', avgCPL: 0 },
  { id: 'partner-aggregator', name: 'Auto Aggregators', category: 'partner', type: 'digital', avgCPL: 140 }
];

const cecAgents = {
  uae: ['cec-uae-1', 'cec-uae-2', 'cec-uae-3', 'cec-uae-4', 'cec-uae-5'],
  ksa: ['cec-ksa-1', 'cec-ksa-2', 'cec-ksa-3', 'cec-ksa-4', 'cec-ksa-5']
};

// ============= GENERATION CONFIG =============

const monthlyMultipliers = {
  1: 0.85, 2: 0.90, 3: 1.05, 4: 1.00, 5: 0.95, 6: 0.80,
  7: 0.75, 8: 0.85, 9: 1.00, 10: 1.10, 11: 1.20, 12: 1.25
};

const brandMarketShare = {
  'toyota': 4.5, 'lexus': 1.5, 'honda': 3.2, 'byd-uae': 2.2, 'byd-ksa': 2.0,
  'jeep': 1.6, 'volvo': 1.2, 'dodge': 1.3, 'ram': 1.1, 'chrysler': 0.8
};

const sourceWeights = {
  'google-search': 22, 'google-display': 10, 'google-pmax': 14,
  'meta-fb': 16, 'meta-ig': 12, 'tiktok': 8, 'youtube': 6,
  'organic-search': 8, 'organic-social': 4, 'direct': 3,
  'walkin': 6, 'phone': 4, 'partner-aggregator': 2
};

const modelSegments = ['suv', 'sedan', 'pickup', 'hatchback', 'coupe'];
const modelTiers = ['entry', 'mid', 'premium', 'flagship'];

// ============= HELPER FUNCTIONS =============

function getBrandsForCountry(country) {
  return brands.filter(b => b.country === 'all' || b.country === country);
}

function getDaysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

// ============= MAIN GENERATION =============

function generateData() {
  const records = [];
  let recordId = 0;

  // Generate 12 months of data (Jan 2025 - Dec 2025)
  for (let month = 1; month <= 12; month++) {
    const year = 2025;
    const daysInMonth = getDaysInMonth(year, month);
    const monthMultiplier = monthlyMultipliers[month];
    const dateStr = `${year}-${String(month).padStart(2, '0')}-15`;

    for (const country of ['uae', 'ksa']) {
      const countryBranches = branches[country];
      const countryBrands = getBrandsForCountry(country);
      const countryMultiplier = country === 'uae' ? 1.0 : 0.85;
      const countryCecAgents = cecAgents[country];

      for (const branch of countryBranches) {
        const branchFactor = branch.size === 'large' ? 2.2 : branch.size === 'medium' ? 1.3 : 0.7;

        for (const brand of countryBrands) {
          const brandWeight = brandMarketShare[brand.id] || 1.0;

          // Generate records for top 5 sources per brand/branch (reduced from all sources)
          const topSources = sources.slice(0, 5);

          for (const source of topSources) {
            const sourceWeight = sourceWeights[source.id] || 5;

            // Monthly leads
            const baseLeads = Math.round(
              daysInMonth * 8 * brandWeight * branchFactor * monthMultiplier * countryMultiplier *
              (sourceWeight / 20) * randomVariance(1, 0.30)
            );

            if (baseLeads < 1) continue;

            // Pick model
            const modelIdx = Math.floor(random() * brand.models.length);
            const model = brand.models[modelIdx];
            const modelSegment = modelSegments[modelIdx % modelSegments.length];
            const modelTier = modelTiers[Math.floor(random() * modelTiers.length)];

            // Conversion rates
            const isLuxury = brand.segment === 'luxury';
            const contactRate = Math.min(0.98, (isLuxury ? 0.88 : 0.82) + (random() - 0.5) * 0.12);
            const hotRate = Math.min(0.85, (isLuxury ? 0.65 : 0.58) + (random() - 0.5) * 0.15);
            const testDriveRate = Math.min(0.45, (isLuxury ? 0.25 : 0.18) + (random() - 0.5) * 0.1);
            const opportunityRate = Math.min(0.90, 0.75 + (random() - 0.5) * 0.15);
            const conversionRate = Math.min(0.55, (isLuxury ? 0.38 : 0.32) + (random() - 0.5) * 0.15);
            const invoiceRate = Math.min(0.99, 0.94 + (random() - 0.5) * 0.06);

            // Funnel stages
            const contacted = Math.round(baseLeads * contactRate);
            const hotLeads = Math.round(contacted * hotRate);
            const warmLeads = Math.round(contacted * 0.25);
            const coldLeads = Math.max(0, contacted - hotLeads - warmLeads);
            const testDrives = Math.round(hotLeads * testDriveRate);
            const opportunities = Math.round(testDrives * opportunityRate);
            const orders = Math.round(opportunities * conversionRate);
            const invoices = Math.round(orders * invoiceRate);

            // Financials
            const avgPrice = brand.avgPrice * randomVariance(1, 0.15);
            const revenue = invoices * avgPrice;
            const sourceCPL = source.avgCPL || 80;
            const cost = baseLeads * sourceCPL * randomVariance(1, 0.2);

            // Time metrics
            const avgResponseTime = (source.category === 'organic' ? 1.5 : source.category === 'offline' ? 0.5 : 1.0) * randomVariance(1, 0.3);
            const avgLeadAge = 2 + random() * 8;

            recordId++;

            // Use short field names for compactness
            records.push({
              id: recordId,
              dt: dateStr,
              yr: year,
              mo: month,
              co: country,
              br: branch.id,
              brN: branch.name,
              brC: branch.city,
              brS: branch.size,
              bd: brand.id,
              bdN: brand.name,
              bdS: brand.segment,
              md: model,
              mdS: modelSegment,
              mdT: modelTier,
              mdP: brand.avgPrice,
              ch: 'retail', // Default channel
              sr: source.id,
              srN: source.name,
              srC: source.category,
              srT: source.type,
              l: baseLeads,
              ct: contacted,
              nc: baseLeads - contacted,
              hl: hotLeads,
              wl: warmLeads,
              cl: coldLeads,
              td: testDrives,
              op: opportunities,
              or: orders,
              iv: invoices,
              rv: Math.round(revenue),
              cs: Math.round(cost),
              pf: Math.round(revenue - cost),
              ap: Math.round(avgPrice),
              cpl: Math.round(baseLeads > 0 ? cost / baseLeads : 0),
              cpo: Math.round(orders > 0 ? cost / orders : 0),
              roi: Math.round(cost > 0 ? ((revenue - cost) / cost) * 100 : 0),
              rt: Math.round(avgResponseTime * 10) / 10,
              age: Math.round(avgLeadAge * 10) / 10,
              cec: countryCecAgents[Math.floor(random() * countryCecAgents.length)]
            });
          }
        }
      }
    }

    process.stdout.write(`   Processing ${year}-${String(month).padStart(2, '0')}...\n`);
  }

  return records;
}

// ============= MAIN =============

console.log('🚀 Starting data generation...\n');
console.log('📊 Generating monthly records...\n');

const records = generateData();

// Calculate stats
const totalLeads = records.reduce((sum, r) => sum + r.l, 0);
const totalOrders = records.reduce((sum, r) => sum + r.or, 0);
const totalRevenue = records.reduce((sum, r) => sum + r.rv, 0);

console.log('\n📈 Data Summary:');
console.log(`   Total Records: ${records.length.toLocaleString()}`);
console.log(`   Total Leads: ${totalLeads.toLocaleString()}`);
console.log(`   Total Orders: ${totalOrders.toLocaleString()}`);
console.log(`   Total Revenue: AED ${(totalRevenue / 1000000000).toFixed(2)}B`);
console.log(`   Overall Conversion: ${((totalOrders / totalLeads) * 100).toFixed(2)}%`);

// Write to JSON file
const outputPath = path.join(__dirname, '../src/data/mock/masterData.json');

// Ensure directory exists
const dirPath = path.dirname(outputPath);
if (!fs.existsSync(dirPath)) {
  fs.mkdirSync(dirPath, { recursive: true });
}

console.log('\n💾 Writing to file...');
fs.writeFileSync(outputPath, JSON.stringify(records));

const fileSizeBytes = fs.statSync(outputPath).size;
const fileSizeMB = (fileSizeBytes / (1024 * 1024)).toFixed(2);
console.log(`   File size: ${fileSizeMB} MB`);
console.log(`   Path: ${outputPath}`);

console.log('\n✅ Data generation complete!');
