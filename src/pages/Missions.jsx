import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Target, CheckCircle2, Zap, Leaf, Clock, Star, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/AuthContext';
import { base44 } from '@/api/base44Client';

const categoryColors = {
  transport: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  food: 'text-green-400 bg-green-400/10 border-green-400/20',
  energy: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  waste: 'text-red-400 bg-red-400/10 border-red-400/20',
  water: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
  nature: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
};

const difficultyColors = { easy: 'text-green-400', medium: 'text-yellow-400', hard: 'text-red-400' };

export default function Missions() {
  const { currentUser, refreshUser } = useAuth();
  const [missions, setMissions] = useState([]);
  const [completions, setCompletions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    Promise.all([
      base44.entities.Mission.filter({ is_active: true }, '-created_date', 50),
      currentUser ? base44.entities.MissionCompletion.filter({ user_id: currentUser.id }, '-created_date', 100) : Promise.resolve([]),
    ]).then(([m, c]) => {
      setMissions(m);
      setCompletions(c);
    }).finally(() => setLoading(false));
  }, [currentUser]);

  const completedIds = new Set(completions.filter(c => c.status === 'verified').map(c => c.mission_id));
  const categories = ['all', ...new Set(missions.map(m => m.category).filter(Boolean))];

  const filtered = activeFilter === 'all' ? missions : missions.filter(m => m.category === activeFilter);

  const handleComplete = async (mission) => {
    if (!currentUser) { window.location.href = '/register'; return; }
    const today = new Date().toISOString().split('T')[0];
    const earnedXP = mission.xp_reward || 50;
    await base44.entities.MissionCompletion.create({
      user_id: currentUser.id, mission_id: mission.id,
      mission_title: mission.title, completion_date: today,
      xp_earned: earnedXP, status: 'verified', ai_verified: false,
    });
    // Update user XP and eco score
    const completedMissions = [...(currentUser.completed_missions || []), mission.id];
    const newXP = (currentUser.xp || 0) + earnedXP;
    const newLevel = Math.floor(newXP / 500) + 1;
    const newEcoScore = Math.min(100, (currentUser.eco_score || 50) + 1);
    // Calculate streak
    const lastDate = currentUser.last_activity_date;
    let newStreak = 1;
    if (lastDate) {
      const diff = Math.round((new Date(today) - new Date(lastDate)) / (1000 * 60 * 60 * 24));
      if (diff === 0) newStreak = currentUser.streak_days || 0;
      else if (diff === 1) newStreak = (currentUser.streak_days || 0) + 1;
    }
    await base44.auth.updateMe({
      xp: newXP,
      level: newLevel,
      eco_score: newEcoScore,
      streak_days: newStreak,
      completed_missions: completedMissions,
      last_activity_date: today,
      total_co2_saved: (currentUser.total_co2_saved || 0) + (mission.co2_saved || 0),
    });
    await refreshUser();
    setCompletions(prev => [...prev, { mission_id: mission.id, status: 'verified' }]);
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-2">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
          <div className="text-center mb-10">
            <h1 className="font-display text-4xl font-black mb-3">
              <span className="gradient-text">Eco Missions</span>
            </h1>
            <p className="text-muted-foreground text-lg">Complete challenges. Earn XP. Save the planet.</p>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Available', value: missions.length, icon: Target, color: 'text-primary' },
            { label: 'Completed', value: completedIds.size, icon: CheckCircle2, color: 'text-green-400' },
            { label: 'Total XP', value: completions.reduce((s, c) => s + (c.xp_earned || 0), 0), icon: Star, color: 'text-yellow-400' },
          ].map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                className="glass-card rounded-xl border border-white/6 p-4 text-center">
                <Icon className={`w-5 h-5 ${s.color} mx-auto mb-2`} />
                <div className="text-2xl font-display font-bold">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all capitalize ${
                activeFilter === cat ? 'bg-primary/20 border-primary/40 text-primary' : 'bg-white/3 border-white/8 text-muted-foreground hover:border-white/15'
              }`}>
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => <div key={i} className="h-40 glass-card rounded-xl border border-white/6 animate-pulse" />)}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {filtered.map((mission, i) => {
              const isDone = completedIds.has(mission.id);
              const catStyle = categoryColors[mission.category] || 'text-primary bg-primary/10 border-primary/20';
              return (
                <motion.div key={mission.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className={`glass-card rounded-xl border border-white/6 p-5 flex flex-col gap-3 card-hover ${isDone ? 'opacity-60' : ''}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs px-2 py-0.5 rounded-full border capitalize ${catStyle}`}>{mission.category}</span>
                        <span className={`text-xs font-medium capitalize ${difficultyColors[mission.difficulty]}`}>{mission.difficulty}</span>
                      </div>
                      <h3 className="font-semibold text-base">{mission.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{mission.description}</p>
                    </div>
                    {isDone && <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 ml-2" />}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Zap className="w-3 h-3 text-yellow-400" /> {mission.xp_reward} XP</span>
                      <span className="flex items-center gap-1"><Leaf className="w-3 h-3 text-primary" /> {mission.co2_saved}kg CO₂</span>
                      <span className="flex items-center gap-1 capitalize"><Clock className="w-3 h-3" /> {mission.frequency}</span>
                    </div>
                    <Button size="sm" disabled={isDone} onClick={() => handleComplete(mission)}
                      className={isDone ? 'bg-green-400/10 text-green-400 border border-green-400/20 cursor-default' : 'bg-primary text-primary-foreground hover:bg-primary/90 glow-green'}>
                      {isDone ? 'Done!' : 'Complete'}
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            <Target className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p>No missions in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}