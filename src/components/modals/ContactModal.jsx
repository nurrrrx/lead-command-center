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
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Phone, MessageSquare, Mail, Car, Calendar } from 'lucide-react';

export function ContactModal({ open, onClose, lead, onContact }) {
  const [contactMethod, setContactMethod] = useState('phone');
  const [outcome, setOutcome] = useState('');
  const [notes, setNotes] = useState('');
  const [scheduleFollowUp, setScheduleFollowUp] = useState(false);
  const [followUpDate, setFollowUpDate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    onContact?.({
      leadId: lead?.id,
      contactMethod,
      outcome,
      notes,
      followUp: scheduleFollowUp ? followUpDate : null,
      contactedAt: new Date().toISOString()
    });

    setIsSubmitting(false);
    onClose();
  };

  const contactMethods = [
    { id: 'phone', name: 'Phone Call', icon: Phone },
    { id: 'whatsapp', name: 'WhatsApp', icon: MessageSquare },
    { id: 'email', name: 'Email', icon: Mail },
  ];

  const outcomeOptions = [
    { id: 'interested', label: 'Interested - Schedule Test Drive', status: 'success' },
    { id: 'callback', label: 'Callback Requested', status: 'pending' },
    { id: 'not-interested', label: 'Not Interested', status: 'closed' },
    { id: 'no-answer', label: 'No Answer', status: 'retry' },
    { id: 'wrong-number', label: 'Wrong Number', status: 'invalid' },
    { id: 'researching', label: 'Still Researching', status: 'nurture' },
  ];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Phone className="w-5 h-5 text-primary" />
            Contact Lead
          </DialogTitle>
          <DialogDescription>
            Record your contact attempt with this lead.
          </DialogDescription>
        </DialogHeader>

        {lead && (
          <div className="bg-muted/50 rounded-lg p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-medium">{lead.name}</span>
              <Badge variant="outline">{lead.model}</Badge>
            </div>
            <div className="flex flex-col gap-1 text-sm">
              <a href={`tel:${lead.phone}`} className="text-primary hover:underline">
                {lead.phone}
              </a>
              <span className="text-muted-foreground">{lead.email}</span>
            </div>
          </div>
        )}

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Contact Method</Label>
            <div className="flex gap-2">
              {contactMethods.map(method => {
                const Icon = method.icon;
                return (
                  <Button
                    key={method.id}
                    type="button"
                    variant={contactMethod === method.id ? 'default' : 'outline'}
                    className="flex-1"
                    onClick={() => setContactMethod(method.id)}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {method.name}
                  </Button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Outcome</Label>
            <Select value={outcome} onValueChange={setOutcome}>
              <SelectTrigger>
                <SelectValue placeholder="Select outcome" />
              </SelectTrigger>
              <SelectContent>
                {outcomeOptions.map(opt => (
                  <SelectItem key={opt.id} value={opt.id}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {outcome === 'interested' && (
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-3">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-sm font-medium">
                <Car className="w-4 h-4" />
                Schedule Test Drive
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Use the scheduling system to book a test drive appointment.
              </p>
            </div>
          )}

          <div className="space-y-2">
            <Label>Notes</Label>
            <Textarea
              placeholder="Add any notes about the conversation..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="schedule-followup"
              checked={scheduleFollowUp}
              onChange={(e) => setScheduleFollowUp(e.target.checked)}
              className="rounded"
            />
            <Label htmlFor="schedule-followup" className="cursor-pointer">
              Schedule follow-up
            </Label>
          </div>

          {scheduleFollowUp && (
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Follow-up Date & Time
              </Label>
              <Input
                type="datetime-local"
                value={followUpDate}
                onChange={(e) => setFollowUpDate(e.target.value)}
              />
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting || !outcome}
          >
            {isSubmitting ? 'Saving...' : 'Save Contact'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default ContactModal;
