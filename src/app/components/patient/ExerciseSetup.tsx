import { Link, useParams } from "react-router";
import { ArrowLeft, Camera, Smartphone } from "lucide-react";
import { Button } from "../ui/button";

export function ExerciseSetup() {
  const { id } = useParams();
  
  return (
    <div className="max-w-md mx-auto bg-white min-h-screen flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4 flex items-center gap-3">
        <Link to="/patient">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <h1 className="font-semibold text-lg">Exercise Setup</h1>
      </div>
      
      {/* Video Player */}
      <div className="bg-gray-900 aspect-video relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <Camera className="w-16 h-16 text-white mx-auto mb-2 opacity-50" />
            <p className="text-white text-sm opacity-75">Demonstration Video</p>
          </div>
        </div>
        {/* Video controls placeholder */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2">
          <div className="h-1 bg-white/30 flex-1 rounded-full">
            <div className="h-1 bg-white w-1/3 rounded-full"></div>
          </div>
          <span className="text-white text-xs">0:15 / 0:45</span>
        </div>
      </div>
      
      {/* Instructions */}
      <div className="flex-1 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Bodyweight Squat</h2>
        
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-[#0066CC] mb-2 flex items-center gap-2">
            <Smartphone className="w-5 h-5" />
            Camera Setup Instructions
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>• Position phone 6 feet away at hip height</li>
            <li>• Ensure full body is visible in frame</li>
            <li>• Use good lighting (face the light source)</li>
            <li>• Clear space around you for safety</li>
          </ul>
        </div>
        
        <div className="space-y-3 mb-6">
          <h3 className="font-semibold text-gray-900">Exercise Instructions</h3>
          <ol className="space-y-2 text-sm text-gray-700">
            <li>1. Stand with feet shoulder-width apart</li>
            <li>2. Keep your chest up and core engaged</li>
            <li>3. Lower down as if sitting in a chair</li>
            <li>4. Go down until thighs are parallel to ground</li>
            <li>5. Push through heels to return to start</li>
          </ol>
        </div>
      </div>
      
      {/* Bottom Button */}
      <div className="p-4 border-t border-gray-200">
        <Link to={`/patient/exercise/${id}/live`}>
          <Button className="w-full bg-[#0066CC] hover:bg-[#0052A3] h-12 text-base">
            Start Exercise
          </Button>
        </Link>
        
        {/* Annotation */}
        <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs">
          <p className="font-semibold text-[#0066CC] mb-1">FR2: Setup Instructions</p>
          <p className="text-gray-700">Shows demo video and camera positioning guidance before exercise begins</p>
        </div>
      </div>
    </div>
  );
}
