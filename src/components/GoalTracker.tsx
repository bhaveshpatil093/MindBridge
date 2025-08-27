import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { 
  Target,
  Trophy,
  TrendingUp,
  Calendar,
  CheckCircle,
  Plus,
  Edit,
  Trash2,
  Star,
  Clock,
  AlertTriangle,
  Lightbulb,
  Brain,
  Heart,
  Activity,
  BookOpen,
  Users,
  Zap,
  Sparkles
} from "lucide-react";
import aiService from "@/lib/ai-service";

interface Goal {
  id: string;
  title: string;
  description: string;
  category: 'mental-health' | 'personal' | 'career' | 'relationships' | 'fitness' | 'learning' | 'financial' | 'spiritual';
  priority: 'low' | 'medium' | 'high';
  status: 'not-started' | 'in-progress' | 'completed' | 'paused';
  startDate: Date;
  targetDate: Date;
  progress: number; // 0-100
  milestones: Milestone[];
  notes: string;
  aiSuggestions?: string[];
}

interface Milestone {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  dueDate: Date;
  progress: number;
}

const GoalTracker = () => {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [currentGoal, setCurrentGoal] = useState<Partial<Goal>>({});
  const [editingGoal, setEditingGoal] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [showAISuggestions, setShowAISuggestions] = useState<string | null>(null);
  const [isGeneratingSuggestions, setIsGeneratingSuggestions] = useState(false);

  const categories = [
    { id: "all", label: "All Goals", icon: Target, color: "bg-blue-100 text-blue-700" },
    { id: "mental-health", label: "Mental Health", icon: Brain, color: "bg-green-100 text-green-700" },
    { id: "personal", label: "Personal", icon: Heart, color: "bg-purple-100 text-purple-700" },
    { id: "career", label: "Career", icon: TrendingUp, color: "bg-orange-100 text-orange-700" },
    { id: "relationships", label: "Relationships", icon: Users, color: "bg-pink-100 text-pink-700" },
    { id: "fitness", label: "Fitness", icon: Activity, color: "bg-red-100 text-red-700" },
    { id: "learning", label: "Learning", icon: BookOpen, color: "bg-indigo-100 text-indigo-700" },
    { id: "financial", label: "Financial", icon: Star, color: "bg-yellow-100 text-yellow-700" },
    { id: "spiritual", label: "Spiritual", icon: Heart, color: "bg-teal-100 text-teal-700" }
  ];

  const priorityColors = {
    low: "bg-green-100 text-green-700 border-green-200",
    medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
    high: "bg-red-100 text-red-700 border-red-200"
  };

  const statusColors = {
    'not-started': "bg-slate-100 text-slate-700 border-slate-200",
    'in-progress': "bg-blue-100 text-blue-700 border-blue-200",
    'completed': "bg-green-100 text-green-700 border-green-200",
    'paused': "bg-orange-100 text-orange-700 border-orange-200"
  };

  const statusLabels = {
    'not-started': "Not Started",
    'in-progress': "In Progress",
    'completed': "Completed",
    'paused': "Paused"
  };

  // Load saved data on component mount
  useEffect(() => {
    const savedGoals = localStorage.getItem('mindbridge_goals');
    if (savedGoals) {
      const goalsData = JSON.parse(savedGoals).map((goal: any) => ({
        ...goal,
        startDate: new Date(goal.startDate),
        targetDate: new Date(goal.targetDate),
        milestones: goal.milestones.map((milestone: any) => ({
          ...milestone,
          dueDate: new Date(milestone.dueDate)
        }))
      }));
      setGoals(goalsData);
    }
  }, []);

  const generateAISuggestions = async (goalId: string) => {
    const goal = goals.find(g => g.id === goalId);
    if (!goal) return;

    setIsGeneratingSuggestions(true);
    try {
      const suggestions = await aiService.generateRecommendations({
        mood: 3, // Neutral mood for goal planning
        recentActivities: [goal.description],
        stressLevel: 2,
        availableTime: "ongoing"
      });
      
      const updatedGoals = goals.map(g => 
        g.id === goalId 
          ? { ...g, aiSuggestions: suggestions.map(s => s.title) }
          : g
      );
      
      setGoals(updatedGoals);
      localStorage.setItem('mindbridge_goals', JSON.stringify(updatedGoals));
      setShowAISuggestions(goalId);
    } catch (error) {
      console.error('Error generating AI suggestions:', error);
    } finally {
      setIsGeneratingSuggestions(false);
    }
  };

  const handleSubmit = () => {
    if (!currentGoal.title || !currentGoal.description || !currentGoal.targetDate) return;

    const newGoal: Goal = {
      id: Date.now().toString(),
      title: currentGoal.title!,
      description: currentGoal.description!,
      category: currentGoal.category as Goal['category'] || 'personal',
      priority: currentGoal.priority as Goal['priority'] || 'medium',
      status: 'not-started',
      startDate: new Date(),
      targetDate: new Date(currentGoal.targetDate),
      progress: 0,
      milestones: [],
      notes: currentGoal.notes || ""
    };

    const updatedGoals = [...goals, newGoal];
    setGoals(updatedGoals);
    localStorage.setItem('mindbridge_goals', JSON.stringify(updatedGoals));
    
    // Reset form
    setCurrentGoal({});
    setShowForm(false);
  };

  const updateGoalProgress = (goalId: string, newProgress: number) => {
    const updatedGoals = goals.map(goal => {
      if (goal.id === goalId) {
        const status = newProgress === 100 ? 'completed' : 
                     newProgress > 0 ? 'in-progress' : 'not-started';
        return { ...goal, progress: newProgress, status };
      }
      return goal;
    });
    
    setGoals(updatedGoals);
    localStorage.setItem('mindbridge_goals', JSON.stringify(updatedGoals));
  };

  const toggleMilestone = (goalId: string, milestoneId: string) => {
    const updatedGoals = goals.map(goal => {
      if (goal.id === goalId) {
        const updatedMilestones = goal.milestones.map(milestone => {
          if (milestone.id === milestoneId) {
            return { ...milestone, completed: !milestone.completed };
          }
          return milestone;
        });
        
        const completedMilestones = updatedMilestones.filter(m => m.completed).length;
        const totalMilestones = updatedMilestones.length;
        const newProgress = totalMilestones > 0 ? Math.round((completedMilestones / totalMilestones) * 100) : 0;
        
        return { 
          ...goal, 
          milestones: updatedMilestones, 
          progress: newProgress,
          status: newProgress === 100 ? 'completed' : 'in-progress'
        };
      }
      return goal;
    });
    
    setGoals(updatedGoals);
    localStorage.setItem('mindbridge_goals', JSON.stringify(updatedGoals));
  };

  const deleteGoal = (goalId: string) => {
    const updatedGoals = goals.filter(g => g.id !== goalId);
    setGoals(updatedGoals);
    localStorage.setItem('mindbridge_goals', JSON.stringify(updatedGoals));
  };

  const filteredGoals = goals
    .filter(goal => selectedCategory === "all" || goal.category === selectedCategory)
    .sort((a, b) => {
      // Sort by priority first, then by progress
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
      if (priorityDiff !== 0) return priorityDiff;
      return b.progress - a.progress;
    });

  const getOverallProgress = () => {
    if (goals.length === 0) return 0;
    const totalProgress = goals.reduce((sum, goal) => sum + goal.progress, 0);
    return Math.round(totalProgress / goals.length);
  };

  const getGoalsByStatus = () => {
    const statusCounts = {
      'not-started': 0,
      'in-progress': 0,
      'completed': 0,
      'paused': 0
    };
    
    goals.forEach(goal => {
      statusCounts[goal.status]++;
    });
    
    return statusCounts;
  };

  const statusCounts = getGoalsByStatus();
  const overallProgress = getOverallProgress();

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
            <Target className="w-8 h-8 text-white" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-2">
          Goal Setting & Progress
        </h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Set meaningful goals, track your progress, and achieve your mental health and personal development objectives
        </p>
      </div>

      {/* Progress Overview */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500 to-purple-500 text-white border-0 shadow-xl shadow-blue-500/25">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">{overallProgress}%</div>
            <div className="text-sm opacity-90">Overall Progress</div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-slate-800">{goals.length}</div>
            <div className="text-sm text-slate-600">Total Goals</div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-slate-800">{statusCounts['in-progress']}</div>
            <div className="text-sm text-slate-600">In Progress</div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-slate-800">{statusCounts['completed']}</div>
            <div className="text-sm text-slate-600">Completed</div>
          </CardContent>
        </Card>
      </div>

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

      {/* Goal Form */}
      {showForm && (
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Plus className="w-5 h-5 text-blue-500" />
              New Goal
            </CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Title */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Goal Title</label>
              <input
                type="text"
                value={currentGoal.title || ""}
                onChange={(e) => setCurrentGoal(prev => ({ ...prev, title: e.target.value }))}
                placeholder="What do you want to achieve?"
                className="w-full p-3 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-blue-500/20"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Description</label>
              <Textarea
                value={currentGoal.description || ""}
                onChange={(e) => setCurrentGoal(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Describe your goal in detail..."
                className="min-h-20 bg-white/50 backdrop-blur-sm border-slate-300 focus:border-blue-500 focus:ring-blue-500/20"
              />
            </div>

            {/* Category and Priority */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Category</label>
                <select
                  value={currentGoal.category || ""}
                  onChange={(e) => setCurrentGoal(prev => ({ ...prev, category: e.target.value as Goal['category'] }))}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-blue-500/20"
                >
                  <option value="">Select category</option>
                  {categories.slice(1).map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Priority</label>
                <select
                  value={currentGoal.priority || ""}
                  onChange={(e) => setCurrentGoal(prev => ({ ...prev, priority: e.target.value as Goal['priority'] }))}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-blue-500/20"
                >
                  <option value="">Select priority</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            {/* Target Date */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Target Date</label>
              <input
                type="date"
                value={currentGoal.targetDate || ""}
                onChange={(e) => setCurrentGoal(prev => ({ ...prev, targetDate: e.target.value }))}
                className="w-full p-3 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-blue-500/20"
              />
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Notes (Optional)</label>
              <Textarea
                value={currentGoal.notes || ""}
                onChange={(e) => setCurrentGoal(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="Additional thoughts or plans..."
                className="min-h-20 bg-white/50 backdrop-blur-sm border-slate-300 focus:border-blue-500 focus:ring-blue-500/20"
              />
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-3">
              <Button 
                onClick={handleSubmit}
                disabled={!currentGoal.title || !currentGoal.description || !currentGoal.targetDate}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Create Goal
              </Button>
              
              <Button 
                variant="outline"
                onClick={() => setShowForm(false)}
                className="border-slate-300 hover:bg-slate-50 hover:border-slate-400"
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Goals List */}
      <div className="space-y-4">
        {filteredGoals.length > 0 ? (
          filteredGoals.map((goal) => (
            <Card key={goal.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                        <Target className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <CardTitle className="text-lg font-bold text-slate-800">
                            {goal.title}
                          </CardTitle>
                          <Badge className={`text-xs ${priorityColors[goal.priority]}`}>
                            {goal.priority}
                          </Badge>
                          <Badge className={`text-xs ${statusColors[goal.status]}`}>
                            {statusLabels[goal.status]}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-600">{goal.description}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => generateAISuggestions(goal.id)}
                      disabled={isGeneratingSuggestions}
                      className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                    >
                      {isGeneratingSuggestions ? (
                        <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <Zap className="w-4 h-4" />
                      )}
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setEditingGoal(goal.id)}
                      className="text-slate-600 hover:text-slate-700 hover:bg-slate-50"
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteGoal(goal.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-slate-600">
                    <span>Progress</span>
                    <span>{goal.progress}%</span>
                  </div>
                  <Progress value={goal.progress} className="h-2" />
                </div>

                {/* Goal Details */}
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Calendar className="w-4 h-4" />
                    <span>Started: {goal.startDate.toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Clock className="w-4 h-4" />
                    <span>Target: {goal.targetDate.toLocaleDateString()}</span>
                  </div>
                </div>

                {/* AI Suggestions */}
                {goal.aiSuggestions && showAISuggestions === goal.id && (
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-start gap-2 mb-2">
                      <Lightbulb className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-blue-800 text-sm">AI Suggestions</h4>
                        <ul className="text-sm text-blue-700 mt-1 space-y-1">
                          {goal.aiSuggestions.map((suggestion, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <CheckCircle className="w-3 h-3 text-blue-600 mt-0.5 flex-shrink-0" />
                              {suggestion}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {/* Notes */}
                {goal.notes && (
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <p className="text-sm text-slate-700">{goal.notes}</p>
                  </div>
                )}

                {/* Progress Controls */}
                <div className="flex items-center gap-3">
                  <span className="text-sm text-slate-600">Update Progress:</span>
                  <div className="flex gap-2">
                    {[0, 25, 50, 75, 100].map((progress) => (
                      <Button
                        key={progress}
                        variant="outline"
                        size="sm"
                        onClick={() => updateGoalProgress(goal.id, progress)}
                        className={`text-xs ${
                          goal.progress === progress 
                            ? 'bg-blue-500 text-white border-blue-500' 
                            : 'border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {progress}%
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
            <CardContent className="p-8 text-center">
              <Target className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-600 mb-2">No goals set yet</h3>
              <p className="text-slate-500 mb-4">
                Start your journey by setting your first goal
              </p>
              <Button 
                onClick={() => setShowForm(true)}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25"
              >
                <Plus className="w-4 h-4 mr-2" />
                Set Your First Goal
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Add Goal Button */}
      {!showForm && (
        <Button 
          onClick={() => setShowForm(true)}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25"
        >
          <Plus className="w-4 h-4 mr-2" />
          Set New Goal
        </Button>
      )}
    </div>
  );
};

export default GoalTracker;
