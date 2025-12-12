import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Calendar, BarChart3 } from 'lucide-react';
import { useTrendsCohorts } from '@/hooks';
import { formatNumber, formatPercent } from '@/data/utils/formatters';
import { useFilters } from '@/context/FilterContext';

const TrendsCohorts = () => {
  const { filters } = useFilters();
  const {
    cohortData,
    seasonalPatterns,
    dayOfWeekPatterns,
    yoyComparison,
    trendProjection,
    brandTrends,
    anomalies,
    growthRates,
    metrics,
    rates,
    trends
  } = useTrendsCohorts();

  const maturityMonths = ['M0', 'M1', 'M2', 'M3', 'M4', 'M5', 'M6'];

  const getCohortColor = (value) => {
    if (value === null || value === undefined) return 'bg-muted';
    if (value >= 80) return 'bg-emerald-500';
    if (value >= 60) return 'bg-emerald-400';
    if (value >= 40) return 'bg-amber-400';
    if (value >= 20) return 'bg-orange-400';
    return 'bg-destructive';
  };

  // KPI cards
  const kpiCards = [
    {
      label: 'Leads Trend',
      value: formatNumber(metrics.leads),
      trend: trends.leads.trend,
      direction: trends.leads.direction,
      icon: BarChart3
    },
    {
      label: 'Conversion Rate',
      value: formatPercent(rates.conversionRate),
      trend: trends.conversionRate.trend,
      direction: trends.conversionRate.direction,
      icon: TrendingUp
    },
    {
      label: 'Orders Trend',
      value: formatNumber(metrics.orders),
      trend: trends.orders.trend,
      direction: trends.orders.direction,
      icon: BarChart3
    },
    {
      label: 'Daily Growth',
      value: `${growthRates.daily >= 0 ? '+' : ''}${growthRates.daily.toFixed(1)}%`,
      trend: growthRates.daily,
      direction: growthRates.daily >= 0 ? 'up' : 'down',
      icon: Calendar
    }
  ];

  // Find best and worst cohorts
  const bestCohort = cohortData.length > 0
    ? cohortData.reduce((best, c) => {
        const retention = c.retention[c.retention.length - 1]?.rate || 0;
        return retention > (best.retention[best.retention.length - 1]?.rate || 0) ? c : best;
      }, cohortData[0])
    : null;

  // Calculate average time to convert (simplified)
  const avgTimeToConvert = cohortData.length > 0
    ? cohortData.reduce((sum, c) => {
        const idx = c.retention.findIndex(r => r.rate < 50);
        return sum + (idx >= 0 ? idx : 3);
      }, 0) / cohortData.length
    : 2.3;

  return (
    <div className="space-y-4">
      {/* KPI Strip */}
      <div className="grid grid-cols-4 gap-3">
        {kpiCards.map((card, i) => (
          <Card key={i}>
            <CardContent className="pt-4 pb-3">
              <div className="flex items-center justify-between">
                <div className="text-xs text-muted-foreground">{card.label}</div>
                <card.icon className="w-4 h-4 text-muted-foreground" />
              </div>
              <div className="text-2xl font-bold text-foreground">{card.value}</div>
              <div className={cn(
                "text-xs flex items-center gap-1",
                card.direction === 'up' ? 'text-emerald-500' : 'text-destructive'
              )}>
                {card.direction === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {card.trend >= 0 ? '+' : ''}{card.trend.toFixed(1)}% vs SPLY
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="cohort" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-md">
          <TabsTrigger value="cohort">Cohort Analysis</TabsTrigger>
          <TabsTrigger value="seasonal">Seasonality</TabsTrigger>
          <TabsTrigger value="conversion">Conversion Trends</TabsTrigger>
        </TabsList>

        {/* Cohort Analysis */}
        <TabsContent value="cohort" className="mt-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Lead Cohort Retention Analysis</CardTitle>
              <p className="text-xs text-muted-foreground">
                Each row shows a cohort of leads from that month. Columns show retention % over time.
              </p>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr>
                      <th className="text-left py-2 px-2 text-xs text-muted-foreground">Cohort</th>
                      <th className="text-right py-2 px-2 text-xs text-muted-foreground">Acquired</th>
                      {maturityMonths.map(m => (
                        <th key={m} className="text-center py-2 px-2 text-xs text-muted-foreground">{m}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {cohortData.slice(-8).map((row) => (
                      <tr key={row.month} className="border-t border-border">
                        <td className="py-2 px-2 font-medium text-foreground">
                          {new Date(row.month).toLocaleDateString('en', { month: 'short', year: 'numeric' })}
                        </td>
                        <td className="py-2 px-2 text-right text-muted-foreground">{formatNumber(row.acquired)}</td>
                        {maturityMonths.map((_, idx) => {
                          const retention = row.retention[idx];
                          const value = retention?.rate;
                          return (
                            <td key={idx} className="py-2 px-1">
                              <div
                                className={cn(
                                  "h-8 rounded flex items-center justify-center text-xs font-medium",
                                  getCohortColor(value),
                                  value !== undefined ? 'text-white' : 'text-muted-foreground'
                                )}
                              >
                                {value !== undefined ? `${Math.round(value)}%` : '-'}
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex items-center justify-center gap-4 mt-4 text-xs text-muted-foreground">
                <span>Retention Rate:</span>
                <span className="flex items-center gap-1"><span className="w-4 h-4 bg-destructive rounded"></span> Below 20%</span>
                <span className="flex items-center gap-1"><span className="w-4 h-4 bg-orange-400 rounded"></span> 20-40%</span>
                <span className="flex items-center gap-1"><span className="w-4 h-4 bg-amber-400 rounded"></span> 40-60%</span>
                <span className="flex items-center gap-1"><span className="w-4 h-4 bg-emerald-400 rounded"></span> 60-80%</span>
                <span className="flex items-center gap-1"><span className="w-4 h-4 bg-emerald-500 rounded"></span> 80%+</span>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-4">
                <Card className="bg-emerald-500/10 border-emerald-500/30">
                  <CardContent className="pt-4 pb-4">
                    <div className="text-sm font-medium text-emerald-500">Best Cohort</div>
                    <div className="text-2xl font-bold text-emerald-400">
                      {bestCohort ? new Date(bestCohort.month).toLocaleDateString('en', { month: 'short', year: 'numeric' }) : 'N/A'}
                    </div>
                    <div className="text-xs text-emerald-500 mt-1">
                      {bestCohort?.retention[bestCohort.retention.length - 1]?.rate.toFixed(0)}% retention at M{bestCohort?.retention.length - 1}
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-amber-500/10 border-amber-500/30">
                  <CardContent className="pt-4 pb-4">
                    <div className="text-sm font-medium text-amber-500">Avg Time to Convert</div>
                    <div className="text-2xl font-bold text-amber-400">{avgTimeToConvert.toFixed(1)} months</div>
                    <div className="text-xs text-amber-500 mt-1">Most conversions happen in M1-M2</div>
                  </CardContent>
                </Card>
                <Card className="bg-primary/10 border-primary/30">
                  <CardContent className="pt-4 pb-4">
                    <div className="text-sm font-medium text-primary">Anomalies Detected</div>
                    <div className="text-2xl font-bold text-primary">{anomalies.length}</div>
                    <div className="text-xs text-primary/80 mt-1">In last 30 days</div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Seasonality */}
        <TabsContent value="seasonal" className="mt-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Year-over-Year Comparison</CardTitle>
              <p className="text-xs text-muted-foreground">
                Monthly lead volume comparison to identify seasonal patterns
              </p>
            </CardHeader>
            <CardContent>
              <div className="relative h-64 border-l-2 border-b-2 border-border mb-6">
                <div className="absolute -left-12 top-1/2 transform -rotate-90 text-xs text-muted-foreground">
                  Leads/Month
                </div>

                {yoyComparison.map((d, i) => {
                  const x = (i / 11) * 90 + 5;
                  const maxLeads = Math.max(...yoyComparison.map(m => Math.max(m.currentYear, m.previousYear)), 1);
                  return (
                    <React.Fragment key={d.month}>
                      {d.previousYear > 0 && (
                        <div
                          className="absolute w-2 h-2 bg-muted-foreground rounded-full"
                          style={{ left: `${x}%`, bottom: `${(d.previousYear / maxLeads) * 80 + 5}%` }}
                          title={`${filters.year - 1}: ${formatNumber(d.previousYear)}`}
                        />
                      )}
                      {d.currentYear > 0 && (
                        <div
                          className="absolute w-3 h-3 bg-emerald-500 rounded-full border-2 border-background"
                          style={{ left: `${x}%`, bottom: `${(d.currentYear / maxLeads) * 80 + 5}%` }}
                          title={`${filters.year}: ${formatNumber(d.currentYear)}`}
                        />
                      )}
                    </React.Fragment>
                  );
                })}

                <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-muted-foreground transform translate-y-4">
                  {['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'].map(m => (
                    <span key={m}>{m}</span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-center gap-6 text-xs mb-6">
                <span className="flex items-center gap-1"><span className="w-3 h-3 bg-muted-foreground rounded-full"></span> {filters.year - 1}</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 bg-emerald-500 rounded-full"></span> {filters.year}</span>
              </div>

              <div className="grid grid-cols-4 gap-4">
                {seasonalPatterns.filter((_, i) => [0, 3, 6, 11].includes(i)).map(pattern => (
                  <Card key={pattern.month} className="bg-accent/30">
                    <CardContent className="pt-3 pb-3 text-center">
                      <div className="text-xs text-muted-foreground font-medium">{pattern.month}</div>
                      <div className="text-lg font-bold text-foreground">{formatNumber(pattern.avgLeads)}</div>
                      <div className="text-xs text-muted-foreground">avg leads</div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Day of Week Pattern */}
              <div className="mt-6">
                <div className="text-sm font-medium text-foreground mb-3">Day of Week Pattern</div>
                <div className="grid grid-cols-7 gap-2">
                  {dayOfWeekPatterns.map(day => {
                    const maxLeads = Math.max(...dayOfWeekPatterns.map(d => d.avgLeads), 1);
                    const intensity = day.avgLeads / maxLeads;
                    return (
                      <Card key={day.day} className="bg-accent/30">
                        <CardContent className="pt-2 pb-2 text-center">
                          <div className="text-xs text-muted-foreground">{day.day}</div>
                          <div
                            className="h-8 mt-1 rounded flex items-center justify-center text-xs font-medium"
                            style={{
                              backgroundColor: `hsl(var(--primary) / ${intensity})`,
                              color: intensity > 0.5 ? 'hsl(var(--primary-foreground))' : 'hsl(var(--foreground))'
                            }}
                          >
                            {formatNumber(day.avgLeads)}
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Conversion Trends */}
        <TabsContent value="conversion" className="mt-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Monthly Trends & Projections</CardTitle>
              <p className="text-xs text-muted-foreground">
                Historical data with 3-month projection
              </p>
            </CardHeader>
            <CardContent>
              {/* Trend visualization */}
              <div className="relative h-48 border-l-2 border-b-2 border-border mb-4">
                <div className="absolute -left-12 top-1/2 transform -rotate-90 text-xs text-muted-foreground">
                  Leads
                </div>

                {trendProjection.map((d, i) => {
                  const x = (i / (trendProjection.length - 1)) * 90 + 5;
                  const maxValue = Math.max(...trendProjection.map(t => t.actual || t.projected), 1);
                  const value = d.actual || d.projected;
                  const y = (value / maxValue) * 80 + 5;

                  return (
                    <div
                      key={d.date}
                      className={cn(
                        "absolute w-3 h-3 rounded-full border-2 border-background",
                        d.isProjection ? 'bg-amber-500' : 'bg-primary'
                      )}
                      style={{ left: `${x}%`, bottom: `${y}%` }}
                      title={`${d.date}: ${formatNumber(value)}${d.isProjection ? ' (projected)' : ''}`}
                    />
                  );
                })}

                <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-muted-foreground transform translate-y-4">
                  {trendProjection.filter((_, i) => i % 2 === 0).map(d => (
                    <span key={d.date}>
                      {new Date(d.date).toLocaleDateString('en', { month: 'short' })}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-center gap-6 text-xs mb-6">
                <span className="flex items-center gap-1"><span className="w-3 h-3 bg-primary rounded-full"></span> Actual</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 bg-amber-500 rounded-full"></span> Projected</span>
              </div>

              {/* Brand Trends */}
              <div className="mt-6">
                <div className="text-sm font-medium text-foreground mb-3">Brand Performance Trends</div>
                <div className="space-y-2">
                  {brandTrends.slice(0, 5).map(brand => (
                    <div key={brand.brand} className="flex items-center justify-between p-2 bg-accent/30 rounded">
                      <div>
                        <div className="text-xs font-medium">{brand.brand}</div>
                        <div className="text-xs text-muted-foreground">{formatNumber(brand.leads)} leads</div>
                      </div>
                      <div className={cn(
                        "text-xs font-bold flex items-center gap-1",
                        brand.trend >= 0 ? 'text-emerald-500' : 'text-destructive'
                      )}>
                        {brand.trend >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {brand.trend >= 0 ? '+' : ''}{brand.trend.toFixed(1)}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Anomalies */}
              {anomalies.length > 0 && (
                <div className="mt-6">
                  <div className="text-sm font-medium text-foreground mb-3">Detected Anomalies</div>
                  <div className="space-y-2">
                    {anomalies.slice(0, 3).map(anomaly => (
                      <div
                        key={anomaly.date}
                        className={cn(
                          "flex items-center justify-between p-2 rounded",
                          anomaly.severity === 'critical' ? 'bg-destructive/10' : 'bg-amber-500/10'
                        )}
                      >
                        <div>
                          <div className="text-xs font-medium">
                            {new Date(anomaly.date).toLocaleDateString()}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Expected: {formatNumber(anomaly.expected)}, Actual: {formatNumber(anomaly.value)}
                          </div>
                        </div>
                        <div className={cn(
                          "text-xs font-bold px-2 py-1 rounded",
                          anomaly.deviation === 'high' ? 'bg-emerald-500/20 text-emerald-500' : 'bg-destructive/20 text-destructive'
                        )}>
                          {anomaly.deviation === 'high' ? 'High' : 'Low'}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TrendsCohorts;
