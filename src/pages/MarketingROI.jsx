import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Bar, XAxis, YAxis, CartesianGrid, Line, ComposedChart } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Target, BarChart3, Percent } from 'lucide-react';
import { useMarketingROI } from '@/hooks';
import { formatNumber, formatPercent, formatCurrency } from '@/data/utils/formatters';
import { useFilters } from '@/context/FilterContext';
import { CampaignModal } from '@/components/modals/CampaignModal';

const MarketingROI = () => {
  const [selectedChannel, setSelectedChannel] = useState(null);
  const [campaignModalOpen, setCampaignModalOpen] = useState(false);
  const { filters } = useFilters();
  const {
    channelROI,
    channelSummary,
    monthlySpendTrend,
    campaigns,
    recommendations,
    metrics,
    rates,
    trends,
    targets
  } = useMarketingROI();

  const currency = filters.country === 'ksa' ? 'ksa' : 'uae';

  // Top metrics
  const topMetrics = [
    {
      label: 'Total Spend',
      value: formatCurrency(metrics.cost, currency),
      sub: `${trends.cost.direction === 'up' ? '+' : ''}${trends.cost.trend.toFixed(1)}% vs LY`,
      status: trends.cost.direction === 'up' ? 'warning' : 'good',
      icon: DollarSign
    },
    {
      label: 'Total Leads',
      value: formatNumber(metrics.leads),
      sub: `${trends.leads.direction === 'up' ? '+' : ''}${trends.leads.trend.toFixed(1)}% vs LY`,
      status: trends.leads.direction === 'up' ? 'good' : 'bad',
      icon: Target
    },
    {
      label: 'Attributed Orders',
      value: formatNumber(metrics.orders),
      sub: `${trends.orders.direction === 'up' ? '+' : ''}${trends.orders.trend.toFixed(1)}% vs LY`,
      status: trends.orders.direction === 'up' ? 'good' : 'warning',
      icon: BarChart3
    },
    {
      label: 'Attributed Revenue',
      value: formatCurrency(metrics.revenue, currency),
      sub: `${trends.revenue.direction === 'up' ? '+' : ''}${trends.revenue.trend.toFixed(1)}% vs LY`,
      status: trends.revenue.direction === 'up' ? 'good' : 'bad',
      icon: DollarSign
    },
    {
      label: 'Avg Cost/Lead',
      value: formatCurrency(rates.cpl, currency, false),
      sub: rates.cpl <= targets.cpl ? 'Under target' : `+${formatPercent((rates.cpl - targets.cpl) / targets.cpl * 100)} vs target`,
      status: rates.cpl <= targets.cpl ? 'good' : 'bad',
      icon: Percent
    },
    {
      label: 'Blended ROI',
      value: `${(metrics.revenue / Math.max(metrics.cost, 1)).toFixed(1)}x`,
      sub: rates.roi >= targets.roi ? 'Above target' : `${formatPercent(targets.roi - rates.roi)} below target`,
      status: rates.roi >= targets.roi ? 'good' : 'warning',
      icon: TrendingUp
    },
  ];

  // Prepare spend trend data for chart
  const spendTrendData = monthlySpendTrend.slice(-6).map(m => ({
    month: new Date(m.month).toLocaleDateString('en-US', { month: 'short' }),
    spend: Math.round(m.spend / 1000),
    orders: m.orders
  }));

  return (
    <div className="space-y-4">
      {/* Top Metrics */}
      <div className="grid grid-cols-6 gap-3">
        {topMetrics.map((m, i) => (
          <Card key={i}>
            <CardContent className="pt-4 pb-3 text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <m.icon className="w-3 h-3 text-muted-foreground" />
                <div className="text-xs text-muted-foreground">{m.label}</div>
              </div>
              <div className={cn(
                "text-xl font-bold",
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

      {/* Main Content */}
      <div className="grid grid-cols-3 gap-4">
        {/* Channel Efficiency Matrix */}
        <Card className="col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Channel Performance Matrix</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Scatter Plot Area */}
            <div className="relative h-64 border-l-2 border-b-2 border-border mb-4">
              <div className="absolute -left-16 top-1/2 transform -rotate-90 text-xs text-muted-foreground">
                Lead Quality (Hot Lead %)
              </div>
              <div className="absolute bottom-0 left-1/2 transform translate-y-6 text-xs text-muted-foreground">
                Cost Efficiency (Lower CPL)
              </div>

              {/* Quadrant labels */}
              <div className="absolute top-2 right-2 text-xs text-emerald-500 font-medium">Best: Cheap + Quality</div>
              <div className="absolute top-2 left-2 text-xs text-amber-500 font-medium">Premium: Expensive + Quality</div>
              <div className="absolute bottom-8 right-2 text-xs text-primary font-medium">Volume: Cheap + Low Quality</div>
              <div className="absolute bottom-8 left-2 text-xs text-destructive font-medium">Review: Expensive + Low Quality</div>

              {/* Quadrant lines */}
              <div className="absolute top-1/2 left-0 w-full h-px bg-border"></div>
              <div className="absolute left-1/2 top-0 h-full w-px bg-border"></div>

              {/* Channel bubbles */}
              {channelROI.slice(0, 10).map((c) => {
                // Position based on CPL (inverted, lower is better = right side) and ROI (higher = top)
                const maxCPL = Math.max(...channelROI.map(ch => ch.cpl), 1);
                const x = Math.max(10, Math.min(90, 90 - (c.cpl / maxCPL) * 80));
                const y = Math.max(10, Math.min(90, Math.min(c.roi / 5, 80)));
                const size = Math.max(20, Math.min(50, Math.sqrt(c.spend / 10000) * 10));

                return (
                  <div
                    key={c.id}
                    className="absolute rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
                    style={{
                      left: `${x}%`,
                      bottom: `${y}%`,
                      width: `${size}px`,
                      height: `${size}px`,
                      backgroundColor: c.roi > targets.roi * 1.5 ? 'hsl(var(--chart-2))' :
                                      c.roi > targets.roi ? 'hsl(var(--chart-1))' :
                                      c.roi > targets.roi * 0.5 ? 'hsl(var(--chart-4))' : 'hsl(var(--chart-5))',
                      opacity: 0.8,
                      transform: 'translate(-50%, 50%)'
                    }}
                    onClick={() => setSelectedChannel(selectedChannel === c.name ? null : c.name)}
                    title={`${c.name}: ${formatPercent(c.roi)} ROI, ${formatCurrency(c.cpl, currency, false)} CPL`}
                  >
                    <span className="text-white text-xs font-bold">{c.name.charAt(0)}</span>
                  </div>
                );
              })}
            </div>

            {/* Channel Table */}
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Channel</TableHead>
                  <TableHead className="text-right">Spend</TableHead>
                  <TableHead className="text-right">Leads</TableHead>
                  <TableHead className="text-right">CPL</TableHead>
                  <TableHead className="text-right">Orders</TableHead>
                  <TableHead className="text-right">CPO</TableHead>
                  <TableHead className="text-right">ROI</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {channelROI.slice(0, 8).map((c) => (
                  <TableRow
                    key={c.id}
                    className={cn(
                      "cursor-pointer hover:bg-accent/50",
                      selectedChannel === c.name && 'bg-primary/10'
                    )}
                    onClick={() => setSelectedChannel(selectedChannel === c.name ? null : c.name)}
                  >
                    <TableCell className="font-medium">{c.name}</TableCell>
                    <TableCell className="text-right">{formatCurrency(c.spend, currency)}</TableCell>
                    <TableCell className="text-right">{formatNumber(c.leads)}</TableCell>
                    <TableCell className={cn(
                      "text-right font-medium",
                      c.cpl < rates.cpl ? 'text-emerald-500' : 'text-destructive'
                    )}>
                      {formatCurrency(c.cpl, currency, false)}
                    </TableCell>
                    <TableCell className="text-right">{formatNumber(c.orders)}</TableCell>
                    <TableCell className={cn(
                      "text-right",
                      c.cpo < rates.cpo ? 'text-emerald-500' : 'text-amber-500'
                    )}>
                      {formatCurrency(c.cpo, currency, false)}
                    </TableCell>
                    <TableCell className={cn(
                      "text-right font-bold",
                      c.roi > targets.roi * 1.5 ? 'text-emerald-500' :
                      c.roi > targets.roi * 0.75 ? 'text-amber-500' : 'text-destructive'
                    )}>
                      {formatPercent(c.roi)}
                    </TableCell>
                    <TableCell className="text-center">
                      {c.roi > targets.roi ? (
                        <span className="text-emerald-500">+</span>
                      ) : c.roi > targets.roi * 0.5 ? (
                        <span className="text-amber-500">~</span>
                      ) : (
                        <span className="text-destructive">-</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Right Column */}
        <div className="space-y-4">
          {/* AI Recommendation */}
          <Card className="bg-gradient-to-br from-purple-600 to-indigo-600 border-0">
            <CardContent className="pt-4 pb-4 text-white">
              <div className="text-sm font-semibold mb-2">AI Budget Recommendation</div>
              <div className="text-xs leading-relaxed">
                Based on efficiency analysis:
                <ul className="mt-2 space-y-1">
                  {recommendations.filter(r => r.type === 'increase').slice(0, 2).map((r, i) => (
                    <li key={i}>
                      <strong>Increase</strong> {r.channel} — {r.reason}
                    </li>
                  ))}
                  {recommendations.filter(r => r.type === 'reduce').slice(0, 2).map((r, i) => (
                    <li key={i}>
                      <strong>Reduce</strong> {r.channel} — {r.reason}
                    </li>
                  ))}
                  {recommendations.length === 0 && (
                    <li>Current allocation is well optimized</li>
                  )}
                </ul>
              </div>
              {recommendations.length > 0 && (
                <div className="mt-3 text-xs bg-white/20 rounded p-2">
                  Projected impact: +{formatNumber(Math.round(metrics.orders * 0.05))} orders/month
                </div>
              )}
            </CardContent>
          </Card>

          {/* Spend Trend */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Spend vs. Outcome Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  spend: { label: "Spend (K)", color: "hsl(var(--primary))" },
                  orders: { label: "Orders", color: "hsl(var(--chart-2))" },
                }}
                className="h-[180px] w-full"
              >
                <ComposedChart data={spendTrendData} margin={{ left: 0, right: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 10 }} tickLine={false} />
                  <YAxis yAxisId="left" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar yAxisId="left" dataKey="spend" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} opacity={0.7} />
                  <Line yAxisId="right" type="monotone" dataKey="orders" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={{ fill: "hsl(var(--chart-2))" }} />
                </ComposedChart>
              </ChartContainer>
              <div className="flex gap-4 mt-2 text-xs text-muted-foreground justify-center">
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{backgroundColor: "hsl(var(--primary))"}}></span> Spend (K)</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{backgroundColor: "hsl(var(--chart-2))"}}></span> Orders</span>
              </div>
            </CardContent>
          </Card>

          {/* Channel Summary */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Channel Category Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {Object.entries(channelSummary).filter(([, data]) => data.spend > 0).map(([category, data]) => (
                <div key={category} className="flex items-center justify-between p-2 bg-accent/30 rounded">
                  <span className="text-xs font-medium capitalize">{category}</span>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-muted-foreground">{formatCurrency(data.spend, currency)}</span>
                    <span className={cn(
                      "font-bold",
                      data.roi > targets.roi ? 'text-emerald-500' : 'text-amber-500'
                    )}>
                      {formatPercent(data.roi)} ROI
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Campaign Performance */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <CardTitle className="text-sm">Campaign Performance</CardTitle>
            <Button
              variant="outline"
              size="sm"
              className="text-xs"
              onClick={() => setCampaignModalOpen(true)}
            >
              + New Campaign
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 gap-3">
            {campaigns.map((c) => (
              <Card
                key={c.id}
                className={cn(
                  "border-2",
                  c.status === 'active' && 'border-emerald-500/50 bg-emerald-500/10',
                  c.status === 'planned' && 'border-primary/50 bg-primary/10',
                  c.status === 'completed' && 'border-border'
                )}
              >
                <CardContent className="pt-3 pb-3">
                  <div className="flex justify-between items-start mb-2">
                    <div className="text-xs font-medium text-foreground leading-tight">{c.name}</div>
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-xs",
                        c.status === 'active' && 'bg-emerald-500/20 text-emerald-500 border-emerald-500/30',
                        c.status === 'planned' && 'bg-primary/20 text-primary border-primary/30',
                        c.status === 'completed' && 'bg-muted text-muted-foreground'
                      )}
                    >
                      {c.status}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-1 text-xs">
                    <div>
                      <div className="text-muted-foreground">Budget</div>
                      <div className="font-medium">{formatCurrency(c.budget, currency)}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Leads</div>
                      <div className="font-medium">{formatNumber(c.leads)}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Orders</div>
                      <div className="font-medium">{formatNumber(c.orders)}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">ROI</div>
                      <div className={cn(
                        "font-medium",
                        c.roi && c.roi > targets.roi ? 'text-emerald-500' :
                        c.roi ? 'text-amber-500' : 'text-muted-foreground'
                      )}>
                        {c.roi ? formatPercent(c.roi) : 'TBD'}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Campaign Modal */}
      <CampaignModal
        open={campaignModalOpen}
        onOpenChange={setCampaignModalOpen}
      />
    </div>
  );
};

export default MarketingROI;
