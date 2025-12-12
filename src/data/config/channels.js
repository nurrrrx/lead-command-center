// Marketing channels configuration
export const channels = {
  // Sales channels (how leads are processed)
  sales: [
    { id: 'retail', name: 'Retail', description: 'Individual walk-in and online customers' },
    { id: 'corporate', name: 'Corporate', description: 'Business and company purchases' },
    { id: 'fleet', name: 'Fleet', description: 'Large volume fleet purchases' }
  ],

  // Marketing/Lead sources
  sources: [
    // Digital channels
    { id: 'google-search', name: 'Google Search', category: 'paid', type: 'digital', avgCPL: 85 },
    { id: 'google-display', name: 'Google Display', category: 'paid', type: 'digital', avgCPL: 45 },
    { id: 'google-pmax', name: 'Google PMax', category: 'paid', type: 'digital', avgCPL: 95 },
    { id: 'meta-fb', name: 'Facebook Ads', category: 'paid', type: 'social', avgCPL: 65 },
    { id: 'meta-ig', name: 'Instagram Ads', category: 'paid', type: 'social', avgCPL: 75 },
    { id: 'tiktok', name: 'TikTok Ads', category: 'paid', type: 'social', avgCPL: 55 },
    { id: 'snapchat', name: 'Snapchat Ads', category: 'paid', type: 'social', avgCPL: 50 },
    { id: 'youtube', name: 'YouTube Ads', category: 'paid', type: 'video', avgCPL: 110 },

    // Organic channels
    { id: 'organic-search', name: 'Organic Search', category: 'organic', type: 'digital', avgCPL: 0 },
    { id: 'organic-social', name: 'Organic Social', category: 'organic', type: 'social', avgCPL: 0 },
    { id: 'direct', name: 'Direct Traffic', category: 'organic', type: 'digital', avgCPL: 0 },
    { id: 'referral', name: 'Referral', category: 'organic', type: 'digital', avgCPL: 0 },

    // Offline channels
    { id: 'walkin', name: 'Walk-in', category: 'offline', type: 'showroom', avgCPL: 0 },
    { id: 'phone', name: 'Phone Inquiry', category: 'offline', type: 'call', avgCPL: 0 },
    { id: 'event', name: 'Event/Exhibition', category: 'offline', type: 'event', avgCPL: 200 },
    { id: 'outdoor', name: 'Outdoor/Billboard', category: 'offline', type: 'traditional', avgCPL: 180 },
    { id: 'print', name: 'Print Media', category: 'offline', type: 'traditional', avgCPL: 220 },
    { id: 'tv', name: 'TV Advertising', category: 'offline', type: 'traditional', avgCPL: 350 },
    { id: 'radio', name: 'Radio', category: 'offline', type: 'traditional', avgCPL: 150 },

    // Partner channels
    { id: 'partner-bank', name: 'Bank Partners', category: 'partner', type: 'financial', avgCPL: 120 },
    { id: 'partner-insurance', name: 'Insurance Partners', category: 'partner', type: 'financial', avgCPL: 100 },
    { id: 'partner-aggregator', name: 'Auto Aggregators', category: 'partner', type: 'digital', avgCPL: 140 }
  ]
};

// Helper functions
export function getSalesChannels() {
  return channels.sales;
}

export function getSourcesByCategory(category) {
  if (!category || category === 'all') return channels.sources;
  return channels.sources.filter(s => s.category === category);
}

export function getSourceById(sourceId) {
  return channels.sources.find(s => s.id === sourceId);
}

export function getSourceCategories() {
  const categories = [...new Set(channels.sources.map(s => s.category))];
  return categories.map(cat => ({
    id: cat,
    name: cat.charAt(0).toUpperCase() + cat.slice(1),
    sources: channels.sources.filter(s => s.category === cat)
  }));
}

export function getDigitalSources() {
  return channels.sources.filter(s =>
    s.type === 'digital' || s.type === 'social' || s.type === 'video'
  );
}

export function getPaidSources() {
  return channels.sources.filter(s => s.category === 'paid');
}

export default channels;
