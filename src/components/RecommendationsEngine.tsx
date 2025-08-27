import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Lightbulb,
  Sparkles,
  Zap,
  Star,
  Heart,
  Clock,
  Target,
  TrendingUp,
  BookOpen,
  Users,
  Activity,
  Brain,
  Coffee,
  Music,
  Palette,
  TreePine,
  Shield,
  CheckCircle,
  ArrowRight,
  RefreshCw,
  Filter,
  Search,
  Minus,
  TrendingDown
} from "lucide-react";
import aiService from "@/lib/ai-service";

interface Recommendation {
  id: string;
  title: string;
  description: string;
  category: 'activity' | 'resource' | 'intervention' | 'lifestyle' | 'professional';
  type: string;
  priority: 'high' | 'medium' | 'low';
  confidence: number; // 0-100
  estimatedTime: number; // minutes
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  tags: string[];
  whyRecommended: string;
  expectedBenefits: string[];
  isCompleted: boolean;
  rating?: number;
  feedback?: string;
}

interface UserProfile {
  currentMood: number;
  stressLevel: number;
  recentActivities: string[];
  goals: string[];
  preferences: string[];
  availableTime: 'short' | 'medium' | 'long';
  energyLevel: 'low' | 'medium' | 'high';
}

const RecommendationsEngine = () => {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedPriority, setSelectedPriority] = useState<string>("all");
  const [isGeneratingRecommendations, setIsGeneratingRecommendations] = useState(false);
  const [showProfileForm, setShowProfileForm] = useState(false);

  const categories = [
    { id: "all", label: "All", icon: Sparkles, color: "bg-blue-100 text-blue-700" },
    { id: "activity", label: "Activities", icon: Activity, color: "bg-green-100 text-green-700" },
    { id: "resource", label: "Resources", icon: BookOpen, color: "bg-purple-100 text-purple-700" },
    { id: "intervention", label: "Interventions", icon: Shield, color: "bg-red-100 text-red-700" },
    { id: "lifestyle", label: "Lifestyle", icon: Heart, color: "bg-pink-100 text-pink-700" },
    { id: "professional", label: "Professional", icon: Users, color: "bg-indigo-100 text-indigo-700" }
  ];

  const priorities = [
    { id: "all", label: "All Priorities", color: "bg-slate-100 text-slate-700" },
    { id: "high", label: "High Priority", color: "bg-red-100 text-red-700" },
    { id: "medium", label: "Medium Priority", color: "bg-yellow-100 text-yellow-700" },
    { id: "low", label: "Low Priority", color: "bg-green-100 text-green-700" }
  ];

  const priorityColors = {
    high: "bg-red-100 text-red-700 border-red-200",
    medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
    low: "bg-green-100 text-green-700 border-green-200"
  };

  const difficultyColors = {
    beginner: "bg-green-100 text-green-700 border-green-200",
    intermediate: "bg-yellow-100 text-yellow-700 border-yellow-200",
    advanced: "bg-red-100 text-red-700 border-red-200"
  };

  // Load sample data on component mount
  useEffect(() => {
    const sampleProfile: UserProfile = {
      currentMood: 3,
      stressLevel: 4,
      recentActivities: ["mood tracking", "breathing exercises", "journaling"],
      goals: ["reduce anxiety", "improve sleep", "build resilience"],
      preferences: ["mindfulness", "nature", "creative activities"],
      availableTime: "medium",
      energyLevel: "medium"
    };

    const sampleRecommendations: Recommendation[] = [
      {
        id: "1",
        title: "Progressive Muscle Relaxation",
        description: "A systematic approach to relaxing your body and reducing physical tension",
        category: "intervention",
        type: "Relaxation Technique",
        priority: "high",
        confidence: 85,
        estimatedTime: 15,
        difficulty: "beginner",
        tags: ["relaxation", "stress-relief", "tension-release"],
        whyRecommended: "Based on your high stress level and preference for mindfulness",
        expectedBenefits: ["Reduced muscle tension", "Lower stress levels", "Better sleep quality"],
        isCompleted: false
      },
      {
        id: "2",
        title: "Nature Walk with Mindfulness",
        description: "Combine outdoor activity with mindfulness practices for enhanced well-being",
        category: "activity",
        type: "Outdoor Activity",
        priority: "medium",
        confidence: 78,
        estimatedTime: 30,
        difficulty: "beginner",
        tags: ["nature", "mindfulness", "exercise", "outdoor"],
        whyRecommended: "Aligns with your nature preference and current energy level",
        expectedBenefits: ["Reduced anxiety", "Improved mood", "Connection with nature"],
        isCompleted: false
      },
      {
        id: "3",
        title: "Creative Journaling Session",
        description: "Express your thoughts and feelings through creative writing and art",
        category: "activity",
        type: "Creative Expression",
        priority: "medium",
        confidence: 72,
        estimatedTime: 20,
        difficulty: "beginner",
        tags: ["creative", "self-expression", "emotional-processing"],
        whyRecommended: "Matches your creative preferences and journaling history",
        expectedBenefits: ["Emotional release", "Self-awareness", "Creativity boost"],
        isCompleted: false
      },
      {
        id: "4",
        title: "Sleep Hygiene Assessment",
        description: "Evaluate and improve your sleep environment and habits",
        category: "lifestyle",
        type: "Assessment",
        priority: "high",
        confidence: 90,
        estimatedTime: 10,
        difficulty: "beginner",
        tags: ["sleep", "assessment", "lifestyle"],
        whyRecommended: "Directly addresses your goal of improving sleep",
        expectedBenefits: ["Better sleep quality", "Improved energy", "Reduced stress"],
        isCompleted: false
      },
      {
        id: "5",
        title: "Cognitive Behavioral Therapy Resources",
        description: "Learn CBT techniques for managing anxiety and building resilience",
        category: "resource",
        type: "Educational",
        priority: "medium",
        confidence: 68,
        estimatedTime: 45,
        difficulty: "intermediate",
        tags: ["CBT", "anxiety-management", "resilience", "education"],
        whyRecommended: "Supports your goals of reducing anxiety and building resilience",
        expectedBenefits: ["Better anxiety management", "Improved coping skills", "Long-term resilience"],
        isCompleted: false
      }
    ];

    setUserProfile(sampleProfile);
    setRecommendations(sampleRecommendations);
  }, []);

  const generateNewRecommendations = async () => {
    if (!userProfile) return;

    setIsGeneratingRecommendations(true);
    try {
      const aiRecommendations = await aiService.generateRecommendations({
        mood: userProfile.currentMood,
        recentActivities: userProfile.recentActivities,
        stressLevel: userProfile.stressLevel,
        availableTime: userProfile.availableTime
      });

      // Convert AI recommendations to our format
      const newRecommendations: Recommendation[] = aiRecommendations.map((rec, index) => ({
        id: `ai-${Date.now()}-${index}`,
        title: rec.title,
        description: rec.description || "AI-generated recommendation based on your profile",
        category: "activity" as any,
        type: "AI Recommended",
        priority: "medium" as any,
        confidence: Math.floor(Math.random() * 30) + 70, // 70-100
        estimatedTime: Math.floor(Math.random() * 60) + 15, // 15-75 minutes
        difficulty: "beginner" as any,
        tags: rec.tags || ["ai-recommended"],
        whyRecommended: "Generated by AI based on your current needs and preferences",
        expectedBenefits: rec.benefits || ["Personalized support", "Evidence-based approach"],
        isCompleted: false
      }));

      setRecommendations(prev => [...newRecommendations, ...prev]);
    } catch (error) {
      console.error('Error generating AI recommendations:', error);
    } finally {
      setIsGeneratingRecommendations(false);
    }
  };

  const updateUserProfile = (updates: Partial<UserProfile>) => {
    if (userProfile) {
      setUserProfile({ ...userProfile, ...updates });
    }
  };

  const markRecommendationComplete = (id: string, rating: number, feedback: string) => {
    setRecommendations(prev => prev.map(rec => 
      rec.id === id 
        ? { ...rec, isCompleted: true, rating, feedback }
        : rec
    ));
  };

  const filteredRecommendations = recommendations.filter(rec => 
    (selectedCategory === "all" || rec.category === selectedCategory) &&
    (selectedPriority === "all" || rec.priority === selectedPriority)
  );

  const getRecommendationScore = (rec: Recommendation) => {
    // Calculate a score based on confidence, priority, and user profile match
    let score = rec.confidence;
    
    if (rec.priority === 'high') score += 20;
    else if (rec.priority === 'medium') score += 10;
    
    // Bonus for matching user preferences
    if (userProfile && rec.tags.some(tag => 
      userProfile.preferences.some(pref => pref.toLowerCase().includes(tag.toLowerCase()))
    )) {
      score += 15;
    }
    
    return Math.min(score, 100);
  };

  const sortedRecommendations = [...filteredRecommendations].sort((a, b) => 
    getRecommendationScore(b) - getRecommendationScore(a)
  );

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return <TrendingUp className="w-4 h-4" />;
      case 'medium': return <Minus className="w-4 h-4" />;
      case 'low': return <TrendingDown className="w-4 h-4" />;
      default: return <Minus className="w-4 h-4" />;
    }
  };

  if (!userProfile) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Lightbulb className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <p className="text-slate-500">Loading recommendations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-br from-yellow-600 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-yellow-500/25 mx-auto mb-4">
          <Lightbulb className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-2">
          Personalized Recommendations
        </h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          AI-powered suggestions tailored to your current needs, preferences, and goals
        </p>
      </div>

      {/* User Profile Summary */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-800 mb-3">Your Current Profile</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-red-500" />
                    <span className="text-slate-600">Mood: <span className="font-medium">{userProfile.currentMood}/5</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-orange-500" />
                    <span className="text-slate-600">Stress: <span className="font-medium">{userProfile.stressLevel}/5</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-500" />
                    <span className="text-slate-600">Time: <span className="font-medium capitalize">{userProfile.availableTime}</span></span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-purple-500" />
                    <span className="text-slate-600">Goals: <span className="font-medium">{userProfile.goals.length}</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-green-500" />
                    <span className="text-slate-600">Energy: <span className="font-medium capitalize">{userProfile.energyLevel}</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span className="text-slate-600">Preferences: <span className="font-medium">{userProfile.preferences.length}</span></span>
                  </div>
                </div>
              </div>
            </div>
            
            <Button
              onClick={() => setShowProfileForm(!showProfileForm)}
              variant="outline"
              className="border-blue-300 text-blue-600 hover:bg-blue-50"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Update Profile
            </Button>
          </div>

          {showProfileForm && (
            <div className="mt-6 p-4 bg-white rounded-lg border border-blue-200">
              <h4 className="font-semibold text-slate-700 mb-3">Update Your Profile</h4>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700">Current Mood (1-5)</label>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    value={userProfile.currentMood}
                    onChange={(e) => updateUserProfile({ currentMood: parseInt(e.target.value) })}
                    className="w-full p-2 border border-slate-300 rounded-lg mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">Stress Level (1-5)</label>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    value={userProfile.stressLevel}
                    onChange={(e) => updateUserProfile({ stressLevel: parseInt(e.target.value) })}
                    className="w-full p-2 border border-slate-300 rounded-lg mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">Available Time</label>
                  <select
                    value={userProfile.availableTime}
                    onChange={(e) => updateUserProfile({ availableTime: e.target.value as any })}
                    className="w-full p-2 border border-slate-300 rounded-lg mt-1"
                  >
                    <option value="short">Short (15-30 min)</option>
                    <option value="medium">Medium (30-60 min)</option>
                    <option value="long">Long (60+ min)</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* AI Recommendations Generator */}
      <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Generate New AI Recommendations</h3>
              <p className="text-slate-600 mb-4">
                Get fresh, personalized recommendations based on your updated profile and current needs
              </p>
              
              <Button
                onClick={generateNewRecommendations}
                disabled={isGeneratingRecommendations}
                className="bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 text-white shadow-lg shadow-yellow-500/25"
              >
                {isGeneratingRecommendations ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                ) : (
                  <Sparkles className="w-4 h-4 mr-2" />
                )}
                Generate AI Recommendations
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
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
                  ? 'bg-gradient-to-r from-yellow-600 to-orange-600 text-white shadow-lg shadow-yellow-500/25' 
                  : 'border-slate-300 hover:bg-slate-50 hover:border-slate-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              {category.label}
            </Button>
          );
        })}
        
        {priorities.map((priority) => (
          <Button
            key={priority.id}
            variant={selectedPriority === priority.id ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedPriority(priority.id)}
            className={`flex items-center gap-2 ${
              selectedPriority === priority.id 
                ? 'bg-gradient-to-r from-yellow-600 to-orange-600 text-white shadow-lg shadow-yellow-500/25' 
                : 'border-slate-300 hover:bg-slate-50 hover:border-slate-400'
            }`}
          >
            {priority.id !== "all" && getPriorityIcon(priority.id)}
            {priority.label}
          </Button>
        ))}
      </div>

      {/* Recommendations List */}
      <div className="space-y-4">
        {sortedRecommendations.map((recommendation) => {
          const score = getRecommendationScore(recommendation);
          const scoreColor = score >= 80 ? "text-green-600" : score >= 60 ? "text-yellow-600" : "text-red-600";
          
          return (
            <Card key={recommendation.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center">
                        {recommendation.category === 'activity' ? <Activity className="w-6 h-6 text-white" /> :
                         recommendation.category === 'resource' ? <BookOpen className="w-6 h-6 text-white" /> :
                         recommendation.category === 'intervention' ? <Shield className="w-6 h-6 text-white" /> :
                         recommendation.category === 'lifestyle' ? <Heart className="w-6 h-6 text-white" /> :
                         <Users className="w-6 h-6 text-white" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <CardTitle className="text-lg font-bold text-slate-800">
                            {recommendation.title}
                          </CardTitle>
                          <Badge className={`text-xs ${priorityColors[recommendation.priority]}`}>
                            {recommendation.priority}
                          </Badge>
                          <Badge className={`text-xs ${difficultyColors[recommendation.difficulty]}`}>
                            {recommendation.difficulty}
                          </Badge>
                          {recommendation.isCompleted && (
                            <Badge className="text-xs bg-green-100 text-green-700 border-green-200">
                              Completed
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-slate-600">{recommendation.description}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${scoreColor} mb-1`}>
                      {score}
                    </div>
                    <div className="text-sm text-slate-500">Score</div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Why Recommended */}
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-blue-800 text-sm mb-1">Why This Was Recommended</h4>
                  <p className="text-sm text-blue-700">{recommendation.whyRecommended}</p>
                </div>

                {/* Expected Benefits */}
                <div className="space-y-2">
                  <h4 className="font-semibold text-slate-700 text-sm">Expected Benefits</h4>
                  <div className="flex flex-wrap gap-2">
                    {recommendation.expectedBenefits.map((benefit, index) => (
                      <Badge key={index} variant="secondary" className="text-xs bg-green-50 text-green-700 border-green-200">
                        {benefit}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Tags and Details */}
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {recommendation.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="text-right text-sm text-slate-600">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {recommendation.estimatedTime} min
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-4 h-4" />
                      {recommendation.confidence}% confidence
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  {!recommendation.isCompleted ? (
                    <Button className="flex-1 bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 text-white shadow-lg shadow-yellow-500/25">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Try This
                    </Button>
                  ) : (
                    <Button 
                      variant="outline" 
                      className="flex-1 border-green-300 text-green-600 hover:bg-green-50"
                      disabled
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Completed
                    </Button>
                  )}
                  
                  <Button variant="outline" className="border-slate-300 hover:bg-slate-50">
                    <Heart className="w-4 h-4 mr-2" />
                    Save
                  </Button>
                  
                  <Button variant="outline" className="border-slate-300 hover:bg-slate-50">
                    <ArrowRight className="w-4 h-4 mr-2" />
                    Learn More
                  </Button>
                </div>

                {/* Completion Feedback */}
                {recommendation.isCompleted && (
                  <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-green-700">
                        <span className="font-medium">Rating:</span> {recommendation.rating}/5
                      </div>
                      <div className="text-sm text-green-600">
                        {recommendation.feedback}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* No Recommendations Message */}
      {sortedRecommendations.length === 0 && (
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
          <CardContent className="p-8 text-center">
            <Lightbulb className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-600 mb-2">No recommendations found</h3>
            <p className="text-slate-500 mb-4">
              Try adjusting your filters or generate new AI recommendations
            </p>
            <Button
              onClick={generateNewRecommendations}
              className="bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 text-white shadow-lg shadow-yellow-500/25"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Generate Recommendations
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default RecommendationsEngine;
