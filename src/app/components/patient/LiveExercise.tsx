import { useState, useEffect } from "react";
import { Link, useParams } from "react-router";
import { Pause, X } from "lucide-react";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";

export function LiveExercise() {
  const { id } = useParams();
  const [repCount, setRepCount] = useState(5);
  const [formAccuracy, setFormAccuracy] = useState(93);
  const [feedback, setFeedback] = useState("Great depth! Straighten your back slightly");
  const [jointStatus, setJointStatus] = useState({
    leftShoulder: true,
    rightShoulder: true,
    leftElbow: false,
    rightElbow: true,
    leftHip: true,
    rightHip: true,
    leftKnee: true,
    rightKnee: false,
    leftAnkle: true,
    rightAnkle: true,
  });
  
  // Simulate rep counting
  useEffect(() => {
    if (repCount < 12) {
      const timer = setTimeout(() => {
        setRepCount(repCount + 1);
        // Vary form accuracy
        setFormAccuracy(Math.floor(88 + Math.random() * 10));
        
        // Rotate through feedback messages
        const feedbackMessages = [
          "Great depth! Straighten your back slightly",
          "Excellent form! Keep it up",
          "Knees tracking nicely over toes",
          "Good! Try to go a bit deeper",
        ];
        setFeedback(feedbackMessages[repCount % feedbackMessages.length]);
        
        // Randomly toggle some joints
        setJointStatus({
          ...jointStatus,
          leftElbow: Math.random() > 0.7,
          rightKnee: Math.random() > 0.6,
        });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [repCount]);
  
  return (
    <div className="min-h-screen bg-black flex flex-col relative">
      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 z-10 p-4 flex items-center justify-between bg-gradient-to-b from-black/50 to-transparent">
        <Link to={`/patient/exercise/${id}/setup`}>
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
            <X className="w-6 h-6" />
          </Button>
        </Link>
        
        <div className="text-white text-center">
          <div className="text-4xl font-bold">
            {repCount}<span className="text-2xl text-white/70">/12</span>
          </div>
          <div className="text-sm opacity-75">reps</div>
        </div>
        
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
          <Pause className="w-6 h-6" />
        </Button>
      </div>
      
      {/* Camera View with Skeleton Overlay */}
      <div className="flex-1 relative bg-gray-800">
        {/* Simulated camera feed */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-white/50 text-sm">Camera Feed</div>
        </div>
        
        {/* Skeleton overlay */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 600">
          {/* Head */}
          <circle cx="200" cy="80" r="25" fill="none" stroke={jointStatus.leftShoulder ? "#00CC66" : "#FF3B30"} strokeWidth="3" />
          
          {/* Torso */}
          <line x1="200" y1="105" x2="200" y2="250" stroke="white" strokeWidth="3" />
          
          {/* Shoulders */}
          <circle cx="160" cy="130" r="8" fill={jointStatus.leftShoulder ? "#00CC66" : "#FF3B30"} />
          <circle cx="240" cy="130" r="8" fill={jointStatus.rightShoulder ? "#00CC66" : "#FF3B30"} />
          <line x1="160" y1="130" x2="200" y2="130" stroke="white" strokeWidth="3" />
          <line x1="200" y1="130" x2="240" y2="130" stroke="white" strokeWidth="3" />
          
          {/* Arms */}
          <line x1="160" y1="130" x2="140" y2="200" stroke="white" strokeWidth="3" />
          <line x1="240" y1="130" x2="260" y2="200" stroke="white" strokeWidth="3" />
          <circle cx="140" cy="200" r="8" fill={jointStatus.leftElbow ? "#00CC66" : "#FF3B30"} />
          <circle cx="260" cy="200" r="8" fill={jointStatus.rightElbow ? "#00CC66" : "#FF3B30"} />
          <line x1="140" y1="200" x2="130" y2="260" stroke="white" strokeWidth="3" />
          <line x1="260" y1="200" x2="270" y2="260" stroke="white" strokeWidth="3" />
          
          {/* Hips */}
          <circle cx="180" cy="250" r="8" fill={jointStatus.leftHip ? "#00CC66" : "#FF3B30"} />
          <circle cx="220" cy="250" r="8" fill={jointStatus.rightHip ? "#00CC66" : "#FF3B30"} />
          
          {/* Legs */}
          <line x1="180" y1="250" x2="170" y2="370" stroke="white" strokeWidth="3" />
          <line x1="220" y1="250" x2="230" y2="370" stroke="white" strokeWidth="3" />
          <circle cx="170" cy="370" r="8" fill={jointStatus.leftKnee ? "#00CC66" : "#FF3B30"} />
          <circle cx="230" cy="370" r="8" fill={jointStatus.rightKnee ? "#00CC66" : "#FF3B30"} />
          <line x1="170" y1="370" x2="165" y2="490" stroke="white" strokeWidth="3" />
          <line x1="230" y1="370" x2="235" y2="490" stroke="white" strokeWidth="3" />
          <circle cx="165" cy="490" r="8" fill={jointStatus.leftAnkle ? "#00CC66" : "#FF3B30"} />
          <circle cx="235" cy="490" r="8" fill={jointStatus.rightAnkle ? "#00CC66" : "#FF3B30"} />
        </svg>
      </div>
      
      {/* Form Accuracy Meter */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/70 rounded-lg p-3 backdrop-blur-sm">
        <div className="writing-vertical-rl text-center space-y-2">
          <div className="text-white text-xs mb-2">Form</div>
          <div className="h-32 w-8 bg-gray-700 rounded-full relative overflow-hidden">
            <div 
              className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#00CC66] to-[#00CC66]/80 transition-all duration-300"
              style={{ height: `${formAccuracy}%` }}
            />
          </div>
          <div className="text-white font-bold text-lg">{formAccuracy}%</div>
        </div>
      </div>
      
      {/* Feedback Banner */}
      <div className="absolute bottom-20 left-0 right-0 px-4">
        <div className="bg-[#0066CC] text-white px-4 py-3 rounded-lg shadow-lg max-w-md mx-auto">
          <p className="text-center font-medium">{feedback}</p>
        </div>
      </div>
      
      {/* Bottom Annotation */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
        <div className="max-w-md mx-auto bg-blue-900/80 backdrop-blur-sm border border-blue-400 rounded-lg p-3 text-xs">
          <p className="font-semibold text-blue-200 mb-1">FR3: Real-time AI Feedback</p>
          <p className="text-blue-100">Skeleton overlay with joint tracking (green=correct, red=incorrect), live rep counting, form accuracy meter, and contextual feedback</p>
        </div>
        
        {repCount >= 12 && (
          <Link to={`/patient/exercise/${id}/complete`}>
            <Button className="w-full mt-3 bg-[#00CC66] hover:bg-[#00AA55] h-12">
              Complete Exercise
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
}
