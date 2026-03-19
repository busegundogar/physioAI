import { Outlet, Link, useLocation } from "react-router";
import { Users, Bell, FileEdit, LayoutDashboard } from "lucide-react";
import { Badge } from "../ui/badge";

export function ClinicianLayout() {
  const location = useLocation();
  
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-[#0066CC]">PhysioAI</h1>
          <p className="text-sm text-gray-600">Clinician Dashboard</p>
        </div>
        
        <nav className="px-3">
          <Link 
            to="/clinician"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-1 ${
              location.pathname === '/clinician' ? 'bg-blue-50 text-[#0066CC]' : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </Link>
          
          <Link 
            to="/clinician"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-1 ${
              location.pathname.includes('/patient') ? 'bg-blue-50 text-[#0066CC]' : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Users className="w-5 h-5" />
            <span>Patients</span>
          </Link>
          
          <Link 
            to="/clinician/alerts"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-1 ${
              location.pathname === '/clinician/alerts' ? 'bg-blue-50 text-[#0066CC]' : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Bell className="w-5 h-5" />
            <span>Alerts</span>
            <Badge className="ml-auto bg-[#FF3B30] text-white">3</Badge>
          </Link>
          
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg mb-1 text-gray-700 hover:bg-gray-50 w-full">
            <FileEdit className="w-5 h-5" />
            <span>Programs</span>
          </button>
        </nav>
      </aside>
      
      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
