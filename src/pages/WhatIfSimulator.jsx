import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, RotateCcw, Target, DollarSign } from 'lucide-react';
import { useWhatIfSimulator } from '@/hooks';
import { formatNumber, formatCurrency } from '@/data/utils/formatters';
import { ActionPlanModal } from '@/components/modals/ActionPlanModal';
import { useFilters } from '@/context/FilterContext';

const WhatIfSimulator = () => {
  const [actionPlanModalOpen, setActionPlanModalOpen] = useState(false);
  const { filters } = useFilters();

  const {
    scenario,
    baseline,
    projected,
    impact,
    presetScenarios,
    sliderConfigs,
    updateScenario,
    applyPreset,
    resetToBaseline,
    generateActionPlan
  } = useWhatIfSimulator();

  const currency = filters.country === 'ksa' ? 'ksa' : 'uae';
  const hasChanges = impact.orders.value !== 0 || impact.revenue.value !== 0;
  const actionPlan = generateActionPlan();

  // Group presets for display
  const positivePresets = presetScenarios.filter(p => !p.id.includes('worst'));
  const worstCasePreset = presetScenarios.find(p => p.id === 'worst-case');

  return (
    <div className="space-y-4">
      {/* Header with Reset */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-muted-foreground">
          Adjust parameters to see projected impact on orders and revenue
        </div>
        <Button variant="outline" onClick={resetToBaseline}>
          <RotateCcw className="w-4 h-4 mr-2" />
          Reset to Current
        </Button>
      </div>

      {/* Preset Scenario Cards */}
      <div className="grid grid-cols-5 gap-3">
        {positivePresets.slice(0, 5).map((preset) => (
          <Card
            key={preset.id}
            className={cn(
              "cursor-pointer hover:shadow-lg transition-all border-2 hover:border-primary/50",
              preset.id === 'target-all' && 'border-emerald-500/30',
              preset.id === 'improve-contact' && 'border-primary/30',
              preset.id === 'improve-hot-lead' && 'border-amber-500/30',
              preset.id === 'double-leads' && 'border-purple-500/30',
              preset.id === 'premium-focus' && 'border-indigo-500/30'
            )}
            onClick={() => applyPreset(preset.id)}
          >
            <CardContent className="pt-3 pb-3">
              <div className={cn(
                "text-xs font-semibold mb-1",
                preset.id === 'target-all' && 'text-emerald-500',
                preset.id === 'improve-contact' && 'text-primary',
                preset.id === 'improve-hot-lead' && 'text-amber-500',
                preset.id === 'double-leads' && 'text-purple-500',
                preset.id === 'premium-focus' && 'text-indigo-500'
              )}>
                {preset.name}
              </div>
              <div className="text-xs text-muted-foreground">{preset.description}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-2 gap-4">
        {/* Parameters */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Adjust Parameters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {sliderConfigs.map((config) => {
              const value = scenario[config.key];
              const baselineValue = baseline[config.key] || (config.key === 'leadVolume' ? 100 : 0);
              const diff = value - baselineValue;
              const isImproved = config.key === 'leadVolume'
                ? diff > 0
                : diff > 0;

              return (
                <div key={config.key}>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm text-muted-foreground">{config.label}</label>
                    <span className={cn(
                      "text-sm font-bold",
                      diff > 0 ? 'text-emerald-500' : diff < 0 ? 'text-destructive' : 'text-foreground'
                    )}>
                      {config.unit === 'AED' ? formatCurrency(value, currency, false) : `${value.toFixed(0)}${config.unit}`}
                    </span>
                  </div>
                  <Slider
                    value={[value]}
                    onValueChange={(val) => updateScenario(config.key, val[0])}
                    min={config.min}
                    max={config.max}
                    step={config.step}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>{config.unit === 'AED' ? formatCurrency(config.min, currency, false) : `${config.min}${config.unit}`}</span>
                    {config.target && (
                      <span className="text-primary">Target: {config.target}{config.unit}</span>
                    )}
                    <span>{config.unit === 'AED' ? formatCurrency(config.max, currency, false) : `${config.max}${config.unit}`}</span>
                  </div>
                  {diff !== 0 && (
                    <div className={cn(
                      "text-xs mt-1 flex items-center gap-1",
                      isImproved ? 'text-emerald-500' : 'text-destructive'
                    )}>
                      {isImproved ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {diff > 0 ? '+' : ''}{config.unit === 'AED' ? formatCurrency(diff, currency, false) : `${diff.toFixed(1)}${config.unit}`} from current
                    </div>
                  )}
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Results */}
        <div className="space-y-4">
          {/* Projected Orders */}
          <Card className={cn(
            "transition-all",
            hasChanges && impact.orders.value > 0
              ? 'bg-gradient-to-br from-emerald-500 to-emerald-600 border-0'
              : hasChanges && impact.orders.value < 0
              ? 'bg-gradient-to-br from-destructive to-destructive/80 border-0'
              : ''
          )}>
            <CardContent className="pt-6 pb-6 text-center">
              <div className={cn(
                "text-sm font-medium mb-2 flex items-center justify-center gap-2",
                hasChanges && impact.orders.value !== 0 ? 'text-white/80' : 'text-muted-foreground'
              )}>
                <Target className="w-4 h-4" />
                Projected Orders
              </div>
              <div className={cn(
                "text-5xl font-bold mb-2",
                hasChanges && impact.orders.value > 0 ? 'text-white' :
                hasChanges && impact.orders.value < 0 ? 'text-white' :
                'text-foreground'
              )}>
                {formatNumber(projected.orders)}
              </div>
              <div className={cn(
                "text-sm",
                hasChanges && impact.orders.value !== 0 ? 'text-white/80' : 'text-muted-foreground'
              )}>
                {impact.orders.value > 0 ? '+' : ''}{formatNumber(impact.orders.value)} ({impact.orders.percent >= 0 ? '+' : ''}{impact.orders.percent.toFixed(1)}%)
              </div>
            </CardContent>
          </Card>

          {/* Projected Revenue */}
          <Card className={cn(
            "transition-all",
            hasChanges && impact.revenue.value > 0
              ? 'bg-gradient-to-br from-purple-500 to-indigo-600 border-0'
              : hasChanges && impact.revenue.value < 0
              ? 'bg-gradient-to-br from-amber-600 to-amber-500 border-0'
              : ''
          )}>
            <CardContent className="pt-6 pb-6 text-center">
              <div className={cn(
                "text-sm font-medium mb-2 flex items-center justify-center gap-2",
                hasChanges && impact.revenue.value !== 0 ? 'text-white/80' : 'text-muted-foreground'
              )}>
                <DollarSign className="w-4 h-4" />
                Projected Revenue
              </div>
              <div className={cn(
                "text-4xl font-bold mb-2",
                hasChanges && impact.revenue.value !== 0 ? 'text-white' : 'text-foreground'
              )}>
                {formatCurrency(projected.revenue, currency)}
              </div>
              <div className={cn(
                "text-sm",
                hasChanges && impact.revenue.value !== 0 ? 'text-white/80' : 'text-muted-foreground'
              )}>
                {impact.revenue.value > 0 ? '+' : ''}{formatCurrency(impact.revenue.value, currency)} ({impact.revenue.percent >= 0 ? '+' : ''}{impact.revenue.percent.toFixed(1)}%)
              </div>
            </CardContent>
          </Card>

          {/* Funnel Comparison */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Funnel Comparison</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { label: 'Leads', baseline: baseline.leads, projected: projected.leads },
                { label: 'Contacted', baseline: baseline.contacted, projected: projected.contacted },
                { label: 'Hot Leads', baseline: baseline.hotLeads, projected: projected.hotLeads },
                { label: 'Test Drives', baseline: baseline.testDrives, projected: projected.testDrives },
                { label: 'Orders', baseline: baseline.orders, projected: projected.orders },
              ].map((item) => {
                const diff = item.projected - item.baseline;
                return (
                  <div key={item.label} className="flex items-center gap-2">
                    <div className="w-20 text-xs text-muted-foreground">{item.label}</div>
                    <div className="flex-1 h-4 bg-muted rounded overflow-hidden flex">
                      <div
                        className="bg-muted-foreground/50 h-full"
                        style={{ width: `${Math.min((item.baseline / Math.max(baseline.leads, 1)) * 100, 100)}%` }}
                      />
                    </div>
                    <div className="flex-1 h-4 bg-muted rounded overflow-hidden flex">
                      <div
                        className={cn(
                          "h-full",
                          diff > 0 ? 'bg-emerald-500' : diff < 0 ? 'bg-destructive' : 'bg-primary'
                        )}
                        style={{ width: `${Math.min((item.projected / Math.max(projected.leads, 1)) * 100, 100)}%` }}
                      />
                    </div>
                    <div className={cn(
                      "w-16 text-xs font-medium text-right",
                      diff > 0 ? 'text-emerald-500' : diff < 0 ? 'text-destructive' : 'text-muted-foreground'
                    )}>
                      {diff > 0 ? '+' : ''}{formatNumber(diff)}
                    </div>
                  </div>
                );
              })}
              <div className="flex justify-center gap-4 mt-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><span className="w-3 h-3 bg-muted-foreground/50 rounded"></span> Current</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 bg-emerald-500 rounded"></span> Projected</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Action Plan */}
      {hasChanges && actionPlan.length > 0 && (
        <Card className="bg-gradient-to-r from-primary to-indigo-600 border-0">
          <CardContent className="pt-4 pb-4 text-white">
            <div className="flex items-center gap-4">
              <div className="text-3xl">🎯</div>
              <div className="flex-1">
                <div className="font-semibold">Recommended Action Plan</div>
                <div className="text-sm opacity-80 mt-1">
                  {actionPlan.length} action{actionPlan.length > 1 ? 's' : ''} identified to achieve this scenario:
                  {actionPlan.slice(0, 2).map((a, i) => ` (${i + 1}) ${a.area}`).join(',')}
                  {actionPlan.length > 2 && ` and ${actionPlan.length - 2} more`}
                </div>
              </div>
              <Button
                variant="secondary"
                className="text-primary"
                onClick={() => setActionPlanModalOpen(true)}
              >
                View Full Plan
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Worst Case Scenario */}
      {worstCasePreset && (
        <div className="flex justify-end">
          <Button
            variant="ghost"
            className="text-xs text-muted-foreground hover:text-destructive"
            onClick={() => applyPreset('worst-case')}
          >
            Test Worst Case Scenario
          </Button>
        </div>
      )}

      {/* Action Plan Modal */}
      <ActionPlanModal
        open={actionPlanModalOpen}
        onOpenChange={setActionPlanModalOpen}
        actionPlan={actionPlan}
        impact={impact}
      />
    </div>
  );
};

export default WhatIfSimulator;
