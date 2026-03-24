import { useState } from "react";
import { Link } from "react-router";
import { AlertCircle, X, Eye, Clock, User } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";

const alerts = [
  {
    id: 1,
    patientId: "P_45829",
    type: "inactivity",
    severity: "medium",
    message: "Patient hasn't logged exercises in 3 days",
    timestamp: "2 hours ago",
    dismissed: false,
  },
  {
    id: 2,
    patientId: "P_12456",
    type: "pain",
    severity: "high",
    message: "Patient reported pain level 7 during neck stretches",
    timestamp: "5 hours ago",
    dismissed: false,
  },
  {
    id: 3,
    patientId: "P_91234",
    type: "inactivity",
    severity: "high",
    message: "Patient hasn't logged exercises in 7 days",
    timestamp: "1 day ago",
    dismissed: false,
  },
  {
    id: 4,
    patientId: "P_78123",
    type: "form",
    severity: "medium",
    message: "Form accuracy below 70% for Single Leg Balance (5 consecutive sessions)",
    timestamp: "1 day ago",
    dismissed: false,
  },
  {
    id: 5,
    patientId: "P_12456",
    type: "pain",
    severity: "medium",
    message: "Patient reported pain level 5 during lunges",
    timestamp: "2 days ago",
    dismissed: false,
  },
  {
    id: 6,
    patientId: "P_45829",
    type: "adherence",
    severity: "low",
    message: "7-day adherence dropped below 80% (currently 76%)",
    timestamp: "3 days ago",
    dismissed: false,
  },
];

export function AlertPanel() {
  const [alertList, setAlertList] = useState(alerts);
  const [filter, setFilter] = useState<"all" | "high" | "medium" | "low">("all");
  
  const handleDismiss = (id: number) => {
    setAlertList(alertList.map(alert => 
      alert.id === id ? { ...alert, dismissed: true } : alert
    ));
  };
  
  const filteredAlerts = alertList
    .filter(alert => !alert.dismissed)
    .filter(alert => filter === "all" || alert.severity === filter);
  
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "bg-[#FF3B30] text-white";
      case "medium": return "bg-yellow-500 text-white";
      case "low": return "bg-blue-500 text-white";
      default: return "bg-gray-500 text-white";
    }
  };
  
  const getAlertIcon = (type: string) => {
    switch (type) {
      case "pain": return <AlertCircle className="w-5 h-5" />;
      case "inactivity": return <Clock className="w-5 h-5" />;
      case "form": return <User className="w-5 h-5" />;
      default: return <AlertCircle className="w-5 h-5" />;
    }
  };
  
  const highPriorityCount = alertList.filter(a => !a.dismissed && a.severity === "high").length;
  const mediumPriorityCount = alertList.filter(a => !a.dismissed && a.severity === "medium").length;
  const lowPriorityCount = alertList.filter(a => !a.dismissed && a.severity === "low").length;
  
  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Alert Notifications</h1>
        <p className="text-gray-600">Monitor and respond to patient alerts</p>
      </div>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card className="p-4">
          <div className="text-2xl font-bold text-gray-900">{filteredAlerts.length}</div>
          <div className="text-sm text-gray-600">Active Alerts</div>
        </Card>
        <Card className="p-4 cursor-pointer hover:bg-red-50" onClick={() => setFilter("high")}>
          <div className="text-2xl font-bold text-[#FF3B30]">{highPriorityCount}</div>
          <div className="text-sm text-gray-600">High Priority</div>
        </Card>
        <Card className="p-4 cursor-pointer hover:bg-yellow-50" onClick={() => setFilter("medium")}>
          <div className="text-2xl font-bold text-yellow-600">{mediumPriorityCount}</div>
          <div className="text-sm text-gray-600">Medium Priority</div>
        </Card>
        <Card className="p-4 cursor-pointer hover:bg-blue-50" onClick={() => setFilter("low")}>
          <div className="text-2xl font-bold text-blue-600">{lowPriorityCount}</div>
          <div className="text-sm text-gray-600">Low Priority</div>
        </Card>
      </div>
      
      {/* Filters */}
      <div className="flex gap-2 mb-6">
        <Button
          variant={filter === "all" ? "default" : "outline"}
          onClick={() => setFilter("all")}
          className={filter === "all" ? "bg-[#0066CC] hover:bg-[#0052A3]" : ""}
        >
          All Alerts
        </Button>
        <Button
          variant={filter === "high" ? "default" : "outline"}
          onClick={() => setFilter("high")}
          className={filter === "high" ? "bg-[#FF3B30] hover:bg-[#E03020]" : ""}
        >
          High Priority
        </Button>
        <Button
          variant={filter === "medium" ? "default" : "outline"}
          onClick={() => setFilter("medium")}
          className={filter === "medium" ? "bg-yellow-500 hover:bg-yellow-600" : ""}
        >
          Medium Priority
        </Button>
        <Button
          variant={filter === "low" ? "default" : "outline"}
          onClick={() => setFilter("low")}
          className={filter === "low" ? "bg-blue-500 hover:bg-blue-600" : ""}
        >
          Low Priority
        </Button>
      </div>
      
      {/* Alert List */}
      <div className="space-y-3">
        {filteredAlerts.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="text-gray-400 mb-2">
              <AlertCircle className="w-12 h-12 mx-auto" />
            </div>
            <p className="text-gray-600">No active alerts</p>
            <p className="text-sm text-gray-500 mt-1">You're all caught up!</p>
          </Card>
        ) : (
          filteredAlerts.map((alert) => (
            <Card 
              key={alert.id}
              className={`p-4 ${
                alert.severity === "high" ? "border-l-4 border-l-[#FF3B30]" :
                alert.severity === "medium" ? "border-l-4 border-l-yellow-500" :
                "border-l-4 border-l-blue-500"
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`p-2 rounded-full ${
                  alert.severity === "high" ? "bg-red-100 text-[#FF3B30]" :
                  alert.severity === "medium" ? "bg-yellow-100 text-yellow-600" :
                  "bg-blue-100 text-blue-600"
                }`}>
                  {getAlertIcon(alert.type)}
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-gray-900">{alert.patientId}</span>
                        <Badge className={`${getSeverityColor(alert.severity)} border-0 text-xs`}>
                          {alert.severity.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-gray-700">{alert.message}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span>{alert.timestamp}</span>
                    </div>
                    
                    <div className="flex gap-2">
                      <Link to={`/clinician/patient/${alert.patientId}`}>
                        <Button size="sm" variant="outline">
                          <Eye className="w-3 h-3 mr-1" />
                          View Patient
                        </Button>
                      </Link>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDismiss(alert.id)}
                      >
                        <X className="w-3 h-3 mr-1" />
                        Dismiss
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
      
      {/* Annotation */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
        <p className="font-semibold text-[#0066CC] mb-1">FR10: Alert Notification Panel</p>
        <p className="text-gray-700">List of recent alerts with timestamps and severity indicators. Alert types include: inactivity (patient hasn't logged exercises in X days), high pain reports (level 5+), and poor form consistency. Each alert has "View Patient" and "Dismiss" buttons for quick action.</p>
      </div>
    </div>
  );
}
