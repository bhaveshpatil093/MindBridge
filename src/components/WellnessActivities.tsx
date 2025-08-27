import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Activity,
  Heart,
  Brain,
  Music,
  BookOpen,
  Palette,
  TreePine,
  Coffee,
  Users,
  Timer,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  CheckCircle,
  Clock,
  Star,
  Zap,
  Sparkles
} from "lucide-react";

interface WellnessActivity {
  id: string;
  title: string;
  description: string;
  category: 'mindfulness' | 'exercise' | 'creative' | 'social' | 'nature' | 'relaxation';
  duration: number; // minutes
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  benefits: string[];
  instructions: string[];
  isCompleted: boolean;
  lastCompleted?: Date;
  completionCount: number;
  rating: number;
}

interface ExerciseSession {
  id: string;
  activityId: string;
  startTime: Date;
  endTime?: Date;
  duration: number;
  isActive: boolean;
}

const WellnessActivities = () => {
  const [activities, setActivities] = useState<WellnessActivity[]>([]);
  const [activeSession, setActiveSession] = useState<ExerciseSession | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [showCompleted, setShowCompleted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  const categories = [
    { id: "all", label: "All Activities", icon: Activity, color: "bg-blue-100 text-blue-700" },
    { id: "mindfulness", label: "Mindfulness", icon: Brain, color: "bg-green-100 text-green-700" },
    { id: "exercise", label: "Exercise", icon: Heart, color: "bg-red-100 text-red-700" },
    { id: "creative", label: "Creative", icon: Palette, color: "bg-purple-100 text-purple-700" },
    { id: "social", label: "Social", icon: Users, color: "bg-pink-100 text-pink-700" },
    { id: "nature", label: "Nature", icon: TreePine, color: "bg-emerald-100 text-emerald-700" },
    { id: "relaxation", label: "Relaxation", icon: Coffee, color: "bg-amber-100 text-amber-700" }
  ];

  const difficultyColors = {
    beginner: "bg-green-100 text-green-700 border-green-200",
    intermediate: "bg-yellow-100 text-yellow-700 border-yellow-200",
    advanced: "bg-red-100 text-red-700 border-red-200"
  };

  // Load sample data on component mount
  useEffect(() => {
    const sampleActivities: WellnessActivity[] = [
      {
        id: "1",
        title: "5-Minute Breathing Exercise",
        description: "A quick breathing exercise to reduce stress and increase focus",
        category: "mindfulness",
        duration: 5,
        difficulty: "beginner",
        benefits: ["Reduces stress", "Improves focus", "Calms the mind"],
        instructions: [
          "Find a comfortable seated position",
          "Close your eyes and take a deep breath in through your nose",
          "Hold for 4 seconds, then exhale slowly through your mouth",
          "Repeat for 5 minutes"
        ],
        isCompleted: false,
        completionCount: 0,
        rating: 4.8
      },
      {
        id: "2",
        title: "Mindful Walking",
        description: "Take a walk while practicing mindfulness and awareness",
        category: "mindfulness",
        duration: 20,
        difficulty: "beginner",
        benefits: ["Reduces anxiety", "Improves mood", "Increases awareness"],
        instructions: [
          "Choose a safe walking path",
          "Walk at a comfortable pace",
          "Focus on the sensation of your feet touching the ground",
          "Notice the sights, sounds, and smells around you"
        ],
        isCompleted: false,
        completionCount: 0,
        rating: 4.6
      },
      {
        id: "3",
        title: "Creative Journaling",
        description: "Express your thoughts and feelings through creative writing",
        category: "creative",
        duration: 15,
        difficulty: "beginner",
        benefits: ["Self-expression", "Emotional processing", "Creativity boost"],
        instructions: [
          "Get a journal and pen",
          "Write freely without worrying about grammar or structure",
          "Express your current thoughts and feelings",
          "Try different writing prompts if you're stuck"
        ],
        isCompleted: false,
        completionCount: 0,
        rating: 4.7
      },
      {
        id: "4",
        title: "Nature Connection",
        description: "Spend time in nature to improve mental well-being",
        category: "nature",
        duration: 30,
        difficulty: "beginner",
        benefits: ["Reduces stress", "Improves mood", "Connects with nature"],
        instructions: [
          "Find a natural setting (park, garden, forest)",
          "Leave your phone behind or put it on silent",
          "Take time to observe and appreciate your surroundings",
          "Practice deep breathing while in nature"
        ],
        isCompleted: false,
        completionCount: 0,
        rating: 4.9
      },
      {
        id: "5",
        title: "Progressive Muscle Relaxation",
        description: "Systematically relax each muscle group to reduce tension",
        category: "relaxation",
        duration: 10,
        difficulty: "intermediate",
        benefits: ["Reduces muscle tension", "Promotes relaxation", "Improves sleep"],
        instructions: [
          "Find a quiet, comfortable place to sit or lie down",
          "Start with your toes and work up to your head",
          "Tense each muscle group for 5 seconds, then relax",
          "Focus on the feeling of relaxation"
        ],
        isCompleted: false,
        completionCount: 0,
        rating: 4.5
      }
    ];

    setActivities(sampleActivities);
  }, []);

  // Timer effect for active sessions
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (activeSession && activeSession.isActive) {
      interval = setInterval(() => {
        setCurrentTime(prev => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [activeSession]);

  const startActivity = (activity: WellnessActivity) => {
    const newSession: ExerciseSession = {
      id: Date.now().toString(),
      activityId: activity.id,
      startTime: new Date(),
      duration: 0,
      isActive: true
    };
    
    setActiveSession(newSession);
    setCurrentTime(0);
  };

  const pauseActivity = () => {
    if (activeSession) {
      setActiveSession(prev => prev ? { ...prev, isActive: false } : null);
    }
  };

  const resumeActivity = () => {
    if (activeSession) {
      setActiveSession(prev => prev ? { ...prev, isActive: true } : null);
    }
  };

  const completeActivity = (activityId: string) => {
    const updatedActivities = activities.map(activity => {
      if (activity.id === activityId) {
        return {
          ...activity,
          isCompleted: true,
          lastCompleted: new Date(),
          completionCount: activity.completionCount + 1
        };
      }
      return activity;
    });
    
    setActivities(updatedActivities);
    localStorage.setItem('mindbridge_wellness_activities', JSON.stringify(updatedActivities));
    
    if (activeSession && activeSession.activityId === activityId) {
      setActiveSession(prev => prev ? { ...prev, isActive: false, endTime: new Date() } : null);
    }
  };

  const filteredActivities = activities.filter(activity => 
    (selectedCategory === "all" || activity.category === selectedCategory) &&
    (showCompleted || !activity.isCompleted)
  );

  const getTotalCompleted = () => activities.filter(a => a.isCompleted).length;
  const getTotalTime = () => activities.reduce((sum, a) => sum + (a.isCompleted ? a.duration : 0), 0);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/25 mx-auto mb-4">
          <Activity className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-2">
          Wellness Activities & Exercises
        </h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Discover activities and exercises to improve your mental health and well-being
        </p>
      </div>

      {/* Progress Overview */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-emerald-500 to-teal-500 text-white border-0 shadow-xl shadow-emerald-500/25">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">{getTotalCompleted()}</div>
            <div className="text-sm opacity-90">Activities Completed</div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-slate-800">{getTotalTime()}</div>
            <div className="text-sm text-slate-600">Total Minutes</div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-slate-800">{activities.length}</div>
            <div className="text-sm text-slate-600">Available Activities</div>
          </CardContent>
        </Card>
      </div>

      {/* Active Session Timer */}
      {activeSession && (
        <Card className="bg-gradient-to-br from-blue-500 to-purple-500 text-white border-0 shadow-xl shadow-blue-500/25">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
              <Timer className="w-5 h-5" />
              Active Session
            </CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">{formatTime(currentTime)}</div>
              <div className="text-sm opacity-90">
                {activities.find(a => a.id === activeSession.activityId)?.title}
              </div>
            </div>
            
            <div className="flex justify-center gap-3">
              {activeSession.isActive ? (
                <Button 
                  onClick={pauseActivity}
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10"
                >
                  <Pause className="w-4 h-4 mr-2" />
                  Pause
                </Button>
              ) : (
                <Button 
                  onClick={resumeActivity}
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Resume
                </Button>
              )}
              
              <Button 
                onClick={() => completeActivity(activeSession.activityId)}
                className="bg-white text-blue-600 hover:bg-blue-50"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Complete
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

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
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-500/25' 
                  : 'border-slate-300 hover:bg-slate-50 hover:border-slate-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              {category.label}
            </Button>
          );
        })}
      </div>

      {/* Show Completed Toggle */}
      <div className="flex justify-center">
        <Button
          variant="outline"
          onClick={() => setShowCompleted(!showCompleted)}
          className="border-slate-300 hover:bg-slate-50 hover:border-slate-400"
        >
          {showCompleted ? 'Hide' : 'Show'} Completed Activities
        </Button>
      </div>

      {/* Activities List */}
      <div className="space-y-4">
        {filteredActivities.map((activity) => (
          <Card key={activity.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
                      {activity.category === 'mindfulness' ? <Brain className="w-6 h-6 text-white" /> :
                       activity.category === 'exercise' ? <Heart className="w-6 h-6 text-white" /> :
                       activity.category === 'creative' ? <Palette className="w-6 h-6 text-white" /> :
                       activity.category === 'social' ? <Users className="w-6 h-6 text-white" /> :
                       activity.category === 'nature' ? <TreePine className="w-6 h-6 text-white" /> :
                       <Coffee className="w-6 h-6 text-white" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <CardTitle className="text-lg font-bold text-slate-800">
                          {activity.title}
                        </CardTitle>
                        <Badge className={`text-xs ${difficultyColors[activity.difficulty]}`}>
                          {activity.difficulty}
                        </Badge>
                        {activity.isCompleted && (
                          <Badge className="text-xs bg-green-100 text-green-700 border-green-200">
                            Completed
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-slate-600">{activity.description}</p>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center gap-1 text-sm text-slate-600 mb-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    {activity.rating}
                  </div>
                  <div className="text-sm text-slate-500">
                    {activity.duration} min
                  </div>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Benefits */}
              <div className="space-y-2">
                <h4 className="font-semibold text-slate-700 text-sm">Benefits</h4>
                <div className="flex flex-wrap gap-2">
                  {activity.benefits.map((benefit, index) => (
                    <Badge key={index} variant="secondary" className="text-xs bg-green-50 text-green-700 border-green-200">
                      {benefit}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Instructions */}
              <div className="space-y-2">
                <h4 className="font-semibold text-slate-700 text-sm">Instructions</h4>
                <ol className="list-decimal list-inside space-y-1 text-sm text-slate-600">
                  {activity.instructions.map((instruction, index) => (
                    <li key={index}>{instruction}</li>
                  ))}
                </ol>
              </div>

              {/* Completion Stats */}
              {activity.isCompleted && (
                <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-green-700">
                      Completed {activity.completionCount} time{activity.completionCount !== 1 ? 's' : ''}
                    </span>
                    <span className="text-green-600">
                      Last: {activity.lastCompleted?.toLocaleDateString()}
                    </span>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3">
                {!activity.isCompleted ? (
                  <Button 
                    onClick={() => startActivity(activity)}
                    disabled={activeSession !== null}
                    className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg shadow-emerald-500/25"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Start Activity
                  </Button>
                ) : (
                  <Button 
                    onClick={() => startActivity(activity)}
                    disabled={activeSession !== null}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Do Again
                  </Button>
                )}
                
                <Button variant="outline" className="border-slate-300 hover:bg-slate-50">
                  <Star className="w-4 h-4 mr-2" />
                  Rate
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* No Activities Message */}
      {filteredActivities.length === 0 && (
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
          <CardContent className="p-8 text-center">
            <Activity className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-600 mb-2">No activities found</h3>
            <p className="text-slate-500">
              {selectedCategory === "all" 
                ? "Try adjusting your filters or check back later for new activities."
                : `No ${categories.find(c => c.id === selectedCategory)?.label.toLowerCase()} activities available.`
              }
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default WellnessActivities;
