import { useState } from "react";
import { Link, useParams } from "react-router";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import {
  ArrowLeft,
  Search,
  GripVertical,
  Trash2,
  Plus,
  ChevronDown,
  ChevronRight,
  Upload,
  Play,
  Save,
  Send,
} from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { ScrollArea } from "../ui/scroll-area";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { VideoUploadModal } from "./VideoUploadModal";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible";

const ItemType = {
  EXERCISE: "exercise",
};

interface Exercise {
  id: string;
  name: string;
  category: string;
  thumbnail?: string;
  sets?: number;
  reps?: number;
  frequency?: string;
  formParameters?: {
    kneeFlexionMin?: number;
    kneeFlexionMax?: number;
    kneeTolerance?: number;
    hipDepthMin?: number;
    hipDepthMax?: number;
    hipTolerance?: number;
  };
}

const exerciseLibrary: Exercise[] = [
  { id: "lib1", name: "Bodyweight Squat", category: "Lower Body" },
  { id: "lib2", name: "Forward Lunge", category: "Lower Body" },
  { id: "lib3", name: "Lateral Lunge", category: "Lower Body" },
  { id: "lib4", name: "Leg Press", category: "Lower Body" },
  { id: "lib5", name: "Glute Bridge", category: "Lower Body" },
  { id: "lib6", name: "Calf Raises", category: "Lower Body" },
  { id: "lib7", name: "Push-ups", category: "Upper Body" },
  { id: "lib8", name: "Shoulder Press", category: "Upper Body" },
  { id: "lib9", name: "Bicep Curls", category: "Upper Body" },
  { id: "lib10", name: "Plank", category: "Core" },
  { id: "lib11", name: "Bird Dog", category: "Core" },
  { id: "lib12", name: "Russian Twist", category: "Core" },
  { id: "lib13", name: "Single Leg Balance", category: "Balance & Stability" },
  { id: "lib14", name: "Tandem Walk", category: "Balance & Stability" },
];

const initialProgram: Exercise[] = [
  {
    id: "prog1",
    name: "Bodyweight Squat",
    category: "Lower Body",
    sets: 3,
    reps: 12,
    frequency: "2x daily",
    formParameters: {
      kneeFlexionMin: 80,
      kneeFlexionMax: 100,
      kneeTolerance: 10,
      hipDepthMin: 90,
      hipDepthMax: 110,
      hipTolerance: 5,
    },
  },
  {
    id: "prog2",
    name: "Forward Lunge",
    category: "Lower Body",
    sets: 3,
    reps: 10,
    frequency: "2x daily",
    formParameters: {
      kneeFlexionMin: 85,
      kneeFlexionMax: 95,
      kneeTolerance: 8,
    },
  },
  {
    id: "prog3",
    name: "Single Leg Balance",
    category: "Balance & Stability",
    sets: 2,
    reps: 15,
    frequency: "Daily",
  },
];

interface DraggableExerciseProps {
  exercise: Exercise;
  index?: number;
  onRemove?: (id: string) => void;
  onUpdate?: (id: string, updates: Partial<Exercise>) => void;
  isInProgram?: boolean;
}

