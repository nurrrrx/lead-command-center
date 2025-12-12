import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, Area, AreaChart } from 'recharts';
import { useExecutiveDashboard } from '@/hooks/useExecutiveDashboard';
import { useFilters } from '@/context/FilterContext';
import { formatNumber, formatCurrency, formatPercent, getPeriodLabel } from '@/data/utils/formatters';

const ExecDashboard = () => {
  const navigate = useNavigate();
  const { filters } = useFilters();
  const {
    funnelData,
    topBranches,
    dailyChartData,
    alerts,
    simulatorBaseline,
    metrics,
    rates,
    targets
  } = useExecutiveDashboard();

  const [showSimulator, setShowSimulator] = useState(false);
  const [testDriveRate, setTestDriveRate] = useState(Math.round(rates.testDriveRate));
  const [contactRate, setContactRate] = useState(Math.round(rates.contactRate));

  // Calculate simulator projections
  const baselineOrders = simulatorBaseline.currentOrders;
  const projectedOrders = Math.round(
    metrics.leads *
    (contactRate / 100) *
    (rates.hotLeadRate / 100) *
    (testDriveRate / 100) *
    0.75 * // opportunity rate
    (rates.conversionRate / 100)
  );
  const additionalOrders = projectedOrders - baselineOrders;
  const avgDealSize = rates.avgDealSize || 150000;

  // Period label
  const periodLabel = getPeriodLabel(filters.period, filters.year, filters.month);

  // Key rates for display
  const keyRates = [
    { label: 'Contact Rate', actual: rates.contactRate, target: targets.contactRate },
    { label: 'Hot Lead Rate', actual: rates.hotLeadRate, target: targets.hotLeadRate },
    { label: 'Test Drive Rate', actual: rates.testDriveRate, target: targets.testDriveRate },
    { label: 'Conversion Rate', actual: rates.conversionRate, target: targets.conversionRate },
  ];

  // Funnel metrics for display
  const funnelMetrics = [
    { stage: 'Leads', value: metrics.leads, target: Math.round(metrics.leads * 1.1), pct: 100, trend: 5 },
    { stage: 'Contacted', value: metrics.contacted, target: Math.round(metrics.leads * targets.contactRate / 100), pct: Math.round(rates.contactRate), trend: rates.contactRate >= targets.contactRate ? 2 : -3 },
    { stage: 'Hot Leads', value: metrics.hotLeads, target: Math.round(metrics.contacted * targets.hotLeadRate / 100), pct: Math.round(rates.hotLeadRate), trend: rates.hotLeadRate >= targets.hotLeadRate ? 3 : -2 },
    { stage: 'Test Drives', value: metrics.testDrives, target: Math.round(metrics.hotLeads * targets.testDriveRate / 100), pct: Math.round(rates.testDriveRate), trend: 1 },
    { stage: 'Orders', value: metrics.orders, target: Math.round(metrics.opportunities * targets.conversionRate / 100), pct: Math.round(rates.conversionRate), trend: rates.conversionRate >= targets.conversionRate ? 4 : -1 },
  ];

  const MetricCard = ({ data, index }) => {
    const isGreen = data.pct >= 75 || data.value >= data.target;
    const isAmber = (data.pct >= 50 && data.pct < 75) || (data.value >= data.target * 0.8);

    return (
      <Card className="relative">
        <CardContent className="pt-4 pb-3 flex flex-col items-center">
          <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">{data.stage}</div>
          <div className={cn(
            "text-2xl font-bold",
            isGreen ? 'text-emerald-500' : isAmber ? 'text-amber-500' : 'text-destructive'
          )}>
            {formatNumber(data.value)}
          </div>
          <div className="text-xs text-muted-foreground">Target: {formatNumber(data.target)}</div>
          <div className="flex items-center gap-2 mt-1">
            <div className={cn(
              "text-sm font-medium",
              isGreen ? 'text-emerald-500' : isAmber ? 'text-amber-500' : 'text-destructive'
            )}>
              {Math.round((data.value / data.target) * 100)}%
            </div>
            <div className={cn(
              "text-xs",
              data.trend < 0 ? 'text-destructive' : 'text-emerald-500'
            )}>
              {data.trend > 0 ? '↑' : '↓'} {Math.abs(data.trend)}%
            </div>
          </div>
          <div className="w-full mt-2">
            <Progress
              value={Math.min((data.value / data.target) * 100, 100)}
              className={cn(
                "h-1",
                isGreen ? '[&>div]:bg-emerald-500' : isAmber ? '[&>div]:bg-amber-500' : '[&>div]:bg-destructive'
              )}
            />
          </div>
          {index < 4 && keyRates[index] && (
            <div className="absolute -right-3 top-1/2 transform -translate-y-1/2 z-10">
              <Badge
                className={cn(
                  "rounded-full w-7 h-7 flex items-center justify-center text-xs font-medium shadow p-0",
                  keyRates[index].actual >= keyRates[index].target
                    ? 'bg-emerald-500 hover:bg-emerald-500'
                    : 'bg-amber-500 hover:bg-amber-500'
                )}
              >
                {Math.round(keyRates[index].actual)}%
              </Badge>
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-4">
      {/* AI Daily Briefing */}
      <Card className="bg-gradient-to-r from-indigo-600 to-purple-600 border-0">
        <CardContent className="pt-4 pb-4 text-white">
          <div className="flex items-start gap-3">
            <div className="text-2xl">🤖</div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-semibold">AI Daily Briefing</span>
                <Badge variant="secondary" className="bg-white/20 text-white hover:bg-white/30 text-xs">
                  {periodLabel}
                </Badge>
              </div>
              <div className="text-sm leading-relaxed">
                <strong>Good morning.</strong> Today's priority:{' '}
                {rates.contactRate < targets.contactRate ? (
                  <>
                    <span className="bg-red-500/30 px-1 rounded">Contact Rate</span>{' '}
                    is at {formatPercent(rates.contactRate)} vs {formatPercent(targets.contactRate)} target.
                  </>
                ) : (
                  <>
                    <span className="bg-green-500/30 px-1 rounded">Contact Rate</span>{' '}
                    is meeting target at {formatPercent(rates.contactRate)}.
                  </>
                )}{' '}
                {metrics.orders > 0 && (
                  <>
                    <span className="bg-yellow-500/30 px-1 rounded">{formatNumber(metrics.orders)} orders</span>{' '}
                    generated {formatCurrency(metrics.revenue)} in revenue.
                  </>
                )}
              </div>
              <div className="flex gap-2 mt-3">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs bg-white/20 hover:bg-white/30 text-white"
                  onClick={() => navigate('/ai-briefing')}
                >
                  View Full Analysis →
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs bg-white/20 hover:bg-white/30 text-white"
                  onClick={() => navigate('/ai-briefing')}
                >
                  Ask Follow-up
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* What-If Toggle Button */}
      <div className="flex justify-end">
        <Button
          variant={showSimulator ? "default" : "outline"}
          onClick={() => setShowSimulator(!showSimulator)}
          className={cn(
            showSimulator && "bg-purple-600 hover:bg-purple-700"
          )}
        >
          🔮 What-If Simulator
        </Button>
      </div>

      {/* What-If Simulator Panel */}
      {showSimulator && (
        <Card className="border-2 border-purple-500/50 bg-purple-950/20">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-purple-400">🔮 What-If Scenario Simulator</CardTitle>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate('/simulator')}
                  className="text-purple-400 border-purple-400 hover:bg-purple-400/10"
                >
                  Full Simulator →
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowSimulator(false)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  ✕
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <label className="text-xs text-purple-400 font-medium">Contact Rate</label>
                <div className="flex items-center gap-2 mt-2">
                  <Slider
                    value={[contactRate]}
                    onValueChange={(value) => setContactRate(value[0])}
                    min={50}
                    max={100}
                    step={1}
                    className="flex-1"
                  />
                  <span className="text-sm font-bold text-purple-400 w-12">{contactRate}%</span>
                </div>
                <div className="text-xs text-muted-foreground mt-1">Current: {Math.round(rates.contactRate)}%</div>
              </div>
              <div>
                <label className="text-xs text-purple-400 font-medium">Test Drive Rate</label>
                <div className="flex items-center gap-2 mt-2">
                  <Slider
                    value={[testDriveRate]}
                    onValueChange={(value) => setTestDriveRate(value[0])}
                    min={5}
                    max={40}
                    step={1}
                    className="flex-1"
                  />
                  <span className="text-sm font-bold text-purple-400 w-12">{testDriveRate}%</span>
                </div>
                <div className="text-xs text-muted-foreground mt-1">Current: {Math.round(rates.testDriveRate)}%</div>
              </div>
              <Card className="bg-purple-900/30 border-purple-500/30">
                <CardContent className="pt-4 text-center">
                  <div className="text-xs text-purple-400 font-medium">PROJECTED IMPACT</div>
                  <div className={cn(
                    "text-2xl font-bold",
                    additionalOrders >= 0 ? "text-purple-400" : "text-destructive"
                  )}>
                    {additionalOrders >= 0 ? '+' : ''}{formatNumber(additionalOrders)}
                  </div>
                  <div className="text-xs text-purple-400">Additional Orders/Period</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    ≈ {formatCurrency(additionalOrders * avgDealSize)} revenue
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Main Metrics Strip */}
      <div className="grid grid-cols-5 gap-4">
        {funnelMetrics.map((d, i) => (
          <MetricCard key={d.stage} data={d} index={i} />
        ))}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-3 gap-4">
        {/* Left: Funnel Visualization */}
        <Card className="col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Funnel Flow with Leakage Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                value: { label: "Count", color: "hsl(var(--chart-1))" },
              }}
              className="h-[200px] w-full"
            >
              <BarChart
                data={funnelData}
                layout="vertical"
                margin={{ left: 80, right: 40 }}
              >
                <CartesianGrid horizontal={false} strokeDasharray="3 3" />
                <XAxis type="number" tickFormatter={(v) => formatNumber(v)} />
                <YAxis dataKey="name" type="category" width={70} tick={{ fontSize: 12 }} />
                <ChartTooltip
                  content={<ChartTooltipContent />}
                  formatter={(value) => formatNumber(value)}
                />
                <Bar dataKey="value" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ChartContainer>

            <div className="mt-4 space-y-1">
              {funnelData.slice(0, -1).map((stage, i) => {
                const nextStage = funnelData[i + 1];
                const dropoff = stage.value - nextStage.value;
                const dropoffPct = stage.value > 0 ? (dropoff / stage.value) * 100 : 0;
                const isHigh = dropoffPct > 50;
                const isMedium = dropoffPct > 30;

                return (
                  <div key={i} className="flex items-center gap-2 text-xs">
                    <span className="w-32 text-muted-foreground">
                      {stage.name} → {nextStage.name}
                    </span>
                    <span className={cn(
                      "font-medium",
                      isHigh ? 'text-destructive' : isMedium ? 'text-amber-500' : 'text-emerald-500'
                    )}>
                      -{formatNumber(dropoff)} ({formatPercent(dropoffPct)} loss)
                    </span>
                  </div>
                );
              })}
            </div>

            {alerts.length > 0 && (
              <Alert variant="destructive" className="mt-4 bg-destructive/10 border-destructive/50">
                <AlertTitle className="text-sm">🎯 {alerts[0].title}</AlertTitle>
                <AlertDescription className="text-xs">
                  {alerts[0].message}
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Right: Alerts + Rates */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Key Rates vs Target</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {keyRates.map((r, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>{r.label}</span>
                    <span className={cn(
                      "font-medium",
                      r.actual >= r.target ? 'text-emerald-500' : 'text-amber-500'
                    )}>
                      {formatPercent(r.actual)} (T: {formatPercent(r.target)})
                    </span>
                  </div>
                  <Progress
                    value={Math.min((r.actual / r.target) * 100, 100)}
                    className={cn(
                      "h-1.5",
                      r.actual >= r.target ? '[&>div]:bg-emerald-500' : '[&>div]:bg-amber-500'
                    )}
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">⚡ Needs Attention</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {alerts.slice(0, 3).map((alert, i) => (
                <Alert
                  key={i}
                  variant={alert.type === 'critical' ? 'destructive' : 'default'}
                  className={cn(
                    "py-2",
                    alert.type === 'critical' && 'bg-destructive/10 border-destructive/50',
                    alert.type === 'warning' && 'bg-amber-500/10 border-amber-500/50'
                  )}
                >
                  <AlertDescription className="text-xs">
                    {alert.message}
                  </AlertDescription>
                </Alert>
              ))}
              {alerts.length === 0 && (
                <div className="text-xs text-muted-foreground text-center py-4">
                  No critical alerts at this time
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom: Mini Trend + Top Branches */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Daily Trend (Last 30 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                orders: { label: "Orders", color: "hsl(var(--primary))" },
              }}
              className="h-[120px] w-full"
            >
              <AreaChart
                data={dailyChartData}
                margin={{ left: 0, right: 0, top: 10, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="fillTrend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 10 }}
                  tickFormatter={(v) => new Date(v).toLocaleDateString('en', { day: '2-digit' })}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  type="monotone"
                  dataKey="orders"
                  stroke="hsl(var(--primary))"
                  fill="url(#fillTrend)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">🏆 Top Performing Branches</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {topBranches.map((branch, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "w-5 h-5 rounded-full flex items-center justify-center text-xs font-medium",
                      i === 0 ? "bg-amber-500 text-amber-950" :
                      i === 1 ? "bg-gray-300 text-gray-700" :
                      i === 2 ? "bg-amber-700 text-amber-100" :
                      "bg-muted text-muted-foreground"
                    )}>
                      {i + 1}
                    </span>
                    <span className="font-medium">{branch.name}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <span>{branch.orders} orders</span>
                    <span className="text-muted-foreground">{branch.revenue}</span>
                    <Badge variant="outline" className="text-xs">
                      {branch.conversion}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
            <Button
              variant="link"
              size="sm"
              className="w-full mt-2 text-xs"
              onClick={() => navigate('/conversion')}
            >
              View All Branches →
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ExecDashboard;
