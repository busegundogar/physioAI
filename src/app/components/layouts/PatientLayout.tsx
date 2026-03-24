import { Outlet, useLocation, Link } from "react-router";
import { Home, TrendingUp, User, List } from "lucide-react";

export function PatientLayout() {
  const location = useLocation();
  const isLiveExercise = location.pathname.includes('/live');
  
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <div className="flex-1 overflow-auto bg-[#F8FAFC]">
        <Outlet />
      </div>
      
      {!isLiveExercise && (
        <nav className="bg-white border-t border-gray-100 px-4 py-2 sticky bottom-0 z-50 shadow-[0_-10px_40px_rgba(0,0,0,0.03)]">
          <div className="max-w-md mx-auto flex justify-between items-center px-2 relative">
            <Link to="/patient" className={`flex flex-col items-center py-2 px-4 transition-colors relative ${location.pathname === '/patient' ? 'text-[#0066CC]' : 'text-gray-400 hover:text-gray-600'}`}>
              <Home className={`w-6 h-6 mb-1 ${location.pathname === '/patient' ? 'fill-[#0066CC]/20 scale-110 transition-transform' : ''}`} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Home</span>
              {location.pathname === '/patient' && <div className="absolute top-0 right-1/2 translate-x-1/2 w-8 h-1 bg-[#0066CC] rounded-b-full"></div>}
            </Link>
            
            <Link to="/patient/exercises" className={`flex flex-col items-center py-2 px-4 transition-colors relative ${location.pathname === '/patient/exercises' ? 'text-[#0066CC]' : 'text-gray-400 hover:text-gray-600'}`}>
              <List className={`w-6 h-6 mb-1 ${location.pathname === '/patient/exercises' ? 'fill-[#0066CC]/20 scale-110 transition-transform' : ''}`} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Exercises</span>
              {location.pathname === '/patient/exercises' && <div className="absolute top-0 right-1/2 translate-x-1/2 w-8 h-1 bg-[#0066CC] rounded-b-full"></div>}
            </Link>
            
            <Link to="/patient/progress" className={`flex flex-col items-center py-2 px-4 transition-colors relative ${location.pathname === '/patient/progress' ? 'text-[#0066CC]' : 'text-gray-400 hover:text-gray-600'}`}>
              <TrendingUp className={`w-6 h-6 mb-1 ${location.pathname === '/patient/progress' ? 'fill-[#0066CC]/20 scale-110 transition-transform' : ''}`} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Progress</span>
              {location.pathname === '/patient/progress' && <div className="absolute top-0 right-1/2 translate-x-1/2 w-8 h-1 bg-[#0066CC] rounded-b-full"></div>}
            </Link>
            
            <Link to="/patient/profile" className={`flex flex-col items-center py-2 px-4 transition-colors relative ${location.pathname === '/patient/profile' ? 'text-[#0066CC]' : 'text-gray-400 hover:text-gray-600'}`}>
              <User className={`w-6 h-6 mb-1 ${location.pathname === '/patient/profile' ? 'fill-[#0066CC]/20 scale-110 transition-transform' : ''}`} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Profile</span>
              {location.pathname === '/patient/profile' && <div className="absolute top-0 right-1/2 translate-x-1/2 w-8 h-1 bg-[#0066CC] rounded-b-full"></div>}
            </Link>
          </div>
        </nav>
      )}
    </div>
  );
}
