import { Link } from "react-router";
import { Calendar, Play } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";

const exercises = [
  {
    id: "squat",
    name: "Bodyweight Squat",
    sets: 3,
    reps: 12,
    thumbnail: "https://images.unsplash.com/photo-1566241440091-ec10de8db2e1?w=400&h=300&fit=crop",
  },
  {
    id: "lunge",
    name: "Forward Lunge",
    sets: 3,
    reps: 10,
    thumbnail: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=400&h=300&fit=crop",
  },
  {
    id: "leg-raise",
    name: "Single Leg Raise",
    sets: 2,
    reps: 15,
    thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
  },
  {
    id: "bridge",
    name: "Glute Bridge",
    sets: 3,
    reps: 15,
    thumbnail: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=400&h=300&fit=crop",
  },
  {
    id: "calf-raise",
    name: "Calf Raises",
    sets: 3,
    reps: 20,
    thumbnail: "https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=400&h=300&fit=crop",
  },
];

export function ExerciseLibrary() {
  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  
  return (
    <div className="max-w-md mx-auto bg-white min-h-screen">
      {/* Header */}
      <div className="bg-[#0066CC] text-white p-6 pb-8">
        <div className="flex items-center gap-2 mb-2">
          <Calendar className="w-5 h-5" />
          <span className="text-sm opacity-90">{today}</span>
        </div>
        <h1 className="text-2xl font-bold">Today's Program</h1>
      </div>
      
      {/* Exercise List */}
      <div className="px-4 -mt-4 pb-6 space-y-3">
        {exercises.map((exercise) => (
          <Card key={exercise.id} className="overflow-hidden shadow-sm">
            <div className="flex gap-3 p-3">
              {/* Thumbnail */}
              <div className="w-24 h-24 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                <img 
                  src={exercise.thumbnail} 
                  alt={exercise.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Info */}
              <div className="flex-1 flex flex-col justify-between min-w-0">
                <div>
                  <h3 className="font-semibold text-gray-900 truncate">
                    {exercise.name}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {exercise.sets} sets × {exercise.reps} reps
                  </p>
                </div>
                
                <Link to={`/patient/exercise/${exercise.id}/setup`}>
                  <Button 
                    size="sm" 
                    className="bg-[#0066CC] hover:bg-[#0052A3] w-full mt-2"
                  >
                    <Play className="w-4 h-4 mr-1" />
                    Start
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </div>
      
      {/* Annotation */}
      <div className="px-4 pb-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs">
          <p className="font-semibold text-[#0066CC] mb-1">FR1: Exercise Library</p>
          <p className="text-gray-700">Patient views assigned exercises with thumbnail, name, sets/reps, and quick start button</p>
        </div>
      </div>
    </div>
  );
}
