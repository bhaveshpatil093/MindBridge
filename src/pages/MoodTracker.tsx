import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { 
  Home,
  Calendar,
  TrendingUp,
  Heart,
  Brain,
  Sparkles,
  CheckCircle,
  ArrowRight,
  Target,
  Award,
  BookOpen,
  Zap,
  Lightbulb,
  Star,
  Clock,
  Activity,
  BarChart3
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import BottomNavigation from "@/components/BottomNavigation";
import aiService, { MoodAnalysis, AIInsight, PersonalizedRecommendation } from "@/lib/ai-service";

interface MoodEntry {
  id: string;
  mood: number; // 1-5 scale
  note: string;
  date: Date;
  aiAnalysis?: MoodAnalysis;
}

const MoodTracker = () => {
  const navigate = useNavigate();
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [moodNote, setMoodNote] = useState("");
  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>([]);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [hasLoggedToday, setHasLoggedToday] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiInsights, setAiInsights] = useState<AIInsight | null>(null);
  const [recommendations, setRecommendations] = useState<PersonalizedRecommendation[]>([]);
  const [showAIInsights, setShowAIInsights] = useState(false);

  const moods = [
    { value: 1, emoji: "😭", label: "Very Sad", color: "from-red-500 to-red-600", description: "Feeling very down, hopeless" },
    { value: 2, emoji: "😔", label: "Sad", color: "from-orange-500 to-red-500", description: "Feeling low, struggling" },
    { value: 3, emoji: "😐", label: "Neutral", color: "from-yellow-500 to-orange-500", description: "Feeling okay, stable" },
    { value: 4, emoji: "😊", label: "Happy", color: "from-green-500 to-blue-500", description: "Feeling good, positive" },
    { value: 5, emoji: "😁", label: "Very Happy", color: "from-blue-500 to-purple-600", description: "Feeling amazing, joyful" }
  ];

  // Load saved data on component mount
  useEffect(() => {
    const savedEntries = localStorage.getItem('mindbridge_mood_entries');
    if (savedEntries) {
      const entries = JSON.parse(savedEntries).map((entry: any) => ({
        ...entry,
        date: new Date(entry.date)
      }));
      setMoodEntries(entries);
      calculateStreak(entries);
      checkTodayEntry(entries);
    }
    
    // Generate AI insights on load
    generateAIInsights();
  }, []);

  const checkTodayEntry = (entries: MoodEntry[]) => {
    const today = new Date().toDateString();
    const todayEntry = entries.find(entry => entry.date.toDateString() === today);
    setHasLoggedToday(!!todayEntry);
  };

  const calculateStreak = (entries: MoodEntry[]) => {
    if (entries.length === 0) {
      setCurrentStreak(0);
      return;
    }

    const sortedEntries = entries.sort((a, b) => b.date.getTime() - a.date.getTime());
    let streak = 0;
    const today = new Date();
    
    // Check if there's an entry for today or yesterday
    const latestEntry = sortedEntries[0];
    const daysDiff = Math.floor((today.getTime() - latestEntry.date.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysDiff <= 1) { // Today or yesterday
      streak = 1;
      
      // Count consecutive days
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
  };

  const generateAIInsights = async () => {
    try {
      const insights = await aiService.generateInsights(moodEntries, []);
      setAiInsights(insights);
      
      // Generate personalized recommendations
      const recs = await aiService.generateRecommendations({
        mood: getWeeklyAverage(),
        recentActivities: moodEntries.slice(-5).map(e => e.note).filter(Boolean),
        stressLevel: Math.max(0, 5 - getWeeklyAverage()),
        availableTime: "15-30 minutes"
      });
      setRecommendations(recs);
    } catch (error) {
      console.error('Error generating AI insights:', error);
    }
  };

  const handleMoodSubmit = async () => {
    if (selectedMood === null) return;

    setIsAnalyzing(true);

    try {
      // Get AI analysis of the mood entry
      let aiAnalysis: MoodAnalysis | undefined;
      if (moodNote.trim()) {
        aiAnalysis = await aiService.analyzeMood(moodNote.trim(), moodEntries.map(e => e.mood));
      }

      const newEntry: MoodEntry = {
        id: Date.now().toString(),
        mood: selectedMood,
        note: moodNote,
        date: new Date(),
        aiAnalysis
      };

      const updatedEntries = [...moodEntries, newEntry];
      setMoodEntries(updatedEntries);
      localStorage.setItem('mindbridge_mood_entries', JSON.stringify(updatedEntries));
      
      calculateStreak(updatedEntries);
      setHasLoggedToday(true);
      
      // Generate new AI insights
      await generateAIInsights();
      
      // Reset form
      setSelectedMood(null);
      setMoodNote("");
      
      // Show AI insights
      setShowAIInsights(true);
      
    } catch (error) {
      console.error('Error submitting mood:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getWeeklyAverage = () => {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    
    const weekEntries = moodEntries.filter(entry => entry.date >= oneWeekAgo);
    if (weekEntries.length === 0) return 0;
    
    const average = weekEntries.reduce((sum, entry) => sum + entry.mood, 0) / weekEntries.length;
    return Math.round(average * 10) / 10;
  };

  const getRecentEntries = () => {
    return moodEntries
      .sort((a, b) => b.date.getTime() - a.date.getTime())
      .slice(0, 7);
  };

  const getMoodAdvice = () => {
    if (aiInsights) {
      return {
        message: aiInsights.message,
        tip: aiInsights.tip,
        color: aiInsights.color,
        trend: aiInsights.moodTrend
      };
    }
    
    // Fallback advice
    const weeklyAvg = getWeeklyAverage();
    
    if (weeklyAvg >= 4) {
      return {
        message: "You're doing amazing! Keep up the positive momentum.",
        tip: "Share your joy with others and practice gratitude to maintain this wonderful state.",
        color: "text-green-600",
        trend: "improving"
      };
    } else if (weeklyAvg >= 3) {
      return {
        message: "You're maintaining good balance. Small improvements can make a big difference.",
        tip: "Try adding one small self-care activity to your daily routine.",
        color: "text-blue-600",
        trend: "stable"
      };
    } else {
      return {
        message: "It looks like you've been having a tough time. That's okay - reaching out is brave.",
        tip: "Consider talking to a counselor or trusted friend. You don't have to go through this alone.",
        color: "text-orange-600",
        trend: "declining"
      };
    }
  };

  const advice = getMoodAdvice();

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
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/25">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="font-bold text-xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Mood Tracker</h1>
                  <p className="text-sm text-slate-500">AI-Powered emotional journey tracking</p>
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
                variant="outline" 
                onClick={() => navigate('/resources')}
                className="border-slate-300 hover:bg-slate-50 hover:border-slate-400"
              >
                <BookOpen className="w-4 h-4 mr-2" />
                Resources
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* AI Insights Banner */}
      {showAIInsights && aiInsights && (
        <div className="bg-white/80 backdrop-blur-sm border-b border-slate-200/50 p-4">
          <div className="container mx-auto max-w-6xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-800">AI Insights:</span>
                    <span className={`font-medium ${aiInsights.color}`}>
                      {aiInsights.message}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600">💡 {aiInsights.tip}</p>
                </div>
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAIInsights(false)}
                className="text-slate-500 hover:text-slate-700"
              >
                ×
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-6 py-8 max-w-6xl">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Mood Entry */}
          <div className="lg:col-span-2 space-y-8">
            {/* Today's Mood Check-in */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl font-bold flex items-center gap-2 text-slate-800">
                      <Calendar className="w-6 h-6 text-blue-500" />
                      How are you feeling today?
                    </CardTitle>
                    <p className="text-slate-600 mt-2">
                      {hasLoggedToday ? "You've already logged today! Feel free to add another entry." : "Your daily check-in helps track your emotional patterns."}
                    </p>
                  </div>
                  {hasLoggedToday && (
                    <Badge className="bg-green-100 text-green-700 border border-green-200">
                      <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                      Logged Today
                    </Badge>
                  )}
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Mood Selection */}
                <div className="grid grid-cols-5 gap-4">
                  {moods.map((mood) => (
                    <div key={mood.value} className="text-center">
                      <button
                        onClick={() => setSelectedMood(mood.value)}
                        className={`w-full aspect-square rounded-2xl border-2 transition-all duration-300 hover:scale-105 flex flex-col items-center justify-center gap-2 p-4 ${
                          selectedMood === mood.value
                            ? 'border-blue-500 shadow-lg shadow-blue-500/25 bg-blue-50'
                            : 'border-slate-300 hover:border-blue-300 hover:shadow-md'
                        }`}
                      >
                        <div className="text-3xl mb-1">{mood.emoji}</div>
                        <div className="text-xs font-medium">{mood.label}</div>
                      </button>
                      <p className="text-xs text-slate-500 mt-2">{mood.description}</p>
                    </div>
                  ))}
                </div>

                {/* Optional Note */}
                {selectedMood && (
                  <div className="space-y-3 animate-fade-in">
                    <label className="text-sm font-medium text-slate-700">What's on your mind? (Optional)</label>
                    <Textarea
                      value={moodNote}
                      onChange={(e) => setMoodNote(e.target.value)}
                      placeholder="Share what's influencing your mood today... (AI will analyze this for insights)"
                      className="min-h-20 bg-white/50 backdrop-blur-sm border-slate-300 focus:border-blue-500 focus:ring-blue-500/20"
                    />
                    <p className="text-xs text-slate-500">
                      💡 Adding a note helps AI provide more personalized insights and recommendations
                    </p>
                  </div>
                )}

                {/* Submit Button */}
                {selectedMood && (
                  <Button 
                    onClick={handleMoodSubmit}
                    disabled={isAnalyzing}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 font-semibold transition-all duration-300"
                  >
                    {isAnalyzing ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        AI Analyzing...
                      </>
                    ) : (
                      <>
                        <Heart className="w-5 h-5 mr-2" />
                        Log My Mood
                        <Sparkles className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Mood Calendar View */}
            {moodEntries.length > 0 && (
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500">
                <CardHeader>
                  <CardTitle className="text-xl font-bold flex items-center gap-2 text-slate-800">
                    <Calendar className="w-5 h-5 text-blue-500" />
                    Mood Calendar
                  </CardTitle>
                  <p className="text-sm text-slate-600">
                    Your mood patterns over the last 30 days
                  </p>
                </CardHeader>
                
                <CardContent>
                  <div className="grid grid-cols-7 gap-2">
                    {/* Day headers */}
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                      <div key={day} className="text-center text-xs font-medium text-slate-500 py-2">
                        {day}
                      </div>
                    ))}
                    
                    {/* Calendar days */}
                    {Array.from({ length: 30 }, (_, i) => {
                      const date = new Date();
                      date.setDate(date.getDate() - (29 - i));
                      const entry = moodEntries.find(e => e.date.toDateString() === date.toDateString());
                      const mood = entry ? moods.find(m => m.value === entry.mood) : null;
                      
                      return (
                        <div 
                          key={i} 
                          className={`aspect-square rounded-lg flex items-center justify-center text-sm transition-all duration-200 ${
                            mood 
                              ? 'bg-blue-100 border border-blue-300' 
                              : 'bg-slate-100 border border-slate-200'
                          }`}
                        >
                          <div className="text-center">
                            <div className="text-xs text-slate-500 mb-1">
                              {date.getDate()}
                            </div>
                            {mood && (
                              <div className="text-lg">{mood.emoji}</div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Recent Entries with AI Analysis */}
            {moodEntries.length > 0 && (
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500">
                <CardHeader>
                  <CardTitle className="text-xl font-bold flex items-center gap-2 text-slate-800">
                    <TrendingUp className="w-5 h-5 text-blue-500" />
                    Recent Mood Entries
                  </CardTitle>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-4">
                    {getRecentEntries().map((entry) => {
                      const mood = moods.find(m => m.value === entry.mood);
                      return (
                        <div key={entry.id} className="p-4 rounded-lg bg-slate-50/80 hover:bg-slate-100/80 transition-colors">
                          <div className="flex items-start gap-4">
                            <div className="text-2xl">{mood?.emoji}</div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <span className="font-medium text-slate-800">{mood?.label}</span>
                                <span className="text-sm text-slate-500">
                                  {entry.date.toLocaleDateString()}
                                </span>
                              </div>
                              {entry.note && (
                                <p className="text-sm text-slate-600 mb-2">{entry.note}</p>
                              )}
                              
                              {/* AI Analysis Display */}
                              {entry.aiAnalysis && (
                                <div className="mt-2 p-2 bg-blue-50 rounded border border-blue-200">
                                  <div className="flex items-start gap-2">
                                    <Brain className="w-3 h-3 text-blue-600 mt-0.5 flex-shrink-0" />
                                    <div>
                                      <p className="text-xs text-blue-800 font-medium">AI Analysis</p>
                                      <p className="text-xs text-blue-700">{entry.aiAnalysis.emotionalState}</p>
                                      {entry.aiAnalysis.insights.length > 0 && (
                                        <p className="text-xs text-blue-600 mt-1">
                                          💡 {entry.aiAnalysis.insights[0]}
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar Stats */}
          <div className="space-y-6">
            {/* Streak Counter */}
            <Card className="bg-gradient-to-br from-green-500 to-emerald-500 text-white border-0 shadow-xl shadow-green-500/25 hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-300 hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="space-y-3">
                  <Award className="w-8 h-8 mx-auto" />
                  <div>
                    <div className="text-3xl font-bold">{currentStreak}</div>
                    <div className="text-sm opacity-90">Day Streak</div>
                  </div>
                  <p className="text-xs opacity-75">
                    {currentStreak === 0 ? "Start your mood tracking journey!" : "Keep the momentum going!"}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Weekly Average */}
            {moodEntries.length > 0 && (
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500 hover:scale-105">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-blue-500" />
                      <span className="font-semibold text-slate-800">Weekly Average</span>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        {getWeeklyAverage()}/5
                      </div>
                      <div className="text-sm text-slate-600">
                        Based on {moodEntries.filter(e => {
                          const oneWeekAgo = new Date();
                          oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
                          return e.date >= oneWeekAgo;
                        }).length} entries this week
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* AI Insights */}
            {aiInsights && (
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500 hover:scale-105">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                        <Brain className="w-4 h-4 text-white" />
                      </div>
                      <span className="font-semibold text-slate-800">AI Insights</span>
                    </div>
                    
                    <div className="space-y-3">
                      <p className={`font-medium ${aiInsights.color}`}>
                        {aiInsights.message}
                      </p>
                      <p className="text-sm text-slate-600">
                        💡 {aiInsights.tip}
                      </p>
                      
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Activity className="w-3 h-3" />
                        Trend: {aiInsights.moodTrend}
                      </div>
                    </div>
                    
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full border-slate-300 hover:bg-slate-50 hover:border-slate-400"
                      onClick={() => navigate('/chat')}
                    >
                      Talk to AI Companion
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* AI Recommendations */}
            {recommendations.length > 0 && (
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500 hover:scale-105">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                        <Star className="w-4 h-4 text-white" />
                      </div>
                      <span className="font-semibold text-slate-800">AI Recommendations</span>
                    </div>
                    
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
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quick Actions */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500 hover:scale-105">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                      <Target className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-semibold text-slate-800">Quick Actions</span>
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
                      onClick={() => {
                        const today = new Date().toDateString();
                        if (!moodEntries.find(e => e.date.toDateString() === today)) {
                          document.querySelector('.grid.grid-cols-5')?.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                    >
                      <Heart className="w-4 h-4 mr-2" />
                      {hasLoggedToday ? 'Log Another Mood' : 'Log Today\'s Mood'}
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

export default MoodTracker;