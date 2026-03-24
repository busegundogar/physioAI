import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

interface AddPatientModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddPatientModal({ open, onOpenChange }: AddPatientModalProps) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [program, setProgram] = useState("");
  const [startDate, setStartDate] = useState("");
  const [notes, setNotes] = useState("");

  const generatePatientId = () => {
    return `P_${Math.floor(10000 + Math.random() * 90000)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Patient invitation sent:", { email, phone, program, startDate, notes });
    onOpenChange(false);
    // Reset form
    setEmail("");
    setPhone("");
    setProgram("");
    setStartDate("");
    setNotes("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add New Patient</DialogTitle>
            <DialogDescription>
              Send an invitation to a new patient to join the PhysioAI platform.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Patient ID (auto-generated) */}
            <div>
              <Label htmlFor="patientId">Patient ID</Label>
              <Input
                id="patientId"
                value={generatePatientId()}
                readOnly
                className="bg-gray-50 mt-1"
              />
              <p className="text-xs text-gray-500 mt-1">Auto-generated</p>
            </div>

            {/* Patient Email */}
            <div>
              <Label htmlFor="email">Patient Email *</Label>
              <Input
                id="email"
                type="email"
                placeholder="patient@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-1"
              />
            </div>

            {/* Phone Number */}
            <div>
              <Label htmlFor="phone">Phone Number (Optional)</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1"
              />
            </div>

            {/* Initial Program Assignment */}
            <div>
              <Label htmlFor="program">Initial Program Assignment</Label>
              <Select value={program} onValueChange={setProgram}>
                <SelectTrigger id="program" className="mt-1">
                  <SelectValue placeholder="Select a program template" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="acl-phase1">ACL Recovery - Phase 1</SelectItem>
                  <SelectItem value="acl-phase2">ACL Recovery - Phase 2</SelectItem>
                  <SelectItem value="lower-back">Lower Back Pain Program</SelectItem>
                  <SelectItem value="hip-replacement">Hip Replacement Recovery</SelectItem>
                  <SelectItem value="shoulder">Shoulder Rehabilitation</SelectItem>
                  <SelectItem value="ankle-sprain">Ankle Sprain Recovery</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Start Date */}
            <div>
              <Label htmlFor="startDate">Start Date</Label>
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="mt-1"
              />
            </div>

            {/* Notes */}
            <div>
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Textarea
                id="notes"
                placeholder="Add any initial notes about the patient..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                className="mt-1"
              />
            </div>

            {/* Info Notice */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-xs text-gray-700">
                Patient will receive an email invitation to download the app and set up their account.
                They'll be able to start their assigned program once they complete registration.
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-[#0066CC] hover:bg-[#0052A3]"
              disabled={!email}
            >
              Send Invitation
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
