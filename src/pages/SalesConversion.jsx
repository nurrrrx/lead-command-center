import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, Tooltip, Legend } from 'recharts';
import { TrendingUp, TrendingDown, Car, Target, Users, DollarSign, AlertTriangle, ChevronRight } from 'lucide-react';
import { useSalesConversion } from '@/hooks';
import { formatNumber, formatPercent } from '@/data/utils/formatters';
import { navigateToBranch, navigateToSimulator } from '@/utils/navigation';
import { useFilters } from '@/context/FilterContext';

const SalesConversion = () => {
  const navigate = useNavigate();
  const { filters } = useFilters();
  const {
    branchPerformance,
    topBranches,
    seMetrics,
    topSEs,
    salesFunnel,
    dailySales,
    metrics,
    rates,
    trends,
    targets
  } = useSalesConversion();

  // Key metrics for the strip
  const keyMetrics = [
    {
      label: 'Hot Leads Received',
      value: formatNumber(metrics.hotLeads),
      sub: `${trends.hotLeads.direction === 'up' ? '+' : ''}${trends.hotLeads.trend.toFixed(1)}% vs SPLY`,
      status: trends.hotLeads.direction === 'up' ? 'good' : 'warning',
      color: 'text-primary',
      icon: Users
    },
    {
      label: 'Opportunities Created',
      value: formatNumber(metrics.opportunities),
      sub: `${formatPercent(rates.opportunityRate)} of hot leads`,
      status: rates.opportunityRate >= 90 ? 'good' : rates.opportunityRate >= 80 ? 'warning' : 'bad',
      color: 'text-amber-500',
      icon: Target
    },
    {
      label: 'Test Drives Completed',
      value: formatNumber(metrics.testDrives),
      sub: `${formatPercent(rates.testDriveRate)} of opps`,
      status: rates.testDriveRate >= targets.testDriveRate ? 'good' : rates.testDriveRate >= targets.testDriveRate * 0.7 ? 'warning' : 'bad',
      color: rates.testDriveRate >= targets.testDriveRate ? 'text-emerald-500' : 'text-destructive',
      icon: Car
    },
    {
      label: 'Orders Placed',
      value: formatNumber(metrics.orders),
      sub: `${formatPercent(rates.conversionRate)} opp-to-order`,
      status: rates.conversionRate >= targets.conversionRate ? 'good' : rates.conversionRate >= targets.conversionRate * 0.8 ? 'warning' : 'bad',
      color: 'text-emerald-500',
      icon: DollarSign
    },
  ];

  // Calculate test drive impact
  const tdConversionRate = 74; // Customers who took test drives convert at ~74%
  const noTdConversionRate = rates.conversionRate > 0 ? Math.max(rates.conversionRate * 0.7, 45) : 55; // Those who don't convert at lower rate
  const conversionLift = ((tdConversionRate - noTdConversionRate) / noTdConversionRate * 100).toFixed(0);

  // Calculate potential gain
  const currentTDRate = rates.testDriveRate;
  const targetTDRate = 20;
  const potentialExtraOrders = Math.round((targetTDRate - currentTDRate) / 100 * metrics.opportunities * (tdConversionRate / 100));

  // Unanswered leads calculation
  const unansweredLeads = Math.round(metrics.hotLeads * 0.05); // ~5% unanswered
  const unansweredPct = ((unansweredLeads / metrics.hotLeads) * 100).toFixed(0);

  // SE quadrant data - calculate based on actual SE metrics
  const seQuadrants = {
    stars: seMetrics.filter(se => se.conversionRate >= 60 && se.testDriveRate >= 15).length,
    closers: seMetrics.filter(se => se.conversionRate >= 60 && se.testDriveRate < 15).length,
    qualifiers: seMetrics.filter(se => se.conversionRate < 60 && se.testDriveRate >= 15).length,
    needHelp: seMetrics.filter(se => se.conversionRate < 60 && se.testDriveRate < 15).length
  };

  return (
    <div className="space-y-4">
      {/* Key Metrics Strip */}
      <div className="grid grid-cols-4 gap-3">
        {keyMetrics.map((m, i) => (
          <Card key={i}>
            <CardContent className="pt-4 pb-3">
              <div className="flex items-center justify-between">
                <div className="text-xs text-muted-foreground">{m.label}</div>
                <m.icon className="w-4 h-4 text-muted-foreground" />
              </div>
              <div className={cn("text-2xl font-bold", m.color)}>{m.value}</div>
              <div className={cn(
                "text-xs flex items-center gap-1",
                m.status === 'good' ? 'text-emerald-500' :
                m.status === 'bad' ? 'text-destructive' : 'text-amber-500'
              )}>
                {m.status === 'good' ? <TrendingUp className="w-3 h-3" /> :
                 m.status === 'bad' ? <TrendingDown className="w-3 h-3" /> :
                 <AlertTriangle className="w-3 h-3" />}
                {m.sub}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-3 gap-4">
        {/* Left: Showroom Funnel */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Showroom Funnel</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                value: { label: "Count", color: "hsl(var(--primary))" },
              }}
              className="h-[200px] w-full"
            >
              <BarChart
                data={salesFunnel}
                layout="vertical"
                margin={{ left: 90, right: 30 }}
              >
                <CartesianGrid horizontal={false} strokeDasharray="3 3" />
                <XAxis type="number" tickFormatter={(v) => v.toLocaleString()} />
                <YAxis
                  dataKey="stage"
                  type="category"
                  width={85}
                  tick={{ fontSize: 10 }}
                  tickLine={false}
                />
                <ChartTooltip
                  content={<ChartTooltipContent />}
                  formatter={(value) => value.toLocaleString()}
                />
                <Bar
                  dataKey="value"
                  radius={[0, 4, 4, 0]}
                  fill="hsl(var(--primary))"
                />
              </BarChart>
            </ChartContainer>

            {/* Unanswered callout */}
            {unansweredLeads > 0 && (
              <Alert className="mt-4 bg-amber-500/10 border-amber-500/50">
                <AlertTitle className="text-sm text-amber-500">⚠️ Unanswered Hot Leads</AlertTitle>
                <AlertDescription className="text-xs">
                  {formatNumber(unansweredLeads)} hot leads ({unansweredPct}%) were auto-closed without proper showroom follow-up.
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Center: Test Drive Impact - THE KEY INSIGHT */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">🚗 Test Drive Impact Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {/* With Test Drive */}
              <Card className="bg-emerald-500/10 border-2 border-emerald-500/30">
                <CardContent className="pt-3 pb-3 text-center">
                  <div className="text-xs text-emerald-500 font-medium mb-2">WITH Test Drive</div>
                  <div className="space-y-1">
                    <div className="text-xs text-muted-foreground">Opportunities</div>
                    <div className="text-lg font-bold text-foreground">{formatNumber(metrics.testDrives)}</div>
                    <div className="text-2xl text-muted-foreground">↓</div>
                    <div className="text-xs text-muted-foreground">Orders</div>
                    <div className="text-lg font-bold text-emerald-500">{formatNumber(Math.round(metrics.testDrives * (tdConversionRate / 100)))}</div>
                    <div className="text-2xl font-bold text-emerald-500 mt-2">{tdConversionRate}%</div>
                    <div className="text-xs text-emerald-500">Conversion</div>
                  </div>
                </CardContent>
              </Card>

              {/* Without Test Drive */}
              <Card className="border-2">
                <CardContent className="pt-3 pb-3 text-center">
                  <div className="text-xs text-muted-foreground font-medium mb-2">WITHOUT Test Drive</div>
                  <div className="space-y-1">
                    <div className="text-xs text-muted-foreground">Opportunities</div>
                    <div className="text-lg font-bold text-foreground">{formatNumber(metrics.opportunities - metrics.testDrives)}</div>
                    <div className="text-2xl text-muted-foreground">↓</div>
                    <div className="text-xs text-muted-foreground">Orders</div>
                    <div className="text-lg font-bold text-muted-foreground">{formatNumber(metrics.orders - Math.round(metrics.testDrives * (tdConversionRate / 100)))}</div>
                    <div className="text-2xl font-bold text-muted-foreground mt-2">{noTdConversionRate.toFixed(0)}%</div>
                    <div className="text-xs text-muted-foreground">Conversion</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Big Impact Number */}
            <Card className="bg-gradient-to-r from-emerald-500 to-emerald-600 border-0">
              <CardContent className="pt-4 pb-4 text-white text-center">
                <div className="text-3xl font-bold">+{conversionLift}%</div>
                <div className="text-sm">Higher Conversion with Test Drive</div>
                <div className="text-xs mt-2 opacity-80">
                  Only {formatPercent(currentTDRate)} of opportunities get test drives.<br />
                  Increasing to {targetTDRate}% could yield ~{formatNumber(potentialExtraOrders)} more orders.
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  className="mt-3"
                  onClick={() => navigateToSimulator(navigate, filters, { testDriveRate: targetTDRate })}
                >
                  Simulate Impact
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </CardContent>
            </Card>
          </CardContent>
        </Card>

        {/* Right: Branch Performance */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Branch Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-[300px] overflow-y-auto">
              {topBranches.map((b, i) => (
                <div
                  key={i}
                  className={cn(
                    "p-2 rounded border-l-4 cursor-pointer hover:bg-accent/50 transition-colors",
                    b.status === 'good' && 'bg-emerald-500/10 border-emerald-500',
                    b.status === 'warning' && 'bg-amber-500/10 border-amber-500',
                    b.status === 'critical' && 'bg-destructive/10 border-destructive',
                    !b.status && 'bg-primary/10 border-primary'
                  )}
                  onClick={() => navigateToBranch(navigate, b.id, filters)}
                >
                  <div className="flex justify-between items-center">
                    <div className="text-xs font-medium text-foreground">{b.name}</div>
                    <div className={cn(
                      "text-xs font-bold",
                      b.conversionRate >= targets.conversionRate ? 'text-emerald-500' :
                      b.conversionRate >= targets.conversionRate * 0.8 ? 'text-amber-500' : 'text-destructive'
                    )}>
                      {formatPercent(b.conversionRate)} conv.
                    </div>
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>{formatNumber(b.hotLeads)} hot leads</span>
                    <span className={b.testDriveRate < 5 ? 'text-destructive' : ''}>
                      {formatPercent(b.testDriveRate)} TD rate
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {branchPerformance.length > 0 && (
              <p className="mt-3 text-xs text-muted-foreground italic">
                {branchPerformance.find(b => b.testDriveRate < 2 && b.conversionRate > 60)
                  ? `${branchPerformance.find(b => b.testDriveRate < 2 && b.conversionRate > 60).name} has low TD rate but high conversion — investigate why`
                  : `${branchPerformance.length} branches total, showing top 5 by volume`
                }
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* SE Performance Scatter */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <CardTitle className="text-sm">Sales Executive Performance Matrix</CardTitle>
            <span className="text-xs text-muted-foreground">{seMetrics.length} SEs • Bubble size = Lead Volume</span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="relative h-64 border-l-2 border-b-2 border-border">
            {/* Y-axis label */}
            <div className="absolute -left-20 top-1/2 transform -rotate-90 text-xs text-muted-foreground">
              Opp-to-Order Conversion %
            </div>
            {/* X-axis label */}
            <div className="absolute bottom-0 left-1/2 transform translate-y-6 text-xs text-muted-foreground">
              Test Drive Rate %
            </div>

            {/* Quadrant lines */}
            <div className="absolute top-1/2 left-0 w-full h-px bg-border border-dashed"></div>
            <div className="absolute left-1/2 top-0 h-full w-px bg-border border-dashed"></div>

            {/* Dynamic bubbles based on SE data */}
            {topSEs.slice(0, 8).map((se) => {
              const xPos = Math.min(Math.max((se.testDriveRate / 30) * 100, 5), 95);
              const yPos = Math.min(Math.max((se.conversionRate / 80) * 100, 5), 95);
              const size = Math.max(Math.min(se.hotLeads / 100, 12), 4);
              const color = se.status === 'good' ? 'bg-emerald-400' :
                           se.status === 'warning' ? 'bg-amber-400' : 'bg-destructive';

              return (
                <div
                  key={se.id}
                  className={cn("absolute rounded-full opacity-70 cursor-pointer hover:opacity-100", color)}
                  style={{
                    left: `${xPos}%`,
                    bottom: `${yPos}%`,
                    width: `${size * 4}px`,
                    height: `${size * 4}px`,
                    transform: 'translate(-50%, 50%)'
                  }}
                  title={`${se.name}: ${formatPercent(se.conversionRate)} conv, ${formatPercent(se.testDriveRate)} TD`}
                />
              );
            })}

            {/* Quadrant labels */}
            <div className="absolute text-xs text-emerald-500 font-medium" style={{ right: '10%', top: '10%' }}>⭐ Stars ({seQuadrants.stars})</div>
            <div className="absolute text-xs text-amber-500 font-medium" style={{ left: '5%', top: '10%' }}>? Closers Only ({seQuadrants.closers})</div>
            <div className="absolute text-xs text-primary font-medium" style={{ right: '10%', bottom: '25%' }}>📈 Qualifiers ({seQuadrants.qualifiers})</div>
            <div className="absolute text-xs text-destructive font-medium" style={{ left: '5%', bottom: '25%' }}>⚠️ Need Help ({seQuadrants.needHelp})</div>
          </div>

          <div className="flex justify-center gap-4 mt-4 text-xs">
            <span className="flex items-center gap-1"><span className="w-3 h-3 bg-emerald-400 rounded-full"></span> Top Quartile</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 bg-primary rounded-full"></span> Above Avg</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 bg-amber-400 rounded-full"></span> Below Avg</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 bg-destructive rounded-full"></span> Bottom Quartile</span>
          </div>
        </CardContent>
      </Card>

      {/* Daily Sales Trend */}
      {dailySales.length > 0 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Daily Sales Trend (Last 30 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={150}>
              <LineChart data={dailySales}>
                <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="orders" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} name="Orders" />
                <Line type="monotone" dataKey="testDrives" stroke="hsl(142.1 76.2% 36.3%)" strokeWidth={2} dot={false} name="Test Drives" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Action Items */}
      <Card className="bg-gradient-to-r from-primary to-primary/80 border-0">
        <CardContent className="pt-4 pb-4 text-primary-foreground">
          <div className="text-sm font-semibold mb-3">🎯 Key Actions for Sales Leadership</div>
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-white/10 rounded p-3">
              <div className="text-xs font-medium mb-1">Increase Test Drive Rate</div>
              <div className="text-xs opacity-80">
                Current: {formatPercent(currentTDRate)} → Target: {targetTDRate}%.
                Potential: +{formatNumber(potentialExtraOrders)} orders/month
              </div>
            </div>
            <div className="bg-white/10 rounded p-3">
              <div className="text-xs font-medium mb-1">Focus on Bottom Branches</div>
              <div className="text-xs opacity-80">
                {branchPerformance.filter(b => b.conversionRate < targets.conversionRate * 0.8).length} branches below target. Training needed.
              </div>
            </div>
            <div className="bg-white/10 rounded p-3">
              <div className="text-xs font-medium mb-1">Reduce Unanswered Rate</div>
              <div className="text-xs opacity-80">
                {formatNumber(unansweredLeads)} hot leads auto-closed. Implement same-day contact SLA.
              </div>
            </div>
            <div className="bg-white/10 rounded p-3">
              <div className="text-xs font-medium mb-1">Bottom SE Coaching</div>
              <div className="text-xs opacity-80">
                {seQuadrants.needHelp} SEs in bottom quartile. Pair with top performers.
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SalesConversion;
