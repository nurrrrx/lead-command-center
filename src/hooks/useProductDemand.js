// Hook for Product Demand page data
import { useMemo } from 'react';
import { useFilteredData } from './useFilteredData';
import { getBrandById, getModelsForBrand } from '@/data/config/brands';
import { formatNumber, formatPercent, formatCurrency } from '@/data/utils/formatters';

export function useProductDemand() {
  const {
    data,
    metrics,
    rates,
    trends,
    byBrand,
    byModel,
    monthlyTrend,
    filters
  } = useFilteredData();

  return useMemo(() => {
    const currency = filters.country === 'all' ? 'uae' : filters.country;

    // KPI cards
    const kpiCards = [
      {
        title: 'Total Demand (Leads)',
        value: formatNumber(metrics.leads),
        trend: trends.leads.trend
      },
      {
        title: 'Total Orders',
        value: formatNumber(metrics.orders),
        trend: trends.orders.trend
      },
      {
        title: 'Revenue',
        value: formatCurrency(metrics.revenue, currency),
        trend: trends.revenue.trend
      },
      {
        title: 'Avg Deal Size',
        value: formatCurrency(rates.avgDealSize, currency)
      }
    ];

    // Brand demand with enriched data
    const brandDemand = byBrand.map(brand => {
      const brandInfo = getBrandById(brand.brand);
      return {
        id: brand.brand,
        name: brandInfo?.name || brand.brand,
        segment: brandInfo?.segment || 'unknown',
        leads: brand.leads,
        hotLeads: brand.hotLeads,
        testDrives: brand.testDrives,
        orders: brand.orders,
        revenue: brand.revenue,
        avgDealSize: brand.avgDealSize,
        conversionRate: brand.conversionRate,
        shareOfDemand: metrics.leads > 0 ? (brand.leads / metrics.leads) * 100 : 0,
        shareOfRevenue: metrics.revenue > 0 ? (brand.revenue / metrics.revenue) * 100 : 0
      };
    }).sort((a, b) => b.leads - a.leads);

    // Model demand with details
    const modelDemand = byModel.map(model => {
      // Find brand for this model
      const modelRecord = data.find(r => r.model === model.model);
      const brandInfo = modelRecord ? getBrandById(modelRecord.brand) : null;

      return {
        model: model.model,
        brand: brandInfo?.name || modelRecord?.brandName || 'Unknown',
        brandId: modelRecord?.brand,
        segment: modelRecord?.modelSegment || 'unknown',
        tier: modelRecord?.modelTier || 'unknown',
        leads: model.leads,
        hotLeads: model.hotLeads,
        testDrives: model.testDrives,
        orders: model.orders,
        revenue: model.revenue,
        avgDealSize: model.avgDealSize,
        conversionRate: model.conversionRate,
        testDriveRate: model.testDriveRate,
        shareOfDemand: metrics.leads > 0 ? (model.leads / metrics.leads) * 100 : 0
      };
    }).sort((a, b) => b.leads - a.leads);

    // Top models by different metrics
    const topByDemand = [...modelDemand].slice(0, 10);
    const topByOrders = [...modelDemand].sort((a, b) => b.orders - a.orders).slice(0, 10);
    const topByRevenue = [...modelDemand].sort((a, b) => b.revenue - a.revenue).slice(0, 10);
    const topByConversion = [...modelDemand].filter(m => m.leads >= 10).sort((a, b) => b.conversionRate - a.conversionRate).slice(0, 10);

    // Segment analysis
    const segments = ['suv', 'sedan', 'pickup', 'hatchback', 'coupe', 'minivan', 'wagon'];
    const segmentAnalysis = segments.map(segment => {
      const segmentModels = modelDemand.filter(m => m.segment === segment);
      return {
        segment: segment.toUpperCase(),
        models: segmentModels.length,
        leads: segmentModels.reduce((sum, m) => sum + m.leads, 0),
        orders: segmentModels.reduce((sum, m) => sum + m.orders, 0),
        revenue: segmentModels.reduce((sum, m) => sum + m.revenue, 0),
        shareOfDemand: metrics.leads > 0
          ? (segmentModels.reduce((sum, m) => sum + m.leads, 0) / metrics.leads) * 100
          : 0
      };
    }).filter(s => s.leads > 0).sort((a, b) => b.leads - a.leads);

    // Tier analysis (entry, mid, premium, flagship)
    const tiers = ['entry', 'mid', 'premium', 'flagship'];
    const tierAnalysis = tiers.map(tier => {
      const tierModels = modelDemand.filter(m => m.tier === tier);
      return {
        tier: tier.charAt(0).toUpperCase() + tier.slice(1),
        models: tierModels.length,
        leads: tierModels.reduce((sum, m) => sum + m.leads, 0),
        orders: tierModels.reduce((sum, m) => sum + m.orders, 0),
        revenue: tierModels.reduce((sum, m) => sum + m.revenue, 0),
        avgDealSize: tierModels.length > 0
          ? tierModels.reduce((sum, m) => sum + m.avgDealSize, 0) / tierModels.length
          : 0
      };
    }).filter(t => t.leads > 0);

    // Monthly demand trend by top brands
    const topBrandIds = brandDemand.slice(0, 5).map(b => b.id);
    const monthlyDemandByBrand = monthlyTrend.map(month => {
      const result = { month: month.date };
      // This is a simplified version - in production you'd aggregate per brand
      topBrandIds.forEach((brandId, idx) => {
        const brandData = brandDemand.find(b => b.id === brandId);
        if (brandData) {
          // Distribute monthly leads proportionally
          result[brandId] = Math.round(month.leads * (brandData.shareOfDemand / 100) * (0.8 + Math.random() * 0.4));
        }
      });
      return result;
    });

    // Stock vs Demand alignment (simulated)
    const stockAlignment = modelDemand.slice(0, 15).map(model => {
      // Simulate stock levels
      const demandScore = model.leads;
      const stockLevel = Math.round(demandScore * (0.5 + Math.random() * 1.0));
      const ratio = stockLevel / Math.max(demandScore, 1);

      let status;
      if (ratio >= 0.9 && ratio <= 1.1) status = 'aligned';
      else if (ratio < 0.9) status = 'understocked';
      else status = 'overstocked';

      return {
        model: model.model,
        brand: model.brand,
        demand: demandScore,
        stock: stockLevel,
        ratio,
        status,
        daysOfStock: Math.round(stockLevel / Math.max(model.orders / 30, 1))
      };
    });

    // Demand forecast (simple projection)
    const demandForecast = modelDemand.slice(0, 10).map(model => ({
      model: model.model,
      currentDemand: model.leads,
      projectedDemand: Math.round(model.leads * (1 + (trends.leads.trend / 100))),
      growthRate: trends.leads.trend
    }));

    return {
      kpiCards,
      brandDemand,
      modelDemand,
      topByDemand,
      topByOrders,
      topByRevenue,
      topByConversion,
      segmentAnalysis,
      tierAnalysis,
      monthlyDemandByBrand,
      stockAlignment,
      demandForecast,
      metrics,
      rates,
      trends
    };
  }, [data, metrics, rates, trends, byBrand, byModel, monthlyTrend, filters]);
}

export default useProductDemand;
