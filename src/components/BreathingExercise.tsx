import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Heart,
  Sparkles
} from "lucide-react";

interface BreathingExerciseProps {
  onClose?: () => void;
}

const BreathingExercise = ({ onClose }: BreathingExerciseProps) => {
  const [isActive, setIsActive] = useState(false);
  const [currentPhase, setCurrentPhase] = useState<'inhale' | 'hold' | 'exhale' | 'hold2'>('inhale');
  const [timeLeft, setTimeLeft] = useState(4);
  const [cycle, setCycle] = useState(1);
  const [totalCycles, setTotalCycles] = useState(5);

  const phases = {
    inhale: { duration: 4, label: 'Breathe In', color: 'bg-blue-500' },
    hold: { duration: 4, label: 'Hold', color: 'bg-green-500' },
    exhale: { duration: 4, label: 'Breathe Out', color: 'bg-purple-500' },
    hold2: { duration: 4, label: 'Hold', color: 'bg-green-500' }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      // Move to next phase
      if (currentPhase === 'inhale') {
        setCurrentPhase('hold');
        setTimeLeft(phases.hold.duration);
      } else if (currentPhase === 'hold') {
        setCurrentPhase('exhale');
        setTimeLeft(phases.exhale.duration);
      } else if (currentPhase === 'exhale') {
        setCurrentPhase('hold2');
        setTimeLeft(phases.hold2.duration);
      } else if (currentPhase === 'hold2') {
        // Complete cycle
        if (cycle < totalCycles) {
          setCycle(prev => prev + 1);
          setCurrentPhase('inhale');
          setTimeLeft(phases.inhale.duration);
        } else {
          // Exercise complete
          setIsActive(false);
          setCurrentPhase('inhale');
          setTimeLeft(phases.inhale.duration);
          setCycle(1);
        }
      }
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft, currentPhase, cycle, totalCycles]);

  const startExercise = () => {
    setIsActive(true);
    setCurrentPhase('inhale');
    setTimeLeft(phases.inhale.duration);
    setCycle(1);
  };

  const pauseExercise = () => {
    setIsActive(false);
  };

  const resetExercise = () => {
    setIsActive(false);
    setCurrentPhase('inhale');
    setTimeLeft(phases.inhale.duration);
    setCycle(1);
  };

  const getPhaseColor = () => {
    return phases[currentPhase].color;
  };

  const getProgressPercentage = () => {
    const totalTime = phases[currentPhase].duration;
    return ((totalTime - timeLeft) / totalTime) * 100;
  };

  const getTotalProgress = () => {
    return (cycle / totalCycles) * 100;
  };

  return (
    <Card className="bg-gradient-card border-0 shadow-soft max-w-md mx-auto">
      <CardHeader className="text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Heart className="w-6 h-6 text-primary" />
          <CardTitle className="text-xl font-display">Box Breathing Exercise</CardTitle>
          <Sparkles className="w-5 h-5 text-primary" />
        </div>
        <p className="text-sm text-muted-foreground">
          A simple breathing technique to reduce stress and anxiety
        </p>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Current Phase Display */}
        <div className="text-center">
          <div className={`w-32 h-32 mx-auto rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4 transition-all duration-500 ${getPhaseColor()}`}>
            {phases[currentPhase].label}
          </div>
          <div className="text-3xl font-display font-bold text-primary">
            {timeLeft}s
          </div>
          <p className="text-sm text-muted-foreground">
            Phase {Object.keys(phases).indexOf(currentPhase) + 1} of 4
          </p>
        </div>

        {/* Phase Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Phase Progress</span>
            <span>{Math.round(getProgressPercentage())}%</span>
          </div>
          <Progress value={getProgressPercentage()} className="h-2" />
        </div>

        {/* Overall Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Overall Progress</span>
            <span>Cycle {cycle} of {totalCycles}</span>
          </div>
          <Progress value={getTotalProgress()} className="h-2" />
        </div>

        {/* Instructions */}
        <div className="bg-muted/50 rounded-lg p-4">
          <h4 className="font-semibold mb-2">How it works:</h4>
          <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
            <li>Breathe in for 4 seconds</li>
            <li>Hold for 4 seconds</li>
            <li>Breathe out for 4 seconds</li>
            <li>Hold for 4 seconds</li>
            <li>Repeat {totalCycles} times</li>
          </ol>
        </div>

        {/* Controls */}
        <div className="flex gap-3 justify-center">
          {!isActive ? (
            <Button 
              onClick={startExercise} 
              variant="hero" 
              size="lg"
              className="font-semibold"
            >
              <Play className="w-5 h-5 mr-2" />
              Start Exercise
            </Button>
          ) : (
            <Button 
              onClick={pauseExercise} 
              variant="outline" 
              size="lg"
              className="font-semibold"
            >
              <Pause className="w-5 h-5 mr-2" />
              Pause
            </Button>
          )}
          
          <Button 
            onClick={resetExercise} 
            variant="outline" 
            size="lg"
            className="font-semibold"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Reset
          </Button>
        </div>

        {/* Benefits */}
        <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
          <h4 className="font-semibold text-primary mb-2">Benefits:</h4>
          <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
            <li>Reduces stress and anxiety</li>
            <li>Improves focus and concentration</li>
            <li>Lowers blood pressure</li>
            <li>Promotes relaxation</li>
          </ul>
        </div>

        {onClose && (
          <Button 
            onClick={onClose} 
            variant="outline" 
            className="w-full"
          >
            Close
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default BreathingExercise;

