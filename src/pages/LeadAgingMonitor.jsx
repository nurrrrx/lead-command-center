import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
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
import { AlertTriangle, Clock, Users, Phone, Download } from 'lucide-react';
import { useLeadAging } from '@/hooks';
import { formatNumber, formatPercent } from '@/data/utils/formatters';
import { EscalationModal } from '@/components/modals/EscalationModal';
import { ContactModal } from '@/components/modals/ContactModal';
import { exportLeads } from '@/utils/csv';

const LeadAgingMonitor = () => {
  const [selectedCell, setSelectedCell] = useState(null);
  const [escalationModalOpen, setEscalationModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);

  const {
    branchAging,
    agentAging,
    sampleLeads,
    agingHeatmap,
    recommendations,
    criticalLeads,
    atRiskLeads,
    openLeads
  } = useLeadAging();

  // Hours for heatmap
  const hours = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

  const getHeatColor = (leads) => {
    if (leads === 0 || !leads) return 'bg-muted';
    if (leads <= 10) return 'bg-emerald-400';
    if (leads <= 20) return 'bg-amber-300';
    if (leads <= 30) return 'bg-orange-400';
    if (leads <= 40) return 'bg-destructive/70';
    return 'bg-destructive';
  };

  // SLA bucket display
  const slaBuckets = [
    { label: '0-1 hours', count: Math.round(openLeads * 0.35), status: 'ok', color: 'bg-emerald-500' },
    { label: '1-4 hours', count: Math.round(openLeads * 0.30), status: 'ok', color: 'bg-emerald-400' },
    { label: '4-8 hours', count: Math.round(openLeads * 0.15), status: 'warning', color: 'bg-amber-400' },
    { label: '8-24 hours', count: Math.round(openLeads * 0.10), status: 'alert', color: 'bg-orange-400' },
    { label: '24-48 hours', count: Math.round(openLeads * 0.07), status: 'critical', color: 'bg-destructive/70' },
    { label: '48+ hours', count: Math.round(openLeads * 0.03), status: 'severe', color: 'bg-destructive' },
  ];

  const handleExportList = () => {
    exportLeads(sampleLeads.filter(l => l.slaStatus !== 'green'), 'aging-leads');
  };

  const handleContactLead = (lead) => {
    setSelectedLead(lead);
    setContactModalOpen(true);
  };

  return (
    <div className="space-y-4">
      {/* Alert Banner */}
      {criticalLeads > 0 && (
        <Alert variant="destructive" className="bg-destructive/10 border-destructive">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6" />
              <div>
                <AlertTitle>Immediate Attention Required</AlertTitle>
                <AlertDescription>
                  {formatNumber(criticalLeads)} leads have breached SLA, {formatNumber(atRiskLeads)} leads are at risk.
                </AlertDescription>
              </div>
            </div>
            <Button variant="destructive" onClick={() => setEscalationModalOpen(true)}>
              Escalate Now
            </Button>
          </div>
        </Alert>
      )}

      {/* SLA Buckets Summary */}
      <div className="grid grid-cols-6 gap-3">
        {slaBuckets.map((bucket, i) => (
          <Card
            key={i}
            className={cn(
              "border-2",
              bucket.status === 'ok' && 'bg-emerald-500/10 border-emerald-500/50',
              bucket.status === 'warning' && 'bg-amber-500/10 border-amber-500/50',
              bucket.status === 'alert' && 'bg-orange-500/10 border-orange-500/50',
              (bucket.status === 'critical' || bucket.status === 'breach' || bucket.status === 'severe') && 'bg-destructive/10 border-destructive/50'
            )}
          >
            <CardContent className="pt-3 pb-3 text-center">
              <div className={cn(
                "text-2xl font-bold",
                bucket.status === 'ok' && 'text-emerald-500',
                bucket.status === 'warning' && 'text-amber-500',
                bucket.status === 'alert' && 'text-orange-500',
                (bucket.status === 'critical' || bucket.status === 'breach' || bucket.status === 'severe') && 'text-destructive'
              )}>
                {formatNumber(bucket.count)}
              </div>
              <div className="text-xs text-muted-foreground mt-1">{bucket.label}</div>
              <div className={cn("mt-2 h-1 rounded", bucket.color)}></div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="hourly" className="w-full">
        <TabsList className="grid w-full grid-cols-4 max-w-lg">
          <TabsTrigger value="hourly">Hourly Heatmap</TabsTrigger>
          <TabsTrigger value="branches">By Branch</TabsTrigger>
          <TabsTrigger value="agents">By Agent</TabsTrigger>
          <TabsTrigger value="list">Lead List</TabsTrigger>
        </TabsList>

        {/* Hourly Heatmap */}
        <TabsContent value="hourly" className="mt-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Lead Volume Heatmap - Last 7 Days by Hour</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <div className="flex mb-1">
                  <div className="w-16"></div>
                  <div className="flex-1 flex">
                    {hours.map(h => (
                      <div key={h} className="flex-1 text-center text-xs text-muted-foreground pb-1">
                        {h}:00
                      </div>
                    ))}
                  </div>
                </div>
                {agingHeatmap.map((dayData) => (
                  <div key={dayData.day} className="flex items-center mb-1">
                    <div className="w-16 text-xs text-muted-foreground pr-2 text-right">{dayData.day}</div>
                    <div className="flex-1 flex gap-0.5">
                      {hours.map(hour => {
                        const hourData = dayData.hours.find(h => h.hour === hour);
                        const count = hourData?.leads || 0;
                        return (
                          <div
                            key={hour}
                            className={cn(
                              "flex-1 h-8 rounded cursor-pointer transition-all hover:scale-105 flex items-center justify-center",
                              getHeatColor(count)
                            )}
                            onClick={() => setSelectedCell({ day: dayData.day, hour, count })}
                          >
                            {count > 0 && <span className="text-xs font-medium text-white">{count}</span>}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-center gap-4 mt-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><span className="w-4 h-4 bg-muted rounded"></span> 0</span>
                <span className="flex items-center gap-1"><span className="w-4 h-4 bg-emerald-400 rounded"></span> 1-10</span>
                <span className="flex items-center gap-1"><span className="w-4 h-4 bg-amber-300 rounded"></span> 11-20</span>
                <span className="flex items-center gap-1"><span className="w-4 h-4 bg-orange-400 rounded"></span> 21-30</span>
                <span className="flex items-center gap-1"><span className="w-4 h-4 bg-destructive/70 rounded"></span> 31-40</span>
                <span className="flex items-center gap-1"><span className="w-4 h-4 bg-destructive rounded"></span> 40+</span>
              </div>

              {selectedCell && (
                <Card className="mt-4 bg-primary/10 border-primary/30">
                  <CardContent className="pt-3 pb-3">
                    <div className="text-sm font-medium text-primary">
                      {selectedCell.day} at {selectedCell.hour}:00 - {selectedCell.count} leads
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Recommendations */}
              <div className="mt-4 grid grid-cols-3 gap-4">
                {recommendations.slice(0, 3).map((rec, i) => (
                  <Card key={i} className={cn(
                    "border-l-4",
                    rec.type === 'urgent' ? 'border-l-destructive bg-destructive/10' :
                    rec.type === 'warning' ? 'border-l-amber-500 bg-amber-500/10' :
                    'border-l-emerald-500 bg-emerald-500/10'
                  )}>
                    <CardContent className="pt-3 pb-3">
                      <div className={cn(
                        "text-xs font-medium",
                        rec.type === 'urgent' ? 'text-destructive' :
                        rec.type === 'warning' ? 'text-amber-500' : 'text-emerald-500'
                      )}>{rec.title}</div>
                      <div className="text-xs text-muted-foreground mt-1">{rec.description}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* By Branch */}
        <TabsContent value="branches" className="mt-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Branch SLA Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {branchAging.slice(0, 10).map((branch) => (
                  <div key={branch.id} className={cn(
                    "p-3 rounded-lg border-2",
                    branch.status === 'red' ? 'bg-destructive/10 border-destructive/30' :
                    branch.status === 'amber' ? 'bg-amber-500/10 border-amber-500/30' :
                    'bg-emerald-500/10 border-emerald-500/30'
                  )}>
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <div className="font-medium text-foreground">{branch.name}</div>
                        <div className="text-xs text-muted-foreground">{branch.city}</div>
                      </div>
                      <Badge
                        variant="outline"
                        className={cn(
                          "text-xs",
                          branch.status === 'red' ? 'bg-destructive/20 text-destructive border-destructive/30' :
                          branch.status === 'amber' ? 'bg-amber-500/20 text-amber-500 border-amber-500/30' :
                          'bg-emerald-500/20 text-emerald-500 border-emerald-500/30'
                        )}
                      >
                        {formatPercent(branch.slaCompliance)} SLA
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-3 bg-muted rounded overflow-hidden flex">
                        <div className="bg-emerald-500 h-full" style={{ width: `${(branch.withinSLA / branch.totalOpen) * 100}%` }}></div>
                        <div className="bg-amber-500 h-full" style={{ width: `${(branch.atRisk / branch.totalOpen) * 100}%` }}></div>
                        <div className="bg-destructive h-full" style={{ width: `${(branch.breached / branch.totalOpen) * 100}%` }}></div>
                      </div>
                      <div className="text-xs text-muted-foreground w-16 text-right">{formatNumber(branch.totalOpen)} open</div>
                    </div>
                    <div className="flex justify-between mt-2 text-xs">
                      <span className="text-emerald-500">{formatNumber(branch.withinSLA)} OK</span>
                      <span className="text-amber-500">{formatNumber(branch.atRisk)} At Risk</span>
                      <span className="text-destructive">{formatNumber(branch.breached)} Breached</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* By Agent */}
        <TabsContent value="agents" className="mt-4">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-muted-foreground" />
                <CardTitle className="text-sm">Agent SLA Performance</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Agent</TableHead>
                    <TableHead className="text-right">Open Leads</TableHead>
                    <TableHead className="text-right">Within SLA</TableHead>
                    <TableHead className="text-right">Breached</TableHead>
                    <TableHead className="text-right">Avg Age</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {agentAging.slice(0, 12).map((agent) => (
                    <TableRow key={agent.id} className={cn(
                      agent.status === 'red' && 'bg-destructive/10'
                    )}>
                      <TableCell className="font-medium">{agent.name}</TableCell>
                      <TableCell className="text-right">{formatNumber(agent.totalOpen)}</TableCell>
                      <TableCell className="text-right text-emerald-500">{formatNumber(agent.withinSLA)}</TableCell>
                      <TableCell className={cn(
                        "text-right font-medium",
                        agent.breached > 0 ? 'text-destructive' : 'text-muted-foreground'
                      )}>
                        {formatNumber(agent.breached)}
                      </TableCell>
                      <TableCell className="text-right">{agent.avgAge.toFixed(1)}h</TableCell>
                      <TableCell className="text-center">
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-xs",
                            agent.status === 'red' ? 'bg-destructive/20 text-destructive border-destructive/30' :
                            agent.status === 'amber' ? 'bg-amber-500/20 text-amber-500 border-amber-500/30' :
                            'bg-emerald-500/20 text-emerald-500 border-emerald-500/30'
                          )}
                        >
                          {formatPercent(agent.slaCompliance)}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Lead List */}
        <TabsContent value="list" className="mt-4">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <CardTitle className="text-sm">Leads Past SLA - Action Required</CardTitle>
                </div>
                <Button variant="outline" size="sm" className="text-xs" onClick={handleExportList}>
                  <Download className="w-3 h-3 mr-1" />
                  Export List
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Lead</TableHead>
                    <TableHead>Source</TableHead>
                    <TableHead>Age</TableHead>
                    <TableHead>Assigned To</TableHead>
                    <TableHead>Model</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-center">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sampleLeads.filter(l => l.slaStatus !== 'green').slice(0, 15).map((lead) => (
                    <TableRow
                      key={lead.id}
                      className={cn(
                        lead.slaStatus === 'red' && 'bg-destructive/10',
                        lead.slaStatus === 'amber' && 'bg-amber-500/10'
                      )}
                    >
                      <TableCell>
                        <div className="font-medium">{lead.name}</div>
                        <div className="text-xs text-muted-foreground">{lead.phone}</div>
                      </TableCell>
                      <TableCell>{lead.source}</TableCell>
                      <TableCell className={cn(
                        "font-medium",
                        lead.slaStatus === 'red' && 'text-destructive',
                        lead.slaStatus === 'amber' && 'text-amber-500'
                      )}>
                        {lead.ageDisplay}
                      </TableCell>
                      <TableCell>{lead.assignedTo}</TableCell>
                      <TableCell>{lead.model}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-xs",
                            lead.status === 'Not Contacted' && 'bg-destructive/20 text-destructive border-destructive/30',
                            lead.status === 'Follow-up Required' && 'bg-amber-500/20 text-amber-500 border-amber-500/30'
                          )}
                        >
                          {lead.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <Button
                          size="sm"
                          className="text-xs"
                          onClick={() => handleContactLead(lead)}
                        >
                          <Phone className="w-3 h-3 mr-1" />
                          Contact
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Modals */}
      <EscalationModal
        open={escalationModalOpen}
        onOpenChange={setEscalationModalOpen}
        leads={sampleLeads.filter(l => l.slaStatus === 'red')}
      />

      <ContactModal
        open={contactModalOpen}
        onOpenChange={setContactModalOpen}
        lead={selectedLead}
      />
    </div>
  );
};

export default LeadAgingMonitor;
