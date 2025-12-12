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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Clock, User } from 'lucide-react';

export function EscalationModal({ open, onClose, lead, onEscalate }) {
  const [priority, setPriority] = useState('high');
  const [assignTo, setAssignTo] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    onEscalate?.({
      leadId: lead?.id,
      priority,
      assignTo,
      notes,
      escalatedAt: new Date().toISOString()
    });

    setIsSubmitting(false);
    onClose();
  };

  const managers = [
    { id: 'manager-1', name: 'Ahmed Al Maktoum', role: 'Sales Manager' },
    { id: 'manager-2', name: 'Sara Hassan', role: 'CEC Team Lead' },
    { id: 'manager-3', name: 'Mohammed Khan', role: 'Branch Manager' },
  ];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            Escalate Lead
          </DialogTitle>
          <DialogDescription>
            Escalate this lead to a manager for immediate attention.
          </DialogDescription>
        </DialogHeader>

        {lead && (
          <div className="bg-muted/50 rounded-lg p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-medium">{lead.name}</span>
              <Badge variant={lead.slaStatus === 'red' ? 'destructive' : 'secondary'}>
                {lead.ageDisplay} old
              </Badge>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {lead.status}
              </span>
              <span className="flex items-center gap-1">
                <User className="w-3 h-3" />
                {lead.assignedTo}
              </span>
            </div>
          </div>
        )}

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Escalation Priority</Label>
            <Select value={priority} onValueChange={setPriority}>
              <SelectTrigger>
                <SelectValue placeholder="Select priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="critical">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500"></span>
                    Critical - Immediate Action
                  </span>
                </SelectItem>
                <SelectItem value="high">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                    High - Within 1 Hour
                  </span>
                </SelectItem>
                <SelectItem value="medium">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                    Medium - Within 4 Hours
                  </span>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Assign To</Label>
            <Select value={assignTo} onValueChange={setAssignTo}>
              <SelectTrigger>
                <SelectValue placeholder="Select manager" />
              </SelectTrigger>
              <SelectContent>
                {managers.map(manager => (
                  <SelectItem key={manager.id} value={manager.id}>
                    {manager.name} - {manager.role}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Escalation Notes</Label>
            <Textarea
              placeholder="Describe why this lead needs escalation..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting || !assignTo}
            className="bg-amber-500 hover:bg-amber-600"
          >
            {isSubmitting ? 'Escalating...' : 'Escalate Lead'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default EscalationModal;
