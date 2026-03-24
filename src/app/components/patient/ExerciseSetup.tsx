import { Link, useParams } from "react-router";
import { ArrowLeft, Camera, Smartphone } from "lucide-react";
import { Button } from "../ui/button";

export function ExerciseSetup() {
  const { id } = useParams();
  
  const exerciseData: Record<string, any> = {
    "neck-stretch": {
      name: "Neck Lateral Flexion",
      videoUrl: "https://www.youtube.com/embed/fA08D3nj-hs",
      cameraInst: [
        "Position phone 3-4 feet away",
        "Ensure face and shoulders are visible",
        "Face the light source directly",
        "Sit up straight in a chair"
      ],
      exerciseInst: [
        "Keep shoulders relaxed and down",
        "Slowly tilt left ear toward left shoulder",
        "Hold for 2-3 seconds until you feel a gentle stretch",
        "Return head to center",
        "Repeat on the other side if instructed"
      ]
    },
    "default": {
      name: "Bodyweight Squat",
      videoImg: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&h=450&fit=crop",
      cameraInst: [
        "Position phone 6 feet away at hip height",
        "Ensure full body is visible in frame",
        "Use good lighting (face the light source)",
        "Clear space around you for safety"
      ],
      exerciseInst: [
        "Stand with feet shoulder-width apart",
        "Keep your chest up and core engaged",
        "Lower down as if sitting in a chair",
        "Go down until thighs are parallel to ground",
        "Push through heels to return to start"
      ]
    }
  };

  const data = exerciseData[id as string] || exerciseData["default"];

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen flex flex-col pb-12">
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
      <div className="relative aspect-video bg-gray-100 overflow-hidden">
        {data.videoUrl ? (
          <iframe 
            src={data.videoUrl} 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
            className="w-full h-full border-0"
          ></iframe>
        ) : (
          <>
            <img src={data.videoImg} alt="Demonstration" className="w-full h-full object-cover opacity-90" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <div className="w-16 h-16 bg-[#0066CC]/90 rounded-full flex items-center justify-center shadow-lg border-2 border-white backdrop-blur-sm cursor-pointer hover:bg-[#0066CC] transition-all">
                <div className="w-0 h-0 border-t-8 border-t-transparent border-l-[14px] border-l-white border-b-8 border-b-transparent ml-1"></div>
              </div>
            </div>
            {/* Video controls placeholder */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2">
              <div className="h-1 bg-white/40 flex-1 rounded-full overflow-hidden">
                <div className="h-full bg-[#0066CC] w-1/3 rounded-full shadow-[0_0_10px_#0066CC]"></div>
              </div>
              <span className="text-white text-xs font-medium drop-shadow-md">0:15 / 0:45</span>
            </div>
          </>
        )}
      </div>

      {/* Start Button Immediately After Video */}
      <div className="p-4 bg-white border-b border-gray-100 shadow-sm z-10 sticky top-0">
        <Link to={`/patient/exercise/${id}/live`}>
          <Button className="w-full bg-[#00CC66] hover:bg-[#00AA55] text-white font-bold h-14 text-lg rounded-xl shadow-md border border-[#00CC66]/50">
            Start Exercise
          </Button>
        </Link>
      </div>
      
      {/* Instructions */}
      <div className="p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{data.name}</h2>
        
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-8 shadow-sm">
          <h3 className="font-bold text-[#0066CC] mb-3 flex items-center gap-2">
            <Smartphone className="w-5 h-5" />
            Camera Setup Instructions
          </h3>
          <ul className="space-y-3 text-sm text-gray-700">
            {data.cameraInst.map((inst: string, idx: number) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#0066CC] font-bold mt-0.5">•</span>
                <span>{inst}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="space-y-4">
          <h3 className="font-bold text-gray-900 text-lg border-b border-gray-200 pb-2">Exercise Instructions</h3>
          <ol className="space-y-3 text-sm text-gray-700 counter-reset-inst">
            {data.exerciseInst.map((inst: string, idx: number) => (
              <li key={idx} className="flex gap-3">
                <span className="font-bold text-gray-400">{idx + 1}.</span>
                <span>{inst}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      
      {/* Annotation */}
      <div className="px-6 pb-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs">
          <p className="font-semibold text-[#0066CC] mb-1">FR2: Setup Instructions</p>
          <p className="text-gray-700">Shows demo video (YouTube embed or image placeholder) and camera positioning guidance before exercise begins. Dynamic content per exercise.</p>
        </div>
      </div>
    </div>
  );
}