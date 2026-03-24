import { useState } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, MessageSquare, FileEdit, Phone, AlertTriangle } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Badge } from "../ui/badge";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const adherenceData = [
  { date: "Feb 14", value: 85 },
  { date: "Feb 17", value: 87 },
  { date: "Feb 20", value: 82 },
  { date: "Feb 23", value: 90 },
  { date: "Feb 26", value: 88 },
  { date: "Mar 1", value: 86 },
  { date: "Mar 4", value: 89 },
  { date: "Mar 7", value: 91 },
  { date: "Mar 10", value: 87 },
  { date: "Mar 13", value: 86 },
];

const formAccuracyData = [
  { date: "Feb 14", value: 78 },
  { date: "Feb 17", value: 81 },
  { date: "Feb 20", value: 79 },
  { date: "Feb 23", value: 84 },
  { date: "Feb 26", value: 86 },
  { date: "Mar 1", value: 88 },
  { date: "Mar 4", value: 87 },
  { date: "Mar 7", value: 90 },
  { date: "Mar 10", value: 89 },
  { date: "Mar 13", value: 91 },
];

const flaggedExercises = [
  {
    name: "Single Leg Balance",
    issue: "Form accuracy <70% in last 5 sessions",
    avgForm: 67,
    severity: "high",
  },
  {
    name: "Forward Lunge",
    issue: "Pain level 5+ reported twice this week",
    avgPain: 5.5,
    severity: "high",
  },
  {
    name: "Bodyweight Squat",
    issue: "Inconsistent depth measurements",
    avgForm: 78,
    severity: "medium",
  },
];

const recentSessions = [
  {
    date: "March 16, 2026 - 9:30 AM",
    exercise: "Bodyweight Squat",
    reps: "12/12",
    formScore: 91,
    painLevel: 1,
  },
  {
    date: "March 16, 2026 - 9:45 AM",
    exercise: "Forward Lunge",
    reps: "10/10",
    formScore: 86,
    painLevel: 4,
  },
  {
    date: "March 15, 2026 - 10:00 AM",
    exercise: "Single Leg Balance",
    reps: "15/15",
    formScore: 68,
    painLevel: 0,
  },
];

const painReports = [
  {
    date: "March 16, 2026",
    exercise: "Forward Lunge",
    level: 4,
    notes: "Slight discomfort in left knee during descent",
  },
  {
    date: "March 14, 2026",
    exercise: "Forward Lunge",
    level: 6,
    notes: "Sharp pain in left knee, stopped early",
  },
  {
    date: "March 12, 2026",
    exercise: "Bodyweight Squat",
    level: 2,
    notes: "",
  },
];

