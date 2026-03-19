import { Link } from "react-router";
import { TrendingUp, Flame, Award, Calendar } from "lucide-react";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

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
  { name: "Perfect Form Master", icon: "🎯", earned: true },
  { name: "Week Warrior", icon: "💪", earned: true },
  { name: "30 Day Streak", icon: "🔥", earned: false },
  { name: "Early Bird", icon: "🌅", earned: true },
];

export function ProgressDashboard() {
  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen pb-6">
      {/* Header */}
      <div className="bg-[#0066CC] text-white p-6">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="w-6 h-6" />
          <h1 className="text-2xl font-bold">Your Progress</h1>
        </div>
        <p className="text-white/80 text-sm">Keep up the great work!</p>
      </div>
      
      {/* Streak Card */}
      <div className="px-4 -mt-4 mb-4">
        <Card className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-4xl font-bold mb-1">7 Days</div>
              <div className="text-white/90">Current Streak</div>
            </div>
            <Flame className="w-16 h-16 opacity-80" />
          </div>
        </Card>
      </div>
      
      {/* Weekly Adherence */}
      <div className="px-4 mb-4">
        <Card className="p-6">
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#0066CC]" />
            Weekly Adherence
          </h2>
          
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyAdherence}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="completed" fill="#0066CC" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          
          <div className="mt-4 text-center text-sm text-gray-600">
            <span className="font-semibold text-[#0066CC]">26 exercises</span> completed this week
          </div>
        </Card>
      </div>
      
      {/* Form Accuracy Trend */}
      <div className="px-4 mb-4">
        <Card className="p-6">
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#00CC66]" />
            Form Accuracy Trend
          </h2>
          
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={formAccuracyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} />
              <YAxis domain={[80, 100]} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="accuracy" 
                stroke="#00CC66" 
                strokeWidth={3}
                dot={{ fill: "#00CC66", r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
          
          <div className="mt-4 text-center text-sm text-gray-600">
            Average: <span className="font-semibold text-[#00CC66]">90.1%</span> over last 14 days
          </div>
        </Card>
      </div>
      
      {/* Badges */}
      <div className="px-4 mb-4">
        <Card className="p-6">
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-500" />
            Achievements
          </h2>
          
          <div className="grid grid-cols-2 gap-3">
            {badges.map((badge, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-lg border-2 text-center transition-all ${
                  badge.earned
                    ? "border-yellow-400 bg-yellow-50"
                    : "border-gray-200 bg-gray-50 opacity-50"
                }`}
              >
                <div className="text-3xl mb-2">{badge.icon}</div>
                <div className="text-xs font-medium text-gray-700">{badge.name}</div>
                {badge.earned && (
                  <Badge className="mt-2 bg-yellow-500 text-white text-xs">
                    Earned
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>
      
      {/* View Detailed Stats Link */}
      <div className="px-4 mb-4">
        <Link to="/patient/history/squat">
          <Card className="p-4 hover:bg-gray-50 transition-colors cursor-pointer">
            <div className="flex items-center justify-between">
              <span className="font-medium text-[#0066CC]">View detailed exercise history</span>
              <span className="text-[#0066CC]">→</span>
            </div>
          </Card>
        </Link>
      </div>
      
      {/* Annotation */}
      <div className="px-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs">
          <p className="font-semibold text-[#0066CC] mb-1">FR5: Progress Tracking</p>
          <p className="text-gray-700">Weekly adherence chart, streak counter, badges/gamification, form accuracy trend over 14 days</p>
        </div>
      </div>
    </div>
  );
}
