import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Home,
  BookOpen,
  Heart,
  Brain,
  Users,
  Phone,
  Globe,
  Target,
  Sparkles,
  ArrowRight,
  ExternalLink,
  GraduationCap,
  Coffee,
  TreePine,
  Music,
  PenTool,
  Zap,
  Lightbulb,
  Star,
  Clock,
  CheckCircle,
  TrendingUp
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import BottomNavigation from "@/components/BottomNavigation";
import aiService, { PersonalizedRecommendation } from "@/lib/ai-service";

interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: any;
  link?: string;
  isExternal?: boolean;
  tags: string[];
  aiGenerated?: boolean;
  difficulty?: 'easy' | 'medium' | 'hard';
  duration?: string;
  benefits?: string[];
}

const Resources = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [moodEntries, setMoodEntries] = useState<any[]>([]);
  const [aiRecommendations, setAiRecommendations] = useState<PersonalizedRecommendation[]>([]);
  const [isLoadingAI, setIsLoadingAI] = useState(false);

  // Load user data on component mount
  useEffect(() => {
    const savedEntries = localStorage.getItem('mindbridge_mood_entries');
    if (savedEntries) {
      const entries = JSON.parse(savedEntries).map((entry: any) => ({
        ...entry,
        date: new Date(entry.date)
      }));
      setMoodEntries(entries);
    }

    // Generate AI recommendations
    generateAIRecommendations();
  }, []);

  const generateAIRecommendations = async () => {
    setIsLoadingAI(true);
    try {
      const weeklyAvg = getWeeklyAverage();
      const recentActivities = moodEntries.slice(-5).map(e => e.note).filter(Boolean);
      
      const recs = await aiService.generateRecommendations({
        mood: weeklyAvg,
        recentActivities,
        stressLevel: Math.max(0, 5 - weeklyAvg),
        availableTime: "15-60 minutes"
      });
      
      setAiRecommendations(recs);
    } catch (error) {
      console.error('Error generating AI recommendations:', error);
    } finally {
      setIsLoadingAI(false);
    }
  };

  const getWeeklyAverage = () => {
    if (moodEntries.length === 0) return 3;
    
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const weekEntries = moodEntries.filter(entry => entry.date >= oneWeekAgo);
    if (weekEntries.length === 0) return 3;
    
    const average = weekEntries.reduce((sum, entry) => sum + entry.mood, 0) / weekEntries.length;
    return Math.round(average * 10) / 10;
  };

  const categories = [
    { id: "all", label: "All Resources", icon: Globe },
    { id: "crisis", label: "Crisis Support", icon: Heart },
    { id: "coping", label: "Coping Strategies", icon: Brain },
    { id: "academic", label: "Academic Stress", icon: GraduationCap },
    { id: "social", label: "Social Wellness", icon: Users },
    { id: "self-care", label: "Self-Care", icon: Sparkles },
    { id: "ai-recommended", label: "AI Recommended", icon: Zap }
  ];

  const baseResources: Resource[] = [
    // Crisis Support
    {
      id: "1",
      title: "National Suicide Prevention Lifeline",
      description: "24/7 suicide prevention and crisis support",
      category: "crisis",
      icon: Phone,
      link: "tel:988",
      isExternal: false,
      tags: ["crisis", "suicide", "24/7", "hotline"]
    },
    {
      id: "2",
      title: "Crisis Text Line",
      description: "Text HOME to 741741 for crisis support",
      category: "crisis",
      icon: Phone,
      link: "sms:741741",
      isExternal: false,
      tags: ["crisis", "text", "24/7", "support"]
    },
    {
      id: "3",
      title: "Emergency Services",
      description: "Call 911 for immediate emergency assistance",
      category: "crisis",
      icon: Phone,
      link: "tel:911",
      isExternal: false,
      tags: ["emergency", "911", "immediate"]
    },

    // Coping Strategies
    {
      id: "4",
      title: "5-4-3-2-1 Grounding Technique",
      description: "A simple grounding exercise to help with anxiety and panic attacks",
      category: "coping",
      icon: Target,
      link: undefined,
      isExternal: false,
      tags: ["grounding", "anxiety", "panic", "technique"],
      difficulty: "easy",
      duration: "5 minutes",
      benefits: ["Reduces anxiety", "Brings you to present moment", "Easy to remember"]
    },
    {
      id: "5",
      title: "Box Breathing",
      description: "A breathing technique to calm your nervous system",
      category: "coping",
      icon: Heart,
      link: undefined,
      isExternal: false,
      tags: ["breathing", "calm", "technique", "stress"],
      difficulty: "easy",
      duration: "5-10 minutes",
      benefits: ["Calms nervous system", "Reduces stress", "Improves focus"]
    },
    {
      id: "6",
      title: "Progressive Muscle Relaxation",
      description: "Systematically tense and relax muscle groups to reduce tension",
      category: "coping",
      icon: Target,
      link: undefined,
      isExternal: false,
      tags: ["relaxation", "muscles", "tension", "stress"],
      difficulty: "medium",
      duration: "15-20 minutes",
      benefits: ["Reduces muscle tension", "Promotes relaxation", "Improves sleep"]
    },

    // Academic Stress
    {
      id: "7",
      title: "Study Break Strategies",
      description: "Effective ways to take breaks during study sessions",
      category: "academic",
      icon: GraduationCap,
      link: undefined,
      isExternal: false,
      tags: ["study", "breaks", "productivity", "stress"],
      difficulty: "easy",
      duration: "5-15 minutes",
      benefits: ["Improves focus", "Reduces mental fatigue", "Better retention"]
    },
    {
      id: "8",
      title: "Time Management Tips",
      description: "Strategies for managing academic workload and deadlines",
      category: "academic",
      icon: Target,
      link: undefined,
      isExternal: false,
      tags: ["time", "management", "deadlines", "organization"],
      difficulty: "medium",
      duration: "30 minutes planning",
      benefits: ["Reduces stress", "Improves productivity", "Better work-life balance"]
    },
    {
      id: "9",
      title: "Test Anxiety Management",
      description: "Techniques to reduce anxiety before and during exams",
      category: "academic",
      icon: Brain,
      link: undefined,
      isExternal: false,
      tags: ["test", "anxiety", "exams", "stress"],
      difficulty: "medium",
      duration: "10-20 minutes",
      benefits: ["Reduces test anxiety", "Improves performance", "Builds confidence"]
    },

    // Social Wellness
    {
      id: "10",
      title: "Building Social Connections",
      description: "Tips for making friends and building relationships in college",
      category: "social",
      icon: Users,
      link: undefined,
      isExternal: false,
      tags: ["social", "friends", "relationships", "college"],
      difficulty: "medium",
      duration: "Ongoing",
      benefits: ["Reduces loneliness", "Builds support network", "Improves mood"]
    },
    {
      id: "11",
      title: "Social Anxiety Support",
      description: "Strategies for managing social anxiety in academic settings",
      category: "social",
      icon: Brain,
      link: undefined,
      isExternal: false,
      tags: ["social", "anxiety", "support", "college"],
      difficulty: "hard",
      duration: "15-30 minutes",
      benefits: ["Reduces social anxiety", "Builds confidence", "Improves interactions"]
    },
    {
      id: "12",
      title: "Campus Activities Guide",
      description: "Finding and joining clubs and organizations that match your interests",
      category: "social",
      icon: Users,
      link: undefined,
      isExternal: false,
      tags: ["campus", "activities", "clubs", "involvement"],
      difficulty: "easy",
      duration: "1-2 hours",
      benefits: ["Builds community", "Develops interests", "Reduces isolation"]
    },

    // Self-Care
    {
      id: "13",
      title: "Daily Self-Care Routine",
      description: "Simple self-care practices you can incorporate into your daily life",
      category: "self-care",
      icon: Sparkles,
      link: undefined,
      isExternal: false,
      tags: ["self-care", "routine", "daily", "wellness"],
      difficulty: "easy",
      duration: "15-30 minutes",
      benefits: ["Improves mood", "Reduces stress", "Builds healthy habits"]
    },
    {
      id: "14",
      title: "Mindfulness Meditation",
      description: "Basic mindfulness techniques for stress reduction",
      category: "self-care",
      icon: Brain,
      link: undefined,
      isExternal: false,
      tags: ["mindfulness", "meditation", "stress", "relaxation"],
      difficulty: "medium",
      duration: "10-20 minutes",
      benefits: ["Reduces stress", "Improves focus", "Promotes calm"]
    },
    {
      id: "15",
      title: "Physical Wellness",
      description: "The connection between physical health and mental wellbeing",
      category: "self-care",
      icon: Heart,
      link: undefined,
      isExternal: false,
      tags: ["physical", "health", "exercise", "wellness"],
      difficulty: "medium",
      duration: "30-60 minutes",
      benefits: ["Improves mood", "Reduces stress", "Better sleep"]
    }
  ];

  // Convert AI recommendations to resources
  const aiResources: Resource[] = aiRecommendations.map((rec, index) => ({
    id: `ai-${index}`,
    title: rec.title,
    description: rec.description,
    category: "ai-recommended",
    icon: rec.type === 'activity' ? Target : rec.type === 'technique' ? Brain : rec.type === 'resource' ? BookOpen : Heart,
    link: undefined,
    isExternal: false,
    tags: [rec.type, rec.difficulty, rec.duration, ...rec.benefits.slice(0, 2)],
    aiGenerated: true,
    difficulty: rec.difficulty,
    duration: rec.duration,
    benefits: rec.benefits
  }));

  // Combine base resources with AI recommendations
  const allResources = [...baseResources, ...aiResources];

  const filteredResources = selectedCategory === "all" 
    ? allResources 
    : allResources.filter(resource => resource.category === selectedCategory);

  const handleResourceClick = (resource: Resource) => {
    if (resource.link) {
      if (resource.isExternal) {
        window.open(resource.link, '_blank');
      } else {
        window.open(resource.link);
      }
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-700 border-green-200';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'hard': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-slate-200/50 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => navigate('/')}
                className="hover:bg-slate-100 rounded-xl"
              >
                <Home className="w-5 h-5" />
              </Button>
              
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Resources</h1>
                  <p className="text-sm text-slate-500">AI-Powered mental health tools & support</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                onClick={() => navigate('/chat')}
                className="border-slate-300 hover:bg-slate-50 hover:border-slate-400"
              >
                <Brain className="w-4 h-4 mr-2" />
                Chat with AI
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8 max-w-6xl">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
          </div>
          <h2 className="text-4xl font-bold mb-4 text-slate-800">
            Mental Health{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Resources</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive tools, strategies, and AI-powered recommendations designed for everyone seeking mental health support
          </p>
        </div>

        {/* AI Insights Banner */}
        {moodEntries.length > 0 && (
          <div className="mb-8 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/50 shadow-xl shadow-slate-200/50">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-slate-800 mb-1">AI-Powered Recommendations</h3>
                <p className="text-slate-600">
                  Based on your mood patterns, we've curated personalized resources to support your mental health journey.
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={generateAIRecommendations}
                disabled={isLoadingAI}
                className="border-slate-300 hover:bg-slate-50 hover:border-slate-400"
              >
                {isLoadingAI ? (
                  <>
                    <div className="w-4 h-4 border-2 border-slate-400 border-t-transparent rounded-full animate-spin mr-2"></div>
                    Updating...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 mr-2" />
                    Refresh
                  </>
                )}
              </Button>
            </div>
          </div>
        )}

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3 justify-center">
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
                  {category.id === 'ai-recommended' && aiRecommendations.length > 0 && (
                    <Badge className="ml-1 bg-white/20 text-white border-white/30">
                      {aiRecommendations.length}
                    </Badge>
                  )}
                </Button>
              );
            })}
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource) => {
            const Icon = resource.icon;
            return (
              <Card 
                key={resource.id} 
                className={`group bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500 hover:scale-105 ${
                  resource.aiGenerated ? 'ring-2 ring-purple-200' : ''
                }`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 ${
                      resource.aiGenerated 
                        ? 'bg-gradient-to-br from-purple-500 to-pink-500' 
                        : 'bg-gradient-to-br from-blue-500 to-purple-500'
                    }`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex items-center gap-2">
                      {resource.aiGenerated && (
                        <Badge className="bg-purple-100 text-purple-700 border-purple-200 text-xs">
                          <Zap className="w-3 h-3 mr-1" />
                          AI
                        </Badge>
                      )}
                      {resource.link && (
                        <Badge variant="outline" className="text-xs border-slate-300">
                          {resource.isExternal ? "External" : "Action"}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <CardTitle className="text-lg font-bold group-hover:text-blue-600 transition-all duration-300 text-slate-800">
                    {resource.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-slate-600 leading-relaxed">
                    {resource.description}
                  </p>
                  
                  {/* Resource Details */}
                  {(resource.difficulty || resource.duration) && (
                    <div className="flex items-center gap-3 text-sm">
                      {resource.difficulty && (
                        <Badge className={`text-xs ${getDifficultyColor(resource.difficulty)}`}>
                          {resource.difficulty}
                        </Badge>
                      )}
                      {resource.duration && (
                        <div className="flex items-center gap-1 text-slate-500">
                          <Clock className="w-3 h-3" />
                          {resource.duration}
                        </div>
                      )}
                    </div>
                  )}
                  
                  {/* Benefits */}
                  {resource.benefits && resource.benefits.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-slate-700">Benefits:</p>
                      <div className="space-y-1">
                        {resource.benefits.slice(0, 3).map((benefit, index) => (
                          <div key={index} className="flex items-center gap-2 text-xs text-slate-600">
                            <CheckCircle className="w-3 h-3 text-green-500" />
                            {benefit}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex flex-wrap gap-2">
                    {resource.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs bg-slate-100 text-slate-700 border-slate-200">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  {resource.link ? (
                    <Button 
                      onClick={() => handleResourceClick(resource)}
                      variant="outline" 
                      size="sm" 
                      className="w-full border-slate-300 hover:bg-slate-50 hover:border-slate-400 group-hover:bg-blue-50 group-hover:border-blue-300 group-hover:text-blue-700 transition-colors"
                    >
                      {resource.isExternal ? (
                        <>
                          Visit Resource
                          <ExternalLink className="w-4 h-4 ml-2" />
                        </>
                      ) : (
                        <>
                          Take Action
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  ) : (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full border-slate-300 hover:bg-slate-50 hover:border-slate-400 group-hover:bg-blue-50 group-hover:border-blue-300 group-hover:text-blue-700 transition-colors"
                      onClick={() => navigate('/chat')}
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="mt-16 text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-200/50 shadow-xl shadow-slate-200/50">
            <h3 className="text-2xl font-bold mb-4 text-slate-800">
              Need Personalized Support?
            </h3>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              Our AI companion is here to provide personalized advice, coping strategies, and emotional support tailored to your specific situation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25 font-semibold"
                size="lg"
                onClick={() => navigate('/chat')}
              >
                <Brain className="w-5 h-5 mr-2" />
                Chat with AI Companion
                <Sparkles className="w-4 h-4 ml-2" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => navigate('/mood-tracker')}
                className="border-slate-300 hover:bg-slate-50 hover:border-slate-400 font-semibold"
              >
                <Heart className="w-5 h-5 mr-2" />
                Track Your Mood
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Navigation for Mobile */}
      <BottomNavigation />
    </div>
  );
};

export default Resources;

