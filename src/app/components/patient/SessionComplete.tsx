import { useState, useEffect } from "react";
import { Link } from "react-router";
import { Trophy, Star, TrendingUp } from "lucide-react";
import { Button } from "../ui/button";
import { Slider } from "../ui/slider";
import { Textarea } from "../ui/textarea";
import confetti from "canvas-confetti";

export function SessionComplete() {
  const [painLevel, setPainLevel] = useState([0]);
  const [notes, setNotes] = useState("");
  
  useEffect(() => {
    // Trigger confetti on mount
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  }, []);
  
  return (
    <div className="max-w-md mx-auto bg-white min-h-screen flex flex-col">
      {/* Celebration Header */}
      <div className="bg-gradient-to-b from-[#00CC66] to-[#00AA55] text-white p-8 text-center relative overflow-hidden">
        <div className="relative z-10">
          <Trophy className="w-20 h-20 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2">Great Work!</h1>
          <p className="text-white/90">Session completed successfully</p>
        </div>
        
        {/* Decorative stars */}
        <Star className="absolute top-4 left-4 w-6 h-6 opacity-30" />
        <Star className="absolute top-8 right-8 w-8 h-8 opacity-40" />
        <Star className="absolute bottom-4 right-4 w-5 h-5 opacity-30" />
      </div>
      
      {/* Session Stats */}
      <div className="px-6 py-6 space-y-6">
        <div className="bg-gray-50 rounded-lg p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Session Summary</h2>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="text-2xl font-bold text-[#0066CC]">12/12</div>
              <div className="text-sm text-gray-600">Reps Completed</div>
            </div>
            
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="text-2xl font-bold text-[#00CC66]">93%</div>
              <div className="text-sm text-gray-600">Form Accuracy</div>
            </div>
          </div>
          
          <div className="mt-4 bg-white rounded-lg p-4 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xl font-bold text-[#0066CC]">+15 Points</div>
                <div className="text-sm text-gray-600">Achievement unlocked</div>
              </div>
              <Star className="w-10 h-10 text-yellow-500 fill-yellow-500" />
            </div>
          </div>
        </div>
        
        {/* Pain Level */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Any pain during this exercise?</h3>
          
          <div className="space-y-4">
            <div className="flex justify-between text-sm text-gray-600">
              <span>No pain</span>
              <span className="font-semibold text-lg text-gray-900">{painLevel[0]}</span>
              <span>Severe pain</span>
            </div>
            
            <Slider
              value={painLevel}
              onValueChange={setPainLevel}
              max={10}
              step={1}
              className="w-full"
            />
            
            <div className="flex justify-between text-xs text-gray-500">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                <span key={num}>{num}</span>
              ))}
            </div>
          </div>
        </div>
        
        {/* Notes */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 mb-3">Add notes (optional)</h3>
          <Textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="How did the exercise feel? Any concerns?"
            className="min-h-24"
          />
        </div>
        
        {/* Annotation */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs">
          <p className="font-semibold text-[#0066CC] mb-1">FR4: Session Completion</p>
          <p className="text-gray-700">Celebration feedback, performance stats, pain reporting (0-10 scale), optional notes, and gamification points</p>
        </div>
      </div>
      
      {/* Bottom Button */}
      <div className="mt-auto p-6 border-t border-gray-200">
        <Link to="/patient">
          <Button className="w-full bg-[#0066CC] hover:bg-[#0052A3] h-12">
            Continue
          </Button>
        </Link>
        
        <Link to="/patient/progress" className="block mt-3">
          <Button variant="outline" className="w-full h-12">
            <TrendingUp className="w-4 h-4 mr-2" />
            View Progress
          </Button>
        </Link>
      </div>
    </div>
  );
}
