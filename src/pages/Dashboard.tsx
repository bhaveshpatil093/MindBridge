import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Home,
  Brain,
  Heart,
  TrendingUp,
  Target,
  Award,
  Calendar,
  MessageCircle,
  Activity,
  Sparkles,
  ArrowRight,
  Users,
  Clock,
  Shield,
  Zap,
  Star,
  CheckCircle,
  Lightbulb,
  BookOpen
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import BottomNavigation from "@/components/BottomNavigation";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import BreathingExercise from "@/components/BreathingExercise";
import aiService, { AIInsight, PersonalizedRecommendation } from "@/lib/ai-service";

interface MoodEntry {
  id: string;
  mood: number;
  note: string;
  date: Date;
}

interface ChatSummary {
  id: string;
  topic: string;
  mood: number;
  timestamp: Date;
  aiInsight: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>([]);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [weeklyAverage, setWeeklyAverage] = useState(0);
  const [monthlyProgress, setMonthlyProgress] = useState(0);
  const [recentChats, setRecentChats] = useState<ChatSummary[]>([]);
  const [aiInsights, setAiInsights] = useState<AIInsight | null>(null);
  const [recommendations, setRecommendations] = useState<PersonalizedRecommendation[]>([]);
  const [isLoadingInsights, setIsLoadingInsights] = useState(false);

  // Load data on component mount
  useEffect(() => {
    const savedEntries = localStorage.getItem('mindbridge_mood_entries');
    if (savedEntries) {
      const entries = JSON.parse(savedEntries).map((entry: any) => ({
        ...entry,
        date: new Date(entry.date)
      }));
      setMoodEntries(entries);
      calculateStats(entries);
    }

    // Load mock chat summaries (in real app, this would come from API)
    const mockChats: ChatSummary[] = [
      {
        id: '1',
        topic: 'Academic Stress',
        mood: 2,
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        aiInsight: 'You showed great resilience in discussing your exam anxiety. Consider breaking study sessions into smaller chunks.'
      },
      {
        id: '2',
        topic: 'Social Anxiety',
        mood: 3,
        timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
        aiInsight: 'Your feelings about social situations are valid. Small steps like saying hello to classmates can build confidence.'
      },
      {
        id: '3',
        topic: 'Sleep Issues',
        mood: 1,
        timestamp: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
        aiInsight: 'Sleep quality affects mood significantly. Try establishing a consistent bedtime routine.'
      }
    ];
    setRecentChats(mockChats);

    // Generate AI insights
    generateAIInsights();
  }, []);

  const generateAIInsights = async () => {
    setIsLoadingInsights(true);
    try {
      const insights = await aiService.generateInsights(moodEntries, recentChats);
      setAiInsights(insights);
      
      // Generate personalized recommendations
      const recs = await aiService.generateRecommendations({
        mood: weeklyAverage,
        recentActivities: moodEntries.slice(-5).map(e => e.note).filter(Boolean),
        stressLevel: Math.max(0, 5 - weeklyAverage),
        availableTime: "15-30 minutes"
      });
      setRecommendations(recs);
    } catch (error) {
      console.error('Error generating AI insights:', error);
    } finally {
      setIsLoadingInsights(false);
    }
  };

