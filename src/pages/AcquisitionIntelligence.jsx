import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, Cell, Pie, PieChart } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Users, Target, Percent } from 'lucide-react';
import { useAcquisitionIntelligence } from '@/hooks';
import { formatNumber, formatPercent, formatCurrency } from '@/data/utils/formatters';
import { useFilters } from '@/context/FilterContext';

const AcquisitionIntelligence = () => {
  const [selectedSource, setSelectedSource] = useState(null);
  const { filters } = useFilters();
  const {
    sourcePerformance,
    categoryPerformance,
    topByROI,
    topByQuality,
    worstPerformers,
    webFunnel,
    budgetRecommendations,
    metrics,
    rates,
    targets
  } = useAcquisitionIntelligence();

  const currency = filters.country === 'ksa' ? 'ksa' : 'uae';

  // Top metrics
  const topMetrics = [
    {
      label: 'Total Leads',
      value: formatNumber(metrics.leads),
      sub: rates.hotLeadRate >= targets.hotLeadRate ? 'Above target' : `${formatPercent(targets.hotLeadRate - rates.hotLeadRate)} below target`,
      status: rates.hotLeadRate >= targets.hotLeadRate ? 'good' : 'warning',
      icon: Users
    },
    {
      label: 'Walk-in Enquiries',
      value: formatNumber(Math.round(metrics.leads * 0.26)),
      sub: 'Highest quality source',
      status: 'good',
      icon: Users
    },
    {
      label: 'Avg Hot Lead Rate',
      value: formatPercent(rates.hotLeadRate),
      sub: `Target: ${formatPercent(targets.hotLeadRate)}`,
      status: rates.hotLeadRate >= targets.hotLeadRate ? 'good' : 'warning',
      icon: Target
    },
    {
      label: 'Avg Cost per Lead',
      value: formatCurrency(rates.cpl, currency, false),
      sub: rates.cpl <= targets.cpl ? 'Under budget' : `+${formatPercent((rates.cpl - targets.cpl) / targets.cpl * 100)} vs target`,
      status: rates.cpl <= targets.cpl ? 'good' : 'bad',
      icon: DollarSign
    },
    {
      label: 'Best Source ROI',
      value: topByROI.length > 0 ? topByROI[0].name : 'N/A',
      sub: topByROI.length > 0 ? `${formatPercent(topByROI[0].roi)} ROI` : '',
      status: 'good',
      icon: Percent
    },
  ];

  // Quality breakdown for pie chart
  const qualityBreakdown = [
    { outcome: 'Qualified Hot', count: metrics.hotLeads, pct: Math.round(rates.hotLeadRate), colorClass: 'bg-emerald-500' },
    { outcome: 'No Response', count: Math.round(metrics.leads * 0.15), pct: 15, colorClass: 'bg-destructive' },
    { outcome: 'Duplicate', count: Math.round(metrics.leads * 0.08), pct: 8, colorClass: 'bg-primary' },
    { outcome: 'Invalid/Junk', count: Math.round(metrics.leads * 0.05), pct: 5, colorClass: 'bg-amber-500' },
    { outcome: 'General Inquiry', count: Math.round(metrics.leads * 0.12), pct: 12, colorClass: 'bg-muted-foreground' },
  ];

  // Web funnel data for chart
  const webFunnelData = [
    { stage: 'Sessions', value: webFunnel.sessions, rate: 100 },
    { stage: 'Landing Page', value: Math.round(webFunnel.sessions * 0.68), rate: 68 },
    { stage: 'Form View', value: webFunnel.formViews, rate: Math.round((webFunnel.formViews / webFunnel.sessions) * 100) },
    { stage: 'Form Start', value: webFunnel.formStarts, rate: Math.round((webFunnel.formStarts / webFunnel.formViews) * 100) },
    { stage: 'Form Complete', value: webFunnel.formCompletions, rate: Math.round((webFunnel.formCompletions / webFunnel.formStarts) * 100) },
  ];

  // Walk-in metrics
  const walkInLeads = Math.round(metrics.leads * 0.26);
  const walkInHotRate = 85;
  const walkInOrderRate = 46;

  return (
    <div className="space-y-4">
      {/* Top Metrics */}
      <div className="grid grid-cols-5 gap-3">
        {topMetrics.map((m, i) => (
          <Card key={i}>
            <CardContent className="pt-4 pb-3 text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <m.icon className="w-4 h-4 text-muted-foreground" />
                <div className="text-xs text-muted-foreground">{m.label}</div>
              </div>
              <div className={cn(
                "text-2xl font-bold",
                m.status === 'good' ? 'text-emerald-500' :
                m.status === 'bad' ? 'text-destructive' :
                m.status === 'warning' ? 'text-amber-500' : 'text-foreground'
              )}>
                {m.value}
              </div>
              <div className={cn(
                "text-xs flex items-center justify-center gap-1",
                m.status === 'good' ? 'text-emerald-500' :
                m.status === 'bad' ? 'text-destructive' : 'text-amber-500'
              )}>
                {m.status === 'good' ? <TrendingUp className="w-3 h-3" /> :
                 m.status === 'bad' ? <TrendingDown className="w-3 h-3" /> : null}
                {m.sub}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-md">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="digital">Digital Funnel</TabsTrigger>
          <TabsTrigger value="quality">Quality Analysis</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="mt-4">
          <div className="grid grid-cols-3 gap-4">
            {/* Source Bar Chart */}
            <Card className="col-span-2">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Lead Volume by Source</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    leads: { label: "Leads", color: "hsl(var(--primary))" },
                  }}
                  className="h-[280px] w-full"
                >
                  <BarChart
                    data={sourcePerformance.filter(s => s.leads > 0).slice(0, 10)}
                    layout="vertical"
                    margin={{ left: 100, right: 40 }}
                  >
                    <CartesianGrid horizontal={false} strokeDasharray="3 3" />
                    <XAxis type="number" tickFormatter={(v) => v.toLocaleString()} />
                    <YAxis
                      dataKey="name"
                      type="category"
                      width={90}
                      tick={{ fontSize: 11 }}
                      tickLine={false}
                    />
                    <ChartTooltip
                      content={<ChartTooltipContent />}
                      formatter={(value, name, props) => [
                        `${value.toLocaleString()} leads (${formatPercent(props.payload.hotLeadRate)} hot)`,
                        props.payload.name
                      ]}
                    />
                    <Bar dataKey="leads" radius={[0, 4, 4, 0]}>
                      {sourcePerformance.filter(s => s.leads > 0).slice(0, 10).map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={
                            entry.hotLeadRate >= 70 ? "hsl(var(--chart-2))" :
                            entry.hotLeadRate >= 50 ? "hsl(var(--chart-4))" :
                            "hsl(var(--chart-5))"
                          }
                          className="cursor-pointer hover:opacity-80"
                          onClick={() => setSelectedSource(entry)}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ChartContainer>

                {/* Legend */}
                <div className="flex items-center justify-center gap-4 mt-4 text-xs text-muted-foreground">
                  <span>Click bar for details</span>
                  <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{backgroundColor: "hsl(var(--chart-2))"}}></span> High Quality (70%+)</span>
                  <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{backgroundColor: "hsl(var(--chart-4))"}}></span> Medium (50-70%)</span>
                  <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{backgroundColor: "hsl(var(--chart-5))"}}></span> Low (&lt;50%)</span>
                </div>
              </CardContent>
            </Card>

            {/* Right Panel */}
            <div className="space-y-4">
              {/* Selected Source Detail */}
              {selectedSource ? (
                <Card>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-sm">{selectedSource.name}</CardTitle>
                      <Button variant="ghost" size="sm" onClick={() => setSelectedSource(null)}>✕</Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <Card>
                          <CardContent className="pt-2 pb-2">
                            <div className="text-xs text-muted-foreground">Leads</div>
                            <div className="font-bold">{formatNumber(selectedSource.leads)}</div>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="pt-2 pb-2">
                            <div className="text-xs text-muted-foreground">Hot Rate</div>
                            <div className={cn("font-bold", selectedSource.hotLeadRate >= 60 ? 'text-emerald-500' : 'text-amber-500')}>
                              {formatPercent(selectedSource.hotLeadRate)}
                            </div>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="pt-2 pb-2">
                            <div className="text-xs text-muted-foreground">CPL</div>
                            <div className="font-bold">{formatCurrency(selectedSource.cpl, currency, false)}</div>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="pt-2 pb-2">
                            <div className="text-xs text-muted-foreground">ROI</div>
                            <div className={cn(
                              "font-bold",
                              selectedSource.roi >= targets.roi ? 'text-emerald-500' :
                              selectedSource.roi >= targets.roi * 0.5 ? 'text-amber-500' : 'text-destructive'
                            )}>
                              {formatPercent(selectedSource.roi)}
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                      <div className="text-xs text-muted-foreground bg-primary/10 p-2 rounded">
                        💡 {selectedSource.roi >= targets.roi * 1.5 ? 'Excellent ROI — consider increasing budget allocation' :
                            selectedSource.roi < targets.roi * 0.5 ? 'Low ROI — review targeting and creative strategy' :
                            selectedSource.hotLeadRate < 50 ? 'Low quality — test audience refinement' :
                            'Monitor and optimize based on cost efficiency'}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Category Performance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {categoryPerformance.map((cat) => (
                        <div key={cat.id} className="flex items-center gap-2">
                          <div className="w-20 text-xs text-muted-foreground">{cat.name}</div>
                          <div className="flex-1 flex items-end gap-0.5 h-6">
                            <div
                              className="flex-1 bg-primary/70 rounded-t"
                              style={{ height: `${Math.min(cat.shareOfLeads * 2, 100)}%` }}
                            />
                          </div>
                          <div className={cn(
                            "text-xs font-medium w-12 text-right",
                            cat.roi >= targets.roi ? 'text-emerald-500' :
                            cat.roi >= targets.roi * 0.5 ? 'text-amber-500' : 'text-destructive'
                          )}>
                            {formatPercent(cat.shareOfLeads)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Walk-in Highlight */}
              <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 border-0">
                <CardContent className="pt-4 pb-4 text-white">
                  <div className="text-sm font-semibold mb-2">🏆 Walk-in Performance</div>
                  <div className="text-3xl font-bold">{formatNumber(walkInLeads)}</div>
                  <div className="text-sm opacity-80">Enquiries (not in lead count)</div>
                  <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-white/20 rounded p-2">
                      <div className="opacity-80">Hot Rate</div>
                      <div className="font-bold text-lg">{walkInHotRate}%</div>
                    </div>
                    <div className="bg-white/20 rounded p-2">
                      <div className="opacity-80">Order Rate</div>
                      <div className="font-bold text-lg">{walkInOrderRate}%</div>
                    </div>
                  </div>
                  <div className="mt-2 text-xs opacity-80">
                    Walk-ins convert 5x better than digital leads
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Digital Funnel Tab */}
        <TabsContent value="digital" className="mt-4">
          <div className="grid grid-cols-3 gap-4">
            <Card className="col-span-2">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Web-to-Lead Conversion Funnel</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Funnel visualization */}
                <ChartContainer
                  config={{
                    value: { label: "Count", color: "hsl(var(--primary))" },
                  }}
                  className="h-[220px] w-full"
                >
                  <BarChart
                    data={webFunnelData}
                    layout="vertical"
                    margin={{ left: 110, right: 40 }}
                  >
                    <CartesianGrid horizontal={false} strokeDasharray="3 3" />
                    <XAxis type="number" tickFormatter={(v) => v.toLocaleString()} />
                    <YAxis
                      dataKey="stage"
                      type="category"
                      width={100}
                      tick={{ fontSize: 11 }}
                      tickLine={false}
                    />
                    <ChartTooltip
                      content={<ChartTooltipContent />}
                      formatter={(value) => value.toLocaleString()}
                    />
                    <Bar dataKey="value" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ChartContainer>

                <div className="mt-2 flex justify-end gap-4 text-xs">
                  {webFunnelData.slice(1).map((stage, i) => (
                    <span key={i} className={cn(
                      "font-medium",
                      stage.rate >= 50 ? 'text-emerald-500' : 'text-amber-500'
                    )}>
                      {stage.stage}: {stage.rate}%
                    </span>
                  ))}
                </div>

                {/* Drop-off Analysis */}
                <div className="mt-6 grid grid-cols-4 gap-3">
                  <Card className="bg-destructive/10 border-destructive/30">
                    <CardContent className="pt-3 pb-3 text-center">
                      <div className="text-2xl font-bold text-destructive">68%</div>
                      <div className="text-xs text-destructive">Session → Landing</div>
                      <div className="text-xs text-muted-foreground mt-1">Bounce rate issue</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-amber-500/10 border-amber-500/30">
                    <CardContent className="pt-3 pb-3 text-center">
                      <div className="text-2xl font-bold text-amber-500">{Math.round((webFunnel.formViews / (webFunnel.sessions * 0.68)) * 100)}%</div>
                      <div className="text-xs text-amber-500">Landing → Form</div>
                      <div className="text-xs text-muted-foreground mt-1">CTA visibility</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-emerald-500/10 border-emerald-500/30">
                    <CardContent className="pt-3 pb-3 text-center">
                      <div className="text-2xl font-bold text-emerald-500">{Math.round((webFunnel.formCompletions / webFunnel.formStarts) * 100)}%</div>
                      <div className="text-xs text-emerald-500">Form Completion</div>
                      <div className="text-xs text-muted-foreground mt-1">Good UX</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-emerald-500/10 border-emerald-500/30">
                    <CardContent className="pt-3 pb-3 text-center">
                      <div className="text-2xl font-bold text-emerald-500">91%</div>
                      <div className="text-xs text-emerald-500">Verification</div>
                      <div className="text-xs text-muted-foreground mt-1">Excellent</div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>

            {/* Right: Recommendations */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">🎯 Optimization Opportunities</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-destructive/10 rounded-lg border border-destructive/20">
                  <div className="text-xs font-medium text-destructive">1. Reduce Bounce Rate</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    68% of sessions don't reach landing page. Test page load speed and mobile experience.
                  </div>
                  <div className="text-xs text-muted-foreground/70 mt-2">
                    Impact: +{formatNumber(Math.round(webFunnel.sessions * 0.1))} landing views/month
                  </div>
                </div>
                <div className="p-3 bg-amber-500/10 rounded-lg border border-amber-500/20">
                  <div className="text-xs font-medium text-amber-500">2. Improve Form Discovery</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Only {Math.round((webFunnel.formStarts / (webFunnel.sessions * 0.68)) * 100)}% of landing visitors start forms. Test CTA placement.
                  </div>
                  <div className="text-xs text-muted-foreground/70 mt-2">
                    Impact: +{formatNumber(Math.round(webFunnel.formStarts * 0.3))} form starts/month
                  </div>
                </div>
                <div className="p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                  <div className="text-xs font-medium text-emerald-500">3. Maintain Form UX</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {Math.round((webFunnel.formCompletions / webFunnel.formStarts) * 100)}% completion is good. Monitor field-level drop-offs.
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Quality Analysis Tab */}
        <TabsContent value="quality" className="mt-4">
          <div className="grid grid-cols-3 gap-4">
            <Card className="col-span-2">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Lead Quality Distribution by Source</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Stacked bars by source */}
                <div className="space-y-3">
                  {sourcePerformance.filter(s => s.leads > 0).slice(0, 8).map((src) => (
                    <div key={src.id} className="flex items-center gap-2">
                      <div className="w-28 text-xs text-muted-foreground text-right">{src.name}</div>
                      <div className="flex-1 h-6 bg-muted rounded overflow-hidden flex">
                        <div className="bg-emerald-500 h-full" style={{ width: `${src.hotLeadRate}%` }}></div>
                        <div className="bg-destructive h-full" style={{ width: `${(100 - src.hotLeadRate) * 0.6}%` }}></div>
                        <div className="bg-amber-400 h-full" style={{ width: `${(100 - src.hotLeadRate) * 0.25}%` }}></div>
                        <div className="bg-muted-foreground/50 h-full" style={{ width: `${(100 - src.hotLeadRate) * 0.15}%` }}></div>
                      </div>
                      <div className={cn(
                        "w-12 text-xs font-medium",
                        src.hotLeadRate >= 65 ? 'text-emerald-500' :
                        src.hotLeadRate >= 50 ? 'text-amber-500' : 'text-destructive'
                      )}>
                        {formatPercent(src.hotLeadRate)}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Legend */}
                <div className="flex items-center justify-center gap-4 mt-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><span className="w-3 h-3 bg-emerald-500 rounded"></span> Hot Lead</span>
                  <span className="flex items-center gap-1"><span className="w-3 h-3 bg-destructive rounded"></span> No Response</span>
                  <span className="flex items-center gap-1"><span className="w-3 h-3 bg-amber-400 rounded"></span> Not Interested</span>
                  <span className="flex items-center gap-1"><span className="w-3 h-3 bg-muted-foreground/50 rounded"></span> Invalid/Duplicate</span>
                </div>

                {/* Overall Quality Breakdown */}
                <div className="mt-6">
                  <div className="text-xs font-medium text-foreground mb-2">Overall Lead Outcome Distribution</div>
                  <div className="flex items-center gap-6">
                    <ChartContainer
                      config={{
                        'Qualified Hot': { label: "Qualified Hot", color: "hsl(var(--chart-2))" },
                        'No Response': { label: "No Response", color: "hsl(var(--chart-5))" },
                        'Duplicate': { label: "Duplicate", color: "hsl(var(--chart-1))" },
                        'Invalid/Junk': { label: "Invalid/Junk", color: "hsl(var(--chart-3))" },
                        'General Inquiry': { label: "General Inquiry", color: "hsl(var(--muted-foreground))" },
                      }}
                      className="h-[140px] w-[140px]"
                    >
                      <PieChart>
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Pie
                          data={qualityBreakdown}
                          dataKey="count"
                          nameKey="outcome"
                          cx="50%"
                          cy="50%"
                          innerRadius={35}
                          outerRadius={60}
                          strokeWidth={2}
                        >
                          {qualityBreakdown.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={
                                index === 0 ? "hsl(var(--chart-2))" :
                                index === 1 ? "hsl(var(--chart-5))" :
                                index === 2 ? "hsl(var(--chart-1))" :
                                index === 3 ? "hsl(var(--chart-3))" :
                                "hsl(var(--muted-foreground))"
                              }
                            />
                          ))}
                        </Pie>
                      </PieChart>
                    </ChartContainer>
                    <div className="flex-1 grid grid-cols-2 gap-2 text-xs">
                      {qualityBreakdown.map((q) => (
                        <div key={q.outcome} className="flex items-center gap-2">
                          <div className={cn("w-3 h-3 rounded", q.colorClass)}></div>
                          <div>
                            <div className="font-medium">{formatNumber(q.count)}</div>
                            <div className="text-muted-foreground">{q.outcome} ({q.pct}%)</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Right: Quality Insights */}
            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Quality Insights</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {topByQuality.length > 0 && (
                    <div className="p-2 bg-emerald-500/10 rounded border border-emerald-500/20">
                      <div className="text-xs font-medium text-emerald-500">🏆 Highest Quality</div>
                      <div className="text-xs text-muted-foreground">
                        {topByQuality[0].name}: {formatPercent(topByQuality[0].hotLeadRate)} hot rate
                      </div>
                    </div>
                  )}
                  {worstPerformers.length > 0 && (
                    <div className="p-2 bg-destructive/10 rounded border border-destructive/20">
                      <div className="text-xs font-medium text-destructive">⚠️ Quality Concern</div>
                      <div className="text-xs text-muted-foreground">
                        {worstPerformers[0].name}: Only {formatPercent(worstPerformers[0].hotLeadRate)} hot rate
                      </div>
                    </div>
                  )}
                  {budgetRecommendations.filter(r => r.recommendation === 'decrease').length > 0 && (
                    <div className="p-2 bg-amber-500/10 rounded border border-amber-500/20">
                      <div className="text-xs font-medium text-amber-500">📉 Budget Review</div>
                      <div className="text-xs text-muted-foreground">
                        {budgetRecommendations.filter(r => r.recommendation === 'decrease').length} sources need optimization
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-600 to-indigo-600 border-0">
                <CardContent className="pt-4 pb-4 text-white">
                  <div className="text-sm font-semibold mb-2">🤖 AI Recommendation</div>
                  <div className="text-xs leading-relaxed">
                    {budgetRecommendations.filter(r => r.recommendation === 'decrease').length > 0 ? (
                      <>
                        Reallocate budget from {budgetRecommendations.filter(r => r.recommendation === 'decrease')[0]?.source} to {topByROI[0]?.name || 'top performers'}.
                        Expected impact: +{formatNumber(Math.round(metrics.leads * 0.05))} high-quality leads/month.
                      </>
                    ) : (
                      <>
                        Current source mix is performing well. Focus on scaling {topByROI[0]?.name || 'top sources'} for optimal ROI.
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AcquisitionIntelligence;
