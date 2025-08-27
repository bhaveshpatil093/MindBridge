import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, MessageCircle, Heart, Star, Search, Filter, Globe, Shield } from "lucide-react";

interface SupportGroup {
  id: string;
  name: string;
  description: string;
  category: string;
  members: number;
  rating: number;
  isPrivate: boolean;
}

const SupportNetwork = () => {
  const [groups, setGroups] = useState<SupportGroup[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "all", label: "All", color: "bg-blue-100 text-blue-700" },
    { id: "anxiety", label: "Anxiety", color: "bg-green-100 text-green-700" },
    { id: "depression", label: "Depression", color: "bg-purple-100 text-purple-700" },
    { id: "stress", label: "Stress", color: "bg-orange-100 text-orange-700" },
    { id: "relationships", label: "Relationships", color: "bg-pink-100 text-pink-700" }
  ];

  useEffect(() => {
    const sampleGroups: SupportGroup[] = [
      {
        id: "1",
        name: "Anxiety Support Circle",
        description: "A safe space for people dealing with anxiety disorders.",
        category: "anxiety",
        members: 45,
        rating: 4.8,
        isPrivate: false
      },
      {
        id: "2",
        name: "Depression Recovery Group",
        description: "Support group for individuals on their journey to recovery.",
        category: "depression",
        members: 32,
        rating: 4.9,
        isPrivate: false
      }
    ];
    setGroups(sampleGroups);
  }, []);

  const filteredGroups = groups.filter(group => 
    (selectedCategory === "all" || group.category === selectedCategory) &&
    (searchQuery === "" || 
      group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      group.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/25 mx-auto mb-4">
          <Users className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-2">
          Support Network & Community
        </h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Connect with support groups and find mentors who understand your journey
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search support groups..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:border-green-500 focus:ring-green-500/20"
          />
        </div>
        
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-3 border border-slate-300 rounded-lg focus:border-green-500 focus:ring-green-500/20"
        >
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-4">
        {filteredGroups.map((group) => (
          <Card key={group.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-500 rounded-xl flex items-center justify-center">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <CardTitle className="text-lg font-bold text-slate-800">
                          {group.name}
                        </CardTitle>
                        <Badge className="text-xs bg-green-100 text-green-700 border-green-200">
                          {group.category}
                        </Badge>
                        {group.isPrivate && (
                          <Badge className="text-xs bg-slate-100 text-slate-700 border-slate-200">
                            Private
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-slate-600">{group.description}</p>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center gap-1 text-sm text-slate-600 mb-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    {group.rating}
                  </div>
                  <div className="text-sm text-slate-500">
                    {group.members} members
                  </div>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="flex gap-3">
                <Button className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Join Group
                </Button>
                <Button variant="outline" className="border-slate-300 hover:bg-slate-50">
                  <Heart className="w-4 h-4 mr-2" />
                  Save
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SupportNetwork;
