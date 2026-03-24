import { Link } from "react-router";
import { TrendingUp, Flame, Award, Calendar, Activity } from "lucide-react";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const weeklyAdherence = [
  { day: "Mon", completed: 3 },
  { day: "Tue", completed: 4 },
  { day: "Wed", completed: 5 },
  { day: "Thu", completed: 3 },
  { day: "Fri", completed: 5 },
  { day: "Sat", completed: 4 },
  { day: "Sun", completed: 2 },
];

const formAccuracyTrend = [
  { date: "Mar 2", accuracy: 85 },
  { date: "Mar 4", accuracy: 87 },
  { date: "Mar 6", accuracy: 89 },
  { date: "Mar 8", accuracy: 86 },
  { date: "Mar 10", accuracy: 91 },
  { date: "Mar 12", accuracy: 93 },
  { date: "Mar 14", accuracy: 92 },
  { date: "Mar 16", accuracy: 94 },
];

const badges = [
  { name: "Perfect Form", icon: "🎯", color: "from-blue-400 to-[#0066CC]", earned: true },
  { name: "Week Warrior", icon: "💪", color: "from-orange-400 to-red-500", earned: true },
  { name: "30 Day Streak", icon: "🔥", color: "from-gray-300 to-gray-400", earned: false },
  { name: "Early Bird", icon: "🌅", color: "from-yellow-400 to-orange-400", earned: true },
];

export function ProgressDashboard() {
  return (
    <div className="max-w-md mx-auto bg-[#F8FAFC] min-h-screen pb-24 font-sans">
      {/* Header */}
      <div className="bg-white px-6 pt-10 pb-6 shadow-sm z-20 relative">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">My Progress</h1>
        <p className="text-gray-500 font-medium">You are crushing your goals this week.</p>
      </div>
      
      {/* Main Metric Card */}
      <div className="px-5 mt-6 mb-6">
        <Card className="bg-gradient-to-br from-[#0066CC] to-[#00CC66] text-white p-7 shadow-[0_10px_30px_rgba(0,102,204,0.2)] rounded-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
          <div className="flex items-center justify-between relative z-10">
            <div>
              <div className="text-sm font-bold text-white/80 uppercase tracking-widest mb-1">Health Score</div>
              <div className="text-6xl font-black mb-1 tracking-tighter">91<span className="text-2xl text-white/80">%</span></div>
              <div className="flex items-center gap-1.5 text-sm font-semibold text-white/90">
                <TrendingUp className="w-4 h-4" /> +4% from last week
              </div>
            </div>
            
            <div className="w-20 h-20 rounded-full border-4 border-white/20 flex flex-col items-center justify-center p-2 relative">
               <svg className="absolute inset-0 w-full h-full -rotate-90">
                 <circle cx="36" cy="36" r="34" stroke="rgba(255,255,255,0.2)" strokeWidth="4" fill="transparent" />
                 <circle cx="36" cy="36" r="34" stroke="#ffffff" strokeWidth="4" fill="transparent" strokeDasharray="213" strokeDashoffset="21" className="drop-shadow-md" />
               </svg>
               <Flame className="w-7 h-7 fill-yellow-300 text-yellow-300" />
               <span className="font-bold text-xs">7 Days</span>
            </div>
          </div>
        </Card>
      </div>
      
      {/* Form Accuracy Trend (Area Chart) */}
      <div className="px-5 mb-6">
        <h2 className="text-sm font-black text-gray-400 uppercase tracking-widest ml-1 mb-3">Form Accuracy History</h2>
        <Card className="p-5 rounded-3xl shadow-sm border-0 bg-white">
          <div className="flex items-center gap-3 mb-6">
             <div className="p-2 bg-green-50 rounded-xl">
               <Activity className="w-5 h-5 text-[#00CC66]" />
             </div>
             <div>
               <div className="font-bold text-gray-900 leading-none">Averaging 90.1%</div>
               <div className="text-xs font-semibold text-gray-400 mt-1">Excellent consistency over 2 weeks</div>
             </div>
          </div>
          
          <div className="h-[180px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={formAccuracyTrend} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAccuracy" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00CC66" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00CC66" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} dy={10} />
                <YAxis domain={[75, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                  itemStyle={{ color: '#00CC66', fontWeight: 'bold' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="accuracy" 
                  stroke="#00CC66" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorAccuracy)" 
                  activeDot={{ r: 6, strokeWidth: 0, fill: "#00CC66" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
      
      {/* Weekly Volume */}
      <div className="px-5 mb-6">
        <h2 className="text-sm font-black text-gray-400 uppercase tracking-widest ml-1 mb-3">Rehab Volume</h2>
        <Card className="p-5 rounded-3xl shadow-sm border-0 bg-white">
          <div className="flex items-center justify-between mb-6">
             <div>
               <div className="font-bold text-gray-900 text-2xl">26</div>
               <div className="text-xs font-bold text-[#0066CC] uppercase tracking-wider">Exercises Done</div>
             </div>
             <Calendar className="w-8 h-8 text-gray-300" />
          </div>
          
          <div className="h-[160px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyAdherence} margin={{ top: 0, right: 0, left: -30, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} dy={5} />
                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: '12px', fontWeight: 'bold' }}
                />
                <Bar dataKey="completed" fill="#0066CC" radius={[6, 6, 6, 6]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
      
      {/* Badges Grid */}
      <div className="px-5 mb-6">
        <h2 className="text-sm font-black text-gray-400 uppercase tracking-widest ml-1 mb-3 flex items-center gap-2">
          <Award className="w-4 h-4 text-yellow-500" />
          Achievements
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {badges.map((badge, idx) => (
            <div
              key={idx}
              className={`p-5 rounded-3xl relative overflow-hidden transition-all ${
                badge.earned
                  ? `bg-white shadow-sm border border-gray-100`
                  : "bg-gray-100 opacity-60 grayscale border border-gray-200"
              }`}
            >
              {badge.earned && <div className={`absolute -right-4 -top-4 w-20 h-20 bg-gradient-to-br ${badge.color} rounded-full blur-xl opacity-20`}></div>}
              <div className="text-4xl mb-3 relative z-10">{badge.icon}</div>
              <div className="text-sm font-black text-gray-800 leading-tight relative z-10">{badge.name}</div>
              {badge.earned && (
                <Badge className="mt-2 bg-yellow-500 text-white text-[10px] font-bold border-0 relative z-10">
                  Earned
                </Badge>
              )}
            </div>
          ))}
        </div>
      </div>
      
      {/* Detailed Log Link */}
      <div className="px-5">
        <Link to="/patient/history/neck-stretch">
          <Card className="p-5 bg-[#0066CC] text-white rounded-2xl shadow-md border-0 flex items-center justify-between cursor-pointer hover:bg-[#0052A3] transition-colors">
            <div className="font-bold">Exercise History Log</div>
            <div className="bg-white/20 p-2 rounded-full">
              <TrendingUp className="w-5 h-5" />
            </div>
          </Card>
        </Link>
      </div>
      
      {/* Annotation */}
      <div className="px-5 mt-4">
        <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-4 text-xs shadow-sm">
          <p className="font-bold text-[#0066CC] mb-1">FR5: Progress Tracking</p>
          <p className="text-gray-600 font-medium">Weekly adherence chart, streak counter with health score, badges/gamification with earned status, form accuracy trend (area chart) over 14 days, and exercise history link.</p>
        </div>
      </div>
    </div>
  );
}