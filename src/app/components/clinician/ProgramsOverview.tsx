import { useState } from "react";
import { Link } from "react-router";
import { Search, Plus, Eye, FileEdit, Calendar, Clock } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { ScrollArea } from "../ui/scroll-area";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { ProgramTemplatePreview } from "./ProgramTemplatePreview";
import { ProgramAssignmentModal } from "./ProgramAssignmentModal";

const programTemplates = [
  {
    id: 1,
    name: "ACL Reconstruction Recovery - Week 1-4",
    duration: "4 weeks",
    exercises: 8,
    description: "Early phase ACL rehab focusing on range of motion and gentle strengthening",
    thumbnail: "acl-recovery",
  },
  {
    id: 2,
    name: "Rotator Cuff Rehab - Standard",
    duration: "6 weeks",
    exercises: 7,
    description: "Progressive shoulder strengthening and mobility program",
    thumbnail: "rotator-cuff",
  },
  {
    id: 3,
    name: "Lower Back Pain Management",
    duration: "8 weeks",
    exercises: 10,
    description: "Core stabilization and pain relief exercises",
    thumbnail: "lower-back",
  },
  {
    id: 4,
    name: "Total Knee Replacement - Phase 1",
    duration: "6 weeks",
    exercises: 9,
    description: "Post-TKR rehabilitation focusing on flexion and extension",
    thumbnail: "knee-replacement",
  },
  {
    id: 5,
    name: "Ankle Sprain Recovery",
    duration: "4 weeks",
    exercises: 6,
    description: "Progressive ankle stability and strength restoration",
    thumbnail: "ankle-sprain",
  },
  {
    id: 6,
    name: "General Lower Body Strengthening",
    duration: "8 weeks",
    exercises: 12,
    description: "Comprehensive lower body strength and mobility program",
    thumbnail: "lower-body",
  },
];

const patientPrograms = [
  {
    patientId: "P_45829",
    programName: "Custom ACL Rehab - Modified",
    progress: 67,
    startDate: "Feb 1, 2026",
    lastActivity: "2 hours ago",
  },
  {
    patientId: "P_38291",
    programName: "Rotator Cuff Rehab - Standard",
    progress: 42,
    startDate: "Feb 15, 2026",
    lastActivity: "5 hours ago",
  },
  {
    patientId: "P_52184",
    programName: "Lower Back Pain Management",
    progress: 89,
    startDate: "Jan 10, 2026",
    lastActivity: "1 day ago",
  },
  {
    patientId: "P_67453",
    programName: "Total Knee Replacement - Phase 1",
    progress: 23,
    startDate: "Mar 5, 2026",
    lastActivity: "3 hours ago",
  },
  {
    patientId: "P_29174",
    programName: "Ankle Sprain Recovery",
    progress: 78,
    startDate: "Feb 20, 2026",
    lastActivity: "6 hours ago",
  },
];

export function ProgramsOverview() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState<number | null>(null);
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);
  const [selectedPatientId, setSelectedPatientId] = useState<string>("");

  const filteredTemplates = programTemplates.filter((template) =>
    template.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePreviewTemplate = (templateId: number) => {
    setSelectedTemplate(templateId);
  };

  const handleClosePreview = () => {
    setSelectedTemplate(null);
  };

  const handleAssignTemplate = (patientId?: string) => {
    if (patientId) {
      setSelectedPatientId(patientId);
    }
    setShowAssignmentModal(true);
  };

  return (
    <div className="p-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">Exercise Programs</h1>
            <p className="text-gray-600">Manage program templates and patient assignments</p>
          </div>
          <Link to="/clinician/programs/create">
            <Button className="bg-[#0066CC] hover:bg-[#0052A3]">
              <Plus className="w-4 h-4 mr-2" />
              Create Custom Program
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Left Section: Program Templates Library */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Program Templates Library
            </h2>

            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>

            <ScrollArea className="h-[700px]">
              <div className="space-y-3 pr-4">
                {filteredTemplates.map((template) => (
                  <Card
                    key={template.id}
                    className="p-4 hover:shadow-md transition-shadow border-gray-200"
                  >
                    <div className="flex gap-3">
                      {/* Thumbnail */}
                      <div className="w-20 h-20 bg-blue-100 rounded-lg flex-shrink-0 flex items-center justify-center">
                        <ImageWithFallback
                          src={`https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop`}
                          alt={template.name}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-2">
                          {template.name}
                        </h3>
                        <div className="flex flex-wrap gap-2 mb-2">
                          <Badge variant="outline" className="text-xs">
                            <Clock className="w-3 h-3 mr-1" />
                            {template.duration}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {template.exercises} exercises
                          </Badge>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full"
                          onClick={() => handlePreviewTemplate(template.id)}
                        >
                          <Eye className="w-3 h-3 mr-1" />
                          Preview
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </Card>
        </div>

        {/* Right Section: My Patients' Programs */}
        <div className="lg:col-span-3">
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              My Patients' Programs
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-gray-200">
                  <tr>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                      Patient ID
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                      Current Program
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                      Progress
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                      Start Date
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                      Last Activity
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {patientPrograms.map((patient) => (
                    <tr key={patient.patientId} className="hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <Link
                          to={`/clinician/patient/${patient.patientId}`}
                          className="text-sm font-semibold text-[#0066CC] hover:underline"
                        >
                          {patient.patientId}
                        </Link>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900">
                        {patient.programName}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden max-w-[100px]">
                            <div
                              className="h-full bg-[#0066CC]"
                              style={{ width: `${patient.progress}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-semibold text-gray-900">
                            {patient.progress}%
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-700">
                        {patient.startDate}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {patient.lastActivity}
                      </td>
                      <td className="py-3 px-4">
                        <Link to={`/clinician/programs/customize/${patient.patientId}`}>
                          <Button variant="outline" size="sm">
                            <FileEdit className="w-3 h-3 mr-1" />
                            Edit Program
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>

      {/* Template Preview Modal */}
      {selectedTemplate !== null && (
        <ProgramTemplatePreview
          template={programTemplates.find((t) => t.id === selectedTemplate)!}
          onClose={handleClosePreview}
          onAssign={() => {
            handleClosePreview();
            handleAssignTemplate();
          }}
          onCustomize={() => {
            handleClosePreview();
            window.location.href = "/clinician/programs/customize/new";
          }}
        />
      )}

      {/* Program Assignment Modal */}
      {showAssignmentModal && (
        <ProgramAssignmentModal
          patientId={selectedPatientId || "P_45829"}
          programName="Custom ACL Rehab"
          onClose={() => setShowAssignmentModal(false)}
          onConfirm={() => {
            setShowAssignmentModal(false);
            // Handle confirmation
          }}
        />
      )}

      {/* Annotation */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
        <p className="font-semibold text-[#0066CC] mb-1">FR10: Programs Overview Page</p>
        <p className="text-gray-700">
          Main hub with two sections: Left (40%) shows searchable program template library with
          preview cards displaying duration and exercise count; Right (60%) displays patient
          list with their assigned programs, progress percentages, and edit buttons. Top-right
          "+ Create Custom Program" button enables new program creation.
        </p>
        <div className="mt-2 text-xs text-gray-600 space-y-1">
          <p>→ Click "Preview" to view template details</p>
          <p>→ Click "Edit Program" to customize patient's exercises</p>
          <p>→ Click Patient ID to view patient details</p>
        </div>
      </div>
    </div>
  );
}
