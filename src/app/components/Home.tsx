import { Link } from "react-router";
import { User, Stethoscope } from "lucide-react";
import { Button } from "./ui/button";

export function Home() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-[#0066CC] mb-2">PhysioAI</h1>
          <p className="text-gray-600">AI-Powered Physiotherapy Rehabilitation</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <Link to="/patient" className="block">
            <div className="border-2 border-[#0066CC] rounded-lg p-8 hover:bg-blue-50 transition-colors cursor-pointer">
              <User className="w-16 h-16 text-[#0066CC] mx-auto mb-4" />
              <h2 className="text-xl font-semibold mb-2">Patient App</h2>
              <p className="text-gray-600 text-sm">Access your exercise program with AI feedback</p>
              <Button className="mt-4 bg-[#0066CC] hover:bg-[#0052A3]">View Wireframes</Button>
            </div>
          </Link>
          
          <Link to="/clinician" className="block">
            <div className="border-2 border-[#0066CC] rounded-lg p-8 hover:bg-blue-50 transition-colors cursor-pointer">
              <Stethoscope className="w-16 h-16 text-[#0066CC] mx-auto mb-4" />
              <h2 className="text-xl font-semibold mb-2">Clinician Dashboard</h2>
              <p className="text-gray-600 text-sm">Monitor and manage patient progress</p>
              <Button className="mt-4 bg-[#0066CC] hover:bg-[#0052A3]">View Wireframes</Button>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