  const calculateStats = (entries: MoodEntry[]) => {
    if (entries.length === 0) return;

    // Calculate streak
    const sortedEntries = entries.sort((a, b) => b.date.getTime() - a.date.getTime());
    let streak = 0;
    const today = new Date();
    
    const latestEntry = sortedEntries[0];
    const daysDiff = Math.floor((today.getTime() - latestEntry.date.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysDiff <= 1) {
      streak = 1;
      for (let i = 1; i < sortedEntries.length; i++) {
        const currentEntry = sortedEntries[i - 1];
        const previousEntry = sortedEntries[i];
        const daysDifference = Math.floor((currentEntry.date.getTime() - previousEntry.date.getTime()) / (1000 * 60 * 60 * 24));
        
        if (daysDifference === 1) {
          streak++;
        } else {
          break;
        }
      }
    }
    setCurrentStreak(streak);

    // Calculate weekly average
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const weekEntries = entries.filter(entry => entry.date >= oneWeekAgo);
    if (weekEntries.length > 0) {
      const average = weekEntries.reduce((sum, entry) => sum + entry.mood, 0) / weekEntries.length;
      setWeeklyAverage(Math.round(average * 10) / 10);
    }

    // Calculate monthly progress (days logged this month)
    const oneMonthAgo = new Date();
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
    const monthEntries = entries.filter(entry => entry.date >= oneMonthAgo);
    const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    setMonthlyProgress(Math.round((monthEntries.length / daysInMonth) * 100));
  };

  const getMoodChartData = () => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      return date.toDateString();
    }).reverse();

    return last7Days.map(dateStr => {
      const entry = moodEntries.find(e => e.date.toDateString() === dateStr);
      return {
        date: new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        mood: entry ? entry.mood : 0,
        hasEntry: !!entry
      };
    });
  };

  const getWeeklyMoodDistribution = () => {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const weekEntries = moodEntries.filter(entry => entry.date >= oneWeekAgo);
    
    const distribution = [0, 0, 0, 0, 0];
    weekEntries.forEach(entry => {
      distribution[entry.mood - 1]++;
    });
    
    return distribution.map((count, index) => ({
      mood: `${index + 1}`,
      count,
      color: index === 0 ? '#ef4444' : index === 1 ? '#f97316' : index === 2 ? '#eab308' : index === 3 ? '#10b981' : '#3b82f6'
    }));
  };

  const getAIInsights = () => {
    if (aiInsights) {
      return {
        message: aiInsights.message,
        tip: aiInsights.tip,
        color: aiInsights.color,
        icon: aiInsights.icon
      };
    }

    if (moodEntries.length === 0) {
      return {
        message: "Welcome to MindBridge! Start tracking your mood to get personalized insights.",
        tip: "Log your first mood entry to begin your mental health journey.",
        color: "text-blue-600",
        icon: Sparkles
      };
    }

    const weeklyAvg = weeklyAverage;
    
    if (weeklyAvg >= 4) {
      return {
        message: "You're maintaining excellent mental wellness! Your positive mindset is inspiring.",
        tip: "Consider sharing your positive energy with friends who might need support.",
        color: "text-green-600",
        icon: Star
      };
    } else if (weeklyAvg >= 3) {
      return {
        message: "You're showing good emotional balance. Small improvements can make a big difference.",
        tip: "Try adding one new self-care activity to your routine this week.",
        color: "text-blue-600",
        icon: Lightbulb
      };
    } else {
      return {
        message: "It looks like you've been having a challenging time. That's completely normal.",
        tip: "Remember, reaching out for help is a sign of strength, not weakness.",
        color: "text-orange-600",
        icon: Heart
      };
    }
  };

  const insights = getAIInsights();
  const moodChartData = getMoodChartData();
  const moodDistribution = getWeeklyMoodDistribution();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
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
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Dashboard</h1>
                  <p className="text-sm text-slate-500">Your mental health overview</p>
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
              <Button 
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25"
                onClick={() => navigate('/mood-tracker')}
              >
                <Heart className="w-4 h-4 mr-2" />
                Track Mood
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8 max-w-7xl">
        {/* Welcome Section */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-slate-800">Welcome back!</h2>
              <p className="text-lg text-slate-600">Here's your mental health journey overview</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-green-500 to-emerald-500 text-white border-0 shadow-xl shadow-green-500/25 hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-300 hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="space-y-3">
                    <Award className="w-8 h-8 mx-auto" />
                    <div>
                      <div className="text-3xl font-bold">{currentStreak}</div>
                      <div className="text-sm opacity-90">Day Streak</div>
                    </div>
                    <p className="text-xs opacity-75">
                      {currentStreak === 0 ? "Start your journey!" : "Keep going strong!"}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500 hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="space-y-3">
                    <TrendingUp className="w-8 h-8 mx-auto text-blue-500" />
                    <div>
                      <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        {weeklyAverage}/5
                      </div>
                      <div className="text-sm text-slate-600">Weekly Average</div>
                    </div>
                    <p className="text-xs text-slate-500">
                      Based on {moodEntries.filter(e => {
                        const oneWeekAgo = new Date();
                        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
                        return e.date >= oneWeekAgo;
                      }).length} entries
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500 hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="space-y-3">
                    <Calendar className="w-8 h-8 mx-auto text-purple-500" />
                    <div>
                      <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                        {monthlyProgress}%
                      </div>
                      <div className="text-sm text-slate-600">Monthly Progress</div>
                    </div>
                    <p className="text-xs text-slate-500">
                      Days logged this month
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Mood Trend Chart */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500">
              <CardHeader>
                <CardTitle className="text-xl font-bold flex items-center gap-2 text-slate-800">
                  <TrendingUp className="w-5 h-5 text-blue-500" />
                  7-Day Mood Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={moodChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis 
                        dataKey="date" 
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={12}
                      />
                      <YAxis 
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={12}
                        domain={[0, 5]}
                        ticks={[1, 2, 3, 4, 5]}
                      />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="mood" 
                        stroke="hsl(var(--primary))" 
                        strokeWidth={3}
                        dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6, stroke: 'hsl(var(--primary))', strokeWidth: 2 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Mood Distribution Chart */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500">
              <CardHeader>
                <CardTitle className="text-xl font-bold flex items-center gap-2 text-slate-800">
                  <Activity className="w-5 h-5 text-purple-500" />
                  Weekly Mood Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={moodDistribution}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis 
                        dataKey="mood" 
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={12}
                      />
                      <YAxis 
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={12}
                      />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }}
                      />
                      <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                        {moodDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-4 mt-4 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    Very Sad
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                    Sad
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    Neutral
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    Happy
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    Very Happy
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* AI Insights */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <insights.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-bold text-slate-800">AI Insights</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <p className={`font-medium ${insights.color}`}>
                    {insights.message}
                  </p>
                  <p className="text-sm text-slate-600">
                    💡 {insights.tip}
                  </p>
                </div>
                
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full border-slate-300 hover:bg-slate-50 hover:border-slate-400"
                  onClick={() => navigate('/chat')}
                >
                  Get Personalized Advice
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>

            {/* Recent Conversations */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                    <MessageCircle className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-bold text-slate-800">Recent Conversations</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentChats.length > 0 ? (
                  <div className="space-y-3">
                    {recentChats.slice(0, 3).map((chat) => (
                      <div key={chat.id} className="p-3 rounded-lg bg-slate-50/80 hover:bg-slate-100/80 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-sm text-slate-800">{chat.topic}</span>
                          <span className="text-xs text-slate-500">
                            {chat.timestamp.toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 line-clamp-2">
                          {chat.aiInsight}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-500 text-center py-4">
                    No recent conversations yet
                  </p>
                )}
                
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full border-slate-300 hover:bg-slate-50 hover:border-slate-400"
                  onClick={() => navigate('/chat')}
                >
                  Start New Chat
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>

            {/* AI Recommendations */}
            {recommendations.length > 0 && (
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                      <Star className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-bold text-slate-800">AI Recommendations</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {recommendations.slice(0, 2).map((rec, index) => (
                      <div key={index} className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                        <div className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                          <div>
                            <h4 className="font-medium text-slate-800 text-sm">{rec.title}</h4>
                            <p className="text-xs text-slate-600 mt-1">{rec.description}</p>
                            <div className="flex items-center gap-2 mt-2 text-xs text-slate-500">
                              <Clock className="w-3 h-3" />
                              {rec.duration}
                              <Badge className="text-xs px-2 py-0.5">
                                {rec.difficulty}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full border-slate-300 hover:bg-slate-50 hover:border-slate-400"
                    onClick={() => navigate('/resources')}
                  >
                    View All Recommendations
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Quick Actions */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                      <Zap className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-bold text-slate-800">Quick Actions</span>
                  </div>
                  
                  <div className="space-y-3">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full border-slate-300 hover:bg-slate-50 hover:border-slate-400"
                      onClick={() => navigate('/chat')}
                    >
                      <Brain className="w-4 h-4 mr-2" />
                      Chat with AI
                    </Button>
                    
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full border-slate-300 hover:bg-slate-50 hover:border-slate-400"
                      onClick={() => navigate('/mood-tracker')}
                    >
                      <Heart className="w-4 h-4 mr-2" />
                      Log Today's Mood
                    </Button>

                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full border-slate-300 hover:bg-slate-50 hover:border-slate-400"
                      onClick={() => navigate('/resources')}
                    >
                      <BookOpen className="w-4 h-4 mr-2" />
                      Mental Health Resources
                    </Button>

                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full border-slate-300 hover:bg-slate-50 hover:border-slate-400"
                      onClick={() => navigate('/habits')}
                    >
                      <Target className="w-4 h-4 mr-2" />
                      Build a Habit
                    </Button>

                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full border-slate-300 hover:bg-slate-50 hover:border-slate-400"
                      onClick={() => navigate('/gratitude')}
                    >
                      <Sparkles className="w-4 h-4 mr-2" />
                      Gratitude Journal
                    </Button>

                    <Button 
                      variant="destructive" 
                      size="sm" 
                      className="w-full"
                      onClick={() => navigate('/chat')}
                    >
                      <Shield className="w-4 h-4 mr-2" />
                      Crisis Support
                    </Button>

                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="w-full border-slate-300 hover:bg-slate-50 hover:border-slate-400"
                        >
                          <Heart className="w-4 h-4 mr-2" />
                          Breathing Exercise
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <BreathingExercise />
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Progress Tracking */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                      <Target className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-bold text-slate-800">Monthly Goal Progress</span>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-700">Mood Tracking</span>
                        <span className="font-semibold text-slate-800">{monthlyProgress}%</span>
                      </div>
                      <Progress value={monthlyProgress} className="h-2" />
                    </div>
                    
                    <div className="text-xs text-slate-500">
                      Goal: Log mood daily this month
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Mood Check-in */}
            <Card className="bg-gradient-to-br from-blue-500 to-purple-500 text-white border-0 shadow-xl shadow-blue-500/25 hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="space-y-4">
                  <Heart className="w-8 h-8 mx-auto" />
                  <div>
                    <div className="font-semibold mb-2">How are you feeling?</div>
                    <p className="text-sm opacity-90 mb-4">
                      Take a moment to check in with yourself
                    </p>
                    <Button 
                      variant="secondary" 
                      size="sm" 
                      className="w-full bg-white text-blue-600 hover:bg-slate-50"
                      onClick={() => navigate('/mood-tracker')}
                    >
                      Log My Mood
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      {/* Bottom Navigation for Mobile */}
      <BottomNavigation />
    </div>
  );
};

export default Dashboard;
