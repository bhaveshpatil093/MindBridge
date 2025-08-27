import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  MessageCircle, 
  Heart, 
  BarChart3, 
  Shield, 
  Clock, 
  Users, 
  Sparkles,
  Brain,
  Zap,
  Star,
  Target,
  BookOpen,
  ArrowRight,
  Play,
  CheckCircle,
  TrendingUp,
  Globe,
  Award,
  Lightbulb,
  Smile,
  Eye,
  Lock,
  Smartphone,
  Laptop,
  Tablet
} from "lucide-react";
import heroImage from "@/assets/hero-mindbridge.jpg";
import { useNavigate } from "react-router-dom";
import BottomNavigation from "@/components/BottomNavigation";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: MessageCircle,
      title: "24/7 AI Companion",
      description: "Your compassionate AI friend available anytime, anywhere. Get instant emotional support and guidance.",
      color: "from-blue-500 via-indigo-500 to-purple-600",
      gradient: "bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600",
      benefits: ["Instant responses", "Always available", "No judgment"]
    },
    {
      icon: Heart,
      title: "Smart Mood Tracking",
      description: "Track your emotional journey with intelligent insights and personalized wellness strategies.",
      color: "from-pink-500 via-rose-500 to-red-500",
      gradient: "bg-gradient-to-br from-pink-500 via-rose-500 to-red-500",
      benefits: ["Visual insights", "Pattern recognition", "Personalized tips"]
    },
    {
      icon: BarChart3,
      title: "Progress Analytics",
      description: "Beautiful charts and insights that help you understand your mental health journey.",
      color: "from-emerald-500 via-green-500 to-teal-500",
      gradient: "bg-gradient-to-br from-emerald-500 via-green-500 to-teal-500",
      benefits: ["Track progress", "Identify trends", "Celebrate wins"]
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "Your conversations and data are encrypted and completely private. Your trust is our priority.",
      color: "from-violet-500 via-purple-500 to-indigo-600",
      gradient: "bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-600",
      benefits: ["End-to-end encryption", "No data sharing", "Complete anonymity"]
    },
    {
      icon: Clock,
      title: "Crisis Support",
      description: "Immediate crisis detection with instant access to professional resources and emergency contacts.",
      color: "from-orange-500 via-red-500 to-pink-500",
      gradient: "bg-gradient-to-br from-orange-500 via-red-500 to-pink-500",
      benefits: ["24/7 monitoring", "Instant alerts", "Emergency resources"]
    },
    {
      icon: Users,
      title: "Student Community",
      description: "Connect with peers who understand your journey. Built by students, for students.",
      color: "from-amber-500 via-yellow-500 to-orange-500",
      gradient: "bg-gradient-to-br from-amber-500 via-yellow-500 to-orange-500",
      benefits: ["Peer support", "Shared experiences", "Community building"]
    }
  ];

  const testimonials = [
    {
      name: "Sarah M.",
      role: "Junior at UCLA",
      quote: "MindBridge helped me through my toughest semester. Having 24/7 support made all the difference.",
      mood: "😊",
      rating: 5,
      avatar: "SM",
      improvement: "+40% mood improvement"
    },
    {
      name: "Alex K.",
      role: "Sophomore at NYU", 
      quote: "Finally, mental health support that understands student life. The mood tracking keeps me aware.",
      mood: "😌",
      rating: 5,
      avatar: "AK",
      improvement: "+35% stress reduction"
    },
    {
      name: "Maria L.",
      role: "Senior at Stanford",
      quote: "The crisis support feature literally saved my finals week. I felt supported when I needed it most.",
      mood: "🙏",
      rating: 5,
      avatar: "ML",
      improvement: "+50% confidence boost"
    }
  ];

  const stats = [
    { number: "15K+", label: "Students Helped", icon: Users, color: "text-blue-500" },
    { number: "24/7", label: "Always Available", icon: Clock, color: "text-green-500" },
    { number: "98%", label: "Feel More Supported", icon: Heart, color: "text-pink-500" },
    { number: "100%", label: "Privacy Protected", icon: Shield, color: "text-purple-500" }
  ];

  const howItWorks = [
    {
      step: "01",
      title: "Start a Conversation",
      description: "Simply open the chat and begin talking. No signup required.",
      icon: MessageCircle,
      color: "from-blue-500 to-purple-600"
    },
    {
      step: "02",
      title: "Get Personalized Support",
      description: "Our AI understands your situation and provides tailored guidance.",
      icon: Brain,
      color: "from-purple-500 to-pink-600"
    },
    {
      step: "03",
      title: "Track Your Progress",
      description: "Monitor your emotional journey with beautiful insights and analytics.",
      icon: TrendingUp,
      color: "from-green-500 to-blue-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* SEO Headers */}
      <head>
        <title>MindBridge - Your AI Mental Health Companion</title>
        <meta name="description" content="24/7 AI-powered mental health support designed specifically for college students. Track moods, get personalized coping strategies, and access crisis support anytime." />
        <meta name="keywords" content="mental health, AI companion, college students, mood tracking, crisis support, emotional wellbeing" />
      </head>

      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-10 w-[500px] h-[500px] bg-gradient-to-br from-pink-400/20 to-rose-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Modern Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-slate-200/50 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
              </div>
              <div>
                <span className="font-bold text-2xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">MindBridge</span>
                <div className="text-xs text-slate-500 -mt-1">AI Mental Health Companion</div>
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-6">
              <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-900 hover:bg-slate-100">About</Button>
              <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-900 hover:bg-slate-100">Privacy</Button>
              <Button 
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300"
                onClick={() => navigate('/chat')}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Start Chat
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-32">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Hero Content */}
            <div className="space-y-8 animate-fade-in">
              <div className="space-y-6">
                <Badge className="w-fit px-4 py-2 text-sm font-semibold bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 border border-blue-200 rounded-full">
                  <Sparkles className="w-4 h-4 mr-2" />
                  🎓 Made for Students
                </Badge>
                
                <h1 className="text-5xl md:text-7xl font-bold leading-[0.9] tracking-tight">
                  Your{" "}
                  <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                    AI Mental Health
                  </span>{" "}
                  Companion
                </h1>
                
                <p className="text-xl md:text-2xl text-slate-600 max-w-xl leading-relaxed">
                  Get instant emotional support, track your mood, and build resilience. 
                  MindBridge understands the unique challenges of student life.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-lg px-8 py-6 font-semibold shadow-xl shadow-blue-500/25 hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 group"
                  onClick={() => navigate('/chat')}
                >
                  <MessageCircle className="w-6 h-6 mr-3 group-hover:scale-110 transition-transform" />
                  Start Chatting Now
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="text-lg px-8 py-6 border-2 border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400 font-semibold transition-all duration-300"
                  onClick={() => navigate('/mood-tracker')}
                >
                  <BarChart3 className="w-6 h-6 mr-2" />
                  Track Your Mood
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center gap-6 pt-6">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  No signup required
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Lock className="w-4 h-4 text-blue-500" />
                  100% private
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Zap className="w-4 h-4 text-yellow-500" />
                  Instant support
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative animate-scale-in">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-3xl blur-2xl animate-pulse"></div>
              <div className="relative">
                <img 
                  src={heroImage} 
                  alt="Diverse group of college students in a supportive, peaceful environment representing mental health community"
                  className="w-full rounded-3xl shadow-2xl shadow-blue-500/20 hover:shadow-3xl hover:shadow-blue-500/30 transition-all duration-700 hover:scale-105"
                />
                
                {/* Floating UI Elements */}
                <div className="absolute -top-6 -right-6 bg-white/90 backdrop-blur-xl p-4 rounded-2xl shadow-xl border border-slate-200 animate-bounce">
                  <div className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    Online & Ready
                  </div>
                </div>
                
                <div className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-xl p-4 rounded-2xl shadow-xl border border-slate-200">
                  <div className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                    <Heart className="w-4 h-4 text-pink-500" />
                    Always Here for You
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-6 px-4 py-2 text-sm font-semibold bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border border-green-200 rounded-full">
              <Lightbulb className="w-4 h-4 mr-2" />
              How It Works
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Get Started in{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">3 Simple Steps</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              MindBridge makes mental health support accessible, simple, and effective
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {howItWorks.map((step, index) => (
              <Card 
                key={index} 
                className="group bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500 hover:scale-105 relative overflow-hidden"
              >
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${step.color}`}></div>
                
                <CardContent className="p-8 space-y-6 relative">
                  <div className="flex items-center justify-between">
                    <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <step.icon className="w-8 h-8 text-white" />
                    </div>
                    <span className="text-6xl font-bold text-slate-100 group-hover:text-slate-200 transition-colors duration-300">{step.step}</span>
                  </div>
                  
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-slate-800 group-hover:text-slate-900 transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">{step.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <Badge className="mb-6 px-4 py-2 text-sm font-semibold bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 border border-purple-200 rounded-full">
              <Zap className="w-4 h-4 mr-2" />
              Powerful Features
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Everything You Need for{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Mental Wellness</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive tools designed specifically for the unique challenges students face in their mental health journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="group bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500 hover:scale-105 relative overflow-hidden"
              >
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${feature.color}`}></div>
                
                <CardContent className="p-8 space-y-6 relative">
                  <div className={`w-16 h-16 ${feature.gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-slate-800 group-hover:text-slate-900 transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                    
                    <div className="space-y-2">
                      {feature.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          {benefit}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Trusted by{" "}
              <span className="text-yellow-300">Students Everywhere</span>
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Join thousands of students who've found support and resilience with MindBridge
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-3">
                <div className="flex items-center justify-center mb-3">
                  <stat.icon className={`w-8 h-8 ${stat.color} bg-white/20 p-2 rounded-full`} />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-white">{stat.number}</div>
                <div className="text-blue-100 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <Badge className="mb-6 px-4 py-2 text-sm font-semibold bg-gradient-to-r from-yellow-100 to-amber-100 text-amber-700 border border-amber-200 rounded-full">
              <Star className="w-4 h-4 mr-2" />
              Student Success Stories
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Real Stories from{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Real Students</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Discover how MindBridge has helped students overcome challenges and build resilience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500 hover:scale-105 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
                
                <CardContent className="p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="text-4xl">{testimonial.mood}</div>
                    <div className="flex gap-1">
                      {Array.from({ length: testimonial.rating }, (_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  
                  <blockquote className="text-lg leading-relaxed italic text-slate-700">
                    "{testimonial.quote}"
                  </blockquote>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <div className="font-bold text-slate-800">{testimonial.name}</div>
                        <div className="text-sm text-slate-600">{testimonial.role}</div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-green-100 to-emerald-100 p-3 rounded-lg border border-green-200">
                      <div className="flex items-center gap-2 text-sm font-semibold text-green-700">
                        <TrendingUp className="w-4 h-4" />
                        {testimonial.improvement}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="max-w-4xl mx-auto space-y-10 text-white">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                Ready to Start Your{" "}
                <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">Mental Health Journey?</span>
              </h2>
              <p className="text-xl md:text-2xl text-slate-200 max-w-3xl mx-auto leading-relaxed">
                Join thousands of students who've found support, clarity, and resilience with MindBridge. 
                Your mental health matters, and we're here to help every step of the way.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button 
                className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white text-lg px-10 py-6 shadow-2xl shadow-blue-500/25 hover:shadow-3xl hover:shadow-blue-500/30 font-semibold transition-all duration-300 group"
                onClick={() => navigate('/chat')}
              >
                <MessageCircle className="w-6 h-6 mr-3" />
                Start Your Free Chat
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white/30 text-white hover:bg-white/10 text-lg px-10 py-6 font-semibold transition-all duration-300"
              >
                <Shield className="w-6 h-6 mr-2" />
                Learn About Privacy
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 max-w-2xl mx-auto">
              <div className="flex items-center justify-center gap-3 text-sm font-semibold text-slate-300">
                <Zap className="w-5 h-5 text-yellow-400" />
                No signup required
              </div>
              <div className="flex items-center justify-center gap-3 text-sm font-semibold text-slate-300">
                <Shield className="w-5 h-5 text-green-400" />
                Your privacy is our priority
              </div>
              <div className="flex items-center justify-center gap-3 text-sm font-semibold text-slate-300">
                <Heart className="w-5 h-5 text-pink-400" />
                Built by students, for students
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-slate-900 text-white relative">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="font-bold text-2xl bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">MindBridge</span>
                  <div className="text-sm text-slate-400 -mt-1">AI Mental Health Companion</div>
                </div>
              </div>
              <p className="text-slate-400 leading-relaxed">
                Your compassionate AI companion for mental health support, designed with students in mind.
              </p>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-bold text-lg">Features</h4>
              <div className="space-y-3 text-slate-400">
                <div className="hover:text-white transition-colors cursor-pointer">24/7 AI Chat Support</div>
                <div className="hover:text-white transition-colors cursor-pointer">Mood Tracking</div>
                <div className="hover:text-white transition-colors cursor-pointer">Crisis Detection</div>
                <div className="hover:text-white transition-colors cursor-pointer">Progress Analytics</div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-bold text-lg">Resources</h4>
              <div className="space-y-3 text-slate-400">
                <div className="hover:text-white transition-colors cursor-pointer">Privacy Policy</div>
                <div className="hover:text-white transition-colors cursor-pointer">Terms of Service</div>
                <div className="hover:text-white transition-colors cursor-pointer">Crisis Resources</div>
                <div className="hover:text-white transition-colors cursor-pointer">Student Guide</div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-bold text-lg">Connect</h4>
              <div className="space-y-3 text-slate-400">
                <div className="hover:text-white transition-colors cursor-pointer">support@mindbridge.ai</div>
                <div className="hover:text-white transition-colors cursor-pointer">Bay2BayHacks 2025</div>
                <div className="hover:text-white transition-colors cursor-pointer">Made with ❤️ for students</div>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-sm text-slate-400 text-center md:text-left max-w-2xl">
              <p className="mb-2">
                <strong className="text-white">Important Disclaimer:</strong> MindBridge is a supportive AI companion, not a replacement for professional therapy.
              </p>
              <p>
                If you're in crisis, please contact emergency services or a crisis hotline immediately: <strong className="text-white">988 (Suicide & Crisis Lifeline)</strong>
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <Badge className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0">
                <Heart className="w-4 h-4 mr-2 text-pink-300" />
                Bay2BayHacks 2025
              </Badge>
            </div>
          </div>
        </div>
      </footer>
      
      {/* Bottom Navigation for Mobile */}
      <BottomNavigation />
    </div>
  );
};

export default Index;