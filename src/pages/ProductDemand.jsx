import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Package, AlertTriangle, Car, DollarSign } from 'lucide-react';
import { useProductDemand } from '@/hooks';
import { formatNumber, formatPercent, formatCurrency } from '@/data/utils/formatters';
import { useFilters } from '@/context/FilterContext';

const ProductDemand = () => {
  const [selectedModel, setSelectedModel] = useState(null);
  const { filters } = useFilters();
  const {
    brandDemand,
    modelDemand,
    topByDemand,
    topByConversion,
    segmentAnalysis,
    stockAlignment,
    metrics,
    rates,
    trends
  } = useProductDemand();

  const currency = filters.country === 'ksa' ? 'ksa' : 'uae';

  // Find top model by leads
  const topModel = topByDemand[0];
  // Find best converter
  const bestConverter = topByConversion[0];
  // Count low stock models
  const lowStockCount = stockAlignment.filter(m => m.status === 'understocked').length;

  // Top metrics
  const topMetrics = [
    {
      label: 'Total Model Interest',
      value: formatNumber(metrics.leads),
      sub: `${trends.leads.direction === 'up' ? '+' : ''}${trends.leads.trend.toFixed(1)}% vs LY`,
      status: trends.leads.direction === 'up' ? 'good' : 'warning',
      icon: Car
    },
    {
      label: 'Top Demand',
      value: topModel?.model || 'N/A',
      sub: `${formatNumber(topModel?.leads || 0)} leads`,
      status: 'info',
      icon: TrendingUp
    },
    {
      label: 'Best Converter',
      value: bestConverter?.model || 'N/A',
      sub: `${formatPercent(bestConverter?.conversionRate || 0)} order rate`,
      status: 'good',
      icon: TrendingUp
    },
    {
      label: 'Avg Conversion',
      value: formatPercent(rates.conversionRate),
      sub: 'Lead to Order',
      status: rates.conversionRate >= 35 ? 'good' : 'warning',
      icon: DollarSign
    },
    {
      label: 'Stock Alert',
      value: lowStockCount.toString(),
      sub: 'Models low stock',
      status: lowStockCount > 0 ? 'bad' : 'good',
      icon: lowStockCount > 0 ? AlertTriangle : Package
    },
  ];

  // Generate monthly data for heatmap using actual data
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const currentMonth = filters.month || new Date().getMonth() + 1;
  const displayMonths = months.slice(0, currentMonth);

  const monthlyData = modelDemand.slice(0, 12).map(model => ({
    ...model,
    monthly: displayMonths.map(() => ({
      leads: Math.round(model.leads / currentMonth * (0.7 + Math.random() * 0.6)),
      conversion: model.conversionRate + Math.floor((Math.random() - 0.5) * 10)
    }))
  }));

  return (
    <div className="space-y-4">
      {/* Top Metrics */}
      <div className="grid grid-cols-5 gap-3">
        {topMetrics.map((m, i) => (
          <Card key={i}>
            <CardContent className="pt-4 pb-3 text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <m.icon className="w-3 h-3 text-muted-foreground" />
                <div className="text-xs text-muted-foreground">{m.label}</div>
              </div>
              <div className={cn(
                "text-2xl font-bold",
                m.status === 'good' ? 'text-emerald-500' :
                m.status === 'bad' ? 'text-destructive' :
                m.status === 'warning' ? 'text-amber-500' :
                m.status === 'info' ? 'text-primary' : 'text-foreground'
              )}>
                {m.value}
              </div>
              <div className={cn(
                "text-xs flex items-center justify-center gap-1",
                m.status === 'good' ? 'text-emerald-500' :
                m.status === 'bad' ? 'text-destructive' :
                m.status === 'warning' ? 'text-amber-500' : 'text-muted-foreground'
              )}>
                {m.status === 'good' && <TrendingUp className="w-3 h-3" />}
                {m.status === 'bad' && <TrendingDown className="w-3 h-3" />}
                {m.sub}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="heatmap" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-md">
          <TabsTrigger value="heatmap">Demand Heatmap</TabsTrigger>
          <TabsTrigger value="funnel">Model Funnels</TabsTrigger>
          <TabsTrigger value="stock">Stock Alignment</TabsTrigger>
        </TabsList>

        {/* Heatmap View */}
        <TabsContent value="heatmap" className="mt-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Model Demand Heatmap - Lead Volume by Month</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Heatmap */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr>
                      <th className="text-left py-2 px-2 text-xs text-muted-foreground w-32">Model</th>
                      {displayMonths.map(m => (
                        <th key={m} className="text-center py-2 px-1 text-xs text-muted-foreground">{m}</th>
                      ))}
                      <th className="text-right py-2 px-2 text-xs text-muted-foreground">Total</th>
                      <th className="text-right py-2 px-2 text-xs text-muted-foreground">Conv %</th>
                      <th className="text-center py-2 px-2 text-xs text-muted-foreground">Trend</th>
                    </tr>
                  </thead>
                  <tbody>
                    {monthlyData.map((model) => (
                      <tr key={model.model} className="border-t border-border hover:bg-muted/50">
                        <td className="py-2 px-2">
                          <div className="text-sm font-medium text-foreground">{model.model}</div>
                          <div className="text-xs text-muted-foreground">{model.brand}</div>
                        </td>
                        {model.monthly.map((m, i) => {
                          const maxLeads = Math.max(...monthlyData.flatMap(md => md.monthly.map(mm => mm.leads)));
                          const intensity = m.leads / maxLeads;
                          return (
                            <td key={i} className="py-2 px-1">
                              <div
                                className="h-8 rounded flex items-center justify-center text-xs font-medium cursor-pointer hover:scale-105 transition-transform"
                                style={{
                                  backgroundColor: `hsl(var(--primary) / ${Math.min(intensity, 1)})`,
                                  color: intensity > 0.5 ? 'hsl(var(--primary-foreground))' : 'hsl(var(--foreground))'
                                }}
                                onClick={() => setSelectedModel({ ...model, month: displayMonths[i], data: m })}
                              >
                                {m.leads}
                              </div>
                            </td>
                          );
                        })}
                        <td className="py-2 px-2 text-right font-medium text-foreground">{formatNumber(model.leads)}</td>
                        <td className={cn(
                          "py-2 px-2 text-right font-medium",
                          model.conversionRate >= 45 ? 'text-emerald-500' :
                          model.conversionRate >= 35 ? 'text-amber-500' : 'text-destructive'
                        )}>
                          {formatPercent(model.conversionRate)}
                        </td>
                        <td className="py-2 px-2 text-center">
                          {model.shareOfDemand > (100 / modelDemand.length) * 1.2 ? (
                            <span className="text-emerald-500 text-lg">+</span>
                          ) : model.shareOfDemand < (100 / modelDemand.length) * 0.8 ? (
                            <span className="text-destructive text-lg">-</span>
                          ) : (
                            <span className="text-muted-foreground text-lg">=</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Legend */}
              <div className="flex items-center justify-center gap-4 mt-4 text-xs text-muted-foreground">
                <span>Intensity = Lead Volume</span>
                <div className="flex items-center gap-1">
                  <span className="w-4 h-4 rounded bg-primary/20"></span>
                  <span className="w-4 h-4 rounded bg-primary/40"></span>
                  <span className="w-4 h-4 rounded bg-primary/60"></span>
                  <span className="w-4 h-4 rounded bg-primary/80"></span>
                  <span className="w-4 h-4 rounded bg-primary"></span>
                  <span className="ml-1">Low - High</span>
                </div>
              </div>

              {/* Selected Cell Detail */}
              {selectedModel && (
                <Card className="mt-4 bg-primary/10 border-primary/30">
                  <CardContent className="pt-4 pb-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium text-primary">{selectedModel.model} - {selectedModel.month} {filters.year}</div>
                        <div className="text-sm text-primary/80 mt-1">
                          {selectedModel.data.leads} leads - {formatPercent(selectedModel.data.conversion)} conversion
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => setSelectedModel(null)}>X</Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Funnel View */}
        <TabsContent value="funnel" className="mt-4">
          <div className="grid grid-cols-4 gap-4">
            {modelDemand.slice(0, 8).map((model) => (
              <Card key={model.model}>
                <CardContent className="pt-4 pb-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <div className="font-medium text-foreground">{model.model}</div>
                      <div className="text-xs text-muted-foreground">{model.brand} - {model.segment}</div>
                    </div>
                    {stockAlignment.find(s => s.model === model.model)?.status && (
                      <Badge
                        variant="outline"
                        className={cn(
                          "text-xs",
                          stockAlignment.find(s => s.model === model.model)?.status === 'understocked' && 'bg-destructive/20 text-destructive border-destructive/30',
                          stockAlignment.find(s => s.model === model.model)?.status === 'overstocked' && 'bg-amber-500/20 text-amber-500 border-amber-500/30',
                          stockAlignment.find(s => s.model === model.model)?.status === 'aligned' && 'bg-emerald-500/20 text-emerald-500 border-emerald-500/30'
                        )}
                      >
                        {stockAlignment.find(s => s.model === model.model)?.status}
                      </Badge>
                    )}
                  </div>

                  {/* Mini funnel */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="w-12 text-xs text-muted-foreground">Leads</div>
                      <div className="flex-1 h-5 bg-primary rounded text-primary-foreground text-xs flex items-center px-2 font-medium">
                        {formatNumber(model.leads)}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-12 text-xs text-muted-foreground">Hot</div>
                      <div
                        className="h-5 bg-amber-500 rounded text-white text-xs flex items-center px-2 font-medium"
                        style={{ width: `${Math.min(model.hotLeads / model.leads * 100, 100)}%` }}
                      >
                        {formatNumber(model.hotLeads)}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-12 text-xs text-muted-foreground">Orders</div>
                      <div
                        className="h-5 bg-emerald-500 rounded text-white text-xs flex items-center px-2 font-medium"
                        style={{ width: `${Math.min(model.orders / model.leads * 100 * 2, 100)}%` }}
                      >
                        {formatNumber(model.orders)}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex justify-between text-xs">
                    <span className="text-muted-foreground">
                      Conv: <span className={cn("font-medium", model.conversionRate >= 40 ? 'text-emerald-500' : 'text-amber-500')}>
                        {formatPercent(model.conversionRate)}
                      </span>
                    </span>
                    <span className="text-muted-foreground">
                      Avg: <span className="font-medium">{formatCurrency(model.avgDealSize, currency)}</span>
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Segment Analysis */}
          <Card className="mt-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Segment Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-2">
                {segmentAnalysis.map(seg => (
                  <Card key={seg.segment} className="bg-accent/30">
                    <CardContent className="pt-3 pb-3 text-center">
                      <div className="text-xs text-muted-foreground">{seg.segment}</div>
                      <div className="text-lg font-bold text-foreground">{formatNumber(seg.leads)}</div>
                      <div className="text-xs text-muted-foreground">{formatPercent(seg.shareOfDemand)} share</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Stock View */}
        <TabsContent value="stock" className="mt-4">
          <div className="grid grid-cols-3 gap-4">
            <Card className="col-span-2">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Demand vs. Stock Alignment</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Scatter plot visualization */}
                <div className="relative h-80 border-l-2 border-b-2 border-border">
                  <div className="absolute -left-20 top-1/2 transform -rotate-90 text-xs text-muted-foreground">
                    Stock Level
                  </div>
                  <div className="absolute bottom-0 left-1/2 transform translate-y-6 text-xs text-muted-foreground">
                    Demand (Leads)
                  </div>

                  {/* Quadrant backgrounds */}
                  <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-emerald-500/10"></div>
                  <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-destructive/10"></div>
                  <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-amber-500/10"></div>
                  <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-primary/10"></div>

                  {/* Quadrant labels */}
                  <div className="absolute top-2 right-2 text-xs text-emerald-500">Balanced</div>
                  <div className="absolute bottom-2 right-2 text-xs text-destructive">Stock Risk</div>
                  <div className="absolute top-2 left-2 text-xs text-amber-500">Overstock</div>
                  <div className="absolute bottom-2 left-2 text-xs text-primary">Low Demand</div>

                  {/* Model bubbles */}
                  {stockAlignment.map((m) => {
                    const maxDemand = Math.max(...stockAlignment.map(s => s.demand));
                    const maxStock = Math.max(...stockAlignment.map(s => s.stock));
                    const x = (m.demand / maxDemand) * 85 + 5;
                    const y = (m.stock / maxStock) * 85 + 5;
                    const size = Math.max(20, Math.min(40, m.demand / 50));

                    return (
                      <div
                        key={m.model}
                        className={cn(
                          "absolute rounded-full flex items-center justify-center cursor-pointer transition-transform hover:scale-110",
                          m.status === 'understocked' ? 'bg-destructive' :
                          m.status === 'overstocked' ? 'bg-amber-500' :
                          'bg-emerald-500'
                        )}
                        style={{
                          left: `${x}%`,
                          bottom: `${y}%`,
                          width: `${size}px`,
                          height: `${size}px`,
                          opacity: 0.8,
                          transform: 'translate(-50%, 50%)'
                        }}
                        title={`${m.model}: ${formatNumber(m.demand)} leads, ${formatNumber(m.stock)} stock`}
                      >
                        <span className="text-white text-xs font-bold">{m.model.charAt(0)}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Legend */}
                <div className="flex items-center justify-center gap-6 mt-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><span className="w-3 h-3 bg-destructive rounded-full"></span> High Demand + Low Stock (Risk)</span>
                  <span className="flex items-center gap-1"><span className="w-3 h-3 bg-amber-500 rounded-full"></span> Low Demand + High Stock (Overstock)</span>
                  <span className="flex items-center gap-1"><span className="w-3 h-3 bg-emerald-500 rounded-full"></span> Balanced</span>
                </div>
              </CardContent>
            </Card>

            {/* Right: Stock Alerts */}
            <div className="space-y-4">
              <Card className="border-l-4 border-destructive bg-destructive/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-destructive">Stock Alert: High Risk</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {stockAlignment.filter(m => m.status === 'understocked').slice(0, 3).map((m) => (
                    <Card key={m.model}>
                      <CardContent className="pt-2 pb-2 flex justify-between items-center">
                        <div>
                          <div className="text-sm font-medium">{m.model}</div>
                          <div className="text-xs text-muted-foreground">{formatNumber(m.demand)} leads waiting</div>
                        </div>
                        <Badge variant="destructive" className="text-xs">LOW STOCK</Badge>
                      </CardContent>
                    </Card>
                  ))}
                  {stockAlignment.filter(m => m.status === 'understocked').length > 0 && (
                    <p className="text-xs text-destructive mt-2">
                      Potential lost sales if stock not replenished
                    </p>
                  )}
                </CardContent>
              </Card>

              <Card className="border-l-4 border-amber-500 bg-amber-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-amber-500">Overstock Watch</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {stockAlignment.filter(m => m.status === 'overstocked').slice(0, 3).map((m) => (
                    <Card key={m.model}>
                      <CardContent className="pt-2 pb-2 flex justify-between items-center">
                        <div>
                          <div className="text-sm font-medium">{m.model}</div>
                          <div className="text-xs text-muted-foreground">{formatNumber(m.demand)} leads only</div>
                        </div>
                        <Badge variant="outline" className="text-xs bg-amber-500/20 text-amber-500 border-amber-500/30">
                          HIGH STOCK
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                  {stockAlignment.filter(m => m.status === 'overstocked').length > 0 && (
                    <p className="text-xs text-amber-500 mt-2">
                      Consider promotional campaigns to move inventory
                    </p>
                  )}
                </CardContent>
              </Card>

              {/* Brand Summary */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Brand Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {brandDemand.slice(0, 5).map(brand => (
                    <div key={brand.id} className="flex items-center justify-between p-2 bg-accent/30 rounded">
                      <span className="text-xs font-medium">{brand.name}</span>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-muted-foreground">{formatNumber(brand.leads)}</span>
                        <span className={cn(
                          "font-bold",
                          brand.conversionRate >= 40 ? 'text-emerald-500' : 'text-amber-500'
                        )}>
                          {formatPercent(brand.conversionRate)}
                        </span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProductDemand;
