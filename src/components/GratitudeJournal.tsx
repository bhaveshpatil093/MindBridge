import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Heart, Sparkles, Calendar, Award, Plus, CheckCircle } from "lucide-react";

interface GratitudeEntry {
  id: string;
  date: string; // ISO date
  items: string[];
  note?: string;
}

const prompts = [
  "What made you smile today?",
  "Name a small win you had recently.",
  "Who are you grateful for and why?",
  "What is something in nature you're thankful for?",
  "What's one thing about yourself you're proud of?",
  "What comforting routine or object helped you today?",
];

const GratitudeJournal = () => {
  const [entries, setEntries] = useState<GratitudeEntry[]>([]);
  const [todayItems, setTodayItems] = useState<string[]>(["", "", ""]);
  const [note, setNote] = useState("");
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem('mindbridge_gratitude_entries');
    if (saved) setEntries(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('mindbridge_gratitude_entries', JSON.stringify(entries));
    // update streak
    const dates = entries.map(e => e.date).sort().reverse();
    let current = 0;
    const today = new Date();
    for (let i = 0; i < dates.length; i++) {
      const d = new Date(dates[i]);
      const diff = Math.floor((today.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));
      if (diff === i) current++; else break;
    }
    setStreak(current);
  }, [entries]);

  const saveToday = () => {
    const cleaned = todayItems.map(i => i.trim()).filter(Boolean);
    if (cleaned.length === 0) return;
    const todayIso = new Date().toISOString().slice(0,10);
    const newEntry: GratitudeEntry = { id: Date.now().toString(), date: todayIso, items: cleaned.slice(0,3), note: note.trim() || undefined };
    // replace existing today's entry if any
    setEntries(prev => [newEntry, ...prev.filter(e => e.date !== todayIso)]);
    setTodayItems(["", "", ""]);
    setNote("");
  };

  const hasToday = entries.some(e => e.date === new Date().toISOString().slice(0,10));
  const prompt = prompts[Math.floor(Math.random() * prompts.length)];

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl flex items-center justify-center shadow-lg shadow-rose-500/25 mx-auto mb-4">
          <Heart className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-slate-800">Gratitude Journal</h2>
        <p className="text-slate-600">Write 3 things you're grateful for today</p>
      </div>

      {/* Streak & Prompt */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
        <CardContent className="p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
              <Award className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-slate-800 font-semibold">Streak</div>
              <div className="text-slate-600 text-sm">{streak} day{streak !== 1 ? 's' : ''} of gratitude</div>
            </div>
          </div>
          <div className="text-slate-600 text-sm flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-pink-500" />
            {prompt}
          </div>
        </CardContent>
      </Card>

      {/* Today's Entry */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-pink-500" />
            Today
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[0,1,2].map((i) => (
            <input
              key={i}
              type="text"
              value={todayItems[i]}
              onChange={(e) => setTodayItems(prev => prev.map((v, idx) => idx === i ? e.target.value : v))}
              placeholder={`Gratitude #${i+1}`}
              className="w-full p-3 border border-slate-300 rounded-lg focus:border-pink-500 focus:ring-pink-500/20"
            />
          ))}
          <Textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Optional note"
            className="min-h-20 bg-white/50 backdrop-blur-sm border-slate-300"
          />
          <Button 
            onClick={saveToday}
            disabled={hasToday && todayItems.every(i => !i.trim())}
            className="w-full bg-gradient-to-r from-pink-600 to-rose-600 text-white"
          >
            <CheckCircle className="w-4 h-4 mr-2" /> Save Today's Gratitude
          </Button>
        </CardContent>
      </Card>

      {/* Recent Entries */}
      <div className="space-y-3">
        {entries.slice(0,5).map(entry => (
          <Card key={entry.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="font-semibold text-slate-800">{entry.date}</div>
                <Badge className="text-xs bg-pink-100 text-pink-700 border-pink-200">3 items</Badge>
              </div>
              <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
                {entry.items.map((it, idx) => (
                  <li key={idx}>{it}</li>
                ))}
              </ul>
              {entry.note && <p className="text-sm text-slate-600 mt-2">{entry.note}</p>}
            </CardContent>
          </Card>
        ))}
        {entries.length === 0 && (
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
            <CardContent className="p-6 text-center text-slate-600">
              No entries yet. Start by writing three things you're grateful for today.
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default GratitudeJournal;
