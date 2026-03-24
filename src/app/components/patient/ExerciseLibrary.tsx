import { useState } from "react";
import { Link } from "react-router";
import { Calendar, Play, PlayCircle, Flame, TrendingUp, CheckCircle2 } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";

const exercises = [
  {
    id: "neck-stretch",
    name: "Neck Lateral Flexion",
    target: "Neck Pain Relief",
    sets: 3,
    reps: 12,
    thumbnail: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
    status: "pending",
  },
  {
    id: "cat-cow",
    name: "Cat-Cow Stretch",
    target: "Back Pain Relief",
    sets: 3,
    reps: 10,
    thumbnail: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400&h=300&fit=crop",
    status: "pending",
  },
  {
    id: "glute-bridge",
    name: "Glute Bridge",
    target: "Core & Glutes",
    sets: 3,
    reps: 15,
    thumbnail: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=400&h=300&fit=crop",
    status: "completed",
  },
];

export function ExerciseLibrary() {
  const [showStartAllDialog, setShowStartAllDialog] = useState(false);
  
  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', month: 'short', day: 'numeric' 
  });

  const pendingExercises = exercises.filter(e => e.status !== 'completed');
  const firstPending = pendingExercises[0];
  const remainingExercises = exercises.filter(e => e !== firstPending);
  
  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen font-sans">
      {/* Premium Dashboard Header */}
      <div className="bg-gradient-to-br from-[#0066CC] to-[#004C99] text-white p-6 pt-10 rounded-b-[2rem] shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
        
        <div className="flex justify-between items-start relative z-10 mb-6 mt-4">
          <div>
            <p className="text-blue-100 font-medium mb-1">{today}</p>
            <h1 className="text-3xl font-extrabold tracking-tight">Hi, Sarah 👋</h1>
          </div>
          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-inner">
            <span className="font-bold text-lg">S</span>
          </div>
        </div>

        {/* Quick Dashboard Stats */}
        <div className="flex items-center justify-between bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 shadow-lg">
           <div className="flex flex-col items-center flex-1">
             <div className="flex items-center gap-1.5 text-yellow-400 font-bold text-xl">
               <Flame className="w-5 h-5 fill-yellow-400" />
               7
             </div>
             <span className="text-[9px] uppercase tracking-widest font-bold text-blue-100 mt-1">Day Streak</span>
           </div>
           <div className="w-px h-8 bg-white/20"></div>
           <div className="flex flex-col items-center flex-1">
             <div className="flex items-center gap-1.5 text-[#4ade80] font-bold text-xl">
               <TrendingUp className="w-5 h-5" />
               93%
             </div>
             <span className="text-[9px] uppercase tracking-widest font-bold text-blue-100 mt-1">Form Score</span>
           </div>
           <div className="w-px h-8 bg-white/20"></div>
           <div className="flex flex-col items-center flex-1">
             <div className="text-white font-bold text-xl text-center">
               1<span className="text-blue-200 text-sm">/3</span>
             </div>
             <span className="text-[9px] uppercase tracking-widest font-bold text-blue-100 mt-1">Done Today</span>
           </div>
        </div>
      </div>
      
      {/* Start All Button */}
      <div className="px-5 mt-6 mb-2">
        <Dialog open={showStartAllDialog} onOpenChange={setShowStartAllDialog}>
          <DialogTrigger asChild>
            <Button className="w-full bg-[#0066CC] hover:bg-[#0052A3] shadow-lg h-14 rounded-2xl">
              <PlayCircle className="w-5 h-5 mr-2" />
              <div className="text-left flex-1">
                <div className="font-semibold">Start All Exercises</div>
                <div className="text-xs opacity-90">Complete {pendingExercises.length} remaining exercises in sequence</div>
              </div>
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-sm">
            <DialogHeader>
              <DialogTitle>Start Sequential Workout?</DialogTitle>
              <DialogDescription className="space-y-3 pt-2">
                <p>
                  This will guide you through all {pendingExercises.length} remaining exercises one after another. 
                  You can pause between exercises.
                </p>
                <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
                  <p className="text-sm font-semibold text-[#0066CC]">
                    Estimated time: ~{pendingExercises.length * 7} minutes
                  </p>
                </div>
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="flex-col sm:flex-col gap-2">
              {firstPending && (
                <Link to={`/patient/exercise/${firstPending.id}/setup?sequence=true`} className="w-full">
                  <Button className="w-full bg-[#0066CC] hover:bg-[#0052A3]">
                    Start Now
                  </Button>
                </Link>
              )}
              <Button 
                variant="outline" 
                onClick={() => setShowStartAllDialog(false)}
                className="w-full"
              >
                Cancel
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Up Next / Focus Exercise */}
      {firstPending && (
        <div className="px-5 mt-6 mb-8">
           <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
             Up Next
             <span className="bg-red-100 text-[#FF3B30] border border-red-200 text-[9px] font-black uppercase px-2 py-0.5 rounded-full tracking-wider shadow-sm">Priority</span>
           </h2>
           <Link to={`/patient/exercise/${firstPending.id}/setup`}>
             <Card className="p-0 border-0 shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-3xl overflow-hidden relative group cursor-pointer hover:shadow-[0_8px_30px_rgb(0,102,204,0.15)] transition-all">
               <img src={firstPending.thumbnail} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
               
               <div className="absolute top-4 left-4">
                 <div className="bg-black/50 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full border border-white/20">
                   {firstPending.sets} Sets × {firstPending.reps} Reps
                 </div>
               </div>

               <div className="absolute bottom-0 left-0 right-0 p-5">
                 <div className="text-white font-extrabold text-2xl mb-1">{firstPending.name}</div>
                 <div className="flex items-center gap-2 text-blue-300 text-sm font-semibold">
                   <span>{firstPending.target}</span>
                 </div>
               </div>
               
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/90 backdrop-blur-md rounded-full shadow-[0_0_30px_rgba(255,255,255,0.4)] flex items-center justify-center group-hover:scale-110 transition-transform cursor-pointer">
                 <Play className="w-7 h-7 text-[#0066CC] ml-1" />
               </div>
             </Card>
           </Link>
        </div>
      )}

      {/* Remaining Program */}
      <div className="px-5 pb-10">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Today's Remaining Plan</h2>
        <div className="space-y-4">
          {remainingExercises.map((exercise) => (
            <Card key={exercise.id} className={`p-3 rounded-2xl shadow-sm border-gray-100 flex items-center gap-4 ${exercise.status === 'completed' ? 'opacity-60 bg-gray-50' : 'bg-white hover:border-blue-200 transition-colors'}`}>
              <div className="w-20 h-20 rounded-xl overflow-hidden relative flex-shrink-0 shadow-sm">
                <img src={exercise.thumbnail} className="w-full h-full object-cover" />
                {exercise.status === 'completed' && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center backdrop-blur-[2px]">
                    <CheckCircle2 className="w-8 h-8 text-[#00CC66]" />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className={`font-bold text-base truncate ${exercise.status === 'completed' ? 'text-gray-500 line-through' : 'text-gray-900'}`}>{exercise.name}</h3>
                <p className="text-sm font-semibold text-gray-400 mt-0.5">{exercise.sets} sets × {exercise.reps} reps</p>
              </div>
              {exercise.status !== 'completed' && (
                <Link to={`/patient/exercise/${exercise.id}/setup`} className="pr-2">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#0066CC] hover:bg-[#0066CC] hover:text-white transition-colors">
                    <Play className="w-4 h-4 ml-0.5" />
                  </div>
                </Link>
              )}
            </Card>
          ))}
        </div>
      </div>
      
      {/* Annotation */}
      <div className="px-5 pb-8">
        <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-4 text-xs shadow-sm">
          <p className="font-bold text-[#0066CC] mb-1">FR1: Patient Dashboard + Start All</p>
          <p className="text-gray-600 font-medium">Premium home dashboard with streak data, priority "Up Next" banner, daily plan tracking, and "Start All" sequential workout mode with auto-transition between exercises.</p>
        </div>
      </div>
    </div>
  );
}