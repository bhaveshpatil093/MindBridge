import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  MessageCircle, 
  Heart, 
  Target,
  Brain,
  BookOpen
} from "lucide-react";

const BottomNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    {
      path: "/",
      label: "Home",
      icon: Home,
      description: "Landing page"
    },
    {
      path: "/chat",
      label: "Chat",
      icon: MessageCircle,
      description: "AI companion"
    },
    {
      path: "/mood-tracker",
      label: "Mood",
      icon: Heart,
      description: "Track emotions"
    },
    {
      path: "/dashboard",
      label: "Dashboard",
      icon: Target,
      description: "Your progress"
    },
    {
      path: "/resources",
      label: "Resources",
      icon: BookOpen,
      description: "Tools & support"
    }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-t border-slate-200/50 shadow-2xl shadow-slate-900/10 md:hidden">
      <div className="flex items-center justify-around px-2 py-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Button
              key={item.path}
              variant="ghost"
              size="sm"
              className={`flex flex-col items-center gap-1 h-auto py-3 px-3 min-w-0 flex-1 rounded-xl transition-all duration-300 ${
                isActive 
                  ? 'text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg shadow-blue-500/25 scale-105' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 hover:scale-105'
              }`}
              onClick={() => navigate(item.path)}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-white' : ''}`} />
              <span className={`text-xs font-medium ${isActive ? 'text-white' : ''}`}>{item.label}</span>
            </Button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavigation;
