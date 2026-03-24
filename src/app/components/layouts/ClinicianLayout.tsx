import { Outlet, Link, useLocation } from "react-router";
import { Users, Bell, FileEdit, LayoutDashboard, MessageCircle, User } from "lucide-react";
import { Badge } from "../ui/badge";

export function ClinicianLayout() {
  const location = useLocation();
  const path = location.pathname;

  // Determine which nav item is active based on current path
  const getActiveItem = (): string => {
    if (path === "/clinician") return "dashboard";
    if (path === "/clinician/patients" || (path.startsWith("/clinician/patient/") && !path.includes("/program"))) return "patients";
    if (path === "/clinician/alerts") return "alerts";
    if (path === "/clinician/programs" || path.startsWith("/clinician/program/") || path.startsWith("/clinician/programs/")) return "programs";
    if (path === "/clinician/messages") return "messages";
    if (path === "/clinician/profile") return "profile";
    return "dashboard";
  };

  const activeItem = getActiveItem();

  const navItems = [
    { id: "dashboard", path: "/clinician", label: "Dashboard", icon: LayoutDashboard },
    { id: "patients", path: "/clinician/patients", label: "Patients", icon: Users },
    { id: "alerts", path: "/clinician/alerts", label: "Alerts", icon: Bell, badge: 3 },
    { id: "programs", path: "/clinician/programs", label: "Programs", icon: FileEdit },
    { id: "messages", path: "/clinician/messages", label: "Messages", icon: MessageCircle },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-100 flex flex-col shadow-sm">
        <div className="p-6 border-b border-gray-100">
          <h1 className="text-2xl font-extrabold text-[#0066CC] tracking-tight">PhysioAI</h1>
          <p className="text-sm text-gray-400 font-medium mt-1">Clinician Dashboard</p>
        </div>
        
        <nav className="px-3 flex-1 mt-4">
          {navItems.map((item) => (
            <Link 
              key={item.id}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl mb-1 font-semibold transition-colors ${
                activeItem === item.id
                  ? 'bg-blue-50 text-[#0066CC]' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
              {item.badge && (
                <Badge className="ml-auto bg-[#FF3B30] text-white border-0 text-xs font-bold">
                  {item.badge}
                </Badge>
              )}
            </Link>
          ))}
        </nav>
        
        <div className="p-3 border-t border-gray-100">
          <Link 
            to="/clinician/profile"
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-colors ${
              activeItem === "profile"
                ? 'bg-blue-50 text-[#0066CC]' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <User className="w-5 h-5" />
            <span>Profile</span>
          </Link>
        </div>
      </aside>
      
      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}