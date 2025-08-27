import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { 
  BookOpen,
  PenTool,
  Heart,
  Brain,
  Lightbulb,
  Target,
  Calendar,
  Search,
  Filter,
  Star,
  TrendingUp,
  CheckCircle,
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  Sparkles,
  Zap
} from "lucide-react";
import aiService from "@/lib/ai-service";

interface JournalEntry {
  id: string;
  date: Date;
  title: string;
  content: string;
  mood: number; // 1-5 scale
  tags: string[];
  isPrivate: boolean;
  aiInsights?: string[];
  reflection?: string;
}

interface ReflectionPrompt {
  id: string;
  question: string;
  category: 'gratitude' | 'growth' | 'challenges' | 'goals' | 'relationships' | 'self-care';
  icon: any;
  color: string;
}

const JournalReflection = () => {
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [currentEntry, setCurrentEntry] = useState<Partial<JournalEntry>>({});
  const [selectedMood, setSelectedMood] = useState<number | 0>(0);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [showAIInsights, setShowAIInsights] = useState<string | null>(null);
  const [isGeneratingInsights, setIsGeneratingInsights] = useState(false);

  const availableTags = [
    "work", "family", "health", "relationships", "goals", "challenges", 
    "gratitude", "growth", "stress", "anxiety", "happiness", "reflection",
    "creativity", "learning", "friendship", "love", "career", "personal"
  ];

  const reflectionPrompts: ReflectionPrompt[] = [
    {
      id: "1",
      question: "What are three things I'm grateful for today?",
      category: "gratitude",
      icon: Heart,
      color: "bg-red-100 text-red-700 border-red-200"
    },
    {
      id: "2",
      question: "What's one challenge I faced today and how did I handle it?",
      category: "challenges",
      icon: Target,
      color: "bg-orange-100 text-orange-700 border-orange-200"
    },
    {
      id: "3",
      question: "What's one thing I learned about myself today?",
      category: "growth",
      icon: Brain,
      color: "bg-blue-100 text-blue-700 border-blue-200"
    },
    {
      id: "4",
      question: "What's one goal I want to work on tomorrow?",
      category: "goals",
      icon: Star,
      color: "bg-green-100 text-green-700 border-green-200"
    },
    {
      id: "5",
      question: "How did I take care of myself today?",
      category: "self-care",
      icon: Heart,
      color: "bg-purple-100 text-purple-700 border-purple-200"
    },
    {
      id: "6",
      question: "What's one relationship I want to strengthen?",
      category: "relationships",
      icon: Heart,
      color: "bg-pink-100 text-pink-700 border-pink-200"
    }
  ];

  const categories = [
    { id: "all", label: "All Entries", icon: BookOpen },
    { id: "gratitude", label: "Gratitude", icon: Heart },
    { id: "growth", label: "Growth", icon: Brain },
    { id: "challenges", label: "Challenges", icon: Target },
    { id: "goals", label: "Goals", icon: Star },
    { id: "relationships", label: "Relationships", icon: Heart },
    { id: "self-care", label: "Self-Care", icon: Heart }
  ];

  // Load saved data on component mount
  useEffect(() => {
    const savedEntries = localStorage.getItem('mindbridge_journal_entries');
    if (savedEntries) {
      const entries = JSON.parse(savedEntries).map((entry: any) => ({
        ...entry,
        date: new Date(entry.date)
      }));
      setJournalEntries(entries);
    }
  }, []);

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const generateAIInsights = async (entryId: string) => {
    const entry = journalEntries.find(e => e.id === entryId);
    if (!entry) return;

    setIsGeneratingInsights(true);
    try {
      const moodAnalysis = await aiService.analyzeMood(entry.content);
      const insights = await aiService.generateInsights([entry], []);
      
      const updatedEntries = journalEntries.map(e => 
        e.id === entryId 
          ? { ...e, aiInsights: moodAnalysis.insights, reflection: insights.tip }
          : e
      );
      
      setJournalEntries(updatedEntries);
      localStorage.setItem('mindbridge_journal_entries', JSON.stringify(updatedEntries));
      setShowAIInsights(entryId);
    } catch (error) {
      console.error('Error generating AI insights:', error);
    } finally {
      setIsGeneratingInsights(false);
    }
  };

  const handleSubmit = () => {
    if (!currentEntry.title || !currentEntry.content || selectedMood === 0) return;

    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date(),
      title: currentEntry.title!,
      content: currentEntry.content!,
      mood: selectedMood,
      tags: selectedTags,
      isPrivate: currentEntry.isPrivate || false
    };

    const updatedEntries = [...journalEntries, newEntry];
    setJournalEntries(updatedEntries);
    localStorage.setItem('mindbridge_journal_entries', JSON.stringify(updatedEntries));
    
    // Reset form
    setCurrentEntry({});
    setSelectedMood(0);
    setSelectedTags([]);
    setShowForm(false);
  };

  const deleteEntry = (entryId: string) => {
    const updatedEntries = journalEntries.filter(e => e.id !== entryId);
    setJournalEntries(updatedEntries);
    localStorage.setItem('mindbridge_journal_entries', JSON.stringify(updatedEntries));
  };

  const filteredEntries = journalEntries
    .filter(entry => {
      const matchesSearch = entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           entry.content.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "all" || 
                             reflectionPrompts.find(p => p.category === selectedCategory);
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime());

  const getMoodEmoji = (mood: number): string => {
    switch (mood) {
      case 1: return '😢';
      case 2: return '😔';
      case 3: return '😐';
      case 4: return '😊';
      case 5: return '😄';
      default: return '😐';
    }
  };

  const getMoodColor = (mood: number): string => {
    switch (mood) {
      case 1: return 'text-red-500';
      case 2: return 'text-orange-500';
      case 3: return 'text-yellow-500';
      case 4: return 'text-green-500';
      case 5: return 'text-blue-500';
      default: return 'text-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-2">
          Journal & Reflection
        </h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Capture your thoughts, track your growth, and gain AI-powered insights into your mental health journey
        </p>
      </div>

      {/* Reflection Prompts */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-yellow-500" />
            Reflection Prompts
          </CardTitle>
          <p className="text-sm text-slate-600">
            Use these prompts to guide your journaling and self-reflection
          </p>
        </CardHeader>
        
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {reflectionPrompts.map((prompt) => {
              const Icon = prompt.icon;
              return (
                <div 
                  key={prompt.id} 
                  className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 hover:scale-105 ${prompt.color}`}
                  onClick={() => {
                    setCurrentEntry(prev => ({ ...prev, title: prompt.question }));
                    setShowForm(true);
                  }}
                >
                  <div className="flex items-start gap-3">
                    <Icon className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <p className="text-sm font-medium">{prompt.question}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Journal Entry Form */}
      {showForm && (
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <PenTool className="w-5 h-5 text-blue-500" />
              New Journal Entry
            </CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Title */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Entry Title</label>
              <input
                type="text"
                value={currentEntry.title || ""}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Give your entry a meaningful title..."
                className="w-full p-3 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-blue-500/20"
              />
            </div>

            {/* Content */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Your Thoughts</label>
              <Textarea
                value={currentEntry.content || ""}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, content: e.target.value }))}
                placeholder="Write freely about your day, feelings, thoughts, or anything on your mind..."
                className="min-h-32 bg-white/50 backdrop-blur-sm border-slate-300 focus:border-blue-500 focus:ring-blue-500/20"
              />
            </div>

            {/* Mood Selection */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-700">How are you feeling?</label>
              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map((mood) => (
                  <button
                    key={mood}
                    onClick={() => setSelectedMood(mood)}
                    className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                      selectedMood === mood
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-slate-300 hover:border-blue-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-2xl mb-1">{getMoodEmoji(mood)}</div>
                    <div className="text-xs">{mood}/5</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-700">Tags (Optional)</label>
              <div className="flex flex-wrap gap-2">
                {availableTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => handleTagToggle(tag)}
                    className={`px-3 py-1 rounded-full text-xs border transition-all duration-200 ${
                      selectedTags.includes(tag)
                        ? 'bg-blue-500 text-white border-blue-500'
                        : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Privacy Toggle */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="private"
                checked={currentEntry.isPrivate || false}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, isPrivate: e.target.checked }))}
                className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="private" className="text-sm text-slate-700">
                Make this entry private
              </label>
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-3">
              <Button 
                onClick={handleSubmit}
                disabled={!currentEntry.title || !currentEntry.content || selectedMood === 0}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Save Entry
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

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search your journal entries..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-blue-500/20"
          />
        </div>
        
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-blue-500/20"
        >
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <option key={category.id} value={category.id}>
                {category.label}
              </option>
            );
          })}
        </select>
      </div>

      {/* Journal Entries */}
      <div className="space-y-4">
        {filteredEntries.length > 0 ? (
          filteredEntries.map((entry) => (
            <Card key={entry.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="text-2xl">{getMoodEmoji(entry.mood)}</div>
                      <div>
                        <CardTitle className="text-lg font-bold text-slate-800">
                          {entry.title}
                        </CardTitle>
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <Calendar className="w-3 h-3" />
                          {entry.date.toLocaleDateString()}
                          {entry.isPrivate && (
                            <Badge className="text-xs bg-slate-100 text-slate-700 border-slate-200">
                              Private
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => generateAIInsights(entry.id)}
                      disabled={isGeneratingInsights}
                      className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                    >
                      {isGeneratingInsights ? (
                        <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <Zap className="w-4 h-4" />
                      )}
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteEntry(entry.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="prose prose-sm max-w-none">
                  <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                    {entry.content}
                  </p>
                </div>
                
                {/* Tags */}
                {entry.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {entry.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs bg-slate-100 text-slate-700 border-slate-200">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
                
                {/* AI Insights */}
                {entry.aiInsights && showAIInsights === entry.id && (
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-start gap-2 mb-2">
                      <Brain className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-blue-800 text-sm">AI Insights</h4>
                        <ul className="text-sm text-blue-700 mt-1 space-y-1">
                          {entry.aiInsights.map((insight, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <CheckCircle className="w-3 h-3 text-blue-600 mt-0.5 flex-shrink-0" />
                              {insight}
                            </li>
                          ))}
                        </ul>
                        {entry.reflection && (
                          <div className="mt-2 p-2 bg-blue-100 rounded border border-blue-300">
                            <p className="text-xs text-blue-800">
                              💡 <strong>Reflection:</strong> {entry.reflection}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
            <CardContent className="p-8 text-center">
              <BookOpen className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-600 mb-2">No journal entries yet</h3>
              <p className="text-slate-500 mb-4">
                Start your journaling journey by writing your first entry
              </p>
              <Button 
                onClick={() => setShowForm(true)}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25"
              >
                <Plus className="w-4 h-4 mr-2" />
                Write Your First Entry
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Add Entry Button */}
      {!showForm && (
        <Button 
          onClick={() => setShowForm(true)}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25"
        >
          <PenTool className="w-4 h-4 mr-2" />
          Write New Entry
        </Button>
      )}
    </div>
  );
};

export default JournalReflection;
