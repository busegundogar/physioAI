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
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen flex flex-col font-sans selection:bg-[#00CC66]/30">
      {/* Celebration Header */}
      <div className="bg-gradient-to-br from-[#00CC66] via-[#00AA55] to-[#007733] text-white p-10 pt-16 text-center relative overflow-hidden rounded-b-[2.5rem] shadow-lg">
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(0,255,100,0.4)] border border-white/30">
            <Trophy className="w-12 h-12 text-[#D4F820]" />
          </div>
          <h1 className="text-4xl font-extrabold mb-2 tracking-tight">Great Work!</h1>
          <p className="text-white/90 text-lg font-medium">Session completed successfully</p>
        </div>
        
        {/* Decorative stars */}
        <Star className="absolute top-4 left-4 w-6 h-6 opacity-30" />
        <Star className="absolute top-8 right-8 w-8 h-8 opacity-40" />
        <Star className="absolute bottom-4 right-4 w-5 h-5 opacity-30" />
      </div>
      
      {/* Session Stats */}
      <div className="px-5 py-6 space-y-6 flex-1">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 -mt-12 relative z-20">
          <h2 className="font-bold text-gray-900 mb-5 text-lg">Session Summary</h2>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50/50 rounded-2xl p-5 border border-blue-100 flex flex-col items-center text-center transition-transform hover:scale-[1.02]">
              <div className="text-3xl font-black text-[#0066CC] mb-1">12/12</div>
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Reps Done</div>
            </div>
            
            <div className="bg-green-50/50 rounded-2xl p-5 border border-green-100 flex flex-col items-center text-center transition-transform hover:scale-[1.02]">
              <div className="text-3xl font-black text-[#00CC66] mb-1">93%</div>
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Accuracy</div>
            </div>
          </div>
          
          <div className="mt-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-4 border border-yellow-100 flex items-center justify-between">
            <div>
              <div className="text-xl font-bold text-yellow-600">+15 Points</div>
              <div className="text-xs font-semibold text-yellow-700/70 uppercase tracking-wider mt-0.5">Achievement unlocked</div>
            </div>
            <div className="bg-white p-2 rounded-full shadow-sm">
              <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 animate-pulse" />
            </div>
          </div>
        </div>
        
        {/* Pain Level */}
        <div className="bg-white border border-gray-100 shadow-sm rounded-3xl p-6">
          <h3 className="font-bold text-gray-900 mb-5 text-lg">Any pain during this exercise?</h3>
          
          <div className="space-y-6">
            <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl">
              <span className="text-xs font-semibold text-gray-500 uppercase">No pain</span>
              <span className={`text-3xl font-black ${
                  painLevel[0] === 0 ? 'text-[#00CC66]' :
                  painLevel[0] <= 3 ? 'text-yellow-500' :
                  painLevel[0] <= 6 ? 'text-orange-500' :
                  'text-[#FF3B30]'
                }`}>
                {painLevel[0]}
              </span>
              <span className="text-xs font-semibold text-gray-500 uppercase">Severe</span>
            </div>
            
            <Slider
              value={painLevel}
              onValueChange={setPainLevel}
              max={10}
              step={1}
              className="w-full cursor-pointer py-2"
            />
            
            <div className="flex justify-between text-xs font-medium text-gray-400 px-1">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                <span key={num}>{num}</span>
              ))}
            </div>
          </div>
        </div>
        
        {/* Notes */}
        <div className="bg-white border border-gray-100 shadow-sm rounded-3xl p-6">
          <h3 className="font-bold text-gray-900 mb-3 text-lg">Add notes (optional)</h3>
          <Textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="How did the exercise feel? Any concerns?"
            className="min-h-24 rounded-xl border-gray-200 focus:ring-[#0066CC] focus:border-[#0066CC] resize-none"
          />
        </div>
        
        {/* Annotation */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs">
          <p className="font-semibold text-[#0066CC] mb-1">FR4: Session Completion</p>
          <p className="text-gray-700">Celebration feedback, performance stats, pain reporting (0-10 scale), optional notes, and gamification points</p>
        </div>
      </div>
      
      {/* Bottom Button */}
      <div className="mt-auto p-6 bg-white border-t border-gray-100">
        <Link to="/patient">
          <Button className="w-full bg-[#0066CC] hover:bg-[#0052A3] h-14 text-lg font-bold rounded-xl shadow-[0_4px_15px_rgba(0,102,204,0.3)]">
            Continue to Dashboard
          </Button>
        </Link>
        
        <Link to="/patient/progress" className="block mt-4">
          <Button variant="outline" className="w-full h-14 text-base font-semibold rounded-xl border-gray-200 text-gray-700 hover:bg-gray-50">
            <TrendingUp className="w-5 h-5 mr-2 text-[#00CC66]" />
            View Progress Report
          </Button>
        </Link>
      </div>
    </div>
  );
}
