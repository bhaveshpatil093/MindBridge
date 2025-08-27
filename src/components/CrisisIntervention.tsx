import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Phone, MessageCircle, Shield, Users, AlertCircle, MessageSquare, Globe } from "lucide-react";

interface CrisisResource {
  id: string;
  name: string;
  type: 'hotline' | 'text' | 'emergency';
  phone?: string;
  text?: string;
  description: string;
  available24h: boolean;
}

const CrisisIntervention = () => {
  const [showSafetyPlan, setShowSafetyPlan] = useState(false);

  const crisisResources: CrisisResource[] = [
    {
      id: "1",
      name: "National Suicide Prevention Lifeline",
      type: "hotline",
      phone: "988",
      description: "24/7, free and confidential support for people in suicidal crisis or emotional distress",
      available24h: true
    },
    {
      id: "2",
      name: "Crisis Text Line",
      type: "text",
      text: "HOME to 741741",
      description: "Text HOME to 741741 to connect with a Crisis Counselor",
      available24h: true
    },
    {
      id: "3",
      name: "Emergency Services",
      type: "emergency",
      phone: "911",
      description: "Call 911 for immediate emergency assistance",
      available24h: true
    }
  ];

  return (
    <div className="space-y-6">
      {/* Emergency Banner */}
      <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white p-6 rounded-2xl shadow-xl shadow-red-500/25">
        <div className="flex items-center gap-4 mb-4">
          <AlertTriangle className="w-8 h-8 text-white" />
          <div>
            <h2 className="text-2xl font-bold">Need Immediate Help?</h2>
            <p className="text-red-100">You're not alone. Help is available 24/7.</p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-4">
          <Button 
            className="bg-white text-red-600 hover:bg-red-50 font-semibold"
            onClick={() => window.open('tel:988')}
          >
            <Phone className="w-4 h-4 mr-2" />
            Call 988
          </Button>
          
          <Button 
            className="bg-white text-red-600 hover:bg-red-50 font-semibold"
            onClick={() => window.open('tel:911')}
          >
            <AlertCircle className="w-4 h-4 mr-2" />
            Emergency: 911
          </Button>
          
          <Button 
            className="bg-white text-red-600 hover:bg-red-50 font-semibold"
            onClick={() => window.open('https://988lifeline.org/chat/')}
          >
            <MessageSquare className="w-4 h-4 mr-2" />
            Chat Online
          </Button>
        </div>
      </div>

      {/* Header Section */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-red-500/25 mx-auto mb-4">
          <Shield className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-2">
          Crisis Intervention & Safety
        </h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Immediate help, safety planning, and crisis resources when you need them most
        </p>
      </div>

      {/* Safety Planning */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-500" />
            Safety Planning
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <p className="text-slate-600">
            A safety plan helps you identify warning signs and create a plan for when you're in crisis.
          </p>
          
          <Button 
            onClick={() => setShowSafetyPlan(!showSafetyPlan)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25"
          >
            <Shield className="w-4 h-4 mr-2" />
            {showSafetyPlan ? 'Hide' : 'Show'} Safety Plan
          </Button>

          {showSafetyPlan && (
            <div className="space-y-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="space-y-2">
                <h4 className="font-semibold text-slate-700 text-sm">Warning Signs</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs bg-red-50 text-red-700 border-red-200">
                    Feeling extremely overwhelmed
                  </Badge>
                  <Badge variant="secondary" className="text-xs bg-red-50 text-red-700 border-red-200">
                    Thoughts of self-harm
                  </Badge>
                  <Badge variant="secondary" className="text-xs bg-red-50 text-red-700 border-red-200">
                    Isolating from others
                  </Badge>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-slate-700 text-sm">Coping Strategies</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs bg-green-50 text-green-700 border-green-200">
                    Deep breathing exercises
                  </Badge>
                  <Badge variant="secondary" className="text-xs bg-green-50 text-green-700 border-green-200">
                    Call a trusted friend
                  </Badge>
                  <Badge variant="secondary" className="text-xs bg-green-50 text-green-700 border-green-200">
                    Go for a walk
                  </Badge>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-slate-700 text-sm">Support People</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Users className="w-4 h-4 text-blue-500" />
                    <span>Mom - (555) 123-4567</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Users className="w-4 h-4 text-blue-500" />
                    <span>Best Friend Sarah - (555) 987-6543</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-slate-700 text-sm">Emergency Contacts</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                    <span>Crisis Hotline: 988</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                    <span>Emergency: 911</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Crisis Resources */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-slate-800">Crisis Resources</h3>
        
        {crisisResources.map((resource) => (
          <Card key={resource.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center">
                      {resource.type === 'hotline' ? <Phone className="w-6 h-6 text-white" /> :
                       resource.type === 'text' ? <MessageSquare className="w-6 h-6 text-white" /> :
                       <Globe className="w-6 h-6 text-white" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <CardTitle className="text-lg font-bold text-slate-800">
                          {resource.name}
                        </CardTitle>
                        <Badge className={`text-xs ${
                          resource.available24h ? 'bg-green-100 text-green-700 border-green-200' : 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}>
                          {resource.available24h ? '24/7' : 'Limited Hours'}
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-600">{resource.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Contact Methods */}
              <div className="flex flex-wrap gap-3">
                {resource.phone && (
                  <Button 
                    onClick={() => window.open(`tel:${resource.phone}`)}
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call {resource.phone}
                  </Button>
                )}
                
                {resource.text && (
                  <Button 
                    variant="outline"
                    className="border-blue-300 text-blue-600 hover:bg-blue-50"
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Text {resource.text}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CrisisIntervention;
