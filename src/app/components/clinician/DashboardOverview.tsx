import { Users, TrendingUp, AlertTriangle, FileText, ArrowRight } from "lucide-react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Link } from "react-router";
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const adherenceData = [
  { date: "Mar 1", rate: 82 },
  { date: "Mar 5", rate: 79 },
  { date: "Mar 10", rate: 85 },
  { date: "Mar 15", rate: 88 },
  { date: "Mar 20", rate: 86 },
  { date: "Mar 24", rate: 86 },
];

const programData = [
  { name: "ACL Recovery", value: 12, color: "#0066CC" },
  { name: "Lower Back", value: 8, color: "#00CC66" },
  { name: "Hip Replacement", value: 15, color: "#FF9500" },
  { name: "Shoulder", value: 7, color: "#FF3B30" },
  { name: "Other", value: 5, color: "#9C9C9C" },
];

const recentActivity = [
  {
    id: 1,
    patient: "P_12456",
    action: "completed session",
    time: "2 hours ago",
    type: "success",
  },
  {
    id: 2,
    patient: "P_45829",
    action: "reported pain level 7 - flagged",
    time: "3 hours ago",
    type: "warning",
  },
  {
    id: 3,
    patient: "P_56789",
    action: "achieved 7-day streak",
    time: "5 hours ago",
    type: "success",
  },
  {
    id: 4,
    patient: "P_23456",
    action: "missed scheduled session",
    time: "1 day ago",
    type: "warning",
  },
  {
    id: 5,
    patient: "P_78901",
    action: "sent message",
    time: "1 day ago",
    type: "info",
  },
];

export function DashboardOverview() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-600 mt-1">Welcome back, Dr. Thompson</p>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Active Patients</p>
                <p className="text-3xl font-bold text-gray-900">47</p>
                <p className="text-xs text-[#00CC66] mt-2">↑ 3 from last month</p>
              </div>
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-[#0066CC]" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Average Adherence Rate</p>
                <p className="text-3xl font-bold text-gray-900">86%</p>
                <p className="text-xs text-[#00CC66] mt-2">↑ 4% from last week</p>
              </div>
              <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-[#00CC66]" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Flagged Patients</p>
                <p className="text-3xl font-bold text-gray-900">3</p>
                <p className="text-xs text-gray-600 mt-2">Require attention</p>
              </div>
              <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-[#FF3B30]" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Programs in Use</p>
                <p className="text-3xl font-bold text-gray-900">12</p>
                <p className="text-xs text-gray-600 mt-2">Active templates</p>
              </div>
              <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-[#FF9500]" />
              </div>
            </div>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Adherence Trends */}
          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Patient Adherence Trends</h2>
            <p className="text-sm text-gray-600 mb-4">Last 30 days</p>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={adherenceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} domain={[70, 100]} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="rate"
                  stroke="#0066CC"
                  strokeWidth={2}
                  dot={{ fill: "#0066CC", r: 4 }}
                  name="Adherence %"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Program Distribution */}
          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Program Distribution</h2>
            <p className="text-sm text-gray-600 mb-4">Active patient programs</p>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={programData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {programData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Recent Activity & Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity Feed */}
          <Card className="p-6 lg:col-span-2">
            <h2 className="font-semibold text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-3 pb-3 border-b border-gray-100 last:border-0"
                >
                  <div
                    className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                      activity.type === "success"
                        ? "bg-[#00CC66]"
                        : activity.type === "warning"
                        ? "bg-[#FF9500]"
                        : "bg-[#0066CC]"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">
                      <span className="font-semibold">{activity.patient}</span>{" "}
                      {activity.action}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Actions Panel */}
          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link to="/clinician/alerts">
                <Button
                  variant="outline"
                  className="w-full justify-between hover:bg-red-50 hover:border-[#FF3B30] hover:text-[#FF3B30]"
                >
                  <span>Review Flagged Patients</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/clinician/programs">
                <Button
                  variant="outline"
                  className="w-full justify-between hover:bg-blue-50 hover:border-[#0066CC] hover:text-[#0066CC]"
                >
                  <span>View All Programs</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/clinician/messages">
                <Button
                  variant="outline"
                  className="w-full justify-between hover:bg-blue-50 hover:border-[#0066CC] hover:text-[#0066CC]"
                >
                  <span>Check Messages</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </Card>
        </div>

        {/* Annotation */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4 text-xs">
          <p className="font-semibold text-[#0066CC] mb-1">FR11: Dashboard Statistics Overview</p>
          <p className="text-gray-700">
            Clinician dashboard showing key metrics (active patients, adherence rate, flagged patients, programs), 
            adherence trend line chart, program distribution pie chart, recent activity feed, and quick action shortcuts.
          </p>
        </div>
      </div>
    </div>
  );
}
