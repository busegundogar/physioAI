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
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <Link to="/clinician">
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Patients
          </Button>
        </Link>
        
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">{id}</h1>
            <p className="text-gray-600">Post-knee surgery rehabilitation</p>
            <p className="text-sm text-gray-500 mt-1">Program started: February 1, 2026</p>
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline">
              <MessageSquare className="w-4 h-4 mr-2" />
              Send Message
            </Button>
            <Link to={`/clinician/program/${id}`}>
              <Button variant="outline">
                <FileEdit className="w-4 h-4 mr-2" />
                Adjust Program
              </Button>
            </Link>
            <Button variant="outline">
              <Phone className="w-4 h-4 mr-2" />
              Schedule Call
            </Button>
          </div>
        </div>
      </div>
      
      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sessions">Sessions</TabsTrigger>
          <TabsTrigger value="program">Program</TabsTrigger>
        </TabsList>
        
        {/* Overview Tab */}
        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* 30-Day Adherence */}
              <Card className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  30-Day Adherence Trend
                </h2>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={adherenceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="value" 
                      stroke="#0066CC" 
                      strokeWidth={3}
                      dot={{ fill: "#0066CC", r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
                <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-[#0066CC]">86%</div>
                    <div className="text-sm text-gray-600">Current</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">87%</div>
                    <div className="text-sm text-gray-600">30-day Avg</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[#00CC66]">+5%</div>
                    <div className="text-sm text-gray-600">vs. Previous</div>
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
              <Card className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-[#FF3B30]" />
                  Flagged Exercises
                </h2>
                <div className="space-y-3">
                  {flaggedExercises.map((exercise, idx) => (
                    <div
                      key={idx}
                      className="flex items-start justify-between p-4 border border-red-200 rounded-lg bg-red-50"
                    >
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900 mb-1">
                          {exercise.name}
                        </div>
                        <div className="text-sm text-gray-700 mb-2">
                          {exercise.issue}
                        </div>
                        <Badge className={`${
                          exercise.severity === "high" 
                            ? "bg-[#FF3B30]" 
                            : "bg-yellow-500"
                        } text-white border-0`}>
                          {exercise.severity === "high" ? "High Priority" : "Medium Priority"}
                        </Badge>
                      </div>
                      <Button variant="outline" size="sm">
                        Review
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
              <Card className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Quick Stats</h3>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Total Sessions</div>
                    <div className="text-2xl font-bold text-gray-900">47</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Current Streak</div>
                    <div className="text-2xl font-bold text-[#0066CC]">7 days</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Last Active</div>
                    <div className="text-lg font-semibold text-gray-900">2 hours ago</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Program Progress</div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-[#0066CC] w-2/3"></div>
                      </div>
                      <span className="text-sm font-semibold text-gray-900">67%</span>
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
