import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Plus, Calendar, Clock, Target, RefreshCw, Flame } from "lucide-react";

interface Habit {
  id: string;
  title: string;
  description?: string;
  frequency: 'daily' | 'weekly';
  timeOfDay?: 'morning' | 'afternoon' | 'evening';
  streak: number;
  lastCompleted?: string; // ISO date
  goalPerWeek?: number;
  completionsThisWeek: number;
}

const HabitBuilder = () => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [newHabit, setNewHabit] = useState<Partial<Habit>>({ frequency: 'daily' });

  useEffect(() => {
    const saved = localStorage.getItem('mindbridge_habits');
    if (saved) setHabits(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('mindbridge_habits', JSON.stringify(habits));
  }, [habits]);

  const addHabit = () => {
    if (!newHabit.title) return;
    const habit: Habit = {
      id: Date.now().toString(),
      title: newHabit.title!,
      description: newHabit.description || '',
      frequency: (newHabit.frequency || 'daily'),
      timeOfDay: newHabit.timeOfDay,
      streak: 0,
      goalPerWeek: newHabit.frequency === 'weekly' ? (newHabit.goalPerWeek || 3) : undefined,
      completionsThisWeek: 0
    };
    setHabits(prev => [habit, ...prev]);
    setShowForm(false);
    setNewHabit({ frequency: 'daily' });
  };

  const completeHabit = (id: string) => {
    const todayIso = new Date().toISOString().slice(0,10);
    setHabits(prev => prev.map(h => {
      if (h.id !== id) return h;
      const isNewDay = h.lastCompleted !== todayIso;
      const updatedStreak = isNewDay ? (h.streak + 1) : h.streak;
      const updatedCompletions = isNewDay ? (h.completionsThisWeek + 1) : h.completionsThisWeek;
      return { ...h, lastCompleted: todayIso, streak: updatedStreak, completionsThisWeek: updatedCompletions };
    }));
  };

  const getWeeklyProgress = (h: Habit) => {
    if (h.frequency === 'daily') return 0;
    const total = h.goalPerWeek || 3;
    const pct = Math.min(100, Math.round((h.completionsThisWeek / total) * 100));
    return pct;
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/25 mx-auto mb-4">
          <Target className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-slate-800">Habit Builder</h2>
        <p className="text-slate-600">Build healthy routines and keep your streaks alive</p>
      </div>

      {showForm ? (
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-slate-800">Add New Habit</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-700">Title</label>
              <input
                type="text"
                value={newHabit.title || ''}
                onChange={(e) => setNewHabit(prev => ({ ...prev, title: e.target.value }))}
                placeholder="e.g., 10-minute meditation"
                className="w-full p-3 border border-slate-300 rounded-lg focus:border-amber-500 focus:ring-amber-500/20"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Description (optional)</label>
              <input
                type="text"
                value={newHabit.description || ''}
                onChange={(e) => setNewHabit(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Short description"
                className="w-full p-3 border border-slate-300 rounded-lg"
              />
            </div>
            <div className="grid md:grid-cols-3 gap-3">
              <div>
                <label className="text-sm font-medium text-slate-700">Frequency</label>
                <select
                  value={newHabit.frequency}
                  onChange={(e) => setNewHabit(prev => ({ ...prev, frequency: e.target.value as any }))}
                  className="w-full p-3 border border-slate-300 rounded-lg"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Time of day</label>
                <select
                  value={newHabit.timeOfDay || ''}
                  onChange={(e) => setNewHabit(prev => ({ ...prev, timeOfDay: e.target.value as any }))}
                  className="w-full p-3 border border-slate-300 rounded-lg"
                >
                  <option value="">Any</option>
                  <option value="morning">Morning</option>
                  <option value="afternoon">Afternoon</option>
                  <option value="evening">Evening</option>
                </select>
              </div>
              {newHabit.frequency === 'weekly' && (
                <div>
                  <label className="text-sm font-medium text-slate-700">Goal per week</label>
                  <input
                    type="number"
                    min={1}
                    max={7}
                    value={newHabit.goalPerWeek || 3}
                    onChange={(e) => setNewHabit(prev => ({ ...prev, goalPerWeek: parseInt(e.target.value) }))}
                    className="w-full p-3 border border-slate-300 rounded-lg"
                  />
                </div>
              )}
            </div>
            <div className="flex gap-3">
              <Button className="flex-1 bg-gradient-to-r from-amber-600 to-orange-600 text-white" onClick={addHabit}>
                <CheckCircle className="w-4 h-4 mr-2" /> Save Habit
              </Button>
              <Button variant="outline" onClick={() => setShowForm(false)} className="border-slate-300">Cancel</Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Button className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white" onClick={() => setShowForm(true)}>
          <Plus className="w-4 h-4 mr-2" /> Add Habit
        </Button>
      )}

      <div className="space-y-4">
        {habits.map(habit => (
          <Card key={habit.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg font-bold text-slate-800">{habit.title}</CardTitle>
                  {habit.description && <p className="text-sm text-slate-600">{habit.description}</p>}
                  <div className="flex gap-2 mt-2">
                    <Badge className="text-xs bg-amber-100 text-amber-700 border-amber-200 capitalize">{habit.frequency}</Badge>
                    {habit.timeOfDay && (
                      <Badge className="text-xs bg-blue-100 text-blue-700 border-blue-200 capitalize">{habit.timeOfDay}</Badge>
                    )}
                    <Badge className="text-xs bg-green-100 text-green-700 border-green-200 flex items-center gap-1">
                      <Flame className="w-3 h-3" /> {habit.streak} day streak
                    </Badge>
                  </div>
                </div>
                <div className="text-right text-sm text-slate-600">
                  <div className="flex items-center gap-1 justify-end">
                    <Calendar className="w-4 h-4" />
                    {habit.lastCompleted ? `Last: ${habit.lastCompleted}` : 'Not completed yet'}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {habit.frequency === 'weekly' && (
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-700">Weekly Goal</span>
                    <span className="font-semibold text-slate-800">{habit.completionsThisWeek}/{habit.goalPerWeek}</span>
                  </div>
                  <Progress value={getWeeklyProgress(habit)} className="h-2" />
                </div>
              )}
              <Button className="w-full" onClick={() => completeHabit(habit.id)}>
                <CheckCircle className="w-4 h-4 mr-2" /> Mark as Done Today
              </Button>
            </CardContent>
          </Card>
        ))}
        {habits.length === 0 && (
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl shadow-slate-200/50">
            <CardContent className="p-8 text-center text-slate-600">No habits yet. Add your first habit to get started.</CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default HabitBuilder;
