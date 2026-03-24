import { useState } from "react";
import { X, Upload, CheckCircle2, Play } from "lucide-react";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible";
import { ChevronDown, ChevronRight } from "lucide-react";

interface VideoUploadModalProps {
  onClose: () => void;
}

export function VideoUploadModal({ onClose }: VideoUploadModalProps) {
  const [fileName, setFileName] = useState("");
  const [exerciseName, setExerciseName] = useState("");
  const [category, setCategory] = useState("Lower Body");
  const [description, setDescription] = useState("");
  const [formParamsExpanded, setFormParamsExpanded] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      setFileName(files[0].name);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setFileName(files[0].name);
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <DialogHeader>
          <div className="flex items-start justify-between">
            <DialogTitle className="text-xl font-bold text-gray-900">
              Upload Custom Exercise Video
            </DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        {/* Content */}
        <div className="space-y-6 py-4">
          {/* File Upload Area */}
          <div>
            <Label className="text-sm text-gray-700 mb-2 block">Video File</Label>
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                isDragging
                  ? "border-[#0066CC] bg-blue-50"
                  : fileName
                  ? "border-green-500 bg-green-50"
                  : "border-gray-300 hover:border-gray-400"
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              {fileName ? (
                <div className="space-y-2">
                  <CheckCircle2 className="w-12 h-12 mx-auto text-green-600" />
                  <p className="font-medium text-gray-900">{fileName}</p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setFileName("")}
                  >
                    Remove
                  </Button>
                </div>
              ) : (
                <>
                  <Upload className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-700 font-medium mb-2">
                    Drag video file here or click to browse
                  </p>
                  <p className="text-sm text-gray-500 mb-4">
                    Supported formats: MP4, MOV (max 100MB)
                  </p>
                  <input
                    type="file"
                    accept="video/mp4,video/quicktime"
                    onChange={handleFileSelect}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload">
                    <Button variant="outline" size="sm" asChild>
                      <span className="cursor-pointer">Choose File</span>
                    </Button>
                  </label>
                </>
              )}
            </div>
          </div>

          {/* Video Thumbnail Preview (shown after upload) */}
          {fileName && (
            <div>
              <Label className="text-sm text-gray-700 mb-2 block">Preview</Label>
              <div className="relative w-full h-48 bg-gray-200 rounded-lg overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Play className="w-16 h-16 mx-auto mb-2 opacity-80" />
                    <p className="text-sm">Video Preview</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Exercise Name */}
          <div>
            <Label className="text-sm text-gray-700 mb-1 block">Exercise Name *</Label>
            <Input
              placeholder="e.g., Modified Single Leg Squat"
              value={exerciseName}
              onChange={(e) => setExerciseName(e.target.value)}
            />
          </div>

          {/* Category */}
          <div>
            <Label className="text-sm text-gray-700 mb-1 block">Category *</Label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full h-9 rounded-md border border-gray-300 px-3 text-sm"
            >
              <option>Lower Body</option>
              <option>Upper Body</option>
              <option>Core</option>
              <option>Balance & Stability</option>
              <option>Flexibility</option>
              <option>Cardio</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <Label className="text-sm text-gray-700 mb-1 block">Description</Label>
            <Textarea
              placeholder="Brief description of the exercise and any special instructions..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-[80px]"
            />
          </div>

          {/* Form Parameters (Optional) */}
          <Collapsible open={formParamsExpanded} onOpenChange={setFormParamsExpanded}>
            <CollapsibleTrigger className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900">
              {formParamsExpanded ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
              Form Parameters (Optional)
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-3">
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 space-y-4">
                <p className="text-xs text-gray-600">
                  Define custom angle parameters that the AI should track during exercise
                  performance
                </p>

                <div>
                  <Label className="text-xs text-gray-600 mb-2 block">
                    Parameter 1 (e.g., Knee Flexion)
                  </Label>
                  <div className="grid grid-cols-3 gap-2">
                    <Input placeholder="Min (°)" className="h-8 text-xs" />
                    <Input placeholder="Max (°)" className="h-8 text-xs" />
                    <Input placeholder="Tolerance (±°)" className="h-8 text-xs" />
                  </div>
                </div>

                <div>
                  <Label className="text-xs text-gray-600 mb-2 block">
                    Parameter 2 (e.g., Hip Angle)
                  </Label>
                  <div className="grid grid-cols-3 gap-2">
                    <Input placeholder="Min (°)" className="h-8 text-xs" />
                    <Input placeholder="Max (°)" className="h-8 text-xs" />
                    <Input placeholder="Tolerance (±°)" className="h-8 text-xs" />
                  </div>
                </div>

                <Button variant="outline" size="sm" className="w-full">
                  <Upload className="w-3 h-3 mr-2" />
                  Add Another Parameter
                </Button>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>

        {/* Footer Actions */}
        <div className="flex gap-3 pt-4 border-t border-gray-200">
          <Button variant="outline" className="flex-1" onClick={onClose}>
            Cancel
          </Button>
          <Button
            className="flex-1 bg-[#0066CC] hover:bg-[#0052A3]"
            disabled={!fileName || !exerciseName}
          >
            <CheckCircle2 className="w-4 h-4 mr-2" />
            Save to My Library
          </Button>
        </div>

        {/* Annotation */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs">
          <p className="font-semibold text-[#0066CC] mb-1">FR14: Video Upload Modal</p>
          <p className="text-gray-700">
            File upload modal with drag-and-drop area supporting MP4/MOV (max 100MB). After upload,
            shows thumbnail preview. Input fields: exercise name, category dropdown, description
            textarea. Expandable optional section for custom form parameters (angle tracking).
            "Save to My Library" button adds to clinician's custom uploads.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
