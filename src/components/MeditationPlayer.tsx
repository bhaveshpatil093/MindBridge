import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX,
  Heart,
  Brain,
  Leaf,
  Moon,
  Sun,
  Waves,
  Music,
  Timer,
  Target,
  CheckCircle
} from "lucide-react";

interface MeditationSession {
  id: string;
  title: string;
  description: string;
  duration: number; // in minutes
  category: 'mindfulness' | 'sleep' | 'stress' | 'focus' | 'anxiety' | 'gratitude';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  icon: any;
  benefits: string[];
}

const MeditationPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSession, setCurrentSession] = useState<MeditationSession | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [showPlayer, setShowPlayer] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const progressInterval = useRef<NodeJS.Timeout | null>(null);

  const meditationSessions: MeditationSession[] = [
    {
      id: "1",
      title: "Mindful Breathing",
      description: "A simple breathing meditation to center yourself and find calm",
      duration: 5,
      category: "mindfulness",
      difficulty: "beginner",
      icon: Heart,
      benefits: ["Reduces stress", "Improves focus", "Calms mind"]
    },
    {
      id: "2",
      title: "Body Scan Relaxation",
      description: "Progressive relaxation through body awareness",
      duration: 10,
      category: "stress",
      difficulty: "beginner",
      icon: Target,
      benefits: ["Releases tension", "Promotes relaxation", "Improves sleep"]
    },
    {
      id: "3",
      title: "Loving Kindness",
      description: "Cultivate compassion for yourself and others",
      duration: 15,
      category: "gratitude",
      difficulty: "intermediate",
      icon: Heart,
      benefits: ["Increases empathy", "Reduces negative emotions", "Builds connection"]
    },
    {
      id: "4",
      title: "Sleep Preparation",
      description: "Gentle meditation to prepare your mind for restful sleep",
      duration: 20,
      category: "sleep",
      difficulty: "beginner",
      icon: Moon,
      benefits: ["Improves sleep quality", "Reduces insomnia", "Calms racing thoughts"]
    },
    {
      id: "5",
      title: "Focus & Concentration",
      description: "Sharpen your attention and improve mental clarity",
      duration: 12,
      category: "focus",
      difficulty: "intermediate",
      icon: Brain,
      benefits: ["Enhances concentration", "Improves productivity", "Reduces distractions"]
    },
    {
      id: "6",
      title: "Anxiety Relief",
      description: "Specific techniques to manage anxiety and worry",
      duration: 18,
      category: "anxiety",
      difficulty: "intermediate",
      icon: Leaf,
      benefits: ["Reduces anxiety", "Promotes calm", "Builds resilience"]
    }
  ];

  const categories = [
    { id: "all", label: "All Sessions", icon: Brain },
    { id: "mindfulness", label: "Mindfulness", icon: Heart },
    { id: "sleep", label: "Sleep", icon: Moon },
    { id: "stress", label: "Stress Relief", icon: Leaf },
    { id: "focus", label: "Focus", icon: Target },
    { id: "anxiety", label: "Anxiety", icon: Brain },
    { id: "gratitude", label: "Gratitude", icon: Heart }
  ];

  const filteredSessions = selectedCategory === "all" 
    ? meditationSessions 
    : meditationSessions.filter(session => session.category === selectedCategory);

  useEffect(() => {
    if (isPlaying && progressInterval.current) {
      progressInterval.current = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            handleSessionEnd();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else if (progressInterval.current) {
      clearInterval(progressInterval.current);
    }

    return () => {
      if (progressInterval.current) {
        clearInterval(progressInterval.current);
      }
    };
  }, [isPlaying, duration]);

  const handleSessionEnd = () => {
    setIsPlaying(false);
    setCurrentTime(0);
    if (progressInterval.current) {
      clearInterval(progressInterval.current);
    }
  };

  const startSession = (session: MeditationSession) => {
    setCurrentSession(session);
    setDuration(session.duration * 60);
    setCurrentTime(0);
    setIsPlaying(true);
    setShowPlayer(true);
  };

  const togglePlayPause = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
    }
  };

  const skipForward = () => {
    setCurrentTime(prev => Math.min(prev + 30, duration));
  };

  const skipBackward = () => {
    setCurrentTime(prev => Math.max(prev - 30, 0));
  };

  const handleVolumeChange = (value: number[]) => {
    const newVolume = value[0];
    setVolume(newVolume);
    if (newVolume === 0) {
      setIsMuted(true);
    } else {
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgressPercentage = () => {
    if (duration === 0) return 0;
    return (currentTime / duration) * 100;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-700 border-green-200';
      case 'intermediate': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'advanced': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Session Browser */}
      {!showPlayer && (
        <div className="space-y-6">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 ${
                    selectedCategory === category.id 
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25' 
                      : 'border-slate-300 hover:bg-slate-50 hover:border-slate-400'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {category.label}
                </Button>
              );
            })}
          </div>

          {/* Sessions Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSessions.map((session) => {
              const Icon = session.icon;
              return (
                <Card 
                  key={session.id} 
                  className="group bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500 hover:scale-105 cursor-pointer"
                  onClick={() => startSession(session)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <Badge className={`text-xs ${getDifficultyColor(session.difficulty)}`}>
                        {session.difficulty}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg font-bold group-hover:text-blue-600 transition-all duration-300 text-slate-800">
                      {session.title}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <p className="text-slate-600 leading-relaxed">
                      {session.description}
                    </p>
                    
                    <div className="flex items-center gap-3 text-sm">
                      <div className="flex items-center gap-1 text-slate-500">
                        <Timer className="w-3 h-3" />
                        {session.duration} min
                      </div>
                      <Badge className="text-xs bg-blue-100 text-blue-700 border-blue-200">
                        {session.category}
                      </Badge>
                    </div>
                    
                    {/* Benefits */}
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-slate-700">Benefits:</p>
                      <div className="space-y-1">
                        {session.benefits.map((benefit, index) => (
                          <div key={index} className="flex items-center gap-2 text-xs text-slate-600">
                            <CheckCircle className="w-3 h-3 text-green-500" />
                            {benefit}
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25"
                      size="sm"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Start Session
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Meditation Player */}
      {showPlayer && currentSession && (
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                  <currentSession.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl font-bold text-slate-800">
                    {currentSession.title}
                  </CardTitle>
                  <p className="text-sm text-slate-600">{currentSession.description}</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowPlayer(false)}
                className="text-slate-500 hover:text-slate-700"
              >
                ×
              </Button>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-slate-600">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${getProgressPercentage()}%` }}
                ></div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={skipBackward}
                className="w-12 h-12 border-slate-300 hover:bg-slate-50 hover:border-slate-400"
              >
                <SkipBack className="w-5 h-5" />
              </Button>
              
              <Button
                onClick={togglePlayPause}
                className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25 rounded-full"
              >
                {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8" />}
              </Button>
              
              <Button
                variant="outline"
                size="icon"
                onClick={skipForward}
                className="w-12 h-12 border-slate-300 hover:bg-slate-50 hover:border-slate-400"
              >
                <SkipForward className="w-5 h-5" />
              </Button>
            </div>

            {/* Volume Control */}
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleMute}
                className="w-8 h-8 text-slate-600 hover:text-slate-800"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </Button>
              <Slider
                value={[isMuted ? 0 : volume]}
                onValueChange={handleVolumeChange}
                max={100}
                step={1}
                className="flex-1"
              />
              <span className="text-sm text-slate-600 w-12 text-right">
                {isMuted ? 0 : volume}%
              </span>
            </div>

            {/* Session Info */}
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4 text-blue-500" />
                <span className="font-medium text-slate-800">Session Benefits</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {currentSession.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-slate-600">
                    <CheckCircle className="w-3 h-3 text-green-500" />
                    {benefit}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default MeditationPlayer;
