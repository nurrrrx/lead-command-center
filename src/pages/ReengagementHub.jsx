import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { TrendingUp, Users, Target, DollarSign, Clock } from 'lucide-react';
import { useReengagementHub } from '@/hooks';
import { formatNumber, formatPercent, formatCurrency } from '@/data/utils/formatters';
import { useFilters } from '@/context/FilterContext';
import { CampaignModal } from '@/components/modals/CampaignModal';

const ReengagementHub = () => {
  const [selectedCohort, setSelectedCohort] = useState(null);
  const [campaignModalOpen, setCampaignModalOpen] = useState(false);
  const { filters } = useFilters();
  const {
    cohorts,
    reengagementChannels,
    lossReasonTargeting,
    campaignTemplates,
    summary,
    metrics,
    rates
  } = useReengagementHub();

  const currency = filters.country === 'ksa' ? 'ksa' : 'uae';

  // Calculate totals from cohorts
  const totalPool = summary.totalPool;
  const totalResurrected = summary.estimatedRecoverable;
  const resurrectionRate = Math.round((totalResurrected / totalPool) * 100);
  const estimatedOrders = Math.round(totalResurrected * 0.48); // 48% conversion from resurrected

  // Key metrics
  const keyMetrics = [
    {
      label: 'Cold Lead Pool',
      value: formatNumber(totalPool),
      sub: 'Available for nurture',
      status: 'neutral',
      icon: Users
    },
    {
      label: 'High Priority',
      value: formatNumber(summary.highPriority),
      sub: `${formatPercent((summary.highPriority / totalPool) * 100)} of pool`,
      status: 'info',
      icon: Target
    },
    {
      label: 'Est. Recoverable',
      value: formatNumber(totalResurrected),
      sub: `${resurrectionRate}% recovery rate`,
      status: 'good',
      icon: TrendingUp
    },
    {
      label: 'Potential Orders',
      value: formatNumber(estimatedOrders),
      sub: `${formatPercent(48)} of recovered`,
      status: 'good',
      icon: Target
    },
    {
      label: 'Revenue Potential',
      value: formatCurrency(summary.potentialRevenue, currency),
      sub: 'From "lost" leads',
      status: 'good',
      icon: DollarSign
    },
  ];

  return (
    <div className="space-y-4">
      {/* Key Metrics */}
      <div className="grid grid-cols-5 gap-3">
        {keyMetrics.map((m, i) => (
          <Card key={i}>
            <CardContent className="pt-4 pb-3 text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <m.icon className="w-3 h-3 text-muted-foreground" />
                <div className="text-xs text-muted-foreground">{m.label}</div>
              </div>
              <div className={cn(
                "text-2xl font-bold",
                m.status === 'good' ? 'text-emerald-500' :
                m.status === 'info' ? 'text-primary' : 'text-foreground'
              )}>
                {m.value}
              </div>
              <div className={cn(
                "text-xs",
                m.status === 'good' ? 'text-emerald-500' :
                m.status === 'info' ? 'text-primary' : 'text-muted-foreground'
              )}>
                {m.sub}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4 max-w-lg">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="cohorts">Cohorts</TabsTrigger>
          <TabsTrigger value="channels">Channels</TabsTrigger>
          <TabsTrigger value="quality">Quality</TabsTrigger>
        </TabsList>

        {/* Main Content */}
        <div className="grid grid-cols-3 gap-4 mt-4">
          {/* Left: Main Content */}
          <div className="col-span-2">
            {/* Overview Tab */}
            <TabsContent value="overview" className="mt-0">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Recovery Funnel</CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Sankey-style flow */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-32 text-xs text-muted-foreground text-right">Cold Lead Pool</div>
                      <div className="flex-1 h-10 bg-muted-foreground/50 rounded flex items-center px-3 text-white font-medium">
                        {formatNumber(totalPool)}
                      </div>
                    </div>

                    <div className="ml-32 text-xs text-muted-foreground">Outreach attempted: {formatNumber(Math.round(totalPool * 0.7))} ({formatPercent(70)})</div>

                    <div className="flex items-center gap-2">
                      <div className="w-32 text-xs text-muted-foreground text-right">Responded</div>
                      <div className="flex-1 flex gap-1 h-10">
                        <div className="bg-amber-400 rounded flex items-center px-3 text-white font-medium" style={{ width: '40%' }}>
                          {formatNumber(Math.round(totalPool * 0.7 * 0.4))} responded
                        </div>
                        <div className="bg-muted rounded flex items-center px-3 text-muted-foreground" style={{ width: '60%' }}>
                          {formatNumber(Math.round(totalPool * 0.7 * 0.6))} no response
                        </div>
                      </div>
                    </div>

                    <div className="ml-32 text-xs text-muted-foreground">Re-qualified as hot: {formatNumber(totalResurrected)}</div>

                    <div className="flex items-center gap-2">
                      <div className="w-32 text-xs text-muted-foreground text-right">Recovered</div>
                      <div className="flex-1 flex gap-1 h-10">
                        <div className="bg-emerald-500 rounded flex items-center px-3 text-white font-medium" style={{ width: '28%' }}>
                          {formatNumber(totalResurrected)} hot again
                        </div>
                        <div className="bg-amber-200 rounded flex items-center px-3 text-amber-700" style={{ width: '72%' }}>
                          Still cold / nurturing
                        </div>
                      </div>
                    </div>

                    <div className="ml-32 text-xs text-muted-foreground">Converted to orders: {formatNumber(estimatedOrders)}</div>

                    <div className="flex items-center gap-2">
                      <div className="w-32 text-xs text-muted-foreground text-right">Orders</div>
                      <div className="flex-1 h-10">
                        <div className="bg-emerald-600 rounded flex items-center px-3 text-white font-medium h-full" style={{ width: '16%' }}>
                          {formatNumber(estimatedOrders)} orders
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Insight */}
                  <Alert className="mt-4 bg-emerald-500/10 border-emerald-500/50">
                    <AlertTitle className="text-sm text-emerald-500">Recovery Value</AlertTitle>
                    <AlertDescription className="text-xs">
                      {formatNumber(estimatedOrders)} orders from recovered leads = {formatCurrency(estimatedOrders * rates.avgDealSize, currency)} potential revenue.
                      These were leads marked as "lost" — proving re-engagement ROI.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Cohorts Tab */}
            <TabsContent value="cohorts" className="mt-0">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Cohort Recovery Tracker</CardTitle>
                  <p className="text-xs text-muted-foreground">How well do leads recover based on how long they've been cold?</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {cohorts.map((c, i) => (
                      <div
                        key={i}
                        className={cn(
                          "p-3 rounded-lg border-2 cursor-pointer transition-all",
                          selectedCohort === i ? 'border-primary bg-primary/10' : 'border-border hover:border-muted-foreground/50'
                        )}
                        onClick={() => setSelectedCohort(selectedCohort === i ? null : i)}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-foreground">{c.name}</div>
                          <div className={cn(
                            "text-lg font-bold",
                            c.recoveryRate >= 15 ? 'text-emerald-500' : c.recoveryRate >= 8 ? 'text-amber-500' : 'text-destructive'
                          )}>
                            {formatPercent(c.recoveryRate)} recovery
                          </div>
                        </div>
                        <div className="grid grid-cols-5 gap-2 text-xs">
                          <div>
                            <div className="text-muted-foreground">Pool</div>
                            <div className="font-medium">{formatNumber(c.count)}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground">Priority</div>
                            <div className={cn(
                              "font-medium capitalize",
                              c.priority === 'urgent' ? 'text-destructive' :
                              c.priority === 'high' ? 'text-amber-500' : 'text-muted-foreground'
                            )}>{c.priority}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground">Potential</div>
                            <div className="font-medium text-emerald-500">{formatNumber(c.potentialRecovery)}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground">Value</div>
                            <div className="font-medium">{formatCurrency(c.potentialValue, currency)}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground">Action</div>
                            <div className="font-medium text-primary truncate" title={c.recommendedAction}>{c.recommendedAction.split(' ').slice(0, 2).join(' ')}</div>
                          </div>
                        </div>
                        {/* Progress bar */}
                        <div className="mt-2 h-2 bg-muted rounded overflow-hidden">
                          <div className="h-full bg-emerald-500" style={{ width: `${c.recoveryRate * 4}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Alert className="mt-4 bg-amber-500/10 border-amber-500/50">
                    <AlertTitle className="text-sm text-amber-500">Optimal Window</AlertTitle>
                    <AlertDescription className="text-xs">
                      Leads in 0-7 day cohort recover at {formatPercent(cohorts[0]?.recoveryRate || 25)} vs {formatPercent(cohorts[5]?.recoveryRate || 2)} for 90+ days.
                      Prioritize recent cold leads for maximum ROI.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Channels Tab */}
            <TabsContent value="channels" className="mt-0">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Channel Effectiveness</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Channel</TableHead>
                        <TableHead className="text-right">Reach Rate</TableHead>
                        <TableHead className="text-right">Conv. Rate</TableHead>
                        <TableHead className="text-right">Expected Conv.</TableHead>
                        <TableHead className="text-right">Cost</TableHead>
                        <TableHead className="text-right">ROI</TableHead>
                        <TableHead>Best For</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {reengagementChannels.map((c) => (
                        <TableRow key={c.name}>
                          <TableCell className="font-medium">{c.name}</TableCell>
                          <TableCell className="text-right">
                            <span className={cn(
                              "font-medium",
                              c.reachRate >= 70 ? 'text-emerald-500' :
                              c.reachRate >= 50 ? 'text-amber-500' : 'text-destructive'
                            )}>
                              {formatPercent(c.reachRate)}
                            </span>
                          </TableCell>
                          <TableCell className="text-right">
                            <span className={cn("font-medium", c.conversionRate >= 10 ? 'text-emerald-500' : 'text-amber-500')}>
                              {formatPercent(c.conversionRate)}
                            </span>
                          </TableCell>
                          <TableCell className="text-right font-medium text-emerald-500">{formatNumber(c.expectedConversions)}</TableCell>
                          <TableCell className="text-right">{formatCurrency(c.cost, currency)}</TableCell>
                          <TableCell className={cn(
                            "text-right font-bold",
                            c.roi > 500 ? 'text-emerald-500' : c.roi > 200 ? 'text-amber-500' : 'text-destructive'
                          )}>
                            {formatPercent(c.roi)}
                          </TableCell>
                          <TableCell className="text-xs text-muted-foreground">{c.bestFor}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>

                  <Alert className="mt-4 bg-primary/10 border-primary/50">
                    <AlertTitle className="text-sm text-primary">Channel Recommendation</AlertTitle>
                    <AlertDescription className="text-xs">
                      WhatsApp delivers best balance: {formatPercent(reengagementChannels.find(c => c.name === 'WhatsApp')?.reachRate || 82)} reach rate,
                      {formatPercent(reengagementChannels.find(c => c.name === 'WhatsApp')?.conversionRate || 12)} conversion, low cost.
                      Phone calls have highest conversion ({formatPercent(reengagementChannels.find(c => c.name === 'Phone Call')?.conversionRate || 18)}) — use for high-value leads.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Quality Tab */}
            <TabsContent value="quality" className="mt-0">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Recovered Lead Quality Check</CardTitle>
                  <p className="text-xs text-muted-foreground">Do recovered leads actually convert as well as fresh leads?</p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <Card className="bg-primary/10 border-2 border-primary/30">
                      <CardContent className="pt-4 pb-4 text-center">
                        <div className="text-xs text-primary font-medium mb-2">FRESH Hot Leads</div>
                        <div className="text-3xl font-bold text-primary">{formatPercent(rates.conversionRate)}</div>
                        <div className="text-xs text-primary/80">Opportunity to Order</div>
                        <div className="mt-2 text-xs text-muted-foreground">
                          Base: {formatNumber(metrics.opportunities)} opportunities<br />
                          Orders: {formatNumber(metrics.orders)}
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="bg-emerald-500/10 border-2 border-emerald-500/30">
                      <CardContent className="pt-4 pb-4 text-center">
                        <div className="text-xs text-emerald-500 font-medium mb-2">RECOVERED Leads</div>
                        <div className="text-3xl font-bold text-emerald-500">{formatPercent(rates.conversionRate * 0.86)}</div>
                        <div className="text-xs text-emerald-400">Opportunity to Order</div>
                        <div className="mt-2 text-xs text-muted-foreground">
                          Base: {formatNumber(totalResurrected)} recovered<br />
                          Orders: {formatNumber(estimatedOrders)}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="bg-gradient-to-r from-emerald-500 to-emerald-600 border-0 mb-4">
                    <CardContent className="pt-4 pb-4 text-white text-center">
                      <div className="text-sm">Recovered leads convert at</div>
                      <div className="text-3xl font-bold">86%</div>
                      <div className="text-sm">of fresh lead rate — excellent quality!</div>
                    </CardContent>
                  </Card>

                  <Alert className="bg-emerald-500/10 border-emerald-500/50">
                    <AlertTitle className="text-sm text-emerald-500">Quality Validated</AlertTitle>
                    <AlertDescription className="text-xs">
                      Recovered leads convert at 86% the rate of fresh leads — strong ROI justifies re-engagement investment.
                      However, quality drops for 90+ day cohorts (to 72%). Focus resources on fresher cold leads.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            </TabsContent>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {/* Timing Heat Map */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <CardTitle className="text-sm">Optimal Re-engagement Timing</CardTitle>
                </div>
                <p className="text-xs text-muted-foreground">Best days/times to reach cold leads:</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-1">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, di) => (
                    <div key={day} className="flex items-center gap-1">
                      <div className="w-8 text-xs text-muted-foreground">{day}</div>
                      <div className="flex-1 flex gap-0.5">
                        {[9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map((hour, hi) => {
                          const intensity = [
                            [20, 35, 40, 30, 25, 30, 35, 40, 45, 50, 45, 35],
                            [25, 40, 50, 35, 30, 35, 40, 50, 55, 60, 50, 40],
                            [22, 38, 48, 33, 28, 33, 38, 48, 52, 58, 48, 38],
                            [28, 45, 55, 40, 35, 40, 45, 55, 60, 65, 55, 45],
                            [15, 25, 30, 20, 15, 20, 25, 30, 35, 40, 35, 25],
                            [30, 50, 60, 50, 45, 50, 55, 60, 65, 70, 60, 50],
                            [25, 40, 50, 45, 40, 45, 50, 55, 60, 65, 55, 45],
                          ][di][hi];
                          return (
                            <div
                              key={hour}
                              className="flex-1 h-4 rounded-sm"
                              style={{
                                backgroundColor: intensity > 55 ? 'hsl(var(--chart-2))' : intensity > 40 ? 'hsl(var(--chart-4))' : intensity > 25 ? 'hsl(var(--chart-3))' : 'hsl(var(--muted))'
                              }}
                              title={`${day} ${hour}:00 - ${intensity}% response rate`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center gap-1 mt-1">
                    <div className="w-8"></div>
                    <div className="flex-1 flex justify-between text-xs text-muted-foreground">
                      <span>9am</span>
                      <span>12pm</span>
                      <span>3pm</span>
                      <span>6pm</span>
                      <span>8pm</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-3 text-xs">
                  <span className="flex items-center gap-1"><span className="w-3 h-3 bg-emerald-500 rounded"></span> Best</span>
                  <span className="flex items-center gap-1"><span className="w-3 h-3 bg-lime-500 rounded"></span> Good</span>
                  <span className="flex items-center gap-1"><span className="w-3 h-3 bg-yellow-300 rounded"></span> OK</span>
                  <span className="flex items-center gap-1"><span className="w-3 h-3 bg-muted rounded"></span> Avoid</span>
                </div>

                <div className="mt-3 text-xs text-muted-foreground bg-emerald-500/10 p-2 rounded">
                  Best: <strong>Saturday 6-8pm</strong> (70% response) and <strong>Thursday evenings</strong> (65%)
                </div>
              </CardContent>
            </Card>

            {/* Campaign Templates */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Campaign Templates</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {campaignTemplates.slice(0, 3).map((template) => (
                  <div key={template.id} className={cn(
                    "p-2 rounded border",
                    template.id === 'urgent-followup' ? 'bg-destructive/10 border-destructive/30' :
                    template.id === 'special-offer' ? 'bg-amber-500/10 border-amber-500/30' :
                    'bg-muted border-border'
                  )}>
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="text-xs font-medium">{template.name}</div>
                        <div className="text-xs text-muted-foreground">{template.targetCohort}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-bold">{formatNumber(template.estimatedReach)}</div>
                        <div className="text-xs text-muted-foreground">reach</div>
                      </div>
                    </div>
                  </div>
                ))}
                <Button
                  className="w-full mt-2"
                  onClick={() => setCampaignModalOpen(true)}
                >
                  Launch Re-engagement Campaign
                </Button>
              </CardContent>
            </Card>

            {/* Loss Reason Insights */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Loss Reason Targeting</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {lossReasonTargeting.filter(r => r.priority !== 'archive').slice(0, 4).map((reason) => (
                  <div key={reason.reason} className="flex items-center justify-between p-2 bg-accent/30 rounded">
                    <div>
                      <div className="text-xs font-medium">{reason.reason}</div>
                      <div className="text-xs text-muted-foreground">{reason.recommendedChannel}</div>
                    </div>
                    <div className={cn(
                      "text-xs font-medium capitalize px-2 py-0.5 rounded",
                      reason.priority === 'urgent' ? 'bg-destructive/20 text-destructive' :
                      reason.priority === 'high' ? 'bg-amber-500/20 text-amber-500' :
                      'bg-muted text-muted-foreground'
                    )}>
                      {reason.priority}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </Tabs>

      {/* Campaign Modal */}
      <CampaignModal
        open={campaignModalOpen}
        onOpenChange={setCampaignModalOpen}
      />
    </div>
  );
};

export default ReengagementHub;
