import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { 
  Moon,
  Sun,
  Bed,
  Clock,
  TrendingUp,
  Target,
  Heart,
  Brain,
  Coffee,
  Smartphone,
  BookOpen,
  CheckCircle,
  AlertTriangle,
  Star,
  Activity,
  BarChart3
} from "lucide-react";

interface SleepEntry {
  id: string;
  date: Date;
  bedtime: string;
  wakeTime: string;
  sleepDuration: number; // in hours
  sleepQuality: number; // 1-10 scale
  factors: string[];
  notes: string;
  mood: number; // 1-5 scale
}

const SleepTracker = () => {
  const [sleepEntries, setSleepEntries] = useState<SleepEntry[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [currentEntry, setCurrentEntry] = useState<Partial<SleepEntry>>({});
  const [selectedQuality, setSelectedQuality] = useState<number | 0>(0);
  const [selectedFactors, setSelectedFactors] = useState<string[]>([]);

  const sleepFactors = [
    { id: "stress", label: "Stress", icon: Brain, color: "bg-red-100 text-red-700 border-red-200" },
    { id: "caffeine", label: "Caffeine", icon: Coffee, color: "bg-orange-100 text-orange-700 border-orange-200" },
    { id: "screen_time", label: "Screen Time", icon: Smartphone, color: "bg-blue-100 text-blue-700 border-blue-200" },
    { id: "exercise", label: "Exercise", icon: Activity, color: "bg-green-100 text-green-700 border-green-200" },
    { id: "noise", label: "Noise", icon: AlertTriangle, color: "bg-yellow-100 text-yellow-700 border-yellow-200" },
    { id: "temperature", label: "Temperature", icon: Sun, color: "bg-purple-100 text-purple-700 border-purple-200" },
    { id: "reading", label: "Reading", icon: BookOpen, color: "bg-indigo-100 text-indigo-700 border-indigo-200" },
    { id: "relaxation", label: "Relaxation", icon: Heart, color: "bg-pink-100 text-pink-700 border-pink-200" }
  ];

  const sleepHygieneTips = [
    {
      title: "Consistent Schedule",
      description: "Go to bed and wake up at the same time every day, even on weekends",
      icon: Clock,
      category: "schedule"
    },
    {
      title: "Bedroom Environment",
      description: "Keep your bedroom cool, dark, and quiet for optimal sleep",
      icon: Bed,
      category: "environment"
    },
    {
      title: "Limit Screen Time",
      description: "Avoid screens 1 hour before bedtime to reduce blue light exposure",
      icon: Smartphone,
      category: "technology"
    },
    {
      title: "Relaxing Routine",
      description: "Develop a calming pre-sleep routine like reading or meditation",
      icon: Heart,
      category: "routine"
    },
    {
      title: "Avoid Caffeine",
      description: "Limit caffeine intake, especially in the afternoon and evening",
      icon: Coffee,
      category: "diet"
    },
    {
      title: "Exercise Regularly",
      description: "Regular physical activity improves sleep quality, but avoid intense exercise close to bedtime",
      icon: Activity,
      category: "exercise"
    }
  ];

  // Load saved data on component mount
  useEffect(() => {
    const savedEntries = localStorage.getItem('mindbridge_sleep_entries');
    if (savedEntries) {
      const entries = JSON.parse(savedEntries).map((entry: any) => ({
        ...entry,
        date: new Date(entry.date)
      }));
      setSleepEntries(entries);
    }
  }, []);

  const calculateSleepDuration = (bedtime: string, wakeTime: string): number => {
    const bed = new Date(`2000-01-01 ${bedtime}`);
    const wake = new Date(`2000-01-01 ${wakeTime}`);
    
    if (wake < bed) {
      wake.setDate(wake.getDate() + 1);
    }
    
    const diff = wake.getTime() - bed.getTime();
    return Math.round((diff / (1000 * 60 * 60)) * 10) / 10;
  };

  const handleFactorToggle = (factorId: string) => {
    setSelectedFactors(prev => 
      prev.includes(factorId) 
        ? prev.filter(id => id !== factorId)
        : [...prev, factorId]
    );
  };

  const handleSubmit = () => {
    if (!currentEntry.bedtime || !currentEntry.wakeTime || selectedQuality === 0) return;

    const sleepDuration = calculateSleepDuration(currentEntry.bedtime, currentEntry.wakeTime);
    
    const newEntry: SleepEntry = {
      id: Date.now().toString(),
      date: new Date(),
      bedtime: currentEntry.bedtime!,
      wakeTime: currentEntry.wakeTime!,
      sleepDuration,
      sleepQuality: selectedQuality,
      factors: selectedFactors,
      notes: currentEntry.notes || "",
      mood: currentEntry.mood || 3
    };

    const updatedEntries = [...sleepEntries, newEntry];
    setSleepEntries(updatedEntries);
    localStorage.setItem('mindbridge_sleep_entries', JSON.stringify(updatedEntries));
    
    // Reset form
    setCurrentEntry({});
    setSelectedQuality(0);
    setSelectedFactors([]);
    setShowForm(false);
  };

  const getWeeklyAverage = () => {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    
    const weekEntries = sleepEntries.filter(entry => entry.date >= oneWeekAgo);
    if (weekEntries.length === 0) return { duration: 0, quality: 0 };
    
    const avgDuration = weekEntries.reduce((sum, entry) => sum + entry.sleepDuration, 0) / weekEntries.length;
    const avgQuality = weekEntries.reduce((sum, entry) => sum + entry.sleepQuality, 0) / weekEntries.length;
    
    return {
      duration: Math.round(avgDuration * 10) / 10,
      quality: Math.round(avgQuality * 10) / 10
    };
  };

  const getSleepScore = () => {
    const weekly = getWeeklyAverage();
    const durationScore = Math.min(weekly.duration / 8 * 100, 100); // 8 hours is optimal
    const qualityScore = weekly.quality * 10;
    
    return Math.round((durationScore + qualityScore) / 2);
  };

  const getSleepAdvice = () => {
    const weekly = getWeeklyAverage();
    
    if (weekly.duration < 6) {
      return {
        message: "You're getting less sleep than recommended",
        tip: "Try going to bed 30 minutes earlier and establish a consistent sleep schedule",
        color: "text-orange-600",
        priority: "high"
      };
    } else if (weekly.quality < 6) {
      return {
        message: "Your sleep quality could be improved",
        tip: "Focus on sleep hygiene practices like reducing screen time before bed",
        color: "text-yellow-600",
        priority: "medium"
      };
    } else {
      return {
        message: "Great sleep habits! Keep it up",
        tip: "Maintain your current routine and consider tracking for patterns",
        color: "text-green-600",
        priority: "low"
      };
    }
  };

  const advice = getSleepAdvice();
  const weekly = getWeeklyAverage();
  const sleepScore = getSleepScore();

  return (
    <div className="space-y-6">
      {/* Sleep Score Card */}
      <Card className="bg-gradient-to-br from-blue-500 to-purple-500 text-white border-0 shadow-xl shadow-blue-500/25">
        <CardContent className="p-6 text-center">
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-3">
              <Moon className="w-8 h-8" />
              <span className="text-lg font-semibold">Sleep Score</span>
            </div>
            
            <div className="text-4xl font-bold">{sleepScore}/100</div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="opacity-80">Weekly Avg Duration</div>
                <div className="font-semibold">{weekly.duration}h</div>
              </div>
              <div>
                <div className="opacity-80">Weekly Avg Quality</div>
                <div className="font-semibold">{weekly.quality}/10</div>
              </div>
            </div>
            
            <div className="text-xs opacity-80">
              {sleepScore >= 80 ? "Excellent sleep habits!" : 
               sleepScore >= 60 ? "Good sleep, room for improvement" : 
               "Focus on sleep hygiene"}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sleep Advice */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              advice.priority === 'high' ? 'bg-orange-100' : 
              advice.priority === 'medium' ? 'bg-yellow-100' : 'bg-green-100'
            }`}>
              <Target className={`w-5 h-5 ${
                advice.priority === 'high' ? 'text-orange-600' : 
                advice.priority === 'medium' ? 'text-yellow-600' : 'text-green-600'
              }`} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-slate-800 mb-1">Sleep Insights</h3>
              <p className={`font-medium ${advice.color} mb-2`}>
                {advice.message}
              </p>
              <p className="text-sm text-slate-600">
                💡 {advice.tip}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sleep Entry Form */}
      {showForm && (
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Bed className="w-5 h-5 text-blue-500" />
              Log Your Sleep
            </CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Time Inputs */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Bedtime</label>
                <input
                  type="time"
                  value={currentEntry.bedtime || ""}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, bedtime: e.target.value }))}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-blue-500/20"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Wake Time</label>
                <input
                  type="time"
                  value={currentEntry.wakeTime || ""}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, wakeTime: e.target.value }))}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-blue-500/20"
                />
              </div>
            </div>

            {/* Sleep Quality */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-700">How was your sleep quality?</label>
              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((quality) => (
                  <button
                    key={quality}
                    onClick={() => setSelectedQuality(quality)}
                    className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                      selectedQuality === quality
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-slate-300 hover:border-blue-300 hover:bg-slate-50'
                    }`}
                  >
                    {quality}
                  </button>
                ))}
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>Poor</span>
                <span>Excellent</span>
              </div>
            </div>

            {/* Sleep Factors */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-700">What affected your sleep?</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {sleepFactors.map((factor) => (
                  <button
                    key={factor.id}
                    onClick={() => handleFactorToggle(factor.id)}
                    className={`p-3 rounded-lg border transition-all duration-200 flex items-center gap-2 ${
                      selectedFactors.includes(factor.id)
                        ? `${factor.color} border-current`
                        : 'border-slate-300 hover:border-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    <factor.icon className="w-4 h-4" />
                    <span className="text-xs">{factor.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Additional Notes (Optional)</label>
              <Textarea
                value={currentEntry.notes || ""}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="How did you feel? Any dreams or disturbances?"
                className="min-h-20 bg-white/50 backdrop-blur-sm border-slate-300 focus:border-blue-500 focus:ring-blue-500/20"
              />
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-3">
              <Button 
                onClick={handleSubmit}
                disabled={!currentEntry.bedtime || !currentEntry.wakeTime || selectedQuality === 0}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Save Sleep Entry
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

      {/* Sleep Hygiene Tips */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500" />
            Sleep Hygiene Tips
          </CardTitle>
        </CardHeader>
        
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {sleepHygieneTips.map((tip, index) => {
              const Icon = tip.icon;
              return (
                <div key={index} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Icon className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-800 text-sm">{tip.title}</h4>
                      <p className="text-xs text-slate-600 mt-1">{tip.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recent Sleep Entries */}
      {sleepEntries.length > 0 && (
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-500" />
              Recent Sleep Entries
            </CardTitle>
          </CardHeader>
          
          <CardContent>
            <div className="space-y-3">
              {sleepEntries
                .sort((a, b) => b.date.getTime() - a.date.getTime())
                .slice(0, 5)
                .map((entry) => (
                  <div key={entry.id} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">😴</div>
                        <div>
                          <div className="font-medium text-slate-800">
                            {entry.date.toLocaleDateString()}
                          </div>
                          <div className="text-sm text-slate-600">
                            {entry.bedtime} - {entry.wakeTime} ({entry.sleepDuration}h)
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-slate-800">
                          Quality: {entry.sleepQuality}/10
                        </div>
                        <div className="text-xs text-slate-500">
                          {entry.sleepDuration >= 7 && entry.sleepDuration <= 9 ? "Optimal" : 
                           entry.sleepDuration >= 6 ? "Good" : "Could improve"}
                        </div>
                      </div>
                    </div>
                    
                    {entry.factors.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {entry.factors.map((factorId) => {
                          const factor = sleepFactors.find(f => f.id === factorId);
                          if (!factor) return null;
                          return (
                            <Badge key={factorId} className={`text-xs ${factor.color}`}>
                              {factor.label}
                            </Badge>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Add Sleep Entry Button */}
      {!showForm && (
        <Button 
          onClick={() => setShowForm(true)}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25"
        >
          <Bed className="w-4 h-4 mr-2" />
          Log Your Sleep
        </Button>
      )}
    </div>
  );
};

export default SleepTracker;