export function PatientView() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("overview");
  
  return (
    <div className="p-6 max-w-7xl mx-auto bg-[#F8FAFC] min-h-screen">
      {/* Header */}
      <div className="mb-8 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-start justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 opacity-60 pointer-events-none"></div>
        <div className="relative z-10 w-full">
          <Link to="/clinician">
            <Button variant="ghost" size="sm" className="mb-4 text-gray-500 hover:text-gray-900 rounded-full -ml-3">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Patients directory
            </Button>
          </Link>
          
          <div className="flex flex-col md:flex-row items-end justify-between w-full gap-6">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#0066CC] to-blue-400 text-white flex items-center justify-center text-3xl font-black shadow-lg ring-4 ring-white">
                {id?.replace('P_', '')[0]}
              </div>
              <div>
                <h1 className="text-4xl font-extrabold text-gray-900 mb-1 tracking-tight">{id}</h1>
                <p className="text-base font-semibold text-[#0066CC]">Post-knee surgery rehabilitation</p>
                <div className="flex items-center gap-2 text-sm font-medium text-gray-400 mt-2">
                  <span className="w-2 h-2 rounded-full bg-[#00CC66] animate-pulse"></span>
                  Program started: Feb 1, 2026
                </div>
              </div>
            </div>
            
            <div className="flex gap-3">
              <Button variant="outline" className="rounded-xl border-gray-200 shadow-sm font-bold hover:bg-gray-50 hover:text-[#0066CC] transition-colors h-11">
                <MessageSquare className="w-4 h-4 mr-2 text-gray-400" />
                Message
              </Button>
              <Link to={`/clinician/program/${id}`}>
                <Button className="rounded-xl shadow-[0_4px_12px_rgba(0,102,204,0.2)] font-bold bg-[#0066CC] hover:bg-[#0052A3] transition-colors h-11">
                  <FileEdit className="w-4 h-4 mr-2" />
                  Adjust Program
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-8 bg-gray-200/50 p-1.5 rounded-xl block w-max">
          <TabsTrigger value="overview" className="rounded-lg px-6 py-2.5 font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">Overview</TabsTrigger>
          <TabsTrigger value="sessions" className="rounded-lg px-6 py-2.5 font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">Session History</TabsTrigger>
          <TabsTrigger value="program" className="rounded-lg px-6 py-2.5 font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">Assigned Program</TabsTrigger>
        </TabsList>
        
        {/* Overview Tab */}
        <TabsContent value="overview" className="mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* 30-Day Adherence */}
              <Card className="p-7 rounded-3xl shadow-sm border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  30-Day Adherence Trend
                </h2>
                <div className="bg-gray-50/50 rounded-2xl p-4 border border-gray-100">
                  <ResponsiveContainer width="100%" height={220}>
                    <LineChart data={adherenceData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                      <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} dy={10} />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#0066CC" 
                        strokeWidth={4}
                        dot={{ fill: "#white", stroke: "#0066CC", strokeWidth: 2, r: 5 }}
                        activeDot={{ r: 7, strokeWidth: 0, fill: "#0066CC" }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-6 flex items-center justify-around text-center divide-x divide-gray-100">
                  <div className="px-4">
                    <div className="text-3xl font-black text-[#0066CC]">86%</div>
                    <div className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-1">Current</div>
                  </div>
                  <div className="px-4">
                    <div className="text-3xl font-black text-gray-900">87%</div>
                    <div className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-1">30-day Avg</div>
                  </div>
                  <div className="px-4">
                    <div className="text-3xl font-black text-[#00CC66]">+5%</div>
                    <div className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-1">vs. Prev Month</div>
                  </div>
                </div>
              </Card>
              
              {/* Form Accuracy Trend */}
              <Card className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Form Accuracy Trend
                </h2>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={formAccuracyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                    <YAxis domain={[60, 100]} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="value" 
                      stroke="#00CC66" 
                      strokeWidth={3}
                      dot={{ fill: "#00CC66", r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
                <div className="mt-4 text-center">
                  <div className="text-2xl font-bold text-[#00CC66]">84.1%</div>
                  <div className="text-sm text-gray-600">Average form accuracy (30 days)</div>
                </div>
              </Card>
              
              {/* Flagged Exercises */}
              <Card className="p-7 rounded-3xl shadow-sm border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <span className="p-2 bg-red-50 rounded-lg"><AlertTriangle className="w-5 h-5 text-[#FF3B30]" /></span>
                  Flagged Exercises
                </h2>
                <div className="space-y-4">
                  {flaggedExercises.map((exercise, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-5 border-l-4 border-l-[#FF3B30] border-y border-r border-red-50 rounded-r-2xl bg-white shadow-[0_4px_15px_rgba(0,0,0,0.02)] hover:shadow-md transition-all"
                    >
                      <div className="flex-1 pr-4">
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="font-bold text-gray-900 text-base">
                            {exercise.name}
                          </div>
                          <Badge className={`${
                            exercise.severity === "high" 
                              ? "bg-[#FF3B30]/10 text-[#FF3B30]" 
                              : "bg-yellow-500/10 text-yellow-600"
                          } border-0 font-bold px-2 py-0.5`}>
                            {exercise.severity === "high" ? "High Priority" : "Medium"}
                          </Badge>
                        </div>
                        <div className="text-sm font-medium text-gray-500">
                          {exercise.issue}
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="font-bold hover:bg-gray-50 h-9 rounded-xl">
                        Review Video
                      </Button>
                    </div>
                  ))}
                </div>
              </Card>
              
              {/* Recent Pain Reports */}
              <Card className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Recent Pain Reports
                </h2>
                <div className="space-y-3">
                  {painReports.map((report, idx) => (
                    <div key={idx} className="flex items-start gap-4 p-3 border border-gray-200 rounded-lg">
                      <div className="flex-shrink-0">
                        <div className={`text-2xl font-bold ${
                          report.level === 0 ? 'text-[#00CC66]' :
                          report.level <= 3 ? 'text-yellow-600' :
                          report.level <= 6 ? 'text-orange-500' :
                          'text-[#FF3B30]'
                        }`}>
                          {report.level}
                        </div>
                        <div className="text-xs text-gray-600">/ 10</div>
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">{report.exercise}</div>
                        <div className="text-sm text-gray-600 mb-1">{report.date}</div>
                        {report.notes && (
                          <div className="text-sm text-gray-700 italic">"{report.notes}"</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
            
            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="p-7 rounded-3xl shadow-sm border-gray-100 bg-white">
                <h3 className="font-bold text-gray-900 mb-6 text-xl">Quick Stats</h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-gray-50 pb-4">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total Sessions</div>
                    <div className="text-xl font-black text-gray-900">47</div>
                  </div>
                  <div className="flex items-center justify-between border-b border-gray-50 pb-4">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Current Streak</div>
                    <div className="text-xl font-black text-[#0066CC] bg-blue-50 px-3 py-1 rounded-md">7 days</div>
                  </div>
                  <div className="flex items-center justify-between border-b border-gray-50 pb-4">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Last Active</div>
                    <div className="text-sm font-bold text-gray-900">2 hours ago</div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Program Progress</div>
                      <span className="text-sm font-black text-[#00CC66]">67%</span>
                    </div>
                    <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#0066CC] to-[#00CC66] w-2/3"></div>
                    </div>
                  </div>
                </div>
              </Card>
              
              <Card className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <Button className="w-full justify-start" variant="outline">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <FileEdit className="w-4 h-4 mr-2" />
                    Adjust Program
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Phone className="w-4 h-4 mr-2" />
                    Schedule Call
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </TabsContent>
        
        {/* Sessions Tab */}
        <TabsContent value="sessions">
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Sessions</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-gray-200">
                  <tr>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date/Time</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Exercise</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Reps</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Form Score</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Pain Level</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {recentSessions.map((session, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-gray-700">{session.date}</td>
                      <td className="py-3 px-4 text-sm font-medium text-gray-900">{session.exercise}</td>
                      <td className="py-3 px-4 text-sm text-gray-700">{session.reps}</td>
                      <td className="py-3 px-4">
                        <Badge className={`${
                          session.formScore >= 85 ? 'bg-green-100 text-green-800' :
                          session.formScore >= 70 ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        } border-0`}>
                          {session.formScore}%
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`${
                          session.painLevel === 0 ? 'text-[#00CC66]' :
                          session.painLevel <= 3 ? 'text-yellow-600' :
                          'text-[#FF3B30]'
                        } font-semibold`}>
                          {session.painLevel}/10
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>
        
        {/* Program Tab */}
        <TabsContent value="program">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Current Program</h2>
              <Link to={`/clinician/program/${id}`}>
                <Button>
                  <FileEdit className="w-4 h-4 mr-2" />
                  Edit Program
                </Button>
              </Link>
            </div>
            <p className="text-gray-600 mb-4">View and manage the assigned exercise program</p>
            <div className="text-center py-8 text-gray-500">
              Program details would be displayed here
            </div>
          </Card>
        </TabsContent>
      </Tabs>
      
      {/* Annotation */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
        <p className="font-semibold text-[#0066CC] mb-1">FR8: Individual Patient View</p>
        <p className="text-gray-700">Comprehensive patient overview with 30-day adherence graph, form accuracy trend, flagged exercises section highlighting low performance (&lt;70% form), recent pain reports, and quick action sidebar for messaging/program adjustment</p>
      </div>
    </div>
  );
}
