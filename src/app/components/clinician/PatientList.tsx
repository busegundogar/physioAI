import { useState } from "react";
import { Link } from "react-router";
import { Search, AlertCircle, Filter, ArrowUpDown } from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";

const patients = [
  {
    id: "P_45829",
    lastActive: "2 hours ago",
    adherence: 86,
    flagged: true,
    program: "Post-knee surgery rehabilitation",
    sessionsThisWeek: 5,
  },
  {
    id: "P_12456",
    lastActive: "1 day ago",
    adherence: 92,
    flagged: true,
    program: "Lower back pain management",
    sessionsThisWeek: 6,
  },
  {
    id: "P_78123",
    lastActive: "5 hours ago",
    adherence: 78,
    flagged: false,
    program: "Shoulder mobility improvement",
    sessionsThisWeek: 4,
  },
  {
    id: "P_34567",
    lastActive: "3 hours ago",
    adherence: 95,
    flagged: false,
    program: "Hip replacement recovery",
    sessionsThisWeek: 7,
  },
  {
    id: "P_91234",
    lastActive: "4 days ago",
    adherence: 45,
    flagged: true,
    program: "Ankle sprain rehabilitation",
    sessionsThisWeek: 2,
  },
  {
    id: "P_56789",
    lastActive: "1 hour ago",
    adherence: 88,
    flagged: false,
    program: "ACL recovery program",
    sessionsThisWeek: 5,
  },
];

