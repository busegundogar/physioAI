import { useState, useEffect, useRef } from "react";
import { Link, useParams } from "react-router";
import { X, Loader2, Pause } from "lucide-react";
import Webcam from "react-webcam";
import * as tf from "@tensorflow/tfjs-core";
import "@tensorflow/tfjs-backend-webgl";
import * as poseDetection from "@tensorflow-models/pose-detection";
import { Button } from "../ui/button";

export function LiveExercise() {
  const { id } = useParams();
  const webcamRef = useRef<Webcam>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [repCount, setRepCount] = useState(0);
  const [feedback, setFeedback] = useState("Loading AI Model. Please wait...");
  const [isModelLoading, setIsModelLoading] = useState(true);

  // To track states for rep counting seamlessly
  const stateRef = useRef({
    isSquatting: false,
    repCount: 0,
    framesSinceLastRep: 0,
    lastSpoken: "",
    formColor: "#FFFFFF",
    currentTilt: 0,
  });

  const updateFeedback = (text: string) => {
    if (text !== stateRef.current.lastSpoken) {
      setFeedback(text);
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.05;
        window.speechSynthesis.speak(utterance);
      }
      stateRef.current.lastSpoken = text;
    }
  };

  useEffect(() => {
    let detector: poseDetection.PoseDetector | null = null;
    let animationId: number;

    const runPoseDetection = async () => {
      try {
        await tf.ready();
        const model = poseDetection.SupportedModels.BlazePose;
        const detectorConfig = {
          runtime: 'tfjs',
          modelType: 'lite',
          enableSmoothing: true
        };
        detector = await poseDetection.createDetector(model, detectorConfig);
        setIsModelLoading(false);
        updateFeedback("Ready! Align face and shoulders.");

        const detect = async () => {
          if (
            webcamRef.current &&
            webcamRef.current.video &&
            webcamRef.current.video.readyState === 4 &&
            detector
          ) {
            const video = webcamRef.current.video;
            const videoWidth = video.videoWidth;
            const videoHeight = video.videoHeight;

            if (webcamRef.current.video.width !== videoWidth) {
              webcamRef.current.video.width = videoWidth;
              webcamRef.current.video.height = videoHeight;
              webcamRef.current.video.style.width = '100%';
              webcamRef.current.video.style.height = '100%';
              webcamRef.current.video.style.objectFit = 'cover';
            }
            
            if (canvasRef.current && canvasRef.current.width !== videoWidth) {
              canvasRef.current.width = videoWidth;
              canvasRef.current.height = videoHeight;
              canvasRef.current.style.width = '100%';
              canvasRef.current.style.height = '100%';
              canvasRef.current.style.objectFit = 'cover';
            }

            const poses = await detector.estimatePoses(video);

            if (poses.length > 0 && canvasRef.current) {
              const ctx = canvasRef.current.getContext("2d");
              if (ctx) {
                ctx.clearRect(0, 0, videoWidth, videoHeight);
                analyzeForm(poses[0].keypoints);
                drawSkeleton(poses[0].keypoints, ctx);
              }
            }
          }
          animationId = requestAnimationFrame(detect);
        };

        detect();
      } catch (error) {
        console.error("Error loading pose detection model:", error);
        updateFeedback("Failed to load AI Model.");
      }
    };

    runPoseDetection();

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      if (detector) detector.dispose();
    };
  }, []);

  const drawSkeleton = (keypoints: poseDetection.Keypoint[], ctx: CanvasRenderingContext2D) => {
    const scoreThreshold = 0.3;
    const POSE_CONNECTIONS = [
      [0, 1], [1, 2], [2, 3], [3, 7], // face left
      [0, 4], [4, 5], [5, 6], [6, 8], // face right
      [9, 10], // mouth
      [11, 12], [11, 13], [13, 15], [12, 14], [14, 16], // Upper body
      [11, 23], [12, 24], [23, 24], [23, 25], [25, 27], // Torso & Left Leg
      [27, 29], [29, 31], [31, 27], [24, 26], [26, 28], // Feet & Right Leg
      [28, 30], [30, 32], [32, 28]                      // Right Foot
    ];

    const currentFormColor = stateRef.current.formColor || "#FFFFFF";
    
    // Parse the currentFormColor
    let r=255, g=255, b=255;
    if (currentFormColor === "#00CC66") { r=0; g=204; b=102; }
    else if (currentFormColor === "#FFCC00") { r=255; g=204; b=0; }
    else if (currentFormColor === "#FF3B30") { r=255; g=59; b=48; }

    const p0 = keypoints[0]; // Nose
    const p1 = keypoints[11]; // L Shoulder
    const p2 = keypoints[12]; // R Shoulder

    // 1) Draw Active ROM Polygon Overlay (Highlights active stretch area)
    if (p0 && p1 && p2 && p0.score != null && p1.score != null && p2.score != null && p0.score > scoreThreshold && p1.score > scoreThreshold && p2.score > scoreThreshold) {
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.closePath();
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.3)`;
      ctx.fill();
    }

    // 2) Draw Skeleton Lines (crisp white)
    POSE_CONNECTIONS.forEach(([i, j]) => {
      const kp1 = keypoints[i];
      const kp2 = keypoints[j];
      if (kp1 && kp2 && kp1.score != null && kp2.score != null && kp1.score > scoreThreshold && kp2.score > scoreThreshold) {
        ctx.beginPath();
        ctx.moveTo(kp1.x, kp1.y);
        ctx.lineTo(kp2.x, kp2.y);
        ctx.lineWidth = 4;
        ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
        ctx.stroke();
      }
    });

    // 3) Draw Joints (Bold white dots)
    keypoints.forEach((kp) => {
      if (kp.score != null && kp.score > scoreThreshold) {
        ctx.beginPath();
        ctx.arc(kp.x, kp.y, 6, 0, 2 * Math.PI);
        ctx.fillStyle = "white";
        ctx.fill();
      }
    });

    // 4) Draw Floating ROM Assessment Gauge
    if (p0 && p1 && p2 && p0.score != null && p0.score > scoreThreshold) {
        const tilt = stateRef.current.currentTilt || 0;
        const fillHeight = Math.min(80, (tilt / 45) * 80);
        
        // Gauge X: floating near the shoulder
        const gaugeX = Math.max(p1.x, p2.x) + 45;
        const gaugeY = (p0.y + Math.min(p1.y, p2.y)) / 2;

        // Vertical Bar background
        ctx.beginPath();
        ctx.moveTo(gaugeX, gaugeY - 40);
        ctx.lineTo(gaugeX, gaugeY + 40);
        ctx.lineWidth = 6;
        ctx.lineCap = "round";
        ctx.strokeStyle = "rgba(0, 0, 0, 0.4)";
        ctx.stroke();

        // Vertical Bar Fill 
        ctx.beginPath();
        ctx.moveTo(gaugeX, gaugeY + 40);
        ctx.lineTo(gaugeX, gaugeY + 40 - fillHeight);
        ctx.lineWidth = 6;
        ctx.lineCap = "round";
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.9)`; 
        ctx.stroke();

        // The bubble with the number
        const bubbleY = gaugeY + 40 - fillHeight;
        
        ctx.beginPath();
        ctx.arc(gaugeX + 35, bubbleY, 22, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(40, 40, 40, 0.85)";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
        ctx.stroke();

        ctx.fillStyle = "white";
        ctx.font = "bold 16px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(Math.round(tilt).toString() + "°", gaugeX + 35, bubbleY + 1);
        
        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
    }
  };

  const analyzeForm = (keypoints: poseDetection.Keypoint[]) => {
    const nose = keypoints[0];
    const leftShoulder = keypoints[11];
    const rightShoulder = keypoints[12];

    if (nose && leftShoulder && rightShoulder && 
        nose.score != null && leftShoulder.score != null && rightShoulder.score != null &&
        nose.score > 0.4 && leftShoulder.score > 0.4 && rightShoulder.score > 0.4) {
      
      const neckX = (leftShoulder.x + rightShoulder.x) / 2;
      const neckY = (leftShoulder.y + rightShoulder.y) / 2;

      const dx = nose.x - neckX;
      const dy = neckY - nose.y;
      const tiltAngleRad = Math.atan2(dx, dy);
      const tiltAngleDeg = tiltAngleRad * 180 / Math.PI;
      const absoluteTilt = Math.abs(tiltAngleDeg);

      stateRef.current.currentTilt = absoluteTilt;
      stateRef.current.framesSinceLastRep += 1;

      if (absoluteTilt > 25) {
        if (!stateRef.current.isSquatting) {
          stateRef.current.isSquatting = true;
          updateFeedback("Great stretch! Hold it slightly, then return.");
        }
        stateRef.current.formColor = "#00CC66"; // Green = Good
      } else if (absoluteTilt < 15) {
        if (stateRef.current.isSquatting && stateRef.current.framesSinceLastRep > 15) {
          stateRef.current.isSquatting = false;
          stateRef.current.repCount += 1;
          stateRef.current.framesSinceLastRep = 0;
          setRepCount(stateRef.current.repCount);
          updateFeedback("Good job!");
        }
        stateRef.current.formColor = "#FFFFFF"; // Neutral 
      } else {
        if (!stateRef.current.isSquatting) {
          stateRef.current.formColor = "#FF3B30"; // Red = needs to stretch further
        } else {
          stateRef.current.formColor = "#FFCC00"; // Yellow on return
        }
      }
    } else {
      updateFeedback("Please make sure your face and shoulders are visible.");
      stateRef.current.formColor = "#FFFFFF";
      stateRef.current.currentTilt = 0;
    }
  };

  return (
    <div className="h-[100dvh] max-w-md mx-auto bg-black flex flex-col relative shadow-2xl overflow-hidden sm:border-x sm:border-neutral-800">
      
      {/* Top Header */}
      <div className="absolute top-0 left-0 right-0 z-30 p-4 flex flex-col gap-2 bg-gradient-to-b from-black/90 pb-8 to-transparent">
        <div className="flex items-center justify-between">
          <Link to={`/patient/exercise/${id}/setup`}>
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
              <X className="w-6 h-6" />
            </Button>
          </Link>
          <div className="text-white text-center">
            <div className="text-4xl font-bold bg-black/40 px-6 py-2 rounded-full border border-white/20 backdrop-blur-md">
              {repCount}<span className="text-xl text-white/50">/12</span>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
            <Pause className="w-6 h-6" />
          </Button>
        </div>
      </div>

      {/* Top Half: Camera View */}
      <div className="h-[55%] relative bg-gray-900 border-b-4 border-gray-800 flex items-center justify-center overflow-hidden">
        {isModelLoading && (
          <div className="absolute z-10 flex flex-col items-center justify-center text-white space-y-4">
            <Loader2 className="w-10 h-10 animate-spin text-blue-500" />
            <p className="font-medium animate-pulse text-sm">Loading Computer Vision...</p>
          </div>
        )}

        <Webcam
          ref={webcamRef}
          mirrored={true}
          audio={false}
          className="absolute inset-0 w-full h-full object-cover"
          videoConstraints={{ facingMode: "user" }}
        />

        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover z-10"
          style={{ transform: "scaleX(-1)" }} 
        />
        
        {/* Floating feedback text */}
        <div className="absolute bottom-4 left-0 right-0 px-4 z-20">
          <div className="bg-[#0066CC]/90 backdrop-blur-md border border-blue-400/50 text-white px-4 py-3 rounded-2xl shadow-2xl max-w-sm mx-auto transition-all">
            <p className="text-center font-medium text-[15px]">{feedback}</p>
          </div>
        </div>
      </div>

      {/* Bottom Half: Demo Video */}
      <div className="h-[45%] bg-black relative flex flex-col overflow-hidden pointer-events-auto">
        <iframe 
          src="https://www.youtube.com/embed/fA08D3nj-hs?autoplay=1&mute=1&loop=1&playlist=fA08D3nj-hs&controls=0" 
          className="absolute inset-0 w-full h-[120%] -top-[10%] border-0 opacity-80"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent pointer-events-none" />
        
        {/* Reference Label */}
        <div className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-md text-white/90 text-[10px] tracking-wider font-bold px-3 py-1.5 rounded-md border border-white/20">
          DEMONSTRATION VIDEO
        </div>

        {/* Complete button + Annotation area */}
        <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black flex flex-col items-center justify-center z-20 pb-8">
          {repCount >= 12 && (
            <Link to={`/patient/exercise/${id}/complete`} className="w-full">
              <Button className="w-full bg-[#00CC66] hover:bg-[#00AA55] h-14 text-white font-bold text-xl rounded-2xl shadow-[0_4px_20px_rgba(0,204,102,0.4)] border border-[#00CC66]">
                Complete Exercise
              </Button>
            </Link>
          )}
          
          {/* Annotation */}
          <div className="mt-3 w-full bg-blue-900/80 backdrop-blur-sm border border-blue-400 rounded-lg p-3 text-xs">
            <p className="font-semibold text-blue-200 mb-1">FR3: Real-time AI Feedback</p>
            <p className="text-blue-100">BlazePose skeleton overlay with joint tracking, ROM polygon overlay, floating tilt gauge, live rep counting via pose analysis, speech synthesis feedback, and split-screen demo video reference.</p>
          </div>
        </div>
      </div>
      
    </div>
  );
}