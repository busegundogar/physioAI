import { Link } from "react-router";
import { ArrowLeft, Play, AlertCircle } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";

const sessions = [
  {
    date: "March 16, 2026",
    time: "9:30 AM",
    repsCompleted: "12/12",
    formScore: 93,
    painLevel: 0,
    hasVideo: true,
  },
  {
    date: "March 14, 2026",
    time: "10:15 AM",
    repsCompleted: "12/12",
    formScore: 91,
    painLevel: 2,
    hasVideo: true,
  },
  {
    date: "March 12, 2026",
    time: "9:45 AM",
    repsCompleted: "10/12",
    formScore: 86,
    painLevel: 3,
    hasVideo: false,
  },
  {
    date: "March 10, 2026",
    time: "10:00 AM",
    repsCompleted: "12/12",
    formScore: 89,
    painLevel: 1,
    hasVideo: true,
  },
  {
    date: "March 8, 2026",
    time: "9:20 AM",
    repsCompleted: "12/12",
    formScore: 88,
    painLevel: 0,
    hasVideo: true,
  },
];

export function ExerciseHistory() {
  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-4">
          <Link to="/patient/progress">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="font-semibold text-lg">Exercise History</h1>
            <p className="text-sm text-gray-600">Bodyweight Squat</p>
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-blue-50 rounded-lg p-3 text-center">
            <div className="text-xl font-bold text-[#0066CC]">5</div>
            <div className="text-xs text-gray-600">Sessions</div>
          </div>
          <div className="bg-green-50 rounded-lg p-3 text-center">
            <div className="text-xl font-bold text-[#00CC66]">89.4%</div>
            <div className="text-xs text-gray-600">Avg Form</div>
          </div>
          <div className="bg-orange-50 rounded-lg p-3 text-center">
            <div className="text-xl font-bold text-orange-600">1.2</div>
            <div className="text-xs text-gray-600">Avg Pain</div>
          </div>
        </div>
      </div>
      
      {/* Session List */}
      <div className="p-4 space-y-3">
        {sessions.map((session, idx) => (
          <Card key={idx} className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="font-semibold text-gray-900">{session.date}</div>
                <div className="text-sm text-gray-600">{session.time}</div>
              </div>
              {session.hasVideo && (
                <Button variant="outline" size="sm">
                  <Play className="w-3 h-3 mr-1" />
                  Replay
                </Button>
              )}
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              <div>
                <div className="text-xs text-gray-600 mb-1">Reps</div>
                <div className="font-semibold text-gray-900">{session.repsCompleted}</div>
              </div>
              
              <div>
                <div className="text-xs text-gray-600 mb-1">Form Score</div>
                <div className="flex items-center gap-1">
                  <span className={`font-semibold ${
                    session.formScore >= 90 ? 'text-[#00CC66]' : 
                    session.formScore >= 80 ? 'text-yellow-600' : 
                    'text-[#FF3B30]'
                  }`}>
                    {session.formScore}%
                  </span>
                  {session.formScore < 80 && (
                    <AlertCircle className="w-3 h-3 text-[#FF3B30]" />
                  )}
                </div>
              </div>
              
              <div>
                <div className="text-xs text-gray-600 mb-1">Pain Level</div>
                <div className="flex items-center gap-1">
                  <span className={`font-semibold ${
                    session.painLevel === 0 ? 'text-[#00CC66]' : 
                    session.painLevel <= 3 ? 'text-yellow-600' : 
                    'text-[#FF3B30]'
                  }`}>
                    {session.painLevel}/10
                  </span>
                  {session.painLevel > 5 && (
                    <AlertCircle className="w-3 h-3 text-[#FF3B30]" />
                  )}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
      
      {/* Annotation */}
      <div className="px-4 pb-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs">
          <p className="font-semibold text-[#0066CC] mb-1">FR6: Exercise History</p>
          <p className="text-gray-700">Per-exercise history showing date/time, reps completed, form score, pain level, and option to replay form videos</p>
        </div>
      </div>
    </div>
  );
}
