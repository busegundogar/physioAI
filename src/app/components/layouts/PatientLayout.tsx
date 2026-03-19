import { Outlet, useLocation, Link } from "react-router";
import { Home, TrendingUp, User } from "lucide-react";

export function PatientLayout() {
  const location = useLocation();
  
  // Don't show navigation on live exercise screen
  const isLiveExercise = location.pathname.includes('/live');
  
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="flex-1 overflow-auto">
        <Outlet />
      </div>
      
      {!isLiveExercise && (
        <nav className="bg-white border-t border-gray-200 px-4 py-2 sticky bottom-0">
          <div className="max-w-md mx-auto flex justify-around">
            <Link 
              to="/patient"
              className={`flex flex-col items-center py-2 px-4 ${
                location.pathname === '/patient' ? 'text-[#0066CC]' : 'text-gray-500'
              }`}
            >
              <Home className="w-6 h-6 mb-1" />
              <span className="text-xs">Home</span>
            </Link>
            <Link 
              to="/patient/progress"
              className={`flex flex-col items-center py-2 px-4 ${
                location.pathname === '/patient/progress' ? 'text-[#0066CC]' : 'text-gray-500'
              }`}
            >
              <TrendingUp className="w-6 h-6 mb-1" />
              <span className="text-xs">Progress</span>
            </Link>
            <button className="flex flex-col items-center py-2 px-4 text-gray-500">
              <User className="w-6 h-6 mb-1" />
              <span className="text-xs">Profile</span>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
