import { useState } from "react";
import { Link } from "react-router";
import { Search, AlertCircle, Filter, ArrowUpDown, UserPlus } from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";
import { AddPatientModal } from "./AddPatientModal";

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
  const [showAddPatientModal, setShowAddPatientModal] = useState(false);
  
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
    <div className="p-6">
      {/* Header */}
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Patients</h1>
          <p className="text-gray-600">Monitor and manage patient rehabilitation progress</p>
        </div>
        <Button 
          onClick={() => setShowAddPatientModal(true)}
          className="bg-[#0066CC] hover:bg-[#0052A3]"
        >
          <UserPlus className="w-4 h-4 mr-2" />
          Add New Patient
        </Button>
      </div>
      
      {/* Filters and Search */}
      <Card className="p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search by patient ID or program..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Switch
                id="flagged-filter"
                checked={showOnlyFlagged}
                onCheckedChange={setShowOnlyFlagged}
              />
              <Label htmlFor="flagged-filter" className="cursor-pointer">
                <Filter className="w-4 h-4 inline mr-1" />
                Show only flagged
              </Label>
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSortBy(sortBy === "adherence" ? "lastActive" : "adherence")}
            >
              <ArrowUpDown className="w-4 h-4 mr-1" />
              Sort by {sortBy === "adherence" ? "Adherence" : "Last Active"}
            </Button>
          </div>
        </div>
      </Card>
      
      {/* Patient Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                Patient ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                Program
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                Last Active
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                Sessions/Week
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                7-Day Adherence
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredPatients.map((patient) => (
              <tr key={patient.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="font-semibold text-gray-900">{patient.id}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-700 max-w-xs">
                    {patient.program}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-600">{patient.lastActive}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-semibold text-gray-900">
                    {patient.sessionsThisWeek}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <Badge className={`${getAdherenceColor(patient.adherence)} border-0 font-semibold`}>
                    {patient.adherence}%
                  </Badge>
                </td>
                <td className="px-6 py-4">
                  {patient.flagged && (
                    <div className="flex items-center gap-1 text-[#FF3B30]">
                      <AlertCircle className="w-4 h-4" />
                      <span className="text-sm font-medium">Flagged</span>
                    </div>
                  )}
                </td>
                <td className="px-6 py-4">
                  <Link to={`/clinician/patient/${patient.id}`}>
                    <Button variant="outline" size="sm">
                      View Details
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
      <div className="grid grid-cols-4 gap-4 mt-6">
        <Card className="p-4">
          <div className="text-2xl font-bold text-gray-900">{patients.length}</div>
          <div className="text-sm text-gray-600">Total Patients</div>
        </Card>
        <Card className="p-4">
          <div className="text-2xl font-bold text-[#FF3B30]">
            {patients.filter(p => p.flagged).length}
          </div>
          <div className="text-sm text-gray-600">Flagged</div>
        </Card>
        <Card className="p-4">
          <div className="text-2xl font-bold text-[#00CC66]">
            {Math.round(patients.reduce((acc, p) => acc + p.adherence, 0) / patients.length)}%
          </div>
          <div className="text-sm text-gray-600">Avg Adherence</div>
        </Card>
        <Card className="p-4">
          <div className="text-2xl font-bold text-[#0066CC]">
            {patients.reduce((acc, p) => acc + p.sessionsThisWeek, 0)}
          </div>
          <div className="text-sm text-gray-600">Sessions This Week</div>
        </Card>
      </div>
      
      {/* Annotation */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
        <p className="font-semibold text-[#0066CC] mb-1">FR7: Patient List Dashboard + Add Patient</p>
        <p className="text-gray-700">Searchable table with anonymized patient IDs, last active time, 7-day adherence with color coding (green &gt;80%, yellow 60-80%, red &lt;60%), alert icons for flagged patients, and filtering options. "Add New Patient" button opens modal to send invitation.</p>
      </div>
      
      {/* Add Patient Modal */}
      <AddPatientModal 
        open={showAddPatientModal} 
        onOpenChange={setShowAddPatientModal}
      />
    </div>
  );
}