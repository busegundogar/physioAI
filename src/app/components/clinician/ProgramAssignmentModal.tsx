import { useState } from "react";
import { X, CheckCircle2, Calendar } from "lucide-react";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";

interface ProgramAssignmentModalProps {
  patientId: string;
  programName: string;
  onClose: () => void;
  onConfirm: () => void;
}

export function ProgramAssignmentModal({
  patientId,
  programName,
  onClose,
  onConfirm,
}: ProgramAssignmentModalProps) {
  const [notifyPatient, setNotifyPatient] = useState(true);

  const today = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        {/* Header */}
        <DialogHeader>
          <div className="flex items-start justify-between">
            <DialogTitle className="text-xl font-bold text-gray-900">
              Assign Program to Patient?
            </DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        {/* Summary */}
        <div className="space-y-4 py-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-3">
            <div className="flex items-start justify-between">
              <span className="text-sm text-gray-600">Patient ID:</span>
              <span className="text-sm font-semibold text-gray-900">{patientId}</span>
            </div>
            <div className="flex items-start justify-between">
              <span className="text-sm text-gray-600">Program:</span>
              <span className="text-sm font-semibold text-gray-900 text-right">
                {programName}
              </span>
            </div>
            <div className="flex items-start justify-between">
              <span className="text-sm text-gray-600">Total exercises:</span>
              <span className="text-sm font-semibold text-gray-900">7</span>
            </div>
            <div className="flex items-start justify-between">
              <span className="text-sm text-gray-600">Duration:</span>
              <span className="text-sm font-semibold text-gray-900">6 weeks</span>
            </div>
            <div className="flex items-start justify-between">
              <span className="text-sm text-gray-600">Start date:</span>
              <span className="text-sm font-semibold text-gray-900 flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {today}
              </span>
            </div>
          </div>

          {/* Notification Option */}
          <div className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg">
            <Checkbox
              id="notify"
              checked={notifyPatient}
              onCheckedChange={(checked) => setNotifyPatient(checked as boolean)}
            />
            <div className="flex-1">
              <Label
                htmlFor="notify"
                className="text-sm font-medium text-gray-900 cursor-pointer"
              >
                Notify patient via app notification
              </Label>
              <p className="text-xs text-gray-600 mt-1">
                Patient will receive an in-app notification about their new program
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-4 border-t border-gray-200">
          <Button variant="outline" className="flex-1" onClick={onClose}>
            Cancel
          </Button>
          <Button
            className="flex-1 bg-[#00CC66] hover:bg-[#00B359] text-white"
            onClick={onConfirm}
          >
            <CheckCircle2 className="w-4 h-4 mr-2" />
            Confirm & Assign
          </Button>
        </div>

        {/* Annotation */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs">
          <p className="font-semibold text-[#0066CC] mb-1">
            FR12: Program Assignment Confirmation
          </p>
          <p className="text-gray-700">
            Confirmation modal displaying assignment summary (patient ID, program name, exercises,
            duration, start date) with checkbox for app notification. Green "Confirm & Assign"
            button confirms the action.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
