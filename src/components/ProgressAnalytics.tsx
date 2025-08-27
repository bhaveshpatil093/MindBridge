import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp,
  TrendingDown,
  BarChart3,
  LineChart,
  PieChart,
  Activity,
  Calendar,
  Clock,
  Target,
  Award,
  Lightbulb,
  Brain,
  Heart,
  Users,
  BookOpen,
  Zap,
  Sparkles,
  ChevronUp,
  ChevronDown,
  Minus,
  Star
} from "lucide-react";
import aiService from "@/lib/ai-service";

interface AnalyticsData {
  moodTrends: {
    date: string;
    averageMood: number;
    entries: number;
  }[];
  sleepPatterns: {
    date: string;
    averageHours: number;
    averageQuality: number;
    entries: number;
  }[];
  activityCompletion: {
    category: string;
    completed: number;
    total: number;
    percentage: number;
  }[];
  goalProgress: {
    category: string;
    inProgress: number;
    completed: number;
    total: number;
  }[];
  weeklyInsights: {
    week: string;
    topMood: string;
    topActivity: string;
    improvement: string;
    recommendation: string;
  }[];
}

const ProgressAnalytics = () => {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [selectedTimeframe, setSelectedTimeframe] = useState<'week' | 'month' | 'quarter'>('week');
  const [isGeneratingInsights, setIsGeneratingInsights] = useState(false);
  const [aiInsights, setAiInsights] = useState<string[]>([]);

  const timeframes = [
    { id: "week", label: "This Week", days: 7 },
    { id: "month", label: "This Month", days: 30 },
    { id: "quarter", label: "This Quarter", days: 90 }
  ];

  // Load sample data on component mount
  useEffect(() => {
    const sampleData: AnalyticsData = {
      moodTrends: [
        { date: "2024-01-01", averageMood: 3.2, entries: 5 },
        { date: "2024-01-02", averageMood: 3.8, entries: 4 },
        { date: "2024-01-03", averageMood: 2.9, entries: 6 },
        { date: "2024-01-04", averageMood: 4.1, entries: 3 },
        { date: "2024-01-05", averageMood: 3.7, entries: 5 },
        { date: "2024-01-06", averageMood: 4.3, entries: 4 },
        { date: "2024-01-07", averageMood: 4.0, entries: 6 }
      ],
      sleepPatterns: [
        { date: "2024-01-01", averageHours: 7.2, averageQuality: 3.5, entries: 1 },
        { date: "2024-01-02", averageHours: 6.8, averageQuality: 3.0, entries: 1 },
        { date: "2024-01-03", averageHours: 8.1, averageQuality: 4.2, entries: 1 },
        { date: "2024-01-04", averageHours: 7.5, averageQuality: 3.8, entries: 1 },
        { date: "2024-01-05", averageHours: 6.5, averageQuality: 2.8, entries: 1 },
        { date: "2024-01-06", averageHours: 8.5, averageQuality: 4.5, entries: 1 },
        { date: "2024-01-07", averageHours: 7.8, averageQuality: 4.0, entries: 1 }
      ],
      activityCompletion: [
        { category: "Mindfulness", completed: 12, total: 15, percentage: 80 },
        { category: "Exercise", completed: 8, total: 12, percentage: 67 },
        { category: "Creative", completed: 5, total: 8, percentage: 63 },
        { category: "Social", completed: 10, total: 12, percentage: 83 },
        { category: "Nature", completed: 6, total: 10, percentage: 60 }
      ],
      goalProgress: [
        { category: "Mental Health", inProgress: 3, completed: 2, total: 5 },
        { category: "Personal", inProgress: 2, completed: 1, total: 3 },
        { category: "Career", inProgress: 1, completed: 0, total: 1 },
        { category: "Relationships", inProgress: 2, completed: 1, total: 3 }
      ],
      weeklyInsights: [
        {
          week: "Week 1",
          topMood: "Calm & Focused",
          topActivity: "Mindful Walking",
          improvement: "Sleep quality improved by 15%",
          recommendation: "Continue morning mindfulness routine"
        },
        {
          week: "Week 2",
          topMood: "Energetic & Motivated",
          topActivity: "Creative Journaling",
          improvement: "Mood stability increased by 20%",
          recommendation: "Try new creative activities"
        }
      ]
    };

    setAnalyticsData(sampleData);
  }, []);

  const generateAIInsights = async () => {
    setIsGeneratingInsights(true);
    try {
      const insights = await aiService.generateRecommendations({
        mood: 4, // Based on recent trends
        recentActivities: ["analytics review", "progress tracking"],
        stressLevel: 2,
        availableTime: "ongoing"
      });
      
      setAiInsights(insights.map(insight => insight.title));
    } catch (error) {
      console.error('Error generating AI insights:', error);
    } finally {
      setIsGeneratingInsights(false);
    }
  };

  const getMoodTrend = () => {
    if (!analyticsData || analyticsData.moodTrends.length < 2) return 'stable';
    const first = analyticsData.moodTrends[0].averageMood;
    const last = analyticsData.moodTrends[analyticsData.moodTrends.length - 1].averageMood;
    const diff = last - first;
    
    if (diff > 0.5) return 'improving';
    if (diff < -0.5) return 'declining';
    return 'stable';
  };

  const getSleepTrend = () => {
    if (!analyticsData || analyticsData.sleepPatterns.length < 2) return 'stable';
    const first = analyticsData.sleepPatterns[0].averageHours;
    const last = analyticsData.sleepPatterns[analyticsData.sleepPatterns.length - 1].averageHours;
    const diff = last - first;
    
    if (diff > 0.5) return 'improving';
    if (diff < -0.5) return 'declining';
    return 'stable';
  };

  const getOverallProgress = () => {
    if (!analyticsData) return 0;
    const totalActivities = analyticsData.activityCompletion.reduce((sum, cat) => sum + cat.total, 0);
    const completedActivities = analyticsData.activityCompletion.reduce((sum, cat) => sum + cat.completed, 0);
    return Math.round((completedActivities / totalActivities) * 100);
  };

  const getGoalProgress = () => {
    if (!analyticsData) return 0;
    const totalGoals = analyticsData.goalProgress.reduce((sum, cat) => sum + cat.total, 0);
    const completedGoals = analyticsData.goalProgress.reduce((sum, cat) => sum + cat.completed, 0);
    return Math.round((completedGoals / totalGoals) * 100);
  };

  if (!analyticsData) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <BarChart3 className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <p className="text-slate-500">Loading analytics...</p>
        </div>
      </div>
    );
  }

  const moodTrend = getMoodTrend();
  const sleepTrend = getSleepTrend();
  const overallProgress = getOverallProgress();
  const goalProgress = getGoalProgress();

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/25 mx-auto mb-4">
          <BarChart3 className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-2">
          Progress Analytics & Insights
        </h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Track your mental health progress, discover patterns, and get AI-powered insights
        </p>
      </div>

      {/* Timeframe Selector */}
      <div className="flex justify-center">
        <div className="flex gap-2 p-1 bg-slate-100 rounded-lg">
          {timeframes.map((timeframe) => (
            <Button
              key={timeframe.id}
              variant={selectedTimeframe === timeframe.id ? "default" : "ghost"}
              size="sm"
              onClick={() => setSelectedTimeframe(timeframe.id as any)}
              className={`${
                selectedTimeframe === timeframe.id 
                  ? 'bg-white text-slate-900 shadow-sm' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {timeframe.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Heart className="w-5 h-5 text-red-500" />
              <span className="text-sm text-slate-600">Mood Trend</span>
            </div>
            <div className="text-2xl font-bold text-slate-800 mb-1">
              {analyticsData.moodTrends[analyticsData.moodTrends.length - 1]?.averageMood.toFixed(1) || '0'}
            </div>
            <div className="flex items-center justify-center gap-1 text-sm">
              {moodTrend === 'improving' ? (
                <TrendingUp className="w-4 h-4 text-green-500" />
              ) : moodTrend === 'declining' ? (
                <TrendingDown className="w-4 h-4 text-red-500" />
              ) : (
                <Minus className="w-4 h-4 text-slate-500" />
              )}
              <span className={`text-sm ${
                moodTrend === 'improving' ? 'text-green-600' :
                moodTrend === 'declining' ? 'text-red-600' : 'text-slate-600'
              }`}>
                {moodTrend}
              </span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-blue-500" />
              <span className="text-sm text-slate-600">Sleep Quality</span>
            </div>
            <div className="text-2xl font-bold text-slate-800 mb-1">
              {analyticsData.sleepPatterns[analyticsData.sleepPatterns.length - 1]?.averageQuality.toFixed(1) || '0'}
            </div>
            <div className="flex items-center justify-center gap-1 text-sm">
              {sleepTrend === 'improving' ? (
                <TrendingUp className="w-4 h-4 text-green-500" />
              ) : sleepTrend === 'declining' ? (
                <TrendingDown className="w-4 h-4 text-red-500" />
              ) : (
                <Minus className="w-4 h-4 text-slate-500" />
              )}
              <span className={`text-sm ${
                sleepTrend === 'improving' ? 'text-green-600' :
                sleepTrend === 'declining' ? 'text-red-600' : 'text-slate-600'
              }`}>
                {sleepTrend}
              </span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Activity className="w-5 h-5 text-green-500" />
              <span className="text-sm text-slate-600">Activity Progress</span>
            </div>
            <div className="text-2xl font-bold text-slate-800 mb-1">{overallProgress}%</div>
            <Progress value={overallProgress} className="h-2" />
          </CardContent>
        </Card>
        
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Target className="w-5 h-5 text-purple-500" />
              <span className="text-sm text-slate-600">Goal Progress</span>
            </div>
            <div className="text-2xl font-bold text-slate-800 mb-1">{goalProgress}%</div>
            <Progress value={goalProgress} className="h-2" />
          </CardContent>
        </Card>
      </div>

      {/* AI Insights Banner */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <Lightbulb className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-800 mb-2">AI-Powered Insights</h3>
              <p className="text-slate-600 mb-4">
                Get personalized recommendations and insights based on your progress data
              </p>
              
              {aiInsights.length > 0 ? (
                <div className="space-y-2">
                  {aiInsights.map((insight, index) => (
                    <div key={index} className="flex items-start gap-2 text-sm text-slate-700">
                      <Star className="w-3 h-3 text-blue-500 mt-0.5 flex-shrink-0" />
                      {insight}
                    </div>
                  ))}
                </div>
              ) : (
                <Button
                  onClick={generateAIInsights}
                  disabled={isGeneratingInsights}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25"
                >
                  {isGeneratingInsights ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  ) : (
                    <Zap className="w-4 h-4 mr-2" />
                  )}
                  Generate AI Insights
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Activity Completion by Category */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <PieChart className="w-5 h-5 text-green-500" />
            Activity Completion by Category
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {analyticsData.activityCompletion.map((category) => (
            <div key={category.category} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-slate-700">{category.category}</span>
                <span className="text-slate-600">{category.completed}/{category.total}</span>
              </div>
              <Progress value={category.percentage} className="h-2" />
              <div className="text-xs text-slate-500">
                {category.percentage}% completion rate
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Goal Progress by Category */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Target className="w-5 h-5 text-purple-500" />
            Goal Progress by Category
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {analyticsData.goalProgress.map((category) => {
            const total = category.total;
            const completed = category.completed;
            const inProgress = category.inProgress;
            const notStarted = total - completed - inProgress;
            
            return (
              <div key={category.category} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-slate-700">{category.category}</span>
                  <span className="text-slate-600">{completed}/{total} completed</span>
                </div>
                
                <div className="flex h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-green-500" 
                    style={{ width: `${(completed / total) * 100}%` }}
                  />
                  <div 
                    className="bg-yellow-500" 
                    style={{ width: `${(inProgress / total) * 100}%` }}
                  />
                  <div 
                    className="bg-slate-300" 
                    style={{ width: `${(notStarted / total) * 100}%` }}
                  />
                </div>
                
                <div className="flex gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    {completed} completed
                  </span>
                  <span className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    {inProgress} in progress
                  </span>
                  <span className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-slate-300 rounded-full"></div>
                    {notStarted} not started
                  </span>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Weekly Insights */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-500" />
            Weekly Insights & Recommendations
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {analyticsData.weeklyInsights.map((insight) => (
            <div key={insight.week} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
              <div className="flex items-center gap-2 mb-3">
                <Badge className="text-xs bg-blue-100 text-blue-700 border-blue-200">
                  {insight.week}
                </Badge>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-semibold text-slate-700 mb-2">Highlights</h4>
                  <div className="space-y-1 text-slate-600">
                    <div>Top Mood: <span className="font-medium">{insight.topMood}</span></div>
                    <div>Top Activity: <span className="font-medium">{insight.topActivity}</span></div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-slate-700 mb-2">Progress</h4>
                  <div className="space-y-1 text-slate-600">
                    <div className="text-green-600">{insight.improvement}</div>
                    <div className="text-blue-600">{insight.recommendation}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Mood Trends Chart */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <LineChart className="w-5 h-5 text-pink-500" />
            Mood Trends Over Time
          </CardTitle>
        </CardHeader>
        
        <CardContent>
          <div className="h-64 flex items-end justify-between gap-2">
            {analyticsData.moodTrends.map((day, index) => {
              const height = (day.averageMood / 5) * 100; // Assuming mood scale is 1-5
              return (
                <div key={day.date} className="flex-1 flex flex-col items-center">
                  <div 
                    className="w-full bg-gradient-to-t from-pink-500 to-pink-300 rounded-t-sm"
                    style={{ height: `${height}%` }}
                  />
                  <div className="text-xs text-slate-500 mt-2 text-center">
                    {new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </div>
                  <div className="text-xs font-medium text-slate-700 mt-1">
                    {day.averageMood.toFixed(1)}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Sleep Patterns Chart */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-500" />
            Sleep Patterns Over Time
          </CardTitle>
        </CardHeader>
        
        <CardContent>
          <div className="h-64 flex items-end justify-between gap-2">
            {analyticsData.sleepPatterns.map((day, index) => {
              const hoursHeight = (day.averageHours / 10) * 100; // Assuming max sleep is 10 hours
              const qualityHeight = (day.averageQuality / 5) * 100; // Assuming quality scale is 1-5
              
              return (
                <div key={day.date} className="flex-1 flex flex-col items-center">
                  <div className="flex gap-1 w-full">
                    <div 
                      className="flex-1 bg-gradient-to-t from-indigo-500 to-indigo-300 rounded-t-sm"
                      style={{ height: `${hoursHeight}%` }}
                      title={`Hours: ${day.averageHours}h`}
                    />
                    <div 
                      className="flex-1 bg-gradient-to-t from-blue-500 to-blue-300 rounded-t-sm"
                      style={{ height: `${qualityHeight}%` }}
                      title={`Quality: ${day.averageQuality}/5`}
                    />
                  </div>
                  <div className="text-xs text-slate-500 mt-2 text-center">
                    {new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </div>
                  <div className="text-xs font-medium text-slate-700 mt-1">
                    {day.averageHours.toFixed(1)}h
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex justify-center gap-4 mt-4 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <div className="w-3 h-3 bg-indigo-500 rounded-sm"></div>
              Hours
            </span>
            <span className="flex items-center gap-1">
              <div className="w-3 h-3 bg-blue-500 rounded-sm"></div>
              Quality
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProgressAnalytics;