function DraggableExercise({
  exercise,
  index,
  onRemove,
  onUpdate,
  isInProgram = false,
}: DraggableExerciseProps) {
  const [{ isDragging }, drag] = useDrag({
    type: ItemType.EXERCISE,
    item: { exercise, index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [expanded, setExpanded] = useState(false);
  const [formExpanded, setFormExpanded] = useState(false);

  if (!isInProgram) {
    // Library exercise card
    return (
      <div
        ref={drag}
        className={`p-3 border-2 border-dashed border-gray-300 rounded-lg cursor-move hover:border-[#0066CC] hover:bg-blue-50 transition-all ${
          isDragging ? "opacity-50" : "opacity-100"
        }`}
      >
        <div className="flex items-center gap-2">
          <GripVertical className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="font-medium text-sm text-gray-900 truncate">{exercise.name}</div>
            <div className="text-xs text-gray-600">{exercise.category}</div>
          </div>
        </div>
      </div>
    );
  }

  // Program exercise card
  return (
    <Card
      ref={drag}
      className={`p-4 transition-all ${
        isDragging ? "opacity-50 rotate-2" : "opacity-100"
      } cursor-move`}
    >
      <div className="flex items-start gap-3">
        <div className="cursor-move mt-1">
          <GripVertical className="w-5 h-5 text-gray-400" />
        </div>

        <div className="flex-1 space-y-3">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">
                {(index ?? 0) + 1}. {exercise.name}
              </h3>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onRemove?.(exercise.id)}
            >
              <Trash2 className="w-4 h-4 text-[#FF3B30]" />
            </Button>
          </div>

          {/* Parameters */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <Label className="text-xs text-gray-600">Sets</Label>
              <Input
                type="number"
                value={exercise.sets || 3}
                onChange={(e) =>
                  onUpdate?.(exercise.id, { sets: parseInt(e.target.value) })
                }
                className="mt-1 h-8"
              />
            </div>
            <div>
              <Label className="text-xs text-gray-600">Reps</Label>
              <Input
                type="number"
                value={exercise.reps || 10}
                onChange={(e) =>
                  onUpdate?.(exercise.id, { reps: parseInt(e.target.value) })
                }
                className="mt-1 h-8"
              />
            </div>
            <div>
              <Label className="text-xs text-gray-600">Frequency</Label>
              <select
                value={exercise.frequency || "Daily"}
                onChange={(e) =>
                  onUpdate?.(exercise.id, { frequency: e.target.value })
                }
                className="mt-1 h-8 w-full rounded-md border border-gray-300 px-2 text-sm"
              >
                <option>Daily</option>
                <option>2x daily</option>
                <option>3x daily</option>
                <option>3x/week</option>
              </select>
            </div>
          </div>

          {/* Form Parameters - Expandable */}
          <Collapsible open={formExpanded} onOpenChange={setFormExpanded}>
            <CollapsibleTrigger className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900">
              {formExpanded ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
              Form Parameters
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-3">
              <div className="bg-gray-50 rounded-lg p-3 border border-gray-200 space-y-3">
                <div>
                  <Label className="text-xs text-gray-600 mb-2 block">
                    Knee Flexion Range
                  </Label>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <Input
                        type="number"
                        placeholder="Min"
                        value={exercise.formParameters?.kneeFlexionMin || 80}
                        className="h-8 text-xs"
                      />
                      <div className="text-xs text-gray-500 mt-0.5">Min (°)</div>
                    </div>
                    <div>
                      <Input
                        type="number"
                        placeholder="Max"
                        value={exercise.formParameters?.kneeFlexionMax || 100}
                        className="h-8 text-xs"
                      />
                      <div className="text-xs text-gray-500 mt-0.5">Max (°)</div>
                    </div>
                    <div>
                      <Input
                        type="number"
                        placeholder="±"
                        value={exercise.formParameters?.kneeTolerance || 10}
                        className="h-8 text-xs"
                      />
                      <div className="text-xs text-gray-500 mt-0.5">Tolerance (±°)</div>
                    </div>
                  </div>
                </div>

                <div>
                  <Label className="text-xs text-gray-600 mb-2 block">Hip Depth</Label>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <Input
                        type="number"
                        placeholder="Min"
                        value={exercise.formParameters?.hipDepthMin || 90}
                        className="h-8 text-xs"
                      />
                      <div className="text-xs text-gray-500 mt-0.5">Min (°)</div>
                    </div>
                    <div>
                      <Input
                        type="number"
                        placeholder="Max"
                        value={exercise.formParameters?.hipDepthMax || 110}
                        className="h-8 text-xs"
                      />
                      <div className="text-xs text-gray-500 mt-0.5">Max (°)</div>
                    </div>
                    <div>
                      <Input
                        type="number"
                        placeholder="±"
                        value={exercise.formParameters?.hipTolerance || 5}
                        className="h-8 text-xs"
                      />
                      <div className="text-xs text-gray-500 mt-0.5">Tolerance (±°)</div>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-gray-500 mt-2">
                  AI will track these parameters and flag when values fall outside tolerance
                </p>
              </div>
            </CollapsibleContent>
          </Collapsible>

          {/* Demo Video */}
          <div className="flex items-center gap-3">
            <div className="relative w-32 h-20 bg-gray-200 rounded overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=120&fit=crop"
                alt="Demo video"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <div className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center">
                  <Play className="w-4 h-4 text-[#0066CC] ml-0.5" />
                </div>
              </div>
            </div>
            <Button variant="outline" size="sm">
              Replace Video
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

interface DropZoneProps {
  onDrop: (exercise: Exercise) => void;
  children: React.ReactNode;
}

function DropZone({ onDrop, children }: DropZoneProps) {
  const [{ isOver }, drop] = useDrop({
    accept: ItemType.EXERCISE,
    drop: (item: { exercise: Exercise }) => {
      onDrop(item.exercise);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  return (
    <div
      ref={drop}
      className={`transition-colors ${
        isOver ? "bg-blue-50 border-2 border-dashed border-[#0066CC]" : ""
      }`}
    >
      {children}
    </div>
  );
}

export function ProgramCustomization() {
  const { id } = useParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [program, setProgram] = useState<Exercise[]>(initialProgram);
  const [programName, setProgramName] = useState(`Custom ACL Rehab - ${id || "P_45829"}`);
  const [duration, setDuration] = useState("6 weeks");
  const [notes, setNotes] = useState(
    "Custom modifications for patient's left knee limitation"
  );
  const [showVideoUpload, setShowVideoUpload] = useState(false);

  const handleDrop = (exercise: Exercise) => {
    const newExercise: Exercise = {
      ...exercise,
      id: `prog${Date.now()}`,
      sets: 3,
      reps: 10,
      frequency: "Daily",
    };
    setProgram([...program, newExercise]);
  };

  const handleRemove = (id: string) => {
    setProgram(program.filter((ex) => ex.id !== id));
  };

  const handleUpdate = (id: string, updates: Partial<Exercise>) => {
    setProgram(program.map((ex) => (ex.id === id ? { ...ex, ...updates } : ex)));
  };

  const filteredLibrary = exerciseLibrary.filter((ex) =>
    ex.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categorizedExercises = {
    "Lower Body": filteredLibrary.filter((ex) => ex.category === "Lower Body"),
    "Upper Body": filteredLibrary.filter((ex) => ex.category === "Upper Body"),
    Core: filteredLibrary.filter((ex) => ex.category === "Core"),
    "Balance & Stability": filteredLibrary.filter(
      (ex) => ex.category === "Balance & Stability"
    ),
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="p-6 max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Link to="/clinician/programs">
            <Button variant="ghost" size="sm" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Programs
            </Button>
          </Link>

          <h1 className="text-3xl font-bold text-gray-900 mb-1">
            Customize Program for Patient {id || "P_45829"}
          </h1>
          <p className="text-gray-600">
            Drag exercises from the library to build a customized program
          </p>
        </div>

        {/* Three Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Column: Exercise Library (25%) */}
          <div className="lg:col-span-1">
            <Card className="p-4">
              <h2 className="font-semibold text-gray-900 mb-4">Exercise Library</h2>

              <Tabs defaultValue="template">
                <TabsList className="w-full mb-4">
                  <TabsTrigger value="template" className="flex-1 text-xs">
                    Template Exercises
                  </TabsTrigger>
                  <TabsTrigger value="uploads" className="flex-1 text-xs">
                    My Uploads
                  </TabsTrigger>
                </TabsList>

                {/* Template Exercises Tab */}
                <TabsContent value="template" className="mt-0">
                  <div className="relative mb-3">
                    <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                    <Input
                      placeholder="Search..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-7 h-8 text-sm"
                    />
                  </div>

                  <ScrollArea className="h-[700px]">
                    <Accordion type="multiple" className="space-y-2">
                      {Object.entries(categorizedExercises).map(([category, exercises]) => (
                        <AccordionItem key={category} value={category} className="border rounded-lg px-3">
                          <AccordionTrigger className="text-sm font-medium py-2 hover:no-underline">
                            {category}
                            <span className="ml-2 text-xs text-gray-500">
                              ({exercises.length})
                            </span>
                          </AccordionTrigger>
                          <AccordionContent className="space-y-2 pb-2">
                            {exercises.map((exercise) => (
                              <DraggableExercise key={exercise.id} exercise={exercise} />
                            ))}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </ScrollArea>
                </TabsContent>

                {/* My Uploads Tab */}
                <TabsContent value="uploads" className="mt-0">
                  <Button
                    className="w-full mb-3"
                    variant="outline"
                    size="sm"
                    onClick={() => setShowVideoUpload(true)}
                  >
                    <Upload className="w-3 h-3 mr-2" />
                    Upload New Video
                  </Button>
                  <div className="text-center py-8 text-sm text-gray-500">
                    No custom uploads yet
                  </div>
                </TabsContent>
              </Tabs>
            </Card>
          </div>

          {/* Center Column: Program Builder (50%) */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <h2 className="font-semibold text-gray-900 mb-4">Active Program Builder</h2>

              <DropZone onDrop={handleDrop}>
                {program.length === 0 ? (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
                    <div className="text-gray-400 mb-2">
                      <GripVertical className="w-8 h-8 mx-auto mb-2" />
                    </div>
                    <p className="text-gray-600 font-medium">
                      Drag exercises here to build program
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      Exercises can be reordered by dragging
                    </p>
                  </div>
                ) : (
                  <ScrollArea className="h-[700px]">
                    <div className="space-y-3 pr-4">
                      {program.map((exercise, index) => (
                        <DraggableExercise
                          key={exercise.id}
                          exercise={exercise}
                          index={index}
                          onRemove={handleRemove}
                          onUpdate={handleUpdate}
                          isInProgram
                        />
                      ))}

                      {/* Add Exercise Placeholder */}
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center text-sm text-gray-500 hover:border-[#0066CC] hover:bg-blue-50 transition-colors cursor-pointer">
                        <Plus className="w-5 h-5 mx-auto mb-1" />
                        Drag more exercises here
                      </div>
                    </div>
                  </ScrollArea>
                )}
              </DropZone>

              {/* Bottom Actions */}
              <div className="mt-6 flex gap-3">
                <Button className="flex-1 bg-gray-600 hover:bg-gray-700">
                  <Save className="w-4 h-4 mr-2" />
                  Save Program
                </Button>
                <Button className="flex-1 bg-[#0066CC] hover:bg-[#0052A3]">
                  <Send className="w-4 h-4 mr-2" />
                  Assign to Patient
                </Button>
              </div>
            </Card>
          </div>

          {/* Right Column: Program Settings (25%) */}
          <div className="lg:col-span-1">
            <Card className="p-4">
              <h2 className="font-semibold text-gray-900 mb-4">Program Settings</h2>

              <div className="space-y-4">
                <div>
                  <Label className="text-sm text-gray-700">Program Name</Label>
                  <Input
                    value={programName}
                    onChange={(e) => setProgramName(e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label className="text-sm text-gray-700">Duration</Label>
                  <select
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="mt-1 w-full h-9 rounded-md border border-gray-300 px-3 text-sm"
                  >
                    <option>2 weeks</option>
                    <option>4 weeks</option>
                    <option>6 weeks</option>
                    <option>8 weeks</option>
                    <option>12 weeks</option>
                  </select>
                </div>

                <div>
                  <Label className="text-sm text-gray-700">Start Date</Label>
                  <Input type="date" className="mt-1" />
                </div>

                <div>
                  <Label className="text-sm text-gray-700">Notes</Label>
                  <Textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-1 min-h-[100px]"
                    placeholder="Add custom notes or modifications..."
                  />
                </div>

                {/* Preview Card */}
                <div className="border-t pt-4 mt-4">
                  <Label className="text-sm text-gray-700 mb-2 block">
                    Patient Preview
                  </Label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-xs space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Program:</span>
                      <span className="font-medium text-gray-900 text-right">
                        {programName.substring(0, 20)}...
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Exercises:</span>
                      <span className="font-medium text-gray-900">{program.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium text-gray-900">{duration}</span>
                    </div>
                    <p className="text-gray-500 italic pt-2 border-t">
                      This is what patient will see in their app
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Video Upload Modal */}
        {showVideoUpload && (
          <VideoUploadModal onClose={() => setShowVideoUpload(false)} />
        )}

        {/* Annotation */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
          <p className="font-semibold text-[#0066CC] mb-1">
            FR13: Program Customization (Drag & Drop)
          </p>
          <p className="text-gray-700 mb-2">
            Three-column layout: Left (25%) shows exercise library with categorized accordion and
            draggable cards; Center (50%) displays active program builder with drag-and-drop zone,
            reorderable exercises with expandable form parameters (knee flexion/hip depth ranges with
            tolerance settings), and demo video previews; Right (25%) contains program settings
            (name, duration, start date, notes) and patient preview card.
          </p>
          <div className="text-xs text-gray-600 space-y-1 mt-2">
            <p>→ Drag exercises from left library to center builder</p>
            <p>→ Click chevrons to expand/collapse form parameters</p>
            <p>→ Drag handle (⋮⋮) allows reordering exercises in program</p>
            <p>→ "Replace Video" shows options for library or upload</p>
          </div>
        </div>
      </div>
    </DndProvider>
  );
}
