import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Rocket, Users, Target, Calendar, MessageSquare } from 'lucide-react';

export function CampaignModal({ open, onClose, cohort, onLaunch }) {
  const [campaignName, setCampaignName] = useState('');
  const [channel, setChannel] = useState('whatsapp');
  const [message, setMessage] = useState('');
  const [startDate, setStartDate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    onLaunch?.({
      name: campaignName,
      channel,
      message,
      startDate,
      targetCohort: cohort?.name,
      estimatedReach: cohort?.count,
      createdAt: new Date().toISOString()
    });

    setIsSubmitting(false);
    onClose();
  };

  const channels = [
    { id: 'whatsapp', name: 'WhatsApp', icon: '💬', reachRate: '82%' },
    { id: 'sms', name: 'SMS', icon: '📱', reachRate: '78%' },
    { id: 'email', name: 'Email', icon: '📧', reachRate: '35%' },
    { id: 'phone', name: 'Phone Call', icon: '📞', reachRate: '65%' },
  ];

  const messageTemplates = [
    {
      id: 'special-offer',
      name: 'Special Offer',
      template: `Hi {name}, we have an exclusive offer for you! Get special pricing on your dream {model}. Valid for limited time only. Reply YES to learn more.`
    },
    {
      id: 'test-drive',
      name: 'Test Drive Invite',
      template: `Hi {name}, would you like to experience the {model} firsthand? We'd love to arrange a test drive at your convenience. Reply to schedule.`
    },
    {
      id: 'followup',
      name: 'Follow-up',
      template: `Hi {name}, we noticed you were interested in {model}. Is there anything we can help you with? Our team is ready to assist.`
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Rocket className="w-5 h-5 text-primary" />
            Launch Re-engagement Campaign
          </DialogTitle>
          <DialogDescription>
            Create a targeted campaign to re-engage leads in this cohort.
          </DialogDescription>
        </DialogHeader>

        {cohort && (
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Target className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">{cohort.name}</div>
                    <div className="text-sm text-muted-foreground">{cohort.range} leads</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-lg font-semibold">
                    <Users className="w-4 h-4" />
                    {cohort.count?.toLocaleString()}
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {cohort.recoveryRate}% expected recovery
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Campaign Name</Label>
            <Input
              placeholder="e.g., December Re-engagement - Hot Leads"
              value={campaignName}
              onChange={(e) => setCampaignName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Channel</Label>
            <div className="grid grid-cols-4 gap-2">
              {channels.map(ch => (
                <Button
                  key={ch.id}
                  type="button"
                  variant={channel === ch.id ? 'default' : 'outline'}
                  className="flex flex-col h-auto py-3"
                  onClick={() => setChannel(ch.id)}
                >
                  <span className="text-lg mb-1">{ch.icon}</span>
                  <span className="text-xs">{ch.name}</span>
                  <span className="text-xs text-muted-foreground">{ch.reachRate}</span>
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Message Template</Label>
              <Select onValueChange={(templateId) => {
                const template = messageTemplates.find(t => t.id === templateId);
                if (template) setMessage(template.template);
              }}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Use template" />
                </SelectTrigger>
                <SelectContent>
                  {messageTemplates.map(t => (
                    <SelectItem key={t.id} value={t.id}>
                      {t.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Textarea
              placeholder="Enter your message... Use {name}, {model} for personalization."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
            />
            <p className="text-xs text-muted-foreground">
              Available variables: {'{name}'}, {'{model}'}, {'{branch}'}
            </p>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Start Date
            </Label>
            <Input
              type="datetime-local"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          {/* Projected Impact */}
          <Card className="bg-muted/50">
            <CardContent className="pt-4">
              <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Projected Impact
              </h4>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-lg font-semibold">
                    {Math.round((cohort?.count || 0) * 0.82).toLocaleString()}
                  </div>
                  <div className="text-xs text-muted-foreground">Messages Delivered</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-emerald-500">
                    {Math.round((cohort?.count || 0) * ((cohort?.recoveryRate || 10) / 100)).toLocaleString()}
                  </div>
                  <div className="text-xs text-muted-foreground">Expected Responses</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-primary">
                    {Math.round((cohort?.potentialRecovery || 0) * 0.3).toLocaleString()}
                  </div>
                  <div className="text-xs text-muted-foreground">Potential Conversions</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting || !campaignName || !message}
            className="gap-2"
          >
            {isSubmitting ? (
              'Launching...'
            ) : (
              <>
                <Rocket className="w-4 h-4" />
                Launch Campaign
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default CampaignModal;
