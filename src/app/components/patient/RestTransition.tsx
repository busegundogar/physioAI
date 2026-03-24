import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Button } from "../ui/button";

interface RestTransitionProps {
  currentExerciseIndex: number;
  totalExercises: number;
  nextExercise: {
    id: string;
    name: string;
    thumbnail: string;
  };
  onComplete: () => void;
}

export function RestTransition({
  currentExerciseIndex,
  totalExercises,
  nextExercise,
  onComplete,
}: RestTransitionProps) {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    if (timeLeft === 0) {
      onComplete();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onComplete]);

  const handleSkipRest = () => {
    onComplete();
  };

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen flex flex-col items-center justify-center p-6">
      {/* Progress Indicator */}
      <div className="mb-6">
        <p className="text-sm text-gray-600 text-center mb-2">
          Exercise {currentExerciseIndex} of {totalExercises}
        </p>
        <div className="w-64 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#0066CC] transition-all duration-300"
            style={{
              width: `${(currentExerciseIndex / totalExercises) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Success Message */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-[#00CC66] rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-white"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Great Job!</h1>
        <p className="text-gray-600">Next exercise in {timeLeft} seconds...</p>
      </div>

      {/* Next Exercise Preview */}
      <div className="w-full max-w-sm">
        <p className="text-sm font-semibold text-gray-700 mb-3">Up Next:</p>
        <div className="bg-gray-50 rounded-lg p-4 flex items-center gap-4">
          <div className="w-20 h-20 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
            <img
              src={nextExercise.thumbnail}
              alt={nextExercise.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{nextExercise.name}</h3>
          </div>
        </div>
      </div>

      {/* Timer Display */}
      <div className="my-8">
        <div className="w-24 h-24 rounded-full border-4 border-[#0066CC] flex items-center justify-center">
          <span className="text-3xl font-bold text-[#0066CC]">{timeLeft}</span>
        </div>
      </div>

      {/* Skip Rest Button */}
      <Button
        onClick={handleSkipRest}
        className="bg-[#0066CC] hover:bg-[#0052A3] w-full max-w-sm"
      >
        Skip Rest
      </Button>

      {/* End Workout Button */}
      <Button
        onClick={() => navigate("/patient")}
        variant="outline"
        className="mt-3 w-full max-w-sm"
      >
        End Workout
      </Button>

      {/* Annotation */}
      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs max-w-sm">
        <p className="font-semibold text-[#0066CC] mb-1">FR10: Rest Transition</p>
        <p className="text-gray-700">
          30-second rest timer between exercises in sequential workout mode. Shows next exercise 
          preview and allows skipping rest or ending workout early.
        </p>
      </div>
    </div>
  );
}
