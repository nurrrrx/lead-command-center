import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  Target,
  TrendingUp,
  Users,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Download
} from 'lucide-react';

export function ActionPlanModal({ open, onClose, scenario, baseline, projected, actions = [] }) {
  const impact = {
    orders: (projected?.orders || 0) - (baseline?.orders || 0),
    revenue: (projected?.revenue || 0) - (baseline?.revenue || 0)
  };

  const handleExport = () => {
    // Generate action plan text
    const planText = `
ACTION PLAN - Generated ${new Date().toLocaleString()}
================================================

SCENARIO SUMMARY
----------------
Projected Additional Orders: ${impact.orders > 0 ? '+' : ''}${impact.orders}
Projected Additional Revenue: AED ${impact.revenue.toLocaleString()}

RECOMMENDED ACTIONS
-------------------
${actions.map((action, i) => `
${i + 1}. ${action.area}
   Action: ${action.action}
   Expected Impact: ${action.expectedImpact}
   Effort: ${action.effort}
   Timeline: ${action.timeline}
`).join('\n')}

KEY ASSUMPTIONS
---------------
- Current lead volume maintained
- Team capacity available for improvements
- Budget allocated for recommended initiatives

NEXT STEPS
----------
1. Review and approve action items
2. Assign owners for each initiative
3. Set up weekly progress tracking
4. Schedule 30-day review meeting
    `.trim();

    // Download as text file
    const blob = new Blob([planText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `action-plan-${new Date().toISOString().split('T')[0]}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 1: return 'bg-red-500';
      case 2: return 'bg-amber-500';
      case 3: return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getEffortBadge = (effort) => {
    switch (effort) {
      case 'Low': return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400';
      case 'Medium': return 'bg-amber-500/10 text-amber-600 dark:text-amber-400';
      case 'High': return 'bg-red-500/10 text-red-600 dark:text-red-400';
      default: return 'bg-gray-500/10 text-gray-600';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Generated Action Plan
          </DialogTitle>
          <DialogDescription>
            Recommended actions to achieve your scenario targets
          </DialogDescription>
        </DialogHeader>

        {/* Impact Summary */}
        <div className="grid grid-cols-2 gap-4 py-4">
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="pt-4 text-center">
              <TrendingUp className="w-8 h-8 mx-auto text-primary mb-2" />
              <div className="text-2xl font-bold text-primary">
                {impact.orders > 0 ? '+' : ''}{impact.orders}
              </div>
              <div className="text-sm text-muted-foreground">Additional Orders</div>
            </CardContent>
          </Card>
          <Card className="bg-emerald-500/5 border-emerald-500/20">
            <CardContent className="pt-4 text-center">
              <TrendingUp className="w-8 h-8 mx-auto text-emerald-500 mb-2" />
              <div className="text-2xl font-bold text-emerald-500">
                AED {(impact.revenue / 1000000).toFixed(1)}M
              </div>
              <div className="text-sm text-muted-foreground">Additional Revenue</div>
            </CardContent>
          </Card>
        </div>

        <Separator />

        {/* Action Items */}
        <div className="py-4 space-y-4">
          <h3 className="font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Recommended Actions ({actions.length})
          </h3>

          {actions.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <AlertCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No significant changes from baseline.</p>
              <p className="text-sm">Adjust scenario parameters to generate action items.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {actions.map((action, index) => (
                <Card key={index} className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="flex items-stretch">
                      {/* Priority indicator */}
                      <div className={`w-1 ${getPriorityColor(action.priority)}`} />

                      <div className="flex-1 p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="outline" className="text-xs">
                                {action.area}
                              </Badge>
                              <Badge className={getEffortBadge(action.effort)}>
                                {action.effort} Effort
                              </Badge>
                            </div>
                            <p className="font-medium">{action.action}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 mt-3 text-sm">
                          <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                            <TrendingUp className="w-3 h-3" />
                            <span>{action.expectedImpact}</span>
                          </div>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            <span>{action.timeline}</span>
                          </div>
                          {action.owner && (
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <Users className="w-3 h-3" />
                              <span>{action.owner}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center px-4 bg-muted/30">
                        <ArrowRight className="w-4 h-4 text-muted-foreground" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        <Separator />

        {/* Next Steps */}
        <div className="py-4">
          <h3 className="font-semibold mb-3">Next Steps</h3>
          <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
            <li>Review and prioritize action items with stakeholders</li>
            <li>Assign owners and set deadlines for each initiative</li>
            <li>Set up weekly progress tracking meetings</li>
            <li>Schedule 30-day review to assess impact</li>
          </ol>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button onClick={handleExport} className="gap-2">
            <Download className="w-4 h-4" />
            Export Plan
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default ActionPlanModal;
