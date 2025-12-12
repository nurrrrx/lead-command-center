import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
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
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, Cell, Pie, PieChart } from 'recharts';
import { useCECQualification } from '@/hooks/useCECQualification';
import { formatNumber, formatPercent, formatDuration } from '@/data/utils/formatters';
import { navigateToSimulator } from '@/utils/navigation';

const CECQualification = () => {
  const navigate = useNavigate();
  const {
    kpiCards,
    agentMetrics,
    needsAttention,
    lossReasonsData,
    contactTimeDistribution,
    improvementOpportunity,
    metrics,
    rates,
    targets
  } = useCECQualification();

  // Calculate potential improvement
  const potentialHotLeads = improvementOpportunity.potentialHotLeads;
  const potentialRevenue = potentialHotLeads * 125000 * 0.35; // avg deal * conversion

  // No response analysis
  const noResponseData = lossReasonsData.find(r => r.name === 'No Response');
  const noResponsePct = noResponseData?.percentage || 0;

  return (
    <div className="space-y-4">
      {/* AI Insight Banner */}
      <Card className="bg-gradient-to-r from-indigo-600 to-purple-600 border-0">
        <CardContent className="pt-4 pb-4 text-white">
          <div className="flex items-center gap-3">
            <div className="text-xl">🤖</div>
            <div className="flex-1">
              <div className="text-sm font-medium">AI Insight: Your biggest opportunity is reducing No Response rate</div>
              <div className="text-xs opacity-80 mt-1">
                If you reduce No Response from {formatPercent(noResponsePct)} to 45%, you could generate ~{formatNumber(potentialHotLeads)} additional hot leads per month worth ~AED {formatNumber(potentialRevenue / 1000000)}M in potential revenue.
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-xs bg-white/20 hover:bg-white/30 text-white"
              onClick={() => navigateToSimulator(navigate, { preset: 'improve-contact' })}
            >
              See How →
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Overview Metrics Strip */}
      <div className="grid grid-cols-5 gap-3">
        {kpiCards.map((m, i) => (
          <Card key={i}>
            <CardContent className="pt-4 pb-3 text-center">
              <div className="text-xs text-muted-foreground uppercase tracking-wide">{m.title}</div>
              <div className={cn(
                "text-2xl font-bold mt-1",
                m.status === 'green' ? 'text-emerald-500' :
                m.status === 'red' ? 'text-destructive' :
                m.status === 'amber' ? 'text-amber-500' : 'text-foreground'
              )}>
                {m.value}
              </div>
              {m.rate && (
                <div className="text-xs text-muted-foreground mt-1">{m.rate}</div>
              )}
              {m.target && (
                <div className="text-xs text-muted-foreground mt-1">Target: {m.target}</div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Left: Sankey-style Flow */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Lead Qualification Flow</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Simplified Sankey visualization */}
            <div className="relative space-y-2">
              {/* All Leads */}
              <div className="flex items-center">
                <div className="w-24 text-xs text-muted-foreground">All Leads</div>
                <div className="flex-1 h-10 bg-primary rounded flex items-center justify-center text-primary-foreground font-medium text-sm">
                  {formatNumber(metrics.leads)}
                </div>
              </div>

              {/* Split indicator */}
              <div className="flex items-center ml-24">
                <div className="w-full flex">
                  <div className="text-xs text-muted-foreground">↓ Contacted: {formatNumber(metrics.contacted)} ({formatPercent(rates.contactRate)})</div>
                  <div className="ml-auto text-xs text-amber-500">Not Contacted: {formatNumber(metrics.notContacted)} →</div>
                </div>
              </div>

              {/* Called breakdown */}
              <div className="flex gap-2">
                <div className="w-24 text-xs text-muted-foreground">Outcome</div>
                <div className="flex-1 flex gap-1 h-10">
                  <div
                    className="bg-emerald-500 rounded flex items-center justify-center text-white text-xs font-medium"
                    style={{width: `${rates.hotLeadRate}%`}}
                  >
                    Hot: {formatNumber(metrics.hotLeads)} ({formatPercent(rates.hotLeadRate)})
                  </div>
                  <div
                    className="bg-destructive rounded flex items-center justify-center text-white text-xs font-medium"
                    style={{width: `${100 - rates.hotLeadRate}%`}}
                  >
                    Lost: {formatNumber(metrics.contacted - metrics.hotLeads)} ({formatPercent(100 - rates.hotLeadRate)})
                  </div>
                </div>
              </div>

              {/* Loss breakdown */}
              <div className="ml-24 mt-3 p-3 bg-destructive/10 rounded border border-destructive/20">
                <div className="text-xs font-medium text-destructive mb-2">Lost Lead Breakdown:</div>
                <div className="flex gap-4">
                  <ChartContainer
                    config={{
                      value: { label: "Count", color: "hsl(var(--chart-5))" },
                    }}
                    className="h-[100px] w-[100px]"
                  >
                    <PieChart>
                      <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                      <Pie
                        data={lossReasonsData.slice(0, 4)}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={25}
                        outerRadius={45}
                        strokeWidth={2}
                      >
                        {lossReasonsData.slice(0, 4).map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={
                              index === 0 ? "hsl(var(--chart-5))" :
                              index === 1 ? "hsl(var(--chart-1))" :
                              index === 2 ? "hsl(var(--chart-3))" :
                              "hsl(var(--muted-foreground))"
                            }
                          />
                        ))}
                      </Pie>
                    </PieChart>
                  </ChartContainer>
                  <div className="flex-1 space-y-1">
                    {lossReasonsData.slice(0, 4).map((r, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs">
                        <div className={cn(
                          "w-2 h-2 rounded-full",
                          i === 0 ? 'bg-chart-5' :
                          i === 1 ? 'bg-chart-1' :
                          i === 2 ? 'bg-chart-3' : 'bg-muted-foreground'
                        )}
                        style={{
                          backgroundColor: i === 0 ? "hsl(var(--chart-5))" :
                            i === 1 ? "hsl(var(--chart-1))" :
                            i === 2 ? "hsl(var(--chart-3))" :
                            "hsl(var(--muted-foreground))"
                        }}
                        ></div>
                        <span className="text-muted-foreground">{r.name}</span>
                        <span className="ml-auto font-medium">{formatNumber(r.value)} ({formatPercent(r.percentage)})</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Key Insight */}
            <Alert className="mt-4 bg-amber-500/10 border-amber-500/50">
              <AlertTitle className="text-sm text-amber-500">💡 Insight</AlertTitle>
              <AlertDescription className="text-xs">
                {noResponsePct > 50
                  ? `${formatPercent(noResponsePct)} of lost leads are "No Response" — this is your biggest single opportunity. These are real people who showed interest but couldn't be reached.`
                  : `Focus on improving contact rate from ${formatPercent(rates.contactRate)} to ${formatPercent(targets.contactRate)} to maximize lead progression.`
                }
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        {/* Right: Speed to Contact Analysis */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">⚡ Contact Time Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground mb-3">Leads contacted faster convert significantly better:</div>

            <ChartContainer
              config={{
                contacts: { label: "Contacts", color: "hsl(var(--primary))" },
              }}
              className="h-[180px] w-full"
            >
              <BarChart
                data={contactTimeDistribution}
                margin={{ left: 20, right: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="contacts" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>

            {/* Impact callout */}
            <Card className="mt-4 bg-emerald-500/10 border-emerald-500/30">
              <CardContent className="pt-3 pb-3">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">📈</div>
                  <div>
                    <div className="text-lg font-bold text-emerald-500">4x</div>
                    <div className="text-xs text-emerald-400">Leads contacted within 1 hour convert 4x better than those contacted after 24 hours</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Response Time Stats */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              <Card>
                <CardContent className="pt-2 pb-2 text-center">
                  <div className="text-lg font-bold">{formatDuration(metrics.avgResponseTime)}</div>
                  <div className="text-xs text-muted-foreground">Avg Response</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-2 pb-2 text-center">
                  <div className="text-lg font-bold">{formatDuration(targets.responseTime)}</div>
                  <div className="text-xs text-muted-foreground">Target</div>
                </CardContent>
              </Card>
              <Card className={cn(
                "border",
                metrics.avgResponseTime <= targets.responseTime ? "border-emerald-500/50" : "border-destructive/50"
              )}>
                <CardContent className="pt-2 pb-2 text-center">
                  <div className={cn(
                    "text-lg font-bold",
                    metrics.avgResponseTime <= targets.responseTime ? "text-emerald-500" : "text-destructive"
                  )}>
                    {metrics.avgResponseTime <= targets.responseTime ? '✓' : `+${formatDuration(metrics.avgResponseTime - targets.responseTime)}`}
                  </div>
                  <div className="text-xs text-muted-foreground">vs Target</div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Agent Performance Section */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <CardTitle className="text-sm">👤 Agent Performance</CardTitle>
            <div className="flex gap-2">
              <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/30">● Top Performer</Badge>
              <Badge variant="outline" className="bg-amber-500/10 text-amber-500 border-amber-500/30">● Average</Badge>
              <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/30">● Needs Coaching</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Agent</TableHead>
                <TableHead className="text-center">Leads Assigned</TableHead>
                <TableHead className="text-center">Contact Rate</TableHead>
                <TableHead className="text-center">Hot Lead Rate</TableHead>
                <TableHead className="text-center">Avg Response Time</TableHead>
                <TableHead className="text-center">Performance</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {agentMetrics.slice(0, 10).map((a, i) => (
                <TableRow key={a.id}>
                  <TableCell className="font-medium">{a.name}</TableCell>
                  <TableCell className="text-center">{formatNumber(a.totalLeads)}</TableCell>
                  <TableCell className="text-center">
                    <span className={cn(
                      "font-medium",
                      a.contactRateStatus === 'green' ? 'text-emerald-500' :
                      a.contactRateStatus === 'amber' ? 'text-amber-500' : 'text-destructive'
                    )}>
                      {formatPercent(a.contactRate)}
                    </span>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className={cn(
                      "font-medium",
                      a.hotLeadRateStatus === 'green' ? 'text-emerald-500' :
                      a.hotLeadRateStatus === 'amber' ? 'text-amber-500' : 'text-destructive'
                    )}>
                      {formatPercent(a.hotLeadRate)}
                    </span>
                  </TableCell>
                  <TableCell className="text-center">{formatDuration(a.avgResponseTime)}</TableCell>
                  <TableCell className="text-center">
                    <Badge
                      variant="outline"
                      className={cn(
                        a.contactRateStatus === 'green' && a.hotLeadRateStatus === 'green'
                          ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30'
                          : a.contactRateStatus === 'red' || a.hotLeadRateStatus === 'red'
                            ? 'bg-destructive/10 text-destructive border-destructive/30'
                            : 'bg-amber-500/10 text-amber-500 border-amber-500/30'
                      )}
                    >
                      {a.contactRateStatus === 'green' && a.hotLeadRateStatus === 'green'
                        ? '★ Top'
                        : a.contactRateStatus === 'red' || a.hotLeadRateStatus === 'red'
                          ? '↓ Coach'
                          : '● Mid'}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Bottom: Recommendations */}
      <Card className="bg-gradient-to-r from-primary to-primary/80 border-0">
        <CardContent className="pt-4 pb-4 text-primary-foreground">
          <div className="text-sm font-semibold mb-3">🎯 Recommended Actions</div>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white/10 rounded p-3">
              <div className="text-xs font-medium mb-1">1. Reduce Response Time</div>
              <div className="text-xs opacity-80">
                Target &lt;{formatDuration(targets.responseTime)} contact time. Currently at {formatDuration(metrics.avgResponseTime)}. Could increase hot lead rate by 15-20%.
              </div>
            </div>
            <div className="bg-white/10 rounded p-3">
              <div className="text-xs font-medium mb-1">2. Multi-Channel Contact</div>
              <div className="text-xs opacity-80">
                For leads with 2+ failed calls, trigger SMS/WhatsApp automatically. {formatPercent(noResponsePct)} are No Response.
              </div>
            </div>
            <div className="bg-white/10 rounded p-3">
              <div className="text-xs font-medium mb-1">3. Agent Coaching</div>
              <div className="text-xs opacity-80">
                {needsAttention.length > 0
                  ? `Focus on ${needsAttention.slice(0, 2).map(a => a.name).join(' and ')} — significant gap between top and bottom performers.`
                  : 'Team is performing well. Focus on maintaining consistency.'
                }
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CECQualification;
