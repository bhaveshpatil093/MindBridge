import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  MessageCircle, 
  Send, 
  Heart, 
  AlertTriangle, 
  Brain,
  Sparkles,
  User,
  Bot,
  Home,
  Phone,
  Shield,
  Activity,
  Target,
  BookOpen,
  Zap,
  TrendingUp,
  Lightbulb,
  Star,
  Clock,
  CheckCircle
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import BottomNavigation from "@/components/BottomNavigation";
import BreathingExercise from "@/components/BreathingExercise";
import aiService, { ChatMessage as AIChatMessage, CrisisAssessment, MoodAnalysis } from "@/lib/ai-service";

interface Message {
  id: string;
  type: 'user' | 'ai' | 'system';
  content: string;
  timestamp: Date;
  isTyping?: boolean;
  mood?: number;
  topic?: string;
  aiInsights?: string[];
  recommendations?: string[];
}

const Chat = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: "Hi there! I'm MindBridge, your AI mental health companion. I'm here to listen, support, and help you navigate whatever you're going through. How are you feeling today?",
      timestamp: new Date(),
      aiInsights: ["I'm here to support your mental health journey", "Feel free to share anything on your mind"],
      recommendations: ["Start by sharing how you're feeling", "Ask me about coping strategies", "Let me know if you need crisis support"]
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [currentMood, setCurrentMood] = useState<number | null>(null);
  const [conversationTopic, setConversationTopic] = useState<string>("");
  const [showMoodAnalysis, setShowMoodAnalysis] = useState(false);
  const [moodAnalysis, setMoodAnalysis] = useState<MoodAnalysis | null>(null);
  const [crisisAssessment, setCrisisAssessment] = useState<CrisisAssessment | null>(null);
  const [isCrisisMode, setIsCrisisMode] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const emergencyStrategies = [
    {
      title: "5-4-3-2-1 Grounding Technique",
      description: "Name 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, 1 you can taste. This helps bring you back to the present moment.",
      icon: "👁️"
    },
    {
      title: "Box Breathing",
      description: "Breathe in for 4 counts, hold for 4, breathe out for 4, hold for 4. Repeat this cycle to calm your nervous system.",
      icon: "🫁"
    },
    {
      title: "Progressive Muscle Relaxation",
      description: "Tense and release each muscle group, starting with your toes and working up to your head. This helps release physical tension.",
      icon: "💪"
    },
    {
      title: "Temperature Change",
      description: "Hold an ice cube or take a cold shower. The sudden temperature change can help interrupt overwhelming thoughts.",
      icon: "🧊"
    }
  ];

  const crisisResources = [
    {
      name: "Crisis Text Line",
      contact: "Text HOME to 741741",
      description: "24/7 crisis support via text message",
      type: "text"
    },
    {
      name: "National Suicide Prevention Lifeline",
      contact: "988",
      description: "24/7 suicide prevention and crisis support",
      type: "phone"
    },
    {
      name: "Emergency Services",
      contact: "911",
      description: "Immediate emergency assistance",
      type: "emergency"
    },
    {
      name: "Campus Counseling",
      contact: "Check your university website",
      description: "Free mental health services for students",
      type: "campus"
    }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initialize AI service with user profile
  useEffect(() => {
    const initializeAI = async () => {
      const userProfile = await aiService.initializeUserProfile(
        "Person seeking mental health support and guidance"
      );
      console.log("AI Service initialized with profile:", userProfile);
    };
    initializeAI();
  }, []);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      // Analyze mood from user input
      const moodAnalysis = await aiService.analyzeMood(input.trim());
      setMoodAnalysis(moodAnalysis);
      setCurrentMood(moodAnalysis.mood);
      setShowMoodAnalysis(true);

      // Detect conversation topic
      const topic = detectTopic(input.trim());
      setConversationTopic(topic);

      // Assess crisis situation
      const crisis = await aiService.assessCrisis(input.trim(), moodAnalysis.mood);
      setCrisisAssessment(crisis);
      
      if (crisis.isCrisis) {
        setIsCrisisMode(true);
      }

      // Get AI response with context
      const aiResponse = await aiService.chat(input.trim(), {
        mood: moodAnalysis.mood,
        topic: topic
      });

      // Create AI message with insights
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: aiResponse,
        timestamp: new Date(),
        mood: moodAnalysis.mood,
        topic: topic,
        aiInsights: moodAnalysis.insights,
        recommendations: moodAnalysis.recommendations
      };

      setMessages(prev => [...prev, aiMessage]);

    } catch (error) {
      console.error('Error getting AI response:', error);
      
      // Fallback response
      const fallbackMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: "I'm having trouble connecting right now. Please try again in a moment. Remember, if you're in crisis, please contact emergency services or call 988.",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, fallbackMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const detectTopic = (text: string): string => {
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes('work') || lowerText.includes('job') || lowerText.includes('career') || lowerText.includes('boss')) {
      return 'Work Stress';
    } else if (lowerText.includes('exam') || lowerText.includes('test') || lowerText.includes('study') || lowerText.includes('homework')) {
      return 'Academic Stress';
    } else if (lowerText.includes('anxiety') || lowerText.includes('worried') || lowerText.includes('nervous')) {
      return 'Anxiety';
    } else if (lowerText.includes('sad') || lowerText.includes('depressed') || lowerText.includes('down')) {
      return 'Depression';
    } else if (lowerText.includes('lonely') || lowerText.includes('alone') || lowerText.includes('friend')) {
      return 'Social Connection';
    } else if (lowerText.includes('sleep') || lowerText.includes('tired') || lowerText.includes('insomnia')) {
      return 'Sleep Issues';
    } else if (lowerText.includes('family') || lowerText.includes('parent') || lowerText.includes('home')) {
      return 'Family Issues';
    } else if (lowerText.includes('relationship') || lowerText.includes('boyfriend') || lowerText.includes('girlfriend')) {
      return 'Relationships';
    } else if (lowerText.includes('money') || lowerText.includes('financial') || lowerText.includes('bills')) {
      return 'Financial Stress';
    } else if (lowerText.includes('health') || lowerText.includes('medical') || lowerText.includes('pain')) {
      return 'Health Concerns';
    } else {
      return 'General Support';
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col">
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
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">MindBridge Chat</h1>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    AI Powered • Always here for you
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Badge className="hidden sm:flex bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border border-green-200">
                <Shield className="w-3 h-3 mr-1" />
                Private & Secure
              </Badge>
              
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="border-slate-300 hover:bg-slate-50 hover:border-slate-400">
                    <Heart className="w-4 h-4 mr-2" />
                    Breathing Exercise
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <BreathingExercise />
                </DialogContent>
              </Dialog>
              
              <Button 
                variant="outline" 
                size="sm" 
                className="border-slate-300 hover:bg-slate-50 hover:border-slate-400"
                onClick={() => navigate('/resources')}
              >
                <BookOpen className="w-4 h-4 mr-2" />
                Resources
              </Button>
              
              <Button 
                className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white shadow-lg shadow-red-500/25"
                size="sm"
              >
                <Phone className="w-4 h-4 mr-2" />
                Crisis: 988
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Mood Analysis Display */}
      {showMoodAnalysis && moodAnalysis && (
        <div className="bg-white/80 backdrop-blur-sm border-b border-slate-200/50 p-4">
          <div className="container mx-auto max-w-4xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="text-3xl">{getMoodEmoji(moodAnalysis.mood)}</div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-800">Mood Analysis:</span>
                    <span className={`font-bold ${getMoodColor(moodAnalysis.mood)}`}>
                      {moodAnalysis.mood}/5
                    </span>
                    <span className="text-sm text-slate-500">
                      ({Math.round(moodAnalysis.confidence * 100)}% confidence)
                    </span>
                  </div>
                  <p className="text-sm text-slate-600">{moodAnalysis.emotionalState}</p>
                </div>
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowMoodAnalysis(false)}
                className="text-slate-500 hover:text-slate-700"
              >
                ×
              </Button>
            </div>
            
            {moodAnalysis.insights.length > 0 && (
              <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-blue-800 text-sm">AI Insights</h4>
                    <ul className="text-sm text-blue-700 mt-1 space-y-1">
                      {moodAnalysis.insights.map((insight, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle className="w-3 h-3 text-blue-600 mt-0.5 flex-shrink-0" />
                          {insight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Crisis Alert */}
      {isCrisisMode && crisisAssessment && (
        <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white p-4">
          <div className="container mx-auto max-w-4xl">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6" />
              <div>
                <h3 className="font-bold text-lg">🚨 Crisis Situation Detected</h3>
                <p className="text-red-100">
                  {crisisAssessment.immediateActions[0]} • Severity: {crisisAssessment.severity}
                </p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setIsCrisisMode(false)}
                className="ml-auto bg-white text-red-600 hover:bg-slate-50"
              >
                Acknowledge
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Chat Messages */}
      <div className="flex-1 overflow-auto p-4 space-y-4">
        <div className="container mx-auto max-w-4xl">
          {messages.map((message) => (
            <div key={message.id} className={`flex gap-4 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              {message.type === 'ai' && (
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Bot className="w-5 h-5 text-white" />
                </div>
              )}
              
              <Card className={`max-w-2xl ${
                message.type === 'user' 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 shadow-lg shadow-blue-500/25' 
                  : 'bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50'
              }`}>
                <CardContent className="p-4">
                  <div className="whitespace-pre-wrap leading-relaxed">
                    {message.content}
                  </div>
                  
                  {/* AI Insights and Recommendations */}
                  {message.type === 'ai' && message.aiInsights && message.aiInsights.length > 0 && (
                    <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-start gap-2">
                        <Lightbulb className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-blue-800 text-sm">Key Insights</h4>
                          <ul className="text-sm text-blue-700 mt-1 space-y-1">
                            {message.aiInsights.map((insight, index) => (
                              <li key={index} className="flex items-start gap-2">
                                <CheckCircle className="w-3 h-3 text-blue-600 mt-0.5 flex-shrink-0" />
                                {insight}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {message.type === 'ai' && message.recommendations && message.recommendations.length > 0 && (
                    <div className="mt-3 p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-start gap-2">
                        <Star className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-green-800 text-sm">Suggestions</h4>
                          <ul className="text-sm text-green-700 mt-1 space-y-1">
                            {message.recommendations.map((rec, index) => (
                              <li key={index} className="flex items-start gap-2">
                                <CheckCircle className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                                {rec}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div className={`text-xs mt-2 opacity-70 ${
                    message.type === 'user' ? 'text-blue-100' : 'text-slate-500'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </CardContent>
              </Card>

              {message.type === 'user' && (
                <div className="w-10 h-10 bg-gradient-to-br from-slate-400 to-slate-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-white" />
                </div>
              )}
            </div>
          ))}
          
          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex gap-4 justify-start">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                <Bot className="w-5 h-5 text-white" />
              </div>
              
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                    <span className="text-sm text-slate-600">MindBridge is thinking...</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* SOS Emergency Button */}
      <div className="fixed bottom-24 right-6 z-50">
        <Dialog>
          <DialogTrigger asChild>
            <Button
              className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white rounded-full shadow-2xl shadow-red-500/25 hover:shadow-3xl hover:shadow-red-500/30 transition-all duration-300 animate-pulse hover:animate-none"
              size="lg"
            >
              <Shield className="w-5 h-5 mr-2" />
              🆘 SOS
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-center text-red-600">
                🆘 Emergency Support
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              {/* Crisis Resources */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-red-600">Immediate Crisis Resources</h3>
                <div className="grid gap-3">
                  {crisisResources.map((resource, index) => (
                    <div key={index} className="p-4 rounded-lg border border-red-200 bg-red-50">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold text-red-800">{resource.name}</h4>
                          <p className="text-sm text-red-700">{resource.description}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-red-600">{resource.contact}</div>
                          {resource.type === 'phone' && (
                            <Button 
                              className="mt-2 bg-red-600 hover:bg-red-700 text-white"
                              size="sm"
                              onClick={() => window.open(`tel:${resource.contact}`)}
                            >
                              <Phone className="w-4 h-4 mr-1" />
                              Call Now
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Emergency Strategies */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Immediate Coping Strategies</h3>
                <div className="grid gap-3">
                  {emergencyStrategies.map((strategy, index) => (
                    <div key={index} className="p-4 rounded-lg border border-slate-200 bg-white">
                      <div className="flex items-start gap-3">
                        <div className="text-2xl">{strategy.icon}</div>
                        <div>
                          <h4 className="font-semibold">{strategy.title}</h4>
                          <p className="text-sm text-slate-600">{strategy.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Important Disclaimer */}
              <div className="p-4 rounded-lg border border-orange-200 bg-orange-50">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-orange-800">Important Disclaimer</h4>
                    <p className="text-sm text-orange-700">
                      MindBridge is a supportive AI companion, not a replacement for professional therapy. 
                      If you're in immediate crisis, please contact emergency services or a crisis hotline.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Input Section */}
      <div className="sticky bottom-0 backdrop-blur-xl bg-white/80 border-t border-slate-200/50 p-4">
        <div className="container mx-auto max-w-4xl">
          <div className="flex gap-4 items-end">
            <div className="flex-1 relative">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message... (Press Enter to send)"
                className="min-h-12 pr-12 resize-none bg-white/50 backdrop-blur-sm border-slate-300 focus:border-blue-500 focus:ring-blue-500/20"
                disabled={isTyping}
              />
              
              <Button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          <div className="flex items-center justify-center gap-4 mt-4 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <Zap className="w-3 h-3 text-blue-500" />
              Powered by Google Gemini AI
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-3 h-3 text-green-500" />
              Real-time mood analysis
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-3 h-3 text-red-500" />
              Crisis detection enabled
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Navigation for Mobile */}
      <BottomNavigation />
    </div>
  );
};

export default Chat;