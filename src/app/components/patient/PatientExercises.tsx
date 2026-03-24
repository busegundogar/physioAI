import { Link } from "react-router";
import { Search, Filter, Play, Activity } from "lucide-react";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

const fullLibrary = [
  {
    id: "neck-stretch",
    name: "Neck Lateral Flexion",
    target: "Neck",
    duration: "2 mins",
    thumbnail: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
  },
  {
    id: "shoulder-flexion",
    name: "Shoulder Flexion",
    target: "Shoulders",
    duration: "4 mins",
    thumbnail: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74?w=400&h=300&fit=crop",
  },
  {
    id: "cat-cow",
    name: "Cat-Cow Stretch",
    target: "Lower Back",
    duration: "3 mins",
    thumbnail: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400&h=300&fit=crop",
  },
  {
    id: "glute-bridge",
    name: "Glute Bridge",
    target: "Core & Glutes",
    duration: "5 mins",
    thumbnail: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=400&h=300&fit=crop",
  },
  {
    id: "heel-slides",
    name: "Heel Slides",
    target: "Legs",
    duration: "3 mins",
    thumbnail: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=400&h=300&fit=crop",
  },
];

export function PatientExercises() {
  return (
    <div className="max-w-md mx-auto min-h-screen bg-gray-50 pb-20 font-sans">
      {/* Header */}
      <div className="bg-white px-5 pt-8 pb-4 shadow-sm relative z-20">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-4">All Exercises</h1>
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input 
              placeholder="Search exercise..." 
              className="pl-10 h-11 bg-gray-50 border-gray-200 rounded-xl focus:ring-[#0066CC]"
            />
          </div>
          <Button variant="outline" size="icon" className="h-11 w-11 rounded-xl shrink-0 border-gray-200">
            <Filter className="w-4 h-4 text-gray-600" />
          </Button>
        </div>
        
        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 mt-5 no-scrollbar">
          <Button className="rounded-full bg-gray-900 text-white font-bold px-5 h-8">All</Button>
          <Button variant="outline" className="rounded-full font-bold px-5 h-8 border-gray-200 text-gray-600">Neck</Button>
          <Button variant="outline" className="rounded-full font-bold px-5 h-8 border-gray-200 text-gray-600">Back</Button>
          <Button variant="outline" className="rounded-full font-bold px-5 h-8 border-gray-200 text-gray-600">Legs</Button>
        </div>
      </div>
      
      {/* List */}
      <div className="px-5 mt-6 grid grid-cols-2 gap-4">
        {fullLibrary.map((ex) => (
          <Link to={`/patient/exercise/${ex.id}/setup`} key={ex.id}>
            <Card className="rounded-2xl overflow-hidden shadow-sm border-0 border-gray-100 group cursor-pointer hover:shadow-md transition-shadow">
              <div className="aspect-[4/3] bg-gray-200 relative">
                <img src={ex.thumbnail} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-white/90 backdrop-blur-md rounded-full w-10 h-10 flex items-center justify-center shadow-lg">
                    <Play className="w-4 h-4 text-[#0066CC] ml-0.5" />
                  </div>
                </div>
              </div>
              <div className="p-3 bg-white">
                <div className="text-xs font-bold text-[#0066CC] mb-1 tracking-wider uppercase">{ex.target}</div>
                <h3 className="font-bold text-gray-900 text-[13px] leading-tight mb-2 truncate">{ex.name}</h3>
                <div className="flex items-center gap-1.5 text-gray-400 text-xs font-semibold">
                  <Activity className="w-3.5 h-3.5" /> {ex.duration}
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
