import { useState } from "react";
import { Link } from "react-router";
import { User, Mail, Phone, Calendar, MessageCircle, Bell, ChevronRight, LogOut, Shield, HeartPulse, Settings } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

export function PatientProfile() {
  const [name, setName] = useState("Sarah Jenkins");
  const [email, setEmail] = useState("sarah.jenkins@example.com");
  const [phone, setPhone] = useState("+1 (555) 123-4567");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [exerciseReminders, setExerciseReminders] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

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
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">{name}</h1>
            <p className="text-[#0066CC] font-bold text-sm mt-0.5">Patient ID: P_34567</p>
            <p className="text-gray-400 font-medium text-xs mt-1">{email}</p>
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

      <div className="px-5 mt-6 space-y-4">
        
        {/* Personal Information */}
        <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest ml-2 mb-2">Personal Information</h3>
        <Card className="rounded-3xl border-0 shadow-sm overflow-hidden bg-white p-5">
          <div className="space-y-4">
            <div>
              <Label htmlFor="name" className="text-xs font-bold text-gray-500 uppercase tracking-wider">Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 rounded-xl border-gray-200 focus-visible:ring-[#0066CC]"
              />
            </div>
            <div>
              <Label htmlFor="email" className="text-xs font-bold text-gray-500 uppercase tracking-wider">Email</Label>
              <div className="relative mt-1.5">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 rounded-xl border-gray-200 focus-visible:ring-[#0066CC]"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="phone" className="text-xs font-bold text-gray-500 uppercase tracking-wider">Phone Number</Label>
              <div className="relative mt-1.5">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="pl-10 rounded-xl border-gray-200 focus-visible:ring-[#0066CC]"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="dob" className="text-xs font-bold text-gray-500 uppercase tracking-wider">Date of Birth</Label>
              <div className="relative mt-1.5">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  id="dob"
                  type="date"
                  defaultValue="1985-06-15"
                  className="pl-10 rounded-xl border-gray-200 focus-visible:ring-[#0066CC]"
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Program Information */}
        <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest ml-2 mt-8 mb-2">Program Information</h3>
        <Card className="rounded-3xl border-0 shadow-sm overflow-hidden bg-white p-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-gray-50 pb-3">
              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Current Program</div>
              <div className="font-bold text-gray-900 text-sm">Post-knee surgery rehab</div>
            </div>
            <div className="flex items-center justify-between border-b border-gray-50 pb-3">
              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Physiotherapist</div>
              <div className="font-bold text-gray-900 text-sm">Dr. Robert Chen</div>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Start Date</div>
              <div className="font-bold text-gray-900 text-sm">Feb 1, 2026</div>
            </div>
          </div>
        </Card>

        {/* Settings */}
        <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest ml-2 mt-8 mb-2">Settings</h3>
        <Card className="rounded-3xl border-0 shadow-sm overflow-hidden bg-white p-5">
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-[#0066CC]" />
                </div>
                <div>
                  <p className="font-bold text-gray-800">Push Notifications</p>
                  <p className="text-xs text-gray-400 font-medium">Receive app notifications</p>
                </div>
              </div>
              <Switch
                checked={notificationsEnabled}
                onCheckedChange={setNotificationsEnabled}
                className="data-[state=checked]:bg-[#0066CC]"
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center">
                  <HeartPulse className="w-5 h-5 text-[#00CC66]" />
                </div>
                <div>
                  <p className="font-bold text-gray-800">Exercise Reminders</p>
                  <p className="text-xs text-gray-400 font-medium">Daily exercise reminders</p>
                </div>
              </div>
              <Switch
                checked={exerciseReminders}
                onCheckedChange={setExerciseReminders}
                className="data-[state=checked]:bg-[#00CC66]"
              />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                  <Settings className="w-5 h-5 text-gray-600" />
                </div>
                <Label htmlFor="language" className="font-bold text-gray-800">Language</Label>
              </div>
              <Select defaultValue="en">
                <SelectTrigger id="language" className="rounded-xl border-gray-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="es">Spanish</SelectItem>
                  <SelectItem value="fr">French</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="font-bold text-gray-800">Dark Mode</p>
                  <p className="text-xs text-gray-400 font-medium">Enable dark theme</p>
                </div>
              </div>
              <Switch
                checked={darkMode}
                onCheckedChange={setDarkMode}
              />
            </div>
          </div>
        </Card>

        {/* Actions */}
        <div className="space-y-3 mt-6">
          <Link to="/patient/chat">
            <Button className="w-full bg-[#0066CC] hover:bg-[#0052A3] h-12 rounded-xl font-bold shadow-sm">
              <MessageCircle className="w-4 h-4 mr-2" />
              Contact My Physiotherapist
            </Button>
          </Link>

          <Button variant="outline" className="w-full text-[#FF3B30] border-red-200 hover:bg-red-50 h-12 rounded-xl font-bold">
            <LogOut className="w-4 h-4 mr-2" />
            Log Out
          </Button>
        </div>

        {/* Annotation */}
        <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-4 text-xs shadow-sm mt-4">
          <p className="font-bold text-[#0066CC] mb-1">FR8: Patient Profile</p>
          <p className="text-gray-600 font-medium">Patient can view/edit personal info, view program details (read-only), adjust notification and display settings, and contact physiotherapist via chat.</p>
        </div>
      </div>
    </div>
  );
}