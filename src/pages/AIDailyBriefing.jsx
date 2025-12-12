import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Send, Trash2, Loader2 } from 'lucide-react';
import { useAIDailyBriefing } from '@/hooks';
import { formatNumber, formatCurrency, formatPercent } from '@/data/utils/formatters';
import { useFilters } from '@/context/FilterContext';

const AIDailyBriefing = () => {
  const [selectedInsight, setSelectedInsight] = useState(null);
  const [questionInput, setQuestionInput] = useState('');
  const { filters } = useFilters();

  const {
    briefing,
    chatMessages,
    isLoading,
    askQuestion,
    clearChat,
    metrics,
    rates,
    targets
  } = useAIDailyBriefing();

  const currency = filters.country === 'ksa' ? 'ksa' : 'uae';

  // Generate today's date
  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  const timeStr = today.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });

  // Determine overall status
  const getOverallStatus = () => {
    const contactOk = rates.contactRate >= targets.contactRate * 0.9;
    const hotLeadOk = rates.hotLeadRate >= targets.hotLeadRate * 0.9;
    const conversionOk = rates.conversionRate >= targets.conversionRate * 0.9;

    if (contactOk && hotLeadOk && conversionOk) return 'good';
    if (!contactOk || !hotLeadOk || !conversionOk) return 'amber';
    return 'critical';
  };

  const overallStatus = getOverallStatus();

  const handleAskQuestion = async () => {
    if (!questionInput.trim()) return;
    await askQuestion(questionInput);
    setQuestionInput('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAskQuestion();
    }
  };

  return (
    <div className="space-y-4">
      {/* Header Card */}
      <Card className="bg-gradient-to-r from-indigo-600 to-purple-600 border-0">
        <CardContent className="pt-4 pb-4 text-white">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">🤖</span>
                <span className="text-xl font-bold">AI Daily Briefing</span>
              </div>
              <div className="text-sm opacity-80">{dateStr} • Generated at {timeStr}</div>
            </div>
            <div className="text-right">
              <div className={cn(
                "inline-block px-3 py-1 rounded-full text-sm font-medium",
                overallStatus === 'good' && 'bg-emerald-500',
                overallStatus === 'amber' && 'bg-amber-500',
                overallStatus === 'critical' && 'bg-destructive'
              )}>
                {overallStatus === 'good' ? '✓ On Track' :
                 overallStatus === 'amber' ? '⚡ Attention Needed' :
                 '🚨 Critical Issues'}
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-white/10 rounded-lg">
            <div className="text-lg font-medium mb-3">{briefing.executiveSummary}</div>
            <div className="grid grid-cols-5 gap-4">
              {briefing.keyMetrics.slice(0, 5).map((m) => (
                <div key={m.name} className="text-center">
                  <div className="text-2xl font-bold">{m.value}</div>
                  <div className="text-xs opacity-80">{m.name}</div>
                  <div className={cn(
                    "text-xs mt-1",
                    m.status === 'green' && 'text-emerald-300',
                    m.status === 'amber' && 'text-amber-300',
                    m.status === 'red' && 'text-red-300',
                    m.status === 'neutral' && 'opacity-70'
                  )}>
                    {m.trend > 0 ? '↑' : m.trend < 0 ? '↓' : '→'} {m.target ? `Target: ${m.target}%` : 'vs prev'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-3 gap-4">
        {/* Priority Insights & Concerns */}
        <div className="col-span-2 space-y-4">
          {/* Highlights */}
          {briefing.highlights.length > 0 && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <span className="text-emerald-500">✓</span> Highlights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {briefing.highlights.map((highlight, i) => (
                  <div
                    key={i}
                    className={cn(
                      "p-3 rounded-lg border-l-4",
                      highlight.type === 'success' && 'bg-emerald-500/10 border-emerald-500',
                      highlight.type === 'info' && 'bg-primary/10 border-primary'
                    )}
                  >
                    <div className="font-medium text-sm">{highlight.title}</div>
                    <div className="text-sm text-muted-foreground">{highlight.content}</div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Concerns */}
          {briefing.concerns.length > 0 && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <span className="text-amber-500">⚠</span> Areas of Concern
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {briefing.concerns.map((concern, i) => (
                  <Collapsible
                    key={i}
                    open={selectedInsight === `concern-${i}`}
                    onOpenChange={() => setSelectedInsight(selectedInsight === `concern-${i}` ? null : `concern-${i}`)}
                  >
                    <div className={cn(
                      "p-4 rounded-lg border-l-4 transition-all",
                      concern.type === 'critical' && 'bg-destructive/10 border-destructive',
                      concern.type === 'warning' && 'bg-amber-500/10 border-amber-500',
                      concern.type === 'info' && 'bg-primary/10 border-primary',
                      selectedInsight === `concern-${i}` && 'ring-2 ring-primary'
                    )}>
                      <CollapsibleTrigger className="w-full">
                        <div className="flex justify-between items-start">
                          <div className="text-left">
                            <div className="font-medium text-foreground">{concern.title}</div>
                            <div className="text-sm text-muted-foreground mt-1">{concern.content}</div>
                            <div className={cn(
                              "text-xs mt-2 font-medium",
                              concern.impact === 'high' && 'text-destructive',
                              concern.impact === 'medium' && 'text-amber-500',
                              concern.impact === 'low' && 'text-primary'
                            )}>
                              Impact: {concern.impact}
                            </div>
                          </div>
                          <span className="text-muted-foreground">{selectedInsight === `concern-${i}` ? '▼' : '▶'}</span>
                        </div>
                      </CollapsibleTrigger>

                      <CollapsibleContent>
                        <div className="mt-4 pt-4 border-t border-border">
                          {briefing.recommendedActions
                            .filter(a =>
                              (concern.title.includes('Contact') && a.action.includes('CEC')) ||
                              (concern.title.includes('Quality') && a.action.includes('lead')) ||
                              (concern.title.includes('Response') && a.action.includes('response')) ||
                              (concern.title.includes('Aging') && a.action.includes('engagement'))
                            )
                            .slice(0, 1)
                            .map((action, j) => (
                              <div key={j}>
                                <div className="text-sm font-medium text-foreground mb-2">Recommendation:</div>
                                <div className="text-sm text-muted-foreground mb-2">{action.action}</div>
                                <div className="text-xs text-muted-foreground mb-3">
                                  Expected outcome: {action.expectedOutcome}
                                </div>
                              </div>
                            ))
                          }
                          <Button size="sm" onClick={() => setQuestionInput(`Tell me more about ${concern.title.toLowerCase()}`)}>
                            Ask Claude →
                          </Button>
                        </div>
                      </CollapsibleContent>
                    </div>
                  </Collapsible>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Recommended Actions */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Recommended Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {briefing.recommendedActions.map((action, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                    <div className={cn(
                      "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white",
                      action.priority === 1 && 'bg-destructive',
                      action.priority === 2 && 'bg-amber-500',
                      action.priority >= 3 && 'bg-primary'
                    )}>
                      {action.priority}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">{action.action}</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Owner: {action.owner} • Expected: {action.expectedOutcome}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          {/* Ask Claude */}
          <Card className="h-[400px] flex flex-col">
            <CardHeader className="pb-2 flex-shrink-0">
              <div className="flex justify-between items-center">
                <CardTitle className="text-sm">Ask Claude</CardTitle>
                {chatMessages.length > 0 && (
                  <Button variant="ghost" size="sm" onClick={clearChat}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col min-h-0">
              {chatMessages.length > 0 ? (
                <ScrollArea className="flex-1 pr-2 mb-3">
                  <div className="space-y-3">
                    {chatMessages.map((msg, i) => (
                      <div
                        key={i}
                        className={cn(
                          "p-3 rounded-lg text-sm",
                          msg.role === 'user'
                            ? 'bg-primary text-primary-foreground ml-4'
                            : 'bg-muted mr-4'
                        )}
                      >
                        <div className="whitespace-pre-wrap">{msg.content}</div>
                      </div>
                    ))}
                    {isLoading && (
                      <div className="flex items-center gap-2 text-muted-foreground p-3">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span className="text-sm">Thinking...</span>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              ) : (
                <div className="flex-1 flex flex-col justify-center">
                  <div className="text-xs text-muted-foreground mb-3">Suggested questions:</div>
                  <div className="space-y-1">
                    {briefing.suggestedQuestions.slice(0, 6).map((q, i) => (
                      <button
                        key={i}
                        onClick={() => setQuestionInput(q)}
                        className="block w-full text-left text-xs text-primary hover:bg-primary/10 p-2 rounded transition-colors"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="relative mt-auto flex-shrink-0">
                <Input
                  type="text"
                  value={questionInput}
                  onChange={(e) => setQuestionInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Ask about your data..."
                  className="pr-10"
                  disabled={isLoading}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 text-primary h-7 w-7 p-0"
                  onClick={handleAskQuestion}
                  disabled={isLoading || !questionInput.trim()}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between items-center p-2 bg-muted rounded">
                <span className="text-sm text-muted-foreground">Total Leads</span>
                <span className="font-medium">{formatNumber(metrics.leads)}</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-muted rounded">
                <span className="text-sm text-muted-foreground">Hot Leads</span>
                <span className="font-medium">{formatNumber(metrics.hotLeads)}</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-muted rounded">
                <span className="text-sm text-muted-foreground">Orders</span>
                <span className="font-medium">{formatNumber(metrics.orders)}</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-muted rounded">
                <span className="text-sm text-muted-foreground">Revenue</span>
                <span className="font-medium">{formatCurrency(metrics.revenue, currency)}</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-muted rounded">
                <span className="text-sm text-muted-foreground">Conversion</span>
                <span className={cn(
                  "font-medium",
                  rates.conversionRate >= targets.conversionRate ? 'text-emerald-500' : 'text-amber-500'
                )}>
                  {formatPercent(rates.conversionRate)}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Tomorrow's Focus */}
          <Card className="bg-gradient-to-br from-slate-700 to-slate-800 border-0">
            <CardContent className="pt-4 pb-4 text-white">
              <div className="text-sm font-semibold mb-2">Tomorrow's Focus</div>
              <div className="text-xs opacity-80 space-y-2">
                {briefing.concerns.length > 0 && (
                  <div>• Address {briefing.concerns[0].title.toLowerCase()}</div>
                )}
                <div>• Review aged leads over 7 days</div>
                <div>• Check underperforming branches</div>
                {rates.conversionRate < targets.conversionRate && (
                  <div>• Focus on improving conversion rate</div>
                )}
                {rates.contactRate < targets.contactRate && (
                  <div>• Improve CEC contact rate</div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AIDailyBriefing;
