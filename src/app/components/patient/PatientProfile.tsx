import { User, Settings, Bell, ChevronRight, LogOut, Shield, HeartPulse, ActivitySquare } from "lucide-react";
import { Card } from "../ui/card";

export function PatientProfile() {
  return (
    <div className="max-w-md mx-auto min-h-screen bg-[#F8FAFC] pb-24 font-sans">
      
      {/* Header Profile Info */}
      <div className="bg-white px-6 pt-12 pb-8 shadow-sm rounded-b-[2rem] border-b border-gray-100">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#0066CC] to-[#00CC66] p-1 shadow-md">
            <div className="w-full h-full bg-white rounded-full flex items-center justify-center overflow-hidden">
               <span className="text-3xl font-black text-[#0066CC]">S</span>
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Sarah Jenkins</h1>
            <p className="text-[#0066CC] font-bold text-sm mt-0.5">Premium Plan</p>
            <p className="text-gray-400 font-medium text-xs mt-1">sarah.jenkins@example.com</p>
          </div>
        </div>
        
        {/* Clinician Card */}
        <div className="mt-8 bg-blue-50/50 border border-blue-100 rounded-2xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-200 text-blue-700 font-bold flex items-center justify-center text-sm">DR</div>
            <div>
              <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">Connected Clinician</div>
              <div className="font-bold text-gray-900 leading-none mt-1">Dr. Robert Chen</div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </div>
      </div>

      {/* Settings List */}
      <div className="px-5 mt-6 space-y-4">
        <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest ml-2 mb-2">Account Settings</h3>
        
        <Card className="rounded-3xl border-0 shadow-sm overflow-hidden bg-white">
          <div className="flex items-center gap-4 p-4 hover:bg-gray-50 cursor-pointer border-b border-gray-50 transition-colors">
            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
              <User className="w-5 h-5 text-gray-600" />
            </div>
            <div className="flex-1 font-bold text-gray-800">Personal Information</div>
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </div>
          <div className="flex items-center gap-4 p-4 hover:bg-gray-50 cursor-pointer border-b border-gray-50 transition-colors">
            <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center">
              <HeartPulse className="w-5 h-5 text-[#00CC66]" />
            </div>
            <div className="flex-1 font-bold text-gray-800">Health Profile</div>
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </div>
          <div className="flex items-center gap-4 p-4 hover:bg-gray-50 cursor-pointer border-b border-gray-50 transition-colors flex-wrap">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
              <Bell className="w-5 h-5 text-[#0066CC]" />
            </div>
            <div className="flex-1 font-bold text-gray-800">Notifications & Reminders</div>
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </div>
          <div className="flex items-center gap-4 p-4 hover:bg-gray-50 cursor-pointer transition-colors">
            <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center">
              <Shield className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1 font-bold text-gray-800">Privacy & Security</div>
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </div>
        </Card>
        
        <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest ml-2 mt-8 mb-2">Support</h3>
        <Card className="rounded-3xl border-0 shadow-sm overflow-hidden bg-white">
          <div className="flex items-center gap-4 p-4 hover:bg-gray-50 cursor-pointer border-b border-gray-50 transition-colors">
            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
              <Settings className="w-5 h-5 text-gray-600" />
            </div>
            <div className="flex-1 font-bold text-gray-800">App Settings</div>
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </div>
          <div className="flex items-center gap-4 p-4 hover:bg-red-50 cursor-pointer transition-colors group">
            <div className="w-10 h-10 rounded-full bg-red-50 group-hover:bg-red-100 flex items-center justify-center transition-colors">
              <LogOut className="w-5 h-5 text-[#FF3B30]" />
            </div>
            <div className="flex-1 font-bold text-[#FF3B30]">Log Out</div>
          </div>
        </Card>
      </div>

    </div>
  );
}
