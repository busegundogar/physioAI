import { useState } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, Search, Plus, GripVertical, Trash2, Save } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { ScrollArea } from "../ui/scroll-area";

const exerciseLibrary = [
  { id: 1, name: "Bodyweight Squat", category: "Lower Body" },
  { id: 2, name: "Forward Lunge", category: "Lower Body" },
  { id: 3, name: "Single Leg Balance", category: "Balance" },
  { id: 4, name: "Glute Bridge", category: "Lower Body" },
  { id: 5, name: "Calf Raises", category: "Lower Body" },
  { id: 6, name: "Wall Sits", category: "Lower Body" },
  { id: 7, name: "Leg Raises", category: "Core" },
  { id: 8, name: "Hip Flexor Stretch", category: "Flexibility" },
];

const initialProgram = [
  {
    id: "ex1",
    name: "Bodyweight Squat",
    sets: 3,
    reps: 12,
    frequency: "Daily",
    parameters: {
      kneeFlexion: "80-100°",
      tolerance: "±10°",
    }
  },
  {
    id: "ex2",
    name: "Forward Lunge",
    sets: 3,
    reps: 10,
    frequency: "Daily",
    parameters: {
      kneeFlexion: "90°",
      tolerance: "±8°",
    }
  },
  {
    id: "ex3",
    name: "Single Leg Balance",
    sets: 2,
    reps: 15,
    frequency: "3x/week",
    parameters: {
      holdTime: "30 sec",
      tolerance: "±5 sec",
    }
  },
];

export function ProgramEditor() {
  const { id } = useParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [program, setProgram] = useState(initialProgram);
  const [selectedExercise, setSelectedExercise] = useState<string | null>(null);
  
  const filteredLibrary = exerciseLibrary.filter(ex => 
    ex.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ex.category.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const handleAddExercise = (exercise: typeof exerciseLibrary[0]) => {
    setProgram([
      ...program,
      {
        id: `ex${Date.now()}`,
        name: exercise.name,
        sets: 3,
        reps: 10,
        frequency: "Daily",
        parameters: {
          kneeFlexion: "90°",
          tolerance: "±10°",
        }
      }
    ]);
  };
  
  const handleRemoveExercise = (id: string) => {
    setProgram(program.filter(ex => ex.id !== id));
  };
  
  const handleUpdateExercise = (id: string, field: string, value: any) => {
    setProgram(program.map(ex => 
      ex.id === id ? { ...ex, [field]: value } : ex
    ));
  };
  
  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <Link to={`/clinician/patient/${id}`}>
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Patient
          </Button>
        </Link>
        
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">Edit Exercise Program</h1>
            <p className="text-gray-600">Patient: {id}</p>
            <p className="text-sm text-gray-500 mt-1">Post-knee surgery rehabilitation</p>
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline">Cancel</Button>
            <Button className="bg-[#0066CC] hover:bg-[#0052A3]">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Exercise Library Sidebar */}
        <Card className="p-6 lg:col-span-1">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Exercise Library</h2>
          
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search exercises..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          
          <ScrollArea className="h-[600px]">
            <div className="space-y-2 pr-4">
              {filteredLibrary.map((exercise) => (
                <div
                  key={exercise.id}
                  className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                  onClick={() => handleAddExercise(exercise)}
                >
                  <div className="font-medium text-gray-900">{exercise.name}</div>
                  <div className="text-xs text-gray-600 mt-1">{exercise.category}</div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="mt-2 w-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddExercise(exercise);
                    }}
                  >
                    <Plus className="w-3 h-3 mr-1" />
                    Add to Program
                  </Button>
                </div>
              ))}
            </div>
          </ScrollArea>
        </Card>
        
        {/* Current Program */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Current Program</h2>
            
            {program.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <p className="mb-2">No exercises in program</p>
                <p className="text-sm">Add exercises from the library on the left</p>
              </div>
            ) : (
              <div className="space-y-4">
                {program.map((exercise, idx) => (
                  <Card 
                    key={exercise.id} 
                    className={`p-4 cursor-pointer transition-all ${
                      selectedExercise === exercise.id 
                        ? 'ring-2 ring-[#0066CC] bg-blue-50' 
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setSelectedExercise(exercise.id)}
                  >
                    <div className="flex items-start gap-3">
                      <div className="cursor-move mt-1">
                        <GripVertical className="w-5 h-5 text-gray-400" />
                      </div>
                      
                      <div className="flex-1 space-y-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="font-semibold text-gray-900 mb-1">
                              {idx + 1}. {exercise.name}
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveExercise(exercise.id);
                            }}
                          >
                            <Trash2 className="w-4 h-4 text-[#FF3B30]" />
                          </Button>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <Label className="text-xs text-gray-600">Sets</Label>
                            <Input
                              type="number"
                              value={exercise.sets}
                              onChange={(e) => handleUpdateExercise(exercise.id, 'sets', parseInt(e.target.value))}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label className="text-xs text-gray-600">Reps</Label>
                            <Input
                              type="number"
                              value={exercise.reps}
                              onChange={(e) => handleUpdateExercise(exercise.id, 'reps', parseInt(e.target.value))}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label className="text-xs text-gray-600">Frequency</Label>
                            <Input
                              value={exercise.frequency}
                              onChange={(e) => handleUpdateExercise(exercise.id, 'frequency', e.target.value)}
                              className="mt-1"
                            />
                          </div>
                        </div>
                        
                        <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                          <div className="text-xs font-semibold text-gray-700 mb-2">
                            Form Parameters
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <Label className="text-xs text-gray-600">Primary Parameter</Label>
                              <Input
                                value={exercise.parameters.kneeFlexion}
                                className="mt-1 text-sm"
                                placeholder="e.g., Knee flexion: 80-100°"
                              />
                            </div>
                            <div>
                              <Label className="text-xs text-gray-600">Tolerance</Label>
                              <Input
                                value={exercise.parameters.tolerance}
                                className="mt-1 text-sm"
                                placeholder="e.g., ±10°"
                              />
                            </div>
                          </div>
                          <p className="text-xs text-gray-500 mt-2">
                            AI will track these parameters and provide feedback when values fall outside tolerance
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </Card>
          
          {/* Action Buttons */}
          <div className="mt-6 flex gap-3">
            <Button className="flex-1 bg-[#0066CC] hover:bg-[#0052A3] h-12">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
            <Button 
              variant="outline" 
              className="flex-1 h-12"
              onClick={() => setProgram(initialProgram)}
            >
              Reset to Previous
            </Button>
          </div>
          
          {/* Annotation */}
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
            <p className="font-semibold text-[#0066CC] mb-1">FR9: Exercise Program Editor</p>
            <p className="text-gray-700">Left sidebar with searchable exercise library, center area showing current program with drag-and-drop capability, editable fields for sets/reps/frequency, and form parameters with tolerance settings (e.g., "Knee flexion: 80-100° ±10° tolerance")</p>
          </div>
        </div>
      </div>
    </div>
  );
}