export function PatientList() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showOnlyFlagged, setShowOnlyFlagged] = useState(false);
  const [sortBy, setSortBy] = useState<"adherence" | "lastActive">("adherence");
  
  const filteredPatients = patients
    .filter(p => showOnlyFlagged ? p.flagged : true)
    .filter(p => p.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                 p.program.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "adherence") return b.adherence - a.adherence;
      return 0; // Simple sort for demo
    });
  
  const getAdherenceColor = (adherence: number) => {
    if (adherence >= 80) return "text-[#00CC66] bg-green-50";
    if (adherence >= 60) return "text-yellow-600 bg-yellow-50";
    return "text-[#FF3B30] bg-red-50";
  };
  
  return (
    <div className="p-6 max-w-7xl mx-auto min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">My Patients</h1>
        <p className="text-gray-500 font-medium">Monitor and manage patient rehabilitation progress securely.</p>
      </div>
      
      {/* Filters and Search */}
      <Card className="p-5 mb-8 shadow-sm border-gray-100 rounded-2xl bg-white">
        <div className="flex flex-col md:flex-row gap-5">
          <div className="flex-1 relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#0066CC] transition-colors" />
            <Input
              placeholder="Search by patient ID or program..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 bg-gray-50 border-gray-200 rounded-xl focus-visible:ring-[#0066CC] text-base"
            />
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 bg-gray-50 px-4 h-12 rounded-xl border border-gray-100 hover:border-gray-200 transition-colors cursor-pointer">
              <Switch
                id="flagged-filter"
                checked={showOnlyFlagged}
                onCheckedChange={setShowOnlyFlagged}
                className="data-[state=checked]:bg-[#FF3B30]"
              />
              <Label htmlFor="flagged-filter" className="cursor-pointer font-semibold text-gray-700 flex items-center">
                <AlertCircle className="w-4 h-4 inline mr-1.5 text-gray-500" />
                Flagged Only
              </Label>
            </div>
            
            <Button
              variant="outline"
              className="h-12 rounded-xl font-semibold border-gray-200 text-gray-700 hover:bg-gray-50 hover:text-gray-900 shadow-sm"
              onClick={() => setSortBy(sortBy === "adherence" ? "lastActive" : "adherence")}
            >
              <ArrowUpDown className="w-4 h-4 mr-2 text-[#0066CC]" />
              Sort by {sortBy === "adherence" ? "Adherence" : "Last Active"}
            </Button>
          </div>
        </div>
      </Card>
      
      {/* Patient Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50/80 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                Patient ID
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                Program
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                Last Active
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                Sessions/Week
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                7-Day Adherence
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredPatients.map((patient) => (
              <tr key={patient.id} className="hover:bg-blue-50/40 transition-colors group cursor-default">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#0066CC]/10 text-[#0066CC] flex items-center justify-center font-bold text-xs ring-2 ring-white">
                      {patient.id.replace('P_', '')[0]}
                    </div>
                    <div className="font-bold text-gray-900 group-hover:text-[#0066CC] transition-colors">{patient.id}</div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-600 max-w-xs truncate">
                    {patient.program}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500 font-medium">{patient.lastActive}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-bold text-gray-900">
                    {patient.sessionsThisWeek}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Badge className={`${getAdherenceColor(patient.adherence)} border-0 font-bold px-3 py-1 shadow-sm`}>
                    {patient.adherence}%
                  </Badge>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {patient.flagged && (
                    <div className="flex items-center gap-1.5 text-[#FF3B30] bg-red-50 px-2 py-1 rounded-md w-fit border border-red-100">
                      <AlertCircle className="w-4 h-4" />
                      <span className="text-xs font-bold uppercase tracking-wider">Review Needed</span>
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <Link to={`/clinician/patient/${patient.id}`}>
                    <Button variant="ghost" size="sm" className="font-bold text-[#0066CC] hover:bg-[#0066CC]/10 hover:text-[#0052A3]">
                      View Patient
                    </Button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {filteredPatients.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No patients found matching your filters
        </div>
      )}
      
      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
        <Card className="p-6 rounded-2xl shadow-sm border-gray-100 hover:shadow-md transition-all hover:-translate-y-1 duration-300">
          <div className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Total Managed</div>
          <div className="flex items-end gap-3">
            <div className="text-5xl font-black text-gray-900">{patients.length}</div>
            <div className="pb-1 text-gray-500 font-semibold">Patients</div>
          </div>
        </Card>
        <Card className="p-6 rounded-2xl shadow-sm border-l-4 border-l-[#FF3B30] border-gray-100 hover:shadow-md transition-all hover:-translate-y-1 duration-300 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-[0.03]">
            <AlertCircle className="w-32 h-32" />
          </div>
          <div className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Needs Review</div>
          <div className="flex items-end gap-3 relative z-10">
            <div className="text-5xl font-black text-[#FF3B30]">
              {patients.filter(p => p.flagged).length}
            </div>
            <div className="pb-1 text-gray-500 font-semibold">Flagged</div>
          </div>
        </Card>
        <Card className="p-6 rounded-2xl shadow-sm border-gray-100 hover:shadow-md transition-all hover:-translate-y-1 duration-300">
          <div className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Network Health</div>
          <div className="flex items-end gap-3">
            <div className="text-5xl font-black text-[#00CC66]">
              {Math.round(patients.reduce((acc, p) => acc + p.adherence, 0) / patients.length)}%
            </div>
            <div className="pb-1 text-gray-500 font-semibold">Avg Adherence</div>
          </div>
        </Card>
        <Card className="p-6 rounded-2xl shadow-sm border-gray-100 hover:shadow-md transition-all hover:-translate-y-1 duration-300">
          <div className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Activity Rate</div>
          <div className="flex items-end gap-3">
            <div className="text-5xl font-black text-[#0066CC]">
              {patients.reduce((acc, p) => acc + p.sessionsThisWeek, 0)}
            </div>
            <div className="pb-1 text-gray-500 font-semibold">Weekly Sessions</div>
          </div>
        </Card>
      </div>
      
      {/* Annotation */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
        <p className="font-semibold text-[#0066CC] mb-1">FR7: Patient List Dashboard</p>
        <p className="text-gray-700">Searchable table with anonymized patient IDs, last active time, 7-day adherence with color coding (green &gt;80%, yellow 60-80%, red &lt;60%), alert icons for flagged patients, and filtering options</p>
      </div>
    </div>
  );
}
