import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BarChart3, Zap, Target, Bot, Trophy, Leaf, TrendingDown, Star, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/AuthContext';
import { base44 } from '@/api/base44Client';

export default function Dashboard() {
  const { currentUser } = useAuth();
  const [recentRecords, setRecentRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) return;
    base44.entities.FootprintRecord.filter({ user_id: currentUser.id }, '-created_date', 7)
      .then(setRecentRecords).finally(() => setLoading(false));
  }, [currentUser]);

  const xp = currentUser?.xp || 0;
  const level = currentUser?.level || 1;
  const xpToNext = level * 500;
  const xpProgress = Math.min(100, (xp % xpToNext) / xpToNext * 100);
  const ecoScore = currentUser?.eco_score || 50;
  const streak = currentUser?.streak_days || 0;
  const totalSaved = currentUser?.total_co2_saved || 0;

  const quickActions = [
    { label: 'Log Footprint', path: '/calculator', icon: Zap, color: 'text-yellow-400', bg: 'bg-yellow-400/10 border-yellow-400/20' },
    { label: 'View Missions', path: '/missions', icon: Target, color: 'text-purple-400', bg: 'bg-purple-400/10 border-purple-400/20' },
    { label: 'Ask AI Coach', path: '/ai-chat', icon: Bot, color: 'text-blue-400', bg: 'bg-blue-400/10 border-blue-400/20' },
    { label: 'Leaderboard', path: '/leaderboard', icon: Trophy, color: 'text-amber-400', bg: 'bg-amber-400/10 border-amber-400/20' },
  ];

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-display text-3xl font-black mb-1">
            <span className="text-muted-foreground">Welcome back,</span>{' '}
            <span className="gradient-text">{currentUser?.full_name?.split(' ')[0] || 'Eco Warrior'} 👋</span>
          </h1>
          <p className="text-muted-foreground">Here's your sustainability snapshot today.</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Eco Score', value: ecoScore, unit: '/100', icon: Leaf, color: 'text-primary', glow: 'glow-green', tip: 'Your overall sustainability rating based on daily habits. Higher is better!' },
            { label: 'XP Points', value: xp.toLocaleString(), unit: 'xp', icon: Star, color: 'text-yellow-400', glow: '', tip: 'Earn XP by completing eco missions and logging your footprint. Level up every 500 XP!' },
            { label: 'Day Streak', value: streak, unit: 'days', icon: BarChart3, color: 'text-orange-400', glow: '', tip: 'Consecutive days you\'ve logged your carbon footprint. Keep the streak alive!' },
            { label: 'CO₂ Saved', value: totalSaved.toFixed(1), unit: 'kg', icon: TrendingDown, color: 'text-blue-400', glow: '', tip: 'Estimated CO₂ emissions you\'ve avoided by completing eco-friendly missions.' },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`glass-card rounded-xl border border-white/6 p-5 ${stat.glow} group relative`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-muted-foreground font-medium">{stat.label}</span>
                    <span className="relative">
                      <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-white/10 border border-white/20 text-[10px] text-muted-foreground cursor-help font-bold leading-none">?</span>
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 px-3 py-2 rounded-lg bg-card border border-white/10 text-xs text-muted-foreground leading-relaxed opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none z-10 shadow-xl">
                        {stat.tip}
                      </span>
                    </span>
                  </div>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <div className="text-2xl font-display font-bold text-foreground">
                  {stat.value}<span className="text-sm text-muted-foreground ml-1">{stat.unit}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* XP Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card rounded-xl border border-white/6 p-5 mb-8"
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-sm font-semibold text-foreground">Level {level}</span>
              <span className="text-xs text-muted-foreground ml-2">→ Level {level + 1}</span>
            </div>
            <span className="text-xs text-muted-foreground">{xp % xpToNext} / {xpToNext} XP</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${xpProgress}%` }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-full bg-primary rounded-full glow-green"
            />
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <h2 className="font-display text-lg font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {quickActions.map((action, i) => {
              const Icon = action.icon;
              return (
                <Link key={i} to={action.path}>
                  <div className={`glass-card rounded-xl border p-4 flex flex-col items-center gap-2 cursor-pointer card-hover ${action.bg}`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${action.bg}`}>
                      <Icon className={`w-5 h-5 ${action.color}`} />
                    </div>
                    <span className="text-sm font-medium text-center">{action.label}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </motion.div>

        {/* Recent Activity */}
        {recentRecords.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-bold">Recent Footprint Logs</h2>
              <Link to="/calculator" className="text-xs text-primary hover:underline flex items-center gap-1">
                Log New <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-2">
              {recentRecords.slice(0, 5).map((record, i) => (
                <div key={record.id} className="glass-card rounded-xl border border-white/6 p-4 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">{record.date || 'Today'}</div>
                    <div className="text-xs text-muted-foreground">Score: {record.sustainability_score ?? '—'}/100</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-display font-bold text-primary">{record.total_daily?.toFixed(1) ?? '—'}</div>
                    <div className="text-xs text-muted-foreground">kg CO₂</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {!loading && recentRecords.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="glass-card rounded-xl border border-white/6 p-10 text-center"
          >
            <Leaf className="w-12 h-12 text-primary/40 mx-auto mb-4" />
            <h3 className="font-display font-bold text-lg mb-2">Start Your Journey</h3>
            <p className="text-muted-foreground text-sm mb-6">Log your first carbon footprint to see your impact.</p>
            <Link to="/calculator">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 glow-green">
                Calculate Footprint <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}