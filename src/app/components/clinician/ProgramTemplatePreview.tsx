import { X, Play, Calendar, Clock } from "lucide-react";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Badge } from "../ui/badge";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { ScrollArea } from "../ui/scroll-area";

interface Exercise {
  name: string;
  sets: number;
  reps: number;
  frequency: string;
  videoDuration: string;
}

const templateExercises: Exercise[] = [
  {
    name: "Bodyweight Squat",
    sets: 3,
    reps: 12,
    frequency: "2x daily",
    videoDuration: "0:45",
  },
  {
    name: "Forward Lunge",
    sets: 3,
    reps: 10,
    frequency: "2x daily",
    videoDuration: "0:38",
  },
  {
    name: "Single Leg Balance",
    sets: 2,
    reps: 15,
    frequency: "Daily",
    videoDuration: "0:52",
  },
  {
    name: "Glute Bridge",
    sets: 3,
    reps: 15,
    frequency: "2x daily",
    videoDuration: "0:40",
  },
  {
    name: "Calf Raises",
    sets: 2,
    reps: 20,
    frequency: "Daily",
    videoDuration: "0:35",
  },
  {
    name: "Wall Sits",
    sets: 3,
    reps: 12,
    frequency: "Daily",
    videoDuration: "0:55",
  },
  {
    name: "Heel Slides",
    sets: 2,
    reps: 15,
    frequency: "2x daily",
    videoDuration: "0:42",
  },
  {
    name: "Quad Sets",
    sets: 3,
    reps: 10,
    frequency: "3x daily",
    videoDuration: "0:30",
  },
];

interface ProgramTemplatePreviewProps {
  template: {
    id: number;
    name: string;
    duration: string;
    exercises: number;
    description: string;
  };
  onClose: () => void;
  onAssign: () => void;
  onCustomize: () => void;
}

export function ProgramTemplatePreview({
  template,
  onClose,
  onAssign,
  onCustomize,
}: ProgramTemplatePreviewProps) {
  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] p-0">
        {/* Header */}
        <DialogHeader className="p-6 pb-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <DialogTitle className="text-2xl font-bold text-gray-900 mb-2">
                {template.name}
              </DialogTitle>
              <p className="text-gray-600 mb-3">{template.description}</p>
              <div className="flex gap-2">
                <Badge className="bg-[#0066CC] text-white border-0">
                  <Clock className="w-3 h-3 mr-1" />
                  {template.duration}
                </Badge>
                <Badge variant="outline">{template.exercises} exercises</Badge>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        {/* Exercise List */}
        <ScrollArea className="px-6 max-h-[500px]">
          <div className="space-y-3 pb-6">
            {templateExercises.slice(0, template.exercises).map((exercise, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
              >
                {/* Thumbnail */}
                <div className="relative w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
                  <ImageWithFallback
                    src={`https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop`}
                    alt={exercise.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center">
                      <Play className="w-5 h-5 text-[#0066CC] ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-1 right-1 bg-black/70 text-white text-xs px-1.5 py-0.5 rounded">
                    {exercise.videoDuration}
                  </div>
                </div>

                {/* Exercise Details */}
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {idx + 1}. {exercise.name}
                  </h3>
                  <p className="text-sm text-gray-700 mb-1">
                    <span className="font-medium">Default parameters:</span> {exercise.sets} sets
                    × {exercise.reps} reps, {exercise.frequency}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <Play className="w-3 h-3" />
                    <span>Demo video: {exercise.videoDuration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Footer Actions */}
        <div className="p-6 pt-4 border-t border-gray-200 flex gap-3">
          <Button
            variant="outline"
            className="flex-1"
            onClick={onCustomize}
          >
            Customize & Assign
          </Button>
          <Button
            className="flex-1 bg-[#0066CC] hover:bg-[#0052A3]"
            onClick={onAssign}
          >
            Assign to Patient
          </Button>
        </div>

        {/* Annotation */}
        <div className="mx-6 mb-6 bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs">
          <p className="font-semibold text-[#0066CC] mb-1">FR11: Program Template Preview</p>
          <p className="text-gray-700">
            Modal displaying template details with scrollable exercise list. Each exercise shows
            thumbnail with play overlay, video duration, and default parameters (sets/reps/frequency).
            Bottom actions: "Customize & Assign" for editing or "Assign to Patient" for direct assignment.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
